"""Build the monthly wet-bulb reference from public hourly ERA5.

Run from the repository root with Python 3.12 and pip packages
icechunk, xarray, zarr and pcodec. The output is a static website asset.
"""

import csv
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import icechunk
import numpy as np
import pcodec  # Registers the Zarr codec for the Earthmover archive.
import xarray as xr


START = "1991-01-01"
END = "2021-01-01"
COVERAGE_TENTHS = (996, 980, 950, 900)
VARS = ["t2m", "d2m", "sp"]


def saturation_pressure(temperature, over_liquid=False):
    """ASHRAE saturation vapour pressure in kPa."""
    k = temperature + 273.15
    water = (
        -5800.2206 / k + 1.3914993 - 0.048640239 * k + 4.1764768e-5 * k**2
        - 1.4452093e-8 * k**3 + 6.5459673 * np.log(k)
    )
    if over_liquid:
        return np.exp(water) / 1000
    ice = (
        -5674.5359 / k + 6.3925247 - 0.009677843 * k + 6.2215701e-7 * k**2
        + 2.0747825e-9 * k**3 - 9.484024e-13 * k**4 + 4.1635019 * np.log(k)
    )
    return np.exp(np.where(temperature <= 0.01, ice, water)) / 1000


def wet_bulb(dry, pressure, vapour):
    """Adiabatic saturation heat balance, also used in thermal-models.js."""
    w = 0.621945 * vapour / (pressure - vapour)
    lower = np.full_like(dry, -100.0)
    upper = dry.copy()
    for _ in range(25):
        wet = (lower + upper) / 2
        p_sat = saturation_pressure(wet)
        saturated = 0.621945 * p_sat / (pressure - p_sat)
        sensible = 1.006 * (dry - wet)
        candidate = np.where(
            wet >= 0,
            ((2501 - 2.326 * wet) * saturated - sensible) / (2501 + 1.86 * dry - 4.186 * wet),
            ((2830 - 0.24 * wet) * saturated - sensible) / (2830 + 1.86 * dry - 2.1 * wet),
        )
        upper = np.where(candidate > w, wet, upper)
        lower = np.where(candidate > w, lower, wet)
    return (lower + upper) / 2


def main():
    input_path = Path("scripts/wet-bulb-region-points.csv")
    with input_path.open(encoding="utf-8", newline="") as file:
        places = list(csv.DictReader(file, delimiter=";"))
    if len(places) != 89 or len({place["id"] for place in places}) != 89:
        raise ValueError("Expected 89 distinct regional reference points")

    storage = icechunk.s3_storage(
        bucket="earthmover-icechunk-era5",
        prefix="icechunkV2",
        region="us-east-1",
        anonymous=True,
    )
    session = icechunk.Repository.open(storage).readonly_session("main")
    ds = xr.open_zarr(session.store, group="single/temporal", consolidated=False, chunks=None)
    print("Archive dimensions:", dict(ds.sizes), flush=True)
    time = "valid_time" if "valid_time" in ds.dims else "time"
    times = ds[time].values.astype("datetime64[h]")
    start = int(np.searchsorted(times, np.datetime64(START)))
    end = int(np.searchsorted(times, np.datetime64(END)))
    span = times[start:end]
    expected = np.arange(np.datetime64(START, "h"), np.datetime64(END, "h"))
    if not np.array_equal(span, expected):
        raise ValueError("ERA5 hourly sequence has missing or out-of-order hours")
    month_index = span.astype("datetime64[M]").astype(int) % 12
    month_hours = np.bincount(month_index, minlength=12)
    archive = ds[VARS].isel({time: slice(start, end)})
    positive_lon = float(archive.longitude.min()) >= 0

    def summarize(place):
        lat = float(place["lat"])
        lon = float(place["lon"])
        grid_lon = lon % 360 if positive_lon else lon
        loc = archive.sel(latitude=lat, longitude=grid_lon, method="nearest").load()
        dry = loc["t2m"].values.astype("float64") - 273.15
        dew = loc["d2m"].values.astype("float64") - 273.15
        pressure = loc["sp"].values.astype("float64") / 1000
        if not (np.isfinite(dry).all() and np.isfinite(dew).all()
                and np.isfinite(pressure).all() and (pressure > 60).all()):
            raise ValueError("Invalid atmospheric data at " + place["city"])

        # ERA5 dew point is defined over liquid water even below zero.
        # The calculator uses ice saturation for subzero air.
        p_sat = saturation_pressure(dry)
        vapour = np.minimum(saturation_pressure(dew, over_liquid=True), p_sat)
        rh = 100 * vapour / p_sat
        wet = wet_bulb(dry, pressure, vapour)
        months = []
        for index, hours in enumerate(month_hours):
            selected = np.flatnonzero(month_index == index)
            order = selected[np.argsort(wet[selected], kind="stable")]
            ranks = [(int(hours) * fraction + 999) // 1000 - 1 for fraction in COVERAGE_TENTHS]
            rows = [
                [round(float(wet[i]), 2), round(float(dry[i]), 2),
                 round(float(rh[i]), 2), round(float(pressure[i]), 3)]
                for i in order[ranks]
            ]
            months.append(rows)
        print(f"{place['city']}: July, 99.6% wet bulb {months[6][0][0]:.2f} C", flush=True)
        return {
            "id": place["id"],
            "name": place["region"],
            "city": place["city"],
            "lat": float(loc.latitude),
            "lon": (float(loc.longitude) + 180) % 360 - 180,
            "months": months,
        }

    with ThreadPoolExecutor(max_workers=5) as pool:
        regions = list(pool.map(summarize, places))
    data = {
        "years": [1991, 2020],
        "coverage": [value / 10 for value in COVERAGE_TENTHS],
        "hoursByMonth": month_hours.tolist(),
        "regions": regions,
    }
    output = Path("assets/data/wet-bulb-climate.json")
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n",
                      encoding="utf-8")
    print(f"Wrote {len(regions)} regions and {len(span)} hours per point to {output}", flush=True)


if __name__ == "__main__":
    main()
