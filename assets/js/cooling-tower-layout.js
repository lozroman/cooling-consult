/* Геометрия осевой градирни. Координаты в миллиметрах. */
const AXIAL = {"meta":{"name":"Градирня","L":2900,"W":2900,"H":4100,"levels":{"frame":150,"basin":[150,800],"water":560,"louver":[850,1850],"fill":[1950,2900],"hdr":3070,"noz":2990,"drift":[3150,3240],"deck":[3240,3280],"stack":[3280,4100],"fan":3710,"fanR":900,"motor":[3300,3570],"motorX":1450}},"prims":[{"t":"box","c":[1450,50,75],"s":[2900,100,150],"m":"frame","g":"frame"},{"t":"box","c":[1450,2850,75],"s":[2900,100,150],"m":"frame","g":"frame"},{"t":"box","c":[50,1450,75],"s":[100,2900,150],"m":"frame","g":"frame"},{"t":"box","c":[2850,1450,75],"s":[100,2900,150],"m":"frame","g":"frame"},{"t":"box","c":[966.7,1450,75],"s":[80,2900,150],"m":"frame","g":"frame"},{"t":"box","c":[1933.3,1450,75],"s":[80,2900,150],"m":"frame","g":"frame"},{"t":"box","c":[110,110,30],"s":[260,260,60],"m":"frame","g":"frame"},{"t":"box","c":[2790,110,30],"s":[260,260,60],"m":"frame","g":"frame"},{"t":"box","c":[110,2790,30],"s":[260,260,60],"m":"frame","g":"frame"},{"t":"box","c":[2790,2790,30],"s":[260,260,60],"m":"frame","g":"frame"},{"t":"box","c":[1450,1450,175],"s":[2900,2900,50],"m":"basin","g":"basin"},{"t":"box","c":[1450,12.5,475],"s":[2900,25,650],"m":"basin","g":"basin"},{"t":"box","c":[1450,2887.5,475],"s":[2900,25,650],"m":"basin","g":"basin"},{"t":"box","c":[12.5,1450,475],"s":[25,2900,650],"m":"basin","g":"basin"},{"t":"box","c":[2887.5,1450,475],"s":[25,2900,650],"m":"basin","g":"basin"},{"t":"box","c":[1450,1450,380],"s":[2850,2850,360],"m":"water","g":"water"},{"t":"box","c":[560,1450,320],"s":[520,520,240],"m":"mesh","g":"basin"},{"t":"box","c":[1450,12.5,770],"s":[2900,41,60],"m":"band","g":"basin"},{"t":"box","c":[1450,2887.5,770],"s":[2900,41,60],"m":"band","g":"basin"},{"t":"box","c":[12.5,1450,770],"s":[41,2900,60],"m":"band","g":"basin"},{"t":"box","c":[2887.5,1450,770],"s":[41,2900,60],"m":"band","g":"basin"},{"t":"box","c":[1450,130,1350],"s":[2500,16,1000],"m":"void","g":"louver"},{"t":"box","c":[1450,12.5,905],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1003.9],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1102.8],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1201.7],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1300.6],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1399.4],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1498.3],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1597.2],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1696.1],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1795],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[240,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[542.5,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[845,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1147.5,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1752.5,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2055,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2357.5,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2660,12.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1450,12.5,870],"s":[2560,40,40],"m":"band","g":"louver"},{"t":"box","c":[1450,12.5,1830],"s":[2560,40,40],"m":"band","g":"louver"},{"t":"box","c":[200,12.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[1450,12.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[2700,12.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[1450,2770,1350],"s":[2500,16,1000],"m":"void","g":"louver"},{"t":"box","c":[1450,2887.5,905],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1003.9],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1102.8],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1201.7],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1300.6],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1399.4],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1498.3],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1597.2],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1696.1],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1795],"s":[2500,22,22],"m":"mesh","g":"louver"},{"t":"box","c":[240,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[542.5,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[845,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1147.5,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1752.5,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2055,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2357.5,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2660,2887.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[1450,2887.5,870],"s":[2560,40,40],"m":"band","g":"louver"},{"t":"box","c":[1450,2887.5,1830],"s":[2560,40,40],"m":"band","g":"louver"},{"t":"box","c":[200,2887.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[1450,2887.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[2700,2887.5,1350],"s":[50,40,1000],"m":"band","g":"louver"},{"t":"box","c":[130,1450,1350],"s":[16,2500,1000],"m":"void","g":"louver"},{"t":"box","c":[12.5,1450,905],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1003.9],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1102.8],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1201.7],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1300.6],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1399.4],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1498.3],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1597.2],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1696.1],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1795],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,240,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,542.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,845,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1147.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1752.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,2055,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,2357.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,2660,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[12.5,1450,870],"s":[40,2560,40],"m":"band","g":"louver"},{"t":"box","c":[12.5,1450,1830],"s":[40,2560,40],"m":"band","g":"louver"},{"t":"box","c":[12.5,200,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[12.5,1450,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[12.5,2700,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[2770,1450,1350],"s":[16,2500,1000],"m":"void","g":"louver"},{"t":"box","c":[2887.5,1450,905],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1003.9],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1102.8],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1201.7],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1300.6],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1399.4],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1498.3],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1597.2],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1696.1],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1795],"s":[22,2500,22],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,240,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,542.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,845,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1147.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1752.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,2055,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,2357.5,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,2660,1350],"s":[22,22,940],"m":"mesh","g":"louver"},{"t":"box","c":[2887.5,1450,870],"s":[40,2560,40],"m":"band","g":"louver"},{"t":"box","c":[2887.5,1450,1830],"s":[40,2560,40],"m":"band","g":"louver"},{"t":"box","c":[2887.5,200,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[2887.5,1450,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[2887.5,2700,1350],"s":[40,50,1000],"m":"band","g":"louver"},{"t":"box","c":[1450,12.5,2545],"s":[2900,25,1390],"m":"casing","g":"casing"},{"t":"box","c":[1450,2887.5,2545],"s":[2900,25,1390],"m":"casing","g":"casing"},{"t":"box","c":[12.5,1450,2545],"s":[25,2900,1390],"m":"casing","g":"casing"},{"t":"box","c":[2887.5,1450,2545],"s":[25,2900,1390],"m":"casing","g":"casing"},{"t":"box","c":[50,50,1715],"s":[100,100,3130],"m":"band","g":"casing"},{"t":"box","c":[2850,50,1715],"s":[100,100,3130],"m":"band","g":"casing"},{"t":"box","c":[50,2850,1715],"s":[100,100,3130],"m":"band","g":"casing"},{"t":"box","c":[2850,2850,1715],"s":[100,100,3130],"m":"band","g":"casing"},{"t":"box","c":[1450,12.5,1870],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[1450,2887.5,1870],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[12.5,1450,1870],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[2887.5,1450,1870],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[1450,12.5,2900],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[1450,2887.5,2900],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[12.5,1450,2900],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[2887.5,1450,2900],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[1450,12.5,3220],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[1450,2887.5,3220],"s":[2900,47,55],"m":"band","g":"casing"},{"t":"box","c":[12.5,1450,3220],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[2887.5,1450,3220],"s":[47,2900,55],"m":"band","g":"casing"},{"t":"box","c":[1450,12.5,2545],"s":[18,37,1390],"m":"seam","g":"casing"},{"t":"box","c":[1450,2887.5,2545],"s":[18,37,1390],"m":"seam","g":"casing"},{"t":"box","c":[12.5,1450,2545],"s":[37,18,1390],"m":"seam","g":"casing"},{"t":"box","c":[2887.5,1450,2545],"s":[37,18,1390],"m":"seam","g":"casing"},{"t":"box","c":[2893.5,2070,2330],"s":[20,620,760],"m":"hatch","g":"casing"},{"t":"box","c":[1450,1450,2425],"s":[2560,2560,950],"m":"fill","g":"fill"},{"t":"box","c":[682,1450,2425],"s":[20,2560,950],"m":"fillrib","g":"fill"},{"t":"box","c":[1194,1450,2425],"s":[20,2560,950],"m":"fillrib","g":"fill"},{"t":"box","c":[1706,1450,2425],"s":[20,2560,950],"m":"fillrib","g":"fill"},{"t":"box","c":[2218,1450,2425],"s":[20,2560,950],"m":"fillrib","g":"fill"},{"t":"box","c":[170,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[596.7,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[1023.3,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[1450,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[1876.7,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[2303.3,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"box","c":[2730,1450,1895],"s":[80,2560,75],"m":"frame","g":"fill"},{"t":"cyl","a":[330,-230,440],"b":[330,-230,3070],"r":108,"m":"pipe","g":"water_sys"},{"t":"cyl","a":[330,-230,440],"b":[330,-860,440],"r":108,"m":"inlet","g":"water_sys"},{"t":"cyl","a":[330,-860,440],"b":[330,-886,440],"r":170,"m":"flange","g":"water_sys"},{"t":"cyl","a":[457.5,-858,492.8],"b":[457.5,-892,492.8],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[382.8,-858,567.5],"b":[382.8,-892,567.5],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[277.2,-858,567.5],"b":[277.2,-892,567.5],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[202.5,-858,492.8],"b":[202.5,-892,492.8],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[202.5,-858,387.2],"b":[202.5,-892,387.2],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[277.2,-858,312.5],"b":[277.2,-892,312.5],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[382.8,-858,312.5],"b":[382.8,-892,312.5],"r":11,"m":"bolt","g":"water_sys"},{"t":"cyl","a":[457.5,-858,387.2],"b":[457.5,-892,387.2],"r":11,"m":"bolt","g":"water_sys"},{"t":"box","c":[330,-230,240],"s":[220,220,200],"m":"band","g":"water_sys"},{"t":"cyl","a":[330,-230,3070],"b":[330,1450,3070],"r":108,"m":"pipe","g":"water_sys"},{"t":"cyl","a":[180,1450,3070],"b":[2550,1450,3070],"r":108,"m":"pipe","g":"water_sys"},{"t":"box","c":[330,1450,3240],"s":[70,70,210],"m":"band","g":"water_sys"},{"t":"box","c":[1450,1450,3240],"s":[70,70,210],"m":"band","g":"water_sys"},{"t":"box","c":[2380,1450,3240],"s":[70,70,210],"m":"band","g":"water_sys"},{"t":"cyl","a":[725,620,3070],"b":[725,2280,3070],"r":45,"m":"pipe","g":"water_sys"},{"t":"cyl","a":[725,725,3025],"b":[725,725,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[725,725,3060],"b":[725,725,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[725,1450,3025],"b":[725,1450,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[725,1450,3060],"b":[725,1450,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[725,2175,3025],"b":[725,2175,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[725,2175,3060],"b":[725,2175,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[1450,620,3070],"b":[1450,2280,3070],"r":45,"m":"pipe","g":"water_sys"},{"t":"cyl","a":[1450,725,3025],"b":[1450,725,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[1450,725,3060],"b":[1450,725,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[1450,1450,3025],"b":[1450,1450,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[1450,1450,3060],"b":[1450,1450,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[1450,2175,3025],"b":[1450,2175,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[1450,2175,3060],"b":[1450,2175,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[2175,620,3070],"b":[2175,2280,3070],"r":45,"m":"pipe","g":"water_sys"},{"t":"cyl","a":[2175,725,3025],"b":[2175,725,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[2175,725,3060],"b":[2175,725,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[2175,1450,3025],"b":[2175,1450,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[2175,1450,3060],"b":[2175,1450,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"cyl","a":[2175,2175,3025],"b":[2175,2175,3060],"r":32,"m":"pipe","g":"water_sys"},{"t":"cone","a":[2175,2175,3060],"b":[2175,2175,2990],"r1":48,"r2":86,"m":"nozzle","g":"water_sys"},{"t":"box","c":[1450,1450,3195],"s":[2560,2560,90],"m":"drift","g":"drift"},{"t":"box","c":[596.7,1450,3195],"s":[16,2560,90],"m":"driftrib","g":"drift"},{"t":"box","c":[1023.3,1450,3195],"s":[16,2560,90],"m":"driftrib","g":"drift"},{"t":"box","c":[1450,1450,3195],"s":[16,2560,90],"m":"driftrib","g":"drift"},{"t":"box","c":[1876.7,1450,3195],"s":[16,2560,90],"m":"driftrib","g":"drift"},{"t":"box","c":[2303.3,1450,3195],"s":[16,2560,90],"m":"driftrib","g":"drift"},{"t":"box","c":[1450,235,3260],"s":[2900,470,40],"m":"deck","g":"deck"},{"t":"box","c":[1450,2665,3260],"s":[2900,470,40],"m":"deck","g":"deck"},{"t":"box","c":[235,1450,3260],"s":[470,1960,40],"m":"deck","g":"deck"},{"t":"box","c":[2665,1450,3260],"s":[470,1960,40],"m":"deck","g":"deck"},{"t":"cyl","a":[1450,1450,3240],"b":[1450,1450,4100],"r":950,"m":"stack","g":"stack","open":1},{"t":"cyl","a":[1450,1450,4060],"b":[1450,1450,4100],"r":980,"m":"band","g":"stack","open":1},{"t":"cyl","a":[1450,1450,3240],"b":[1450,1450,3280],"r":980,"m":"band","g":"stack","open":1},{"t":"cyl","a":[1450,1450,3620],"b":[1450,1450,3800],"r":180,"m":"hub","g":"fan","rot":"fan"},{"t":"cyl","a":[1450,1450,3800],"b":[1450,1450,3860],"r":110,"m":"hub","g":"fan","rot":"fan"},{"t":"hexa","v":[[1620,1262.5,3604.1],[1620,1648.9,3792.6],[2330,1613.7,3734.5],[2330,1292.2,3660.2],[1620,1251.1,3627.4],[1620,1637.5,3815.9],[2330,1607.8,3759.8],[2330,1286.3,3685.5]],"m":"blade","g":"fan","rot":"fan"},{"t":"hexa","v":[[1637.5,1620,3604.1],[1251.1,1620,3792.6],[1286.3,2330,3734.5],[1607.8,2330,3660.2],[1648.9,1620,3627.4],[1262.5,1620,3815.9],[1292.2,2330,3759.8],[1613.7,2330,3685.5]],"m":"blade","g":"fan","rot":"fan"},{"t":"hexa","v":[[1280,1637.5,3604.1],[1280,1251.1,3792.6],[570,1286.3,3734.5],[570,1607.8,3660.2],[1280,1648.9,3627.4],[1280,1262.5,3815.9],[570,1292.2,3759.8],[570,1613.7,3685.5]],"m":"blade","g":"fan","rot":"fan"},{"t":"hexa","v":[[1262.5,1280,3604.1],[1648.9,1280,3792.6],[1613.7,570,3734.5],[1292.2,570,3660.2],[1251.1,1280,3627.4],[1637.5,1280,3815.9],[1607.8,570,3759.8],[1286.3,570,3685.5]],"m":"blade","g":"fan","rot":"fan"},{"t":"cyl","a":[1450,1450,3300],"b":[1450,1450,3570],"r":205,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3340],"b":[1450,1450,3354],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3371.7],"b":[1450,1450,3385.7],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3403.3],"b":[1450,1450,3417.3],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3435],"b":[1450,1450,3449],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3466.7],"b":[1450,1450,3480.7],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3498.3],"b":[1450,1450,3512.3],"r":222,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3530],"b":[1450,1450,3544],"r":222,"m":"motor","g":"drive"},{"t":"cone","a":[1450,1450,3570],"b":[1450,1450,3660],"r1":205,"r2":120,"m":"motor","g":"drive"},{"t":"cyl","a":[1450,1450,3660],"b":[1450,1450,3630],"r":60,"m":"shaft","g":"drive"},{"t":"cyl","a":[1450,1450,3230],"b":[1450,1450,3300],"r":240,"m":"motor","g":"drive"},{"t":"box","c":[1450,1450,3205],"s":[620,620,60],"m":"frame","g":"drive"},{"t":"box","c":[1450,1450,3175],"s":[1860,150,120],"m":"frame","g":"drive"},{"t":"box","c":[1450,1450,3175],"s":[150,1860,120],"m":"frame","g":"drive"},{"t":"box","c":[1970,1450,3420],"s":[240,200,300],"m":"motor","g":"drive"},{"t":"cyl","a":[25,730,400],"b":[-240,730,400],"r":108,"m":"pipe","g":"nozzles"},{"t":"cyl","a":[-240,730,400],"b":[-266,730,400],"r":170,"m":"flange","g":"nozzles"},{"t":"cyl","a":[860,1450,270],"b":[860,-300,270],"r":28,"m":"pipe","g":"nozzles"},{"t":"cyl","a":[860,-170,270],"b":[860,-230,270],"r":95,"m":"valve","g":"nozzles"},{"t":"box","c":[860,-200,400],"s":[70,70,190],"m":"valve","g":"nozzles"},{"t":"cyl","a":[860,-300,270],"b":[860,-326,270],"r":80,"m":"flange","g":"nozzles"},{"t":"cyl","a":[25,2070,550],"b":[-180,2070,550],"r":28,"m":"pipe","g":"nozzles"},{"t":"cyl","a":[-180,2070,550],"b":[-206,2070,550],"r":80,"m":"flange","g":"nozzles"},{"t":"cyl","a":[2875,830,580],"b":[3080,830,580],"r":20,"m":"pipe","g":"nozzles"},{"t":"cyl","a":[3080,830,580],"b":[3106,830,580],"r":64,"m":"flange","g":"nozzles"}]};


/* Промышленное оборудование и опоры. Оси сцены в метрах, Y направлена вверх. */
const TowerAssets = (() => {
  "use strict";

  const up = new THREE.Vector3(0, 1, 0);
  const identity = new THREE.Quaternion();
  const unitScale = new THREE.Vector3(1, 1, 1);
  const referenceSize = {
    axial: {w: AXIAL.meta.L / 1000, d: AXIAL.meta.W / 1000, h: AXIAL.meta.H / 1000},
    centrifugal: {w: 3.6, d: 2.4, h: 4.0}
  };
  function dimensions(type, size) {
    const reference = type === "axial" ? referenceSize.axial : referenceSize.centrifugal;
    const dimension = k => Number.isFinite(size?.[k]) && size[k] > 0 ? size[k] : reference[k];
    return {w: dimension("w"), d: dimension("d"), h: dimension("h")};
  }
  const axialColors = {
    frame: 0x455259, basin: 0x668083, casing: 0x80989b, band: 0x566d71,
    seam: 0x4f666b, louver: 0x547176, hatch: 0x657f82, void: 0x22363a,
    mesh: 0x728585, deck: 0xa7b5b5, stack: 0x80989b, hub: 0x56636a,
    blade: 0xc6cecd, motor: 0x405c69, shaft: 0x9ca9ac, pipe: 0xa5b1ae,
    inlet: 0x90a4a4, flange: 0x778c8b, bolt: 0x3b4e52, valve: 0x657d80,
    water: 0x639aa1, fill: 0x625f4f, fillrib: 0x687970, nozzle: 0x506461,
    drift: 0x3c5051, driftrib: 0x687a78
  };

  /* Сводим графику одного объекта в одну геометрию с цветами вершин. */
  function batch() {
    const positions = [], normals = [], colors = [];
    const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
    const matrix = new THREE.Matrix4(), normalMatrix = new THREE.Matrix3();
    const v = new THREE.Vector3(), n = new THREE.Vector3(), color = new THREE.Color();
    function put(geometry, position, rotation, scale, tint) {
      matrix.compose(position, rotation, scale);
      normalMatrix.getNormalMatrix(matrix);
      color.setHex(tint).convertSRGBToLinear();
      const pos = geometry.attributes.position, norm = geometry.attributes.normal;
      const index = geometry.index, count = index ? index.count : pos.count;
      for (let i = 0; i < count; i++) {
        const k = index ? index.getX(i) : i;
        v.fromBufferAttribute(pos, k).applyMatrix4(matrix);
        n.fromBufferAttribute(norm, k).applyNormalMatrix(normalMatrix);
        positions.push(v.x, v.y, v.z);
        normals.push(n.x, n.y, n.z);
        colors.push(color.r, color.g, color.b);
      }
    }
    function box(x, y, z, w, h, d, tint) {
      if (Math.min(w, h, d) <= 0) return;
      put(boxGeometry, new THREE.Vector3(x, y, z), identity, new THREE.Vector3(w, h, d), tint);
    }
    function segment(a, b, width, depth, tint) {
      const delta = b.clone().sub(a), height = delta.length();
      if (height <= 0) return;
      const orient = new THREE.Quaternion().setFromUnitVectors(up, delta.normalize());
      put(boxGeometry, a.clone().lerp(b, 0.5), orient, new THREE.Vector3(width, height, depth), tint);
    }
    function cylinder(a, b, rA, rB, open, tint) {
      const direction = b.clone().sub(a), height = direction.length();
      if (height <= 0) return;
      const sides = Math.max(rA, rB) > 0.4 ? 48 : 12;
      const geometry = new THREE.CylinderGeometry(rB, rA, height, sides, 1, open);
      const orient = new THREE.Quaternion().setFromUnitVectors(up, direction.normalize());
      put(geometry, a.clone().lerp(b, 0.5), orient, new THREE.Vector3(1, 1, 1), tint);
      geometry.dispose();
    }
    function deck(w, d, bottom, height, rx, rz, tint) {
      const outline = new THREE.Shape();
      outline.moveTo(-w / 2, -d / 2);
      outline.lineTo(-w / 2, d / 2);
      outline.lineTo(w / 2, d / 2);
      outline.lineTo(w / 2, -d / 2);
      outline.closePath();
      const hole = new THREE.Path();
      hole.absellipse(0, 0, rx, rz, 0, Math.PI * 2, false);
      outline.holes.push(hole);
      const geometry = new THREE.ExtrudeGeometry(outline, {
        depth: height, bevelEnabled: false, curveSegments: 24
      });
      geometry.rotateX(-Math.PI / 2);
      put(geometry, new THREE.Vector3(0, bottom, 0), identity, unitScale, tint);
      geometry.dispose();
    }
    function hexa(vertices, tint) {
      const center = new THREE.Vector3();
      vertices.forEach(p => center.add(p));
      center.divideScalar(8);
      const faceIndices = [[0,1,2,3], [4,5,6,7], [0,1,5,4], [1,2,6,5], [2,3,7,6], [3,0,4,7]];
      color.setHex(tint).convertSRGBToLinear();
      for (const face of faceIndices) {
        let [a, b, c, d] = face.map(i => vertices[i]);
        n.subVectors(b, a).cross(v.subVectors(c, a)).normalize();
        if (n.dot(v.subVectors(a, center)) < 0) {
          [b, d] = [d, b];
          n.negate();
        }
        for (const p of [a, b, c, a, c, d]) {
          positions.push(p.x, p.y, p.z);
          normals.push(n.x, n.y, n.z);
          colors.push(color.r, color.g, color.b);
        }
      }
    }
    function finish(group) {
      boxGeometry.dispose();
      if (!positions.length) return;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      geometry.computeBoundingSphere();
      const material = new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 0.77, metalness: 0.09, side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return {box, segment, cylinder, deck, hexa, finish};
  }

  function axial(group) {
    const body = batch(), stationary = batch(), rotor = batch(), fan = new THREE.Group();
    const assembly = new THREE.Group();
    const horizontalScale = Math.min(group.scale.x, group.scale.z);
    // Обечайка и колесо остаются круглыми даже на прямоугольном корпусе.
    assembly.scale.set(horizontalScale / group.scale.x, 1, horizontalScale / group.scale.z);
    const {L, W} = AXIAL.meta;
    const point = ([x, y, z]) => new THREE.Vector3((x - L / 2) / 1000, z / 1000, (W / 2 - y) / 1000);
    for (const p of AXIAL.prims) {
      // На плане с габаритами корпуса наружную трубную обвязку показывают отдельно.
      if (p.g === "nozzles" || p.g === "deck") continue;
      if (p.g === "water_sys" && (p.c?.[1] < 0 || p.a?.[1] < 0 || p.b?.[1] < 0)) continue;
      const roundPart = p.g === "stack" || p.g === "drive";
      const part = p.rot === "fan" ? rotor : roundPart ? stationary : body;
      const tint = axialColors[p.m] ?? axialColors.frame;
      if (p.t === "box") {
        // Отбортовки, опорные пластины и сетки входят в заданный наружный размер.
        const x0 = Math.max(0, p.c[0] - p.s[0] / 2), x1 = Math.min(L, p.c[0] + p.s[0] / 2);
        const y0 = Math.max(0, p.c[1] - p.s[1] / 2), y1 = Math.min(W, p.c[1] + p.s[1] / 2);
        const v = point([(x0 + x1) / 2, (y0 + y1) / 2, p.c[2]]);
        part.box(v.x, v.y, v.z, (x1 - x0) / 1000, p.s[2] / 1000, (y1 - y0) / 1000, tint);
      } else if (p.t === "cyl" || p.t === "cone") {
        part.cylinder(point(p.a), point(p.b), (p.r ?? p.r1) / 1000, (p.r ?? p.r2) / 1000, Boolean(p.open), tint);
      } else if (p.t === "hexa") {
        part.hexa(p.v.map(point), tint);
      }
    }
    const deckLevels = AXIAL.meta.levels.deck;
    body.deck(L / 1000, W / 1000, deckLevels[0] / 1000, (deckLevels[1] - deckLevels[0]) / 1000,
      0.95 * assembly.scale.x, 0.95 * assembly.scale.z, axialColors.deck);
    body.finish(group);
    stationary.finish(assembly);
    rotor.finish(fan);
    fan.name = "Верхнее осевое колесо";
    assembly.add(fan);
    group.add(assembly);
    group.userData.fan = fan;
  }

  function centrifugal(group) {
    const m = batch(), {w, d} = referenceSize.centrifugal;
    const wall = 0xb1bdc0, edge = 0x87989d, silver = 0xbfc9c9, slot = 0x3f5156;
    m.box(0, 0.095, 0, w, 0.19, d, 0x627579);
    // Воздух поступает только через продольную грань +Z.
    const intakeWidth = w - 0.24, intakeHeight = 1.70, intakeY = 1.12;
    const intakeZ = d / 2 - 0.036;
    const panel = 0.04, inset = 0.014, frontZ = (d - panel) / 2 - inset;
    const low = intakeY - intakeHeight / 2, high = intakeY + intakeHeight / 2;
    const bodyBottom = 0.19, bodyTop = 3.915;
    const jambWidth = (w - intakeWidth) / 2;
    m.box(0, (bodyBottom + bodyTop) / 2, -frontZ, w, bodyTop - bodyBottom, panel, wall);
    for (const side of [-1, 1]) {
      m.box(side * ((w - panel) / 2 - inset), (bodyBottom + bodyTop) / 2, 0, panel, bodyTop - bodyBottom, d, wall);
      m.box(side * (w - jambWidth) / 2, intakeY, frontZ, jambWidth, intakeHeight, panel, wall);
    }
    m.box(0, (bodyBottom + low) / 2, frontZ, w, low - bodyBottom, panel, wall);
    m.box(0, (high + bodyTop) / 2, frontZ, w, bodyTop - high, panel, wall);
    m.box(0, intakeY, intakeZ, intakeWidth, intakeHeight, 0.023, slot);
    for (let j = 0; j < 11; j++) {
      m.box(0, 0.36 + j * 0.15, intakeZ + 0.012, intakeWidth - 0.04, 0.046, 0.032, edge);
    }
    for (const side of [-1, 1]) {
      m.box(side * (intakeWidth / 2 + 0.02), intakeY, intakeZ, 0.04, intakeHeight + 0.08, 0.042, silver);
      m.box(0, intakeY + side * (intakeHeight / 2 + 0.02), intakeZ, intakeWidth, 0.04, 0.042, silver);
    }
    m.box(0, intakeY, intakeZ + 0.016, 0.045, intakeHeight, 0.040, edge);
    for (const z of [0.016 - d / 2, d / 2 - 0.016]) {
      m.box(0, 2.09, z, w, 0.065, 0.032, silver);
      m.box(0, 3.03, z, 0.028, 1.79, 0.025, edge);
    }
    for (const x of [0.012 - w / 2, w / 2 - 0.012]) {
      m.box(x, 2.07, 0, 0.024, 0.055, d, edge);
      m.box(x, 2.91, 0.08, 0.024, 1.66, 0.026, edge);
    }
    m.box(0, 3.949, 0, w - 0.08, 0.018, d - 0.08, 0x344547);
    for (const z of [-1.164, 1.164]) m.box(0, 3.955, z, w, 0.090, 0.072, silver);
    for (const x of [-1.764, 1.764]) m.box(x, 3.955, 0, 0.072, 0.090, d, silver);
    for (let i = -8; i <= 8; i++) m.box(i * 0.202, 3.966, 0, 0.046, 0.037, 2.23, 0x738186);
    m.box(0, 3.986, 0, 3.48, 0.022, 0.047, edge);
    m.finish(group);
  }

  function make(type, size) {
    const group = new THREE.Group();
    const reference = type === "axial" ? referenceSize.axial : referenceSize.centrifugal;
    const actual = dimensions(type, size);
    group.scale.set(actual.w / reference.w, actual.h / reference.h, actual.d / reference.d);
    group.name = "Градирня";
    group.userData.outletHeight = actual.h;
    if (type === "axial") {
      axial(group);
    } else {
      centrifugal(group);
    }
    return group;
  }

  function roofBuilding(m, h) {
    if (h <= 0) return;
    const length = 15, depth = 12, face = 0xc4c5be, recess = 0x859294;
    const fascia = Math.min(0.4, h * 0.13), base = Math.min(0.32, h * 0.1);
    m.box(0, (h - fascia) / 2, 0, length - 0.08, h - fascia, depth - 0.08, face);
    m.box(0, base / 2, 0, length, base, depth, 0x98a19d);
    const roofSkin = Math.min(0.04, fascia * 0.25), trim = 0.12;
    m.box(0, h - (fascia + roofSkin) / 2, 0, length, fascia - roofSkin, depth, 0xa3afb0);
    const surfaceY = h - roofSkin / 2;
    m.box(0, surfaceY, 0, length - 2 * trim, roofSkin, depth - 2 * trim, 0xbac4c1);
    for (const s of [-1, 1]) {
      m.box(0, surfaceY, s * (depth - trim) / 2, length, roofSkin, trim, 0x97a4a5);
      m.box(s * (length - trim) / 2, surfaceY, 0, trim, roofSkin, depth - 2 * trim, 0x97a4a5);
    }
    const floors = Math.max(1, Math.floor((h - 0.6) / 3.8));
    if (h > 2.5) {
      const story = (h - fascia - base) / floors;
      for (let level = 0; level < floors; level++) {
        const y = base + (level + 0.63) * story;
        const glassH = Math.min(1.4, story * 0.38);
        for (const side of [-1, 1]) {
          for (let col = -3; col <= 3; col++) {
            if (level === 0 && col === 2 && side === 1) continue;
            const cx = col * 1.92;
            m.box(cx, y, side * (depth / 2 - 0.025), 1.64, glassH + 0.11, 0.038, recess);
            m.box(cx, y, side * (depth / 2 - 0.002), 1.49, glassH, 0.018, 0x789197);
            m.box(cx, y, side * (depth / 2 + 0.009), 0.055, glassH, 0.018, 0xa4afac);
          }
          for (let col = -2; col <= 2; col++) {
            m.box(side * (length / 2 - 0.02), y, col * 1.99, 0.048, glassH + 0.08, 1.7, recess);
            m.box(side * (length / 2 + 0.004), y, col * 1.99, 0.018, glassH, 1.54, 0x789197);
          }
        }
      }
      const doorH = Math.min(3.25, h - fascia - 0.12);
      m.box(3.84, doorH / 2 + 0.06, depth / 2, 2.6, doorH, 0.07, 0x7e8d8d);
      for (let j = 1; j < 8; j++) m.box(3.84, 0.06 + doorH * j / 8, depth / 2 + 0.04, 2.52, 0.025, 0.014, 0x9aa6a4);
    }
  }

  function frame(m, height, baseY, w, d) {
    if (height <= 0) return;
    const steel = 0x606e76, web = 0x7b8a90;
    const x = w / 2 - 0.13, z = d / 2 - 0.13;
    const foot = Math.min(height * 0.15, 0.07), cap = Math.min(height * 0.18, 0.18);
    for (const xx of [-x, x]) {
      for (const zz of [-z, z]) {
        m.box(xx, baseY + foot / 2, zz, 0.44, foot, 0.44, web);
        m.box(xx, baseY + height / 2, zz - 0.075, 0.18, height, 0.04, steel);
        m.box(xx, baseY + height / 2, zz + 0.075, 0.18, height, 0.04, steel);
        m.box(xx, baseY + height / 2, zz, 0.042, height, 0.12, web);
      }
    }
    for (const zz of [-z, z]) m.box(0, baseY + height - cap / 2, zz, w, cap, 0.17, steel);
    for (const xx of [-x, 0, x]) m.box(xx, baseY + height - cap / 2, 0, 0.14, cap, d, steel);
    if (height < 0.45) return;
    const count = Math.ceil(height / 3.4);
    const start = baseY + foot, end = baseY + height - cap;
    const size = Math.min(0.09, height * 0.075);
    const v = (a, b, c) => new THREE.Vector3(a, b, c);
    for (let k = 0; k < count; k++) {
      const y0 = start + k * (end - start) / count;
      const y1 = start + (k + 1) * (end - start) / count;
      for (const s of [-1, 1]) {
        m.segment(v(-x, y0, s * z), v(x, y1, s * z), size, size, web);
        m.segment(v(x, y0, s * z), v(-x, y1, s * z), size, size, steel);
        m.segment(v(s * x, y0, -z), v(s * x, y1, z), size, size, web);
        m.segment(v(s * x, y0, z), v(s * x, y1, -z), size, size, steel);
        if (k) {
          m.box(0, y0, s * z, 2 * x, 0.13, 0.12, steel);
          m.box(s * x, y0, 0, 0.12, 0.13, 2 * z, steel);
        }
      }
    }
  }

  function support(mode, frameH, roofH, type, separateRoof=false, size, sharedSlab=false) {
    const group = new THREE.Group(), m = batch();
    const {w, d} = dimensions(type, size);
    const roof = mode === "roof" ? Math.max(0, roofH) : 0;
    const frameHeight = mode === "ground" ? 0 : Math.max(0, frameH);
    group.userData.mountHeight = roof + frameHeight;
    if (mode === "roof") {
      if (!separateRoof) roofBuilding(m, roof);
    } else if (!sharedSlab) {
      m.box(0, -0.12, 0, w + 2.0, 0.24, d + 1.9, 0xbcc2bd);
    }
    frame(m, frameHeight, roof, w, d);
    m.finish(group);
    if (mode !== "roof" && !sharedSlab && group.children.length) {
      group.children[0].material.polygonOffset = true;
      group.children[0].material.polygonOffsetFactor = -1;
      group.children[0].material.polygonOffsetUnits = -1;
    }
    return group;
  }
  return {make, support};
})();


/* Architectural site objects. Metres, Y up, long dimension along local X. */
const SiteAssets = (() => {
  const defaults = {
    building: [18, 9, 7], road: [52, 7, 0], path: [36, 2.5, 0],
    river: [62, 12, 0], pond: [25, 15, 0], power: [55, 6, 15], housing: [32, 19, 14]
  };
  const palette = new Map();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function dimensions(kind, length, width, height) {
    const fallback = defaults[kind];
    if (!fallback) throw new RangeError('Неизвестный объект площадки: ' + kind);
    return [length, width, height].map((value, index) =>
      typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fallback[index]);
  }
  function colorChannels(hex) {
    if (!palette.has(hex)) palette.set(hex, new THREE.Color(hex).convertSRGBToLinear());
    return palette.get(hex);
  }

  // Every batch becomes one draw call. Geometry and material belong to the returned group.
  class Batch {
    constructor() {
      this.positions = [];
      this.normals = [];
      this.colors = [];
    }
    triangle(a, b, c, tint) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const norm = Math.hypot(nx, ny, nz);
      if (norm < 1e-10) return;
      const col = colorChannels(tint);
      this.positions.push(...a, ...b, ...c);
      for (let i = 0; i < 3; i++) {
        this.normals.push(nx / norm, ny / norm, nz / norm);
        this.colors.push(col.r, col.g, col.b);
      }
    }
    quad(a, b, c, d, tint) {
      this.triangle(a, b, c, tint);
      this.triangle(a, c, d, tint);
    }
    tapered(x, y, z, width, height, depth, topWidth, topDepth, tint, topOffset = 0) {
      if (width <= 0 || height <= 0 || depth <= 0) return;
      const x0 = x - width / 2, x1 = x + width / 2;
      const z0 = z - depth / 2, z1 = z + depth / 2;
      const tx0 = x + topOffset - topWidth / 2, tx1 = tx0 + topWidth;
      const tz0 = z - topDepth / 2, tz1 = z + topDepth / 2, ty = y + height;
      const a = [x0,y,z0], b = [x1,y,z0], c = [x1,y,z1], d = [x0,y,z1];
      const e = [tx0,ty,tz0], f = [tx1,ty,tz0], g = [tx1,ty,tz1], h = [tx0,ty,tz1];
      this.quad(a,b,c,d,tint); this.quad(e,h,g,f,tint);
      this.quad(a,e,f,b,tint); this.quad(d,c,g,h,tint);
      this.quad(a,d,h,e,tint); this.quad(b,f,g,c,tint);
    }
    box(x, y, z, width, height, depth, tint) {
      this.tapered(x, y, z, width, height, depth, width, depth, tint);
    }
    tube(a, b, radius, tint, sides = 5, endRadius = radius, capped = false) {
      const axis = new THREE.Vector3(b[0]-a[0], b[1]-a[1], b[2]-a[2]);
      if (axis.lengthSq() < 1e-12) return;
      axis.normalize();
      const ref = Math.abs(axis.y) > 0.9 ? new THREE.Vector3(1,0,0) : new THREE.Vector3(0,1,0);
      const u = ref.cross(axis).normalize(), v = axis.clone().cross(u);
      const start = [], end = [];
      for (let i = 0; i < sides; i++) {
        const theta = 2*Math.PI*i/sides, cs = Math.cos(theta), sn = Math.sin(theta);
        const dx = u.x*cs+v.x*sn, dy = u.y*cs+v.y*sn, dz = u.z*cs+v.z*sn;
        start.push([a[0]+radius*dx,a[1]+radius*dy,a[2]+radius*dz]);
        end.push([b[0]+endRadius*dx,b[1]+endRadius*dy,b[2]+endRadius*dz]);
      }
      for (let i = 0; i < sides; i++) {
        const j = (i+1)%sides;
        this.quad(start[i],start[j],end[j],end[i],tint);
        if (capped) {
          this.triangle(a,start[j],start[i],tint);
          this.triangle(b,end[i],end[j],tint);
        }
      }
    }
    finish(group, name, roughness, castShadow) {
      if (!this.positions.length) return;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      const material = new THREE.MeshStandardMaterial({vertexColors:true, roughness, metalness:0});
      const mesh = new THREE.Mesh(geo, material);
      mesh.name = name;
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }

  function blocks(kind, length, width, height) {
    const [l,w,h] = dimensions(kind, length, width, height);
    if (kind === 'building') return [{x:0,z:0,w:l,d:w,h}];
    if (kind === 'housing') return [
      {x:-.255*l,z:-.235*w,w:.38*l,d:.34*w,h:.82*h},
      {x:.245*l,z:-.235*w,w:.36*l,d:.34*w,h},
      {x:-.14*l,z:.25*w,w:.47*l,d:.32*w,h:.70*h}
    ];
    return [];
  }

  function industrial({solid:b}, l, w, h) {
    const plinth = Math.min(.44,h*.075), cap = Math.min(.18,h*.025);
    const inset = Math.min(.22, l*.025, w*.034, h*.033);
    b.box(0,0,0,l,h-cap,w,0xd9dedc);
    b.box(0,0,0,l+.015,plinth,w+.015,0x899794);
    // Parapet encloses the roof below the nominal building height.
    b.box(0,h-cap-.011,0,l-.03,.038,w-.03,0x99a7a8);
    for (const sign of [-1,1]) {
      b.box(0,h-cap,sign*(w-inset)/2,l,cap,inset,0xb5c1be);
      b.box(sign*(l-inset)/2,h-cap,0,inset,cap,Math.max(.02,w-2*inset),0xb5c1be);
    }
    const windowY = h*.48, windowH = Math.min(1.4,h*.21);
    const bays = clamp(Math.round(l/2.5),3,34);
    const windowL = .83*l;
    for (const side of [-1,1]) {
      const z = side*(w/2+.01);
      b.box(0,windowY,z,windowL,windowH,.045,0x6b858c);
      b.box(0,windowY-.065,z,windowL+.12,.07,.085,0x9fadae);
      for (let i=0; i<=bays; i++) {
        const x = windowL*(i/bays-.5);
        b.box(x,windowY,z+side*.018,.075,windowH,.07,0xd1d8d4);
      }
      for (let i=0; i<=bays; i++) {
        const x = .93*l*(i/bays-.5);
        b.box(x,plinth,z,.037,Math.max(.01,windowY-plinth-.08),.045,0xc2cbc8);
        b.box(x,windowY+windowH,z,.037,Math.max(.01,h-cap-windowY-windowH-.04),.045,0xc2cbc8);
      }
    }
    const gateW = Math.min(4.1,.53*w), gateH = Math.min(3.85,h*.64);
    const doorW = Math.min(.94,w*.12), doorH = Math.min(2.05,h*.42);
    for (const side of [-1,1]) {
      const x = side*(l/2+.018);
      b.box(x,.045,0,.055,gateH,gateW,0x657674);
      for (let j=1; j<7; j++) b.box(x+side*.029,j*gateH/7,0,.02,.027,gateW*.98,0x95a5a2);
      b.box(x,gateH+.05,0,.14,.105,gateW+.24,0x566b69);
      b.box(x,.04,.36*w,.066,doorH,doorW,0x677d78);
    }
    if (l > 7 && w > 3 && h > 3) {
      const roofBottom = h-cap+.035;
      for (const sign of [-1,1]) {
        b.box(sign*l*.22,roofBottom,0,l*.15,cap*.39,w*.16,0x708585);
        b.box(sign*l*.22,roofBottom+cap*.39,0,l*.13,cap*.22,w*.14,0xb2cacc);
      }
    }
  }

  function car(b, x, z, direction, scale, color, level) {
    const part = (lx,y,lz,l,h,w,tint) =>
      b.box(x+direction*lx*scale,level+y*scale,z+direction*lz*scale,l*scale,h*scale,w*scale,tint);
    part(0,.29,0,4.15,.54,1.69,color);
    b.tapered(x-direction*.06*scale,level+.82*scale,z,2.57*scale,.53*scale,
      1.53*scale,1.80*scale,1.34*scale,0x475b63,-.10*direction*scale);
    part(-.15,1.345,0,1.85,.08,1.36,color);
    part(-.17,.83,0,.12,.51,1.55,color);
    part(2.07,.46,0,.07,.12,1.46,0xd1d9d6);
    part(-2.06,.49,0,.07,.10,1.48,0xbc6d50);
    for (const axle of [-1.27,1.26]) for (const side of [-1,1]) {
      const xx=x+direction*axle*scale, zz=z+side*.85*scale, yy=level+.32*scale;
      b.tube([xx,yy,zz-side*.12*scale],[xx,yy,zz+side*.035*scale],.30*scale,0x414b50,8,.30*scale,true);
    }
  }

  function road({ground:b,solid}, l, w) {
    const curb = Math.min(.15,w*.025), level = .085;
    b.box(0,0,0,l,level,w,0x738083);
    for (const s of [-1,1]) {
      b.box(0,level,s*(w*.5-curb*.5),l,.045,curb,0xbdc6c1);
      b.box(0,level+.002,s*(w*.5-curb-w*.042),l,.009,Math.min(.1,w*.021),0xe8e9d8);
    }
    const n = Math.max(1,Math.ceil(l/5.7)), pitch = l/n;
    for(let i=0;i<n;i++)
      b.box(-l/2+(i+.5)*pitch,level+.002,0,pitch*.47,.011,Math.min(.13,w*.025),0xeeecdb);
    if(l>9 && w>2.6){
      const scale=Math.min(1,w/5.8);
      car(solid,-l*.22,-w*.245,1,scale,0xa5644a,level);
      if(l>18) car(solid,l*.18,w*.245,-1,scale,0xd5d6c8,level);
    }
  }

  function path({ground:b}, l, w) {
    const border = Math.min(.09,w*.047);
    b.box(0,0,0,l,.075,w,0xd8d0b8);
    for(const s of [-1,1]) b.box(0,.072,s*(w-border)/2,l,.028,border,0xabb2a4);
    const count=clamp(Math.round(l/1.45),2,90);
    for(let i=1;i<count;i++)
      b.box(l*(i/count-.5),.0755,0,.022,.007,w-2*border,0xb7b59f);
    if(w>1.4) b.box(0,.075,0,l,.007,.019,0xbfc0a9);
  }

  function ripple(water, x, z, length, breadth, tint) {
    const y = .089, p = (dx,dz)=>[x+dx,y,z+dz];
    water.triangle(p(-length/2,0),p(-length*.12,breadth),p(length*.11,-breadth*.18),tint);
    water.triangle(p(-length*.12,breadth),p(length/2,-breadth*.27),p(length*.11,-breadth*.18),tint);
  }
  function river({water,ground}, l, w) {
    const count = clamp(Math.ceil(l/2.1),18,60);
    const widths = [-1,-.93,-.85,-.73,.73,.85,.93,1];
    const colors = [0x98aa84,0xc3bea3,0x95b9ad,0x74a6a4,0x95b9ad,0xc3bea3,0x98aa84];
    function cross(i, r) {
      const t=i/count, x=l*(t-.5);
      const bend=w*(.04*Math.sin(t*2*Math.PI-.8)+.014*Math.sin(t*5*Math.PI));
      const half=w*(.43+.025*Math.sin(t*2.5*Math.PI+.7));
      const y=Math.abs(r)>.995?0:(Math.abs(r)>.90?.10:.079);
      return [x,y,bend+half*r];
    }
    for(let i=0;i<count;i++) for(let j=0;j<widths.length-1;j++){
      const a=widths[j], b=widths[j+1];
      const batch=j===0 || j===widths.length-2 ? ground : water;
      batch.quad(cross(i,a),cross(i,b),cross(i+1,b),cross(i+1,a),colors[j]);
    }
    const cuts=clamp(Math.floor(l/3.5),5,22);
    for(let i=0;i<cuts;i++){
      const t=(i+.49)/cuts, z=w*(.22*Math.sin(i*2.34)+.065*Math.cos(i*1.63));
      ripple(water,l*(t-.5),z,Math.min(l*.075,1.1+(i%4)*.45),Math.min(.07,w*.007),0xa2c4bc);
    }
  }
  function pond({water,ground}, l, w) {
    const count=64, rings=[.88,.945,.976,1];
    function edge(i,r) {
      const angle=2*Math.PI*i/count;
      const radius=.92+.063*Math.sin(3*angle-.4)+.036*Math.cos(5*angle+.6)+.011*Math.sin(8*angle);
      const y = r>.99?0:(r>.96?.085:.079);
      return [.5*l*r*radius*Math.cos(angle),y,.5*w*r*radius*Math.sin(angle)];
    }
    const cols=[0x76a6a1,0x94a995,0x849977];
    for(let i=0;i<count;i++){
      const j=(i+1)%count;
      water.triangle([0,.079,0],edge(j,rings[0]),edge(i,rings[0]),0x6b9c9b);
      for(let k=0;k<3;k++){
        const batch=k===2?ground:water;
        batch.quad(edge(i,rings[k]),edge(j,rings[k]),edge(j,rings[k+1]),edge(i,rings[k+1]),cols[k]);
      }
    }
    for(let i=0;i<10;i++){
      const angle=i*2.4, radius=.2+.48*((i*7)%11)/11;
      ripple(water,.5*l*radius*Math.cos(angle),.5*w*radius*Math.sin(angle),
        Math.min(l*.105,1.1+.36*(i%3)),Math.min(.066,w*.008),0xadcac3);
    }
  }

  function pylon(b, x, w, h) {
    const sx=Math.min(h*.102,w*.28), sz=Math.min(h*.11,w*.24);
    const legRadius=clamp(h*.0058,.044,.18), braceRadius=legRadius*.53;
    const heights=[.035,.27,.48,.66,.83,.94];
    const widths=[1,.76,.51,.32,.23,.13];
    function corners(index){
      const ex=sx*widths[index], ez=sz*widths[index], y=h*heights[index];
      return [[x-ex,y,-ez],[x+ex,y,-ez],[x+ex,y,ez],[x-ex,y,ez]];
    }
    const pads=corners(0);
    for(const corner of pads)
      b.tapered(corner[0],0,corner[2],legRadius*5,h*.035,legRadius*5,legRadius*4,legRadius*4,0xa8ada4);
    for(let j=0;j<heights.length-1;j++){
      const a=corners(j), c=corners(j+1);
      for(let k=0;k<4;k++){
        const n=(k+1)%4;
        b.tube(a[k],c[k],legRadius*(1-j*.08),0x637773,5);
        b.tube(a[k],c[n],braceRadius,0x7f908a,4);
        b.tube(a[n],c[k],braceRadius,0x7f908a,4);
        b.tube(c[k],c[n],braceRadius*1.14,0x6c817a,4);
      }
    }
    const top=[x,h,0];
    for(const corner of corners(heights.length-1)) b.tube(corner,top,braceRadius,0x627771,4);
    for(const [level,spread] of [[.65,.48],[.765,.40],[.88,.32]]){
      for(const sign of [-1,1]){
        const inner=sign*sz*.24, outer=sign*w*spread, half=sx*.22;
        for(const along of [-1,1]){
          b.tube([x+along*half,h*level,inner],[x,h*level,outer],legRadius*.78,0x637b72,5);
          b.tube([x+along*half,h*(level+.065),inner],[x,h*level,outer],braceRadius*.95,0x6d8377,4);
        }
        b.tube([x,h*level,outer],[x,h*(level-.041),outer],legRadius*.45,0x69736e,5);
        for(let disk=1;disk<=3;disk++){
          const y=h*(level-disk*.0095);
          b.tube([x,y,outer],[x,y+Math.min(.043,h*.004),outer],legRadius*1.22,0x587567,7,legRadius*.92,true);
        }
      }
    }
  }

  function power({solid:b}, l, w, h){
    const count=l>78?3:2;
    const end=Math.max(l*.15,l*.5-Math.min(h*.102,w*.28)-.32);
    const supports=Array.from({length:count},(_,i)=>-end+2*end*i/(count-1));
    supports.forEach(x=>pylon(b,x,w,h));
    const conductors=[[0,.99]];
    for(const [z,y] of [[.48,.609],[.4,.724],[.32,.839]]) conductors.push([z,y],[-z,y]);
    for(let k=1;k<supports.length;k++){
      const a=supports[k-1], span=supports[k]-a;
      for(const [z,y] of conductors){
        const sag=Math.min(span*.036,h*(z===0?.068:.10));
        const cable=t=>[a+span*t,h*y-4*sag*t*(1-t),w*z];
        for(let j=0;j<12;j++) b.tube(cable(j/12),cable((j+1)/12),clamp(h*.0031,.032,.073),0x536962,4);
      }
    }
  }

  function tree(b, x, z, size, tint) {
    const trunk=size*.082;
    b.tube([x,.065,z],[x,size*.57,z],trunk,0x877762,6,trunk*.72,true);
    const low=[x,size*.37,z], mid=[x+.035*size,size*.63,z], crown=[x-.02*size,size*.88,z];
    b.tube(low,mid,size*.19,tint,8,size*.31,true);
    b.tube(mid,crown,size*.31,tint,8,size*.235);
    b.tube(crown,[x+.013*size,size,z],size*.235,tint,8,size*.064,true);
  }

  function apartment(b, block, index) {
    const {x,z,w:l,d:w,h}=block;
    const body=[0xe2dccb,0xd5d5c7,0xded1bd][index];
    const accent=[0xb88666,0x829994,0xb29978][index];
    const parapet=Math.min(.15,h*.026), plinth=Math.min(.45,h*.08);
    b.box(x,0,z,l,h-parapet,w,body);
    b.box(x,0,z,l+.012,plinth,w+.012,0xa8ab9e);
    b.box(x,h-parapet,z,l,parapet,w,0xc7cabe);
    b.box(x,h-.05,z,l*.94,.044,w*.90,0xa9afa4);
    const floors=clamp(Math.round(h/3),1,12), floorH=(h-plinth-parapet)/floors;
    const windows=(sideLength,flank,sign)=>{
      const cols=clamp(Math.round(sideLength/2.75),2,14), pitch=sideLength/cols;
      const windowW=clamp(.5*pitch,.21,1.5), windowH=Math.min(floorH*.49,1.6);
      for(let i=0;i<cols;i++){
        const d=pitch*(i+.5-cols/2);
        for(let f=0;f<floors;f++){
          const y=plinth+(f+.26)*floorH;
          const wx=x+(flank?sign*(l/2+.006):d);
          const wz=z+(flank?d:sign*(w/2+.006));
          b.box(wx,y,wz,flank?.034:windowW,windowH,flank?windowW:.034,0x718488);
          if(!flank && f>0 && i%3===1)
            b.box(wx,y-.06,wz+sign*.055,windowW+.24,.095,.15,accent);
        }
      }
    };
    for(const sign of [-1,1]){
      windows(l,false,sign);
      windows(w,true,sign);
      b.box(x-l*.21,plinth,z+sign*(w*.5+.008),
        Math.min(.16,l*.018),Math.max(.03,h-plinth-parapet-.10),.036,accent);
    }
    const doorWidth=Math.min(.92,l*.18), doorH=Math.min(2.04,floorH*.79);
    b.box(x,.065,z+w*.5+.02,doorWidth,doorH,.056,0x727c73);
    b.box(x,doorH+.066,z+w*.5+.055,doorWidth*1.32,.105,.2,accent);
  }

  function housing({ground,solid}, l, w, h){
    ground.box(0,0,0,l,.044,w,0xb6c3a4);
    const pave=0xd7cfb7;
    ground.box(0,.044,0,l*.95,.018,Math.min(1.1,w*.083),pave);
    ground.box(l*.16,.044,.235*w,Math.min(.96,l*.045),.018,w*.49,pave);
    const houses=blocks('housing',l,w,h);
    houses.forEach((block,i)=>apartment(solid,block,i));
    const spots=[[-.42,.19,.94],[.30,.22,1.10],[.39,.36,.81],[.06,.38,.77],[-.43,-.01,.76]];
    const leaves=[0x829d78,0x779789,0x9bae80,0x93a67c,0x839c81];
    spots.forEach(([xx,zz,mul],i)=>{
      const tall=Math.min(3.3*mul,w*.18,l*.115,h*.36);
      tree(solid,l*xx,w*zz,tall,leaves[i]);
    });
  }

  const builders={building:industrial,road,path,river,pond,power,housing};
  function make(kind,length,width,height){
    const dims=dimensions(kind,length,width,height);
    const group=new THREE.Group();
    group.name=kind;
    const batches={ground:new Batch(),solid:new Batch(),water:new Batch()};
    builders[kind](batches,...dims);
    batches.ground.finish(group,'Основание',.94,false);
    batches.solid.finish(group,'Сооружения',.81,true);
    batches.water.finish(group,'Водная поверхность',.38,false);
    return group;
  }
  return {make,blocks};
})();


const LayoutModel = (() => {
  const rad = Math.PI / 180;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const normalize = a => ((a % 360) + 360) % 360;
  const directions = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
  const sector = a => directions[Math.round(normalize(a) / 45) % 8];
  const types = {
    axial: {name:'Осевая',w:2.9,d:2.9,h:4.1,vx:9.5,inletH:1,inletY:1.35,inletW:2.5},
    centrifugal: {name:'Центробежная',w:3.6,d:2.4,h:4,vx:3.5,inletH:1.70,inletY:1.12,inletW:3.36}
  };
  const kinds = {
    building: {name:'Здание', dims:[18,9,7], icon:'building'},
    road: {name:'Двухполосная дорога', dims:[52,7,0], icon:'road'},
    path: {name:'Пешеходная дорожка', dims:[36,2.5,0], icon:'path'},
    river: {name:'Река', dims:[62,12,0], icon:'water'},
    pond: {name:'Водоём', dims:[25,15,0], icon:'water'},
    power: {name:'Линия электропередачи', dims:[55,6,15], icon:'power'},
    housing: {name:'Жилой квартал', dims:[32,19,14], icon:'housing'}
  };
  function object(id, kind, x, z, angle=0, overrides={}) {
    const [l,w,h]=kinds[kind].dims;
    return {id,kind,x,z,angle,l,w,h,roadUse:'plant',wallGrade:'F25',...overrides};
  }
  const mmNumber=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0});
  const mm=value=>mmNumber.format(Math.round(value*1000));
  const nominal=type=>({w:types[type].w,d:types[type].d,h:types[type].h});
  const size=t=>t.sizes?.[t.type]||nominal(t.type);
  const inletHeight=t=>types[t.type].inletH*size(t).h/types[t.type].h;
  function jetScale(t){
    const g=size(t),ref=types[t.type];
    if(t.type==='axial')return Math.min(g.w,g.d)/ref.w;
    const w=g.w*.96,d=g.d*.94;
    return (w*d/(w+d))/(ref.w*.96*ref.d*.94/(ref.w*.96+ref.d*.94));
  }
  function pad(id,x=0,z=0,l=12,w=8,angle=0){return {id,x,z,l,w,angle,h:0};}
  function tower(id,type='centrifugal',tx=0,tz=0){
    return {id,type,mount:'ground',frameH:2,roofH:9,hostId:null,tx,tz,towerAngle:180,
      flow:150,delta:8,exit:{axial:9.5,centrifugal:3.5},intensityMode:'auto',manualIntensity:70,
      rated:150,row:1,category:'single',exhaustT:30,padId:null,
      sizes:{centrifugal:nominal('centrifugal'),axial:nominal('axial')},
      service:{front:2,right:.8,back:.8,left:.8},
      intake:{centrifugal:{mode:'reference',wall:2.1,pair:4.3},axial:{mode:'reference',wall:.9,pair:1.8}}};
  }
  function initial(){
    const t=tower(1);t.padId=1;
    return {version:3,towers:[t],activeId:1,nextTowerId:2,pads:[pad(1,0,1.5,9,7.8)],nextPadId:2,
      mistStyle:'visual',wind:4,bearing:180,windMode:'manual',rose:[10,7,8,9,12,18,22,10,4],airT:5,rh:80,cold:false,
      objects:[object(1,'building',-2,-7.6,0,{l:16,w:10,h:12}),
        object(2,'road',13,0,90),object(3,'pond',-20,14,0)],nextId:4};
  }
  function fittingSite(){
    const site=initial();site.objects=[];site.nextId=1;site.pads=[pad(1,0,0,12,8)];site.towers[0].towerAngle=0;
    return site;
  }
  const active=s=>s.towers.find(t=>t.id===s.activeId)||s.towers[0];
  function base(s){ return (s.mount==='roof'?s.roofH:0)+(s.mount==='ground'?0:s.frameH); }
  function outlet(s){return base(s)+size(s).h;}
  function operating(s) {
    const load=s.flow*s.delta;
    const intensity=load<=0?0:s.intensityMode==='auto'?clamp(Math.round(100*load/2000),30,100):s.manualIntensity;
    return {heat:1.163*load,evap:load/700,intensity};
  }
  function wind(s,slot) {
    const calm=s.windMode==='rose'&&slot===8;
    const bearing=s.windMode==='rose'&&slot>=0&&slot<8?slot*45:s.bearing;
    const a=bearing*rad, speed=calm?0:s.wind;
    return {bearing,speed,x:-Math.sin(a),z:Math.cos(a),to:sector(bearing+180),from:sector(bearing)};
  }
  function roseSlot(weights,phase){
    const sum=weights.reduce((a,b)=>a+b,0);
    if(sum<=0)return 8;
    let value=((phase%1)+1)%1*sum;
    for(let i=0;i<weights.length;i++){if(value<weights[i])return i;value-=weights[i];}
    return weights.findLastIndex?weights.findLastIndex(x=>x>0):8;
  }
  function bearingOf(x,z){return normalize(Math.atan2(x,-z)/rad);}
  function xy(distance,bearing){return {x:distance*Math.sin(bearing*rad),z:-distance*Math.cos(bearing*rad)};}
  // Object orientation is clockwise on the map. Three's positive Y angle has the opposite sign.
  function point(x,z,angle){const a=angle*rad;return {x:x*Math.cos(a)-z*Math.sin(a),z:x*Math.sin(a)+z*Math.cos(a)};}
  function box(x,z,w,d,h,angle,id){const a=angle*rad;return {x,z,w,d,h,angle,id,c:Math.cos(a),s:Math.sin(a)};}
  function obstacles(s){
    const blocks=[];
    for(const o of s.objects){
      for(const v of SiteAssets.blocks(o.kind,o.l,o.w,o.h)){
        const pos=point(v.x,v.z,o.angle);
        blocks.push(box(o.x+pos.x,o.z+pos.z,v.w,v.d,v.h,o.angle,o.id));
      }
    }
    for(const t of s.towers||[]){
      const m=size(t),b=box(t.tx,t.tz,m.w,m.d,outlet(t),t.towerAngle,'t'+t.id);
      b.y0=base(t);blocks.push(b);
    }
    return blocks;
  }
  function local(p,b){const x=p.x-b.x,z=p.z-b.z;return {x:b.c*x+b.s*z,z:-b.s*x+b.c*z};}
  function distanceToRect(a,b){
    function corners(o){return [[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>{
      const v=point(i*o.w/2,j*o.d/2,o.angle);return {x:o.x+v.x,z:o.z+v.z};});}
    const ca=corners(a),cb=corners(b);
    const separated=[a,b].some(r=>[0,1].some(k=>{
      const comp=v=>k===0?local(v,r).x:local(v,r).z;
      const p=ca.map(comp),q=cb.map(comp);
      return Math.max(...p)<Math.min(...q)||Math.max(...q)<Math.min(...p);
    }));
    if(!separated)return 0;
    function d(v,r){const p=local(v,r);return Math.hypot(Math.max(0,Math.abs(p.x)-r.w/2),Math.max(0,Math.abs(p.z)-r.d/2));}
    return Math.min(...ca.map(p=>d(p,b)),...cb.map(p=>d(p,a)));
  }
  function clearance(s,o){
    const t=size(s);
    return distanceToRect(box(s.tx,s.tz,t.w,t.d,t.h,s.towerAngle,0),box(o.x,o.z,o.l,o.w,o.h,o.angle,o.id));
  }
  // Smooth, bounded illustrative velocity perturbations around oriented buildings.
  function wallField(p,wind,blocks){
    let fx=0,fz=0,fy=0,wake=0;
    if(wind.speed<=0.01)return {fx,fz,fy,wake};
    for(const b of blocks){
      if(p.y<(b.y0||0)-.2)continue;
      const l=local(p,b), dx=p.x-b.x,dz=p.z-b.z;
      const nx=wind.x*b.c+wind.z*b.s, nz=-wind.x*b.s+wind.z*b.c;
      const ax=Math.abs(nx)*b.w/2+Math.abs(nz)*b.d/2;
      const cross=Math.abs(nz)*b.w/2+Math.abs(nx)*b.d/2;
      const along=dx*wind.x+dz*wind.z, side=-dx*wind.z+dz*wind.x;
      const above=Math.max(0,p.y-b.h), vertical=Math.exp(-above/Math.max(1,b.h*.29));
      const reach=Math.max(2,Math.min(18,b.h*.9));
      const front=along+ax;
      if(front>=-reach&&front<=ax*.65&&Math.abs(side)<cross+3){
        const shape=(1-clamp(-front/reach,0,1))*clamp(1-(Math.abs(side)-cross*.55)/(cross*.45+3),0,1)*vertical;
        const flank=clamp(side/Math.max(cross*.55,1),-1,1);
        fx+=wind.speed*shape*(-.62*wind.x-.76*flank*wind.z);
        fz+=wind.speed*shape*(-.62*wind.z+.76*flank*wind.x);
        fy+=wind.speed*shape*(.72-.22*Math.abs(flank));
      }
      // Roof regions and the wake are distinct from the windward facade.
      const behind=along-ax;
      if(behind>=0 && behind<reach*3.4 && Math.abs(side)<cross+behind*.15+1){
        const strength=Math.exp(-behind/(reach*1.4))*vertical*clamp(1-Math.abs(side)/(cross+behind*.15+1),0,1);
        const leeCore=clamp(1-behind/(.9*reach),0,1)*clamp(1-p.y/(b.h+.01),0,1);
        const slow=(.63+.85*leeCore)*strength;
        fx-=wind.speed*wind.x*slow; fz-=wind.speed*wind.z*slow;
        fy-=wind.speed*(.28+.14*leeCore)*strength; wake=Math.max(wake,strength);
      } else if(Math.abs(l.x)<b.w/2 && Math.abs(l.z)<b.d/2 && p.y>=b.h){
        const roofWake=vertical*clamp((along+ax)/(2*ax+.01),0,1);
        fy-=wind.speed*.16*roofWake;wake=Math.max(wake,roofWake*.55);
      }
    }
    return {fx,fz,fy,wake};
  }
  function keepOutside(p,prev,b){
    const q=local(p,b), pad=.12;
    if(p.y>=b.h+pad || p.y<(b.y0||0)-pad || Math.abs(q.x)>=b.w/2+pad || Math.abs(q.z)>=b.d/2+pad)return;
    const last=local(prev,b);
    if(prev.y>=b.h+pad || b.h+pad-p.y<.45){p.y=b.h+pad;return;}
    const dx=b.w/2+pad-Math.abs(q.x), dz=b.d/2+pad-Math.abs(q.z);
    if(dx<dz){q.x=(Math.sign(last.x)||Math.sign(q.x)||1)*(b.w/2+pad);}
    else{q.z=(Math.sign(last.z)||Math.sign(q.z)||1)*(b.d/2+pad);}
    p.x=b.x+q.x*b.c-q.z*b.s;p.z=b.z+q.x*b.s+q.z*b.c;
  }
  function simulate(s,windInfo,blocks) {
    const op=operating(s), jet=s.exit[s.type], n=17, dt=.16;
    // Residence time is a visualization parameter, not a visibility forecast.
    const strength=op.intensity/100,energy=Math.sqrt(op.evap/(op.evap+2.3)||0);
    const life=9.5+6.8*energy, nStep=Math.ceil(life/dt)+1;
    const lanes=[],t=size(s),ref=types[s.type],h=outlet(s),jetFactor=jetScale(s);
    const affected=new Set();
    const obstructed=blocks.some(b=>{
      const q=local({x:s.tx,z:s.tz},b);
      return h+.07<b.h && h+.07>(b.y0||0) && Math.abs(q.x)<b.w/2 && Math.abs(q.z)<b.d/2;
    });
    for(let lane=0;lane<n;lane++){
      const phi=lane*2.399963, rr=lane===0?0:Math.sqrt(lane/(n-1));
      const rx=s.type==='axial'?.76*jetFactor:1.54*t.w/ref.w,rz=s.type==='axial'?.76*jetFactor:.96*t.d/ref.d;
      const offset=point(Math.cos(phi)*rr*rx,Math.sin(phi)*rr*rz,s.towerAngle);
      let p={x:s.tx+offset.x,y:h+.07,z:s.tz+offset.z};
      const a=[p];
      for(let j=1;j<=nStep;j++){
        const age=(j-.5)*dt;
        const entrain=1-Math.exp(-age/(.62+.19*jet));
        const field=wallField(p,windInfo,blocks);
        const turb=(1-Math.exp(-age*.6))*(.13+.05*windInfo.speed+field.wake*.75);
        const fanRise=jet/(1+age*(1.15+.19*windInfo.speed)/jetFactor)**1.36;
        const buoyancy=(.15+.39*energy)*Math.exp(-age/6);
        const vx=entrain*(windInfo.speed*windInfo.x+field.fx)+turb*(Math.sin(phi+age*1.4)+.45*Math.sin(age*.79+lane*.73));
        const vz=entrain*(windInfo.speed*windInfo.z+field.fz)+turb*(Math.cos(phi+age*1.22)+.45*Math.sin(age*.88+lane*.51));
        const vy=fanRise+buoyancy+entrain*field.fy+.40*turb*Math.sin(phi+.8*age);
        const next={x:p.x+dt*vx,y:Math.max(.24,p.y+dt*vy),z:p.z+dt*vz};
        for(const b of blocks){
          const bx=next.x,bz=next.z,by=next.y;
          keepOutside(next,p,b);
          if(next.x!==bx||next.z!==bz||next.y!==by)affected.add(b.id);
        }
        p=next;a.push(p);
      }
      lanes.push(a);
    }
    return {lanes,life,dt,strength:obstructed?0:strength,energy,op,affected,obstructed};
  }
  return {rad,clamp,normalize,directions,sector,types,kinds,mm,nominal,size,inletHeight,jetScale,object,pad,tower,initial,fittingSite,active,base,outlet,operating,
    wind,roseSlot,bearingOf,xy,point,box,local,obstacles,clearance,simulate,wallField};
})();


const SiteGeometry=(()=>{
  const M=LayoutModel,eps=.000001;
  const add=(p,x,z)=>({x:p.x+x,z:p.z+z});
  function label(s,id){
    if(typeof id==='string')return (id[0]==='p'?'Площадка №':'ГР-')+id.slice(1);
    const o=s.objects.find(v=>v.id===id);return o?M.kinds[o.kind].name+' №'+id:'Земля';
  }
  function casing(t,slab=false){
    const m=M.size(t);
    return M.box(t.tx,t.tz,m.w+(slab?2:0),m.d+(slab?1.9:0),M.outlet(t),t.towerAngle,'t'+t.id);
  }
  function reserve(t){
    const m=M.size(t);
    if(t.mount!=='roof'&&t.padId==null)return casing(t,true);
    const extra=t.mount==='ground'?0:.18;
    return M.box(t.tx,t.tz,m.w+extra,m.d+extra,M.outlet(t),t.towerAngle,'t'+t.id);
  }
  const footprint=o=>M.box(o.x,o.z,o.l,o.w,o.h,o.angle,o.id);
  function world(b,x,z){return add(M.point(x,z,b.angle),b.x,b.z);}
  function corners(b){return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>world(b,i*b.w/2,j*b.d/2));}
  const inside=(q,b,margin=0)=>{const p=M.local(q,b);return Math.abs(p.x)<=b.w/2+margin&&Math.abs(p.z)<=b.d/2+margin;};
  function overlaps(a,b){
    for(const r of [a,b]){
      const shift=M.local(r===a?b:a,r),v=r===a?b:a;
      const c=Math.abs(r.c*v.c+r.s*v.s),s=Math.abs(r.c*v.s-r.s*v.c);
      if(Math.abs(shift.x)>=(r.w+c*v.w+s*v.d)/2-eps || Math.abs(shift.z)>=(r.d+s*v.w+c*v.d)/2-eps)return false;
    }
    return true;
  }
  function surface(p,b){
    const q=M.local(p,b);
    return world(b,M.clamp(q.x,-b.w/2,b.w/2),M.clamp(q.z,-b.d/2,b.d/2));
  }
  function gap(a,b){
    let best={d:Infinity};
    function consider(p,q){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<best.d)best={a:p,b:q,d};}
    for(const p of corners(a))consider(p,surface(p,b));
    for(const q of corners(b))consider(surface(q,a),q);
    if(overlaps(a,b))best.d=0;
    return best;
  }
  function validate(s){
    if(s.towers.length>10||s.towers.length<1)return 'На площадке может быть от одной до десяти градирен.';
    // Collision checks use only physical footprints. Service strips are checked in LayoutPlacement.
    const all=s.objects.map(o=>({b:footprint(o),host:null}));
    for(const p of s.pads||[]){
      const b=footprint(p);b.id='p'+p.id;
      for(const fixed of all)if(overlaps(b,fixed.b))return 'Контур '+label(s,b.id)+' пересекает '+label(s,fixed.b.id)+'. Измените координаты или габариты площадки.';
      all.push({b,host:null,pad:true});
    }
    for(const t of s.towers){
      const b=reserve(t),host=t.mount==='roof'?s.objects.find(o=>o.id===t.hostId&&o.kind==='building'):null;
      if(t.mount==='roof'&&(!host||!corners(b).every(p=>inside(p,footprint(host),eps))))return 'Для ГР-'+t.id+' вся опорная площадка должна находиться в пределах выбранной кровли.';
      all.push({b,host:host?.id??null});
    }
    for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){
      const a=all[i],b=all[j];
      if(a.host===b.b.id||b.host===a.b.id)continue;
      if((a.pad&&String(b.b.id).startsWith('t'))||(b.pad&&String(a.b.id).startsWith('t')))continue;
      if(overlaps(a.b,b.b))return 'Пересечение в плане: '+label(s,b.b.id)+' и '+label(s,a.b.id)+'. Выберите другое положение или габарит.';
    }
    return '';
  }
  function findSpot(s,thing,x,z){
    const tower='tx' in thing;
    const attempt=(dx,dz)=>{
      const xx=Math.round((x+dx)*10)/10,zz=Math.round((z+dz)*10)/10;
      if(Math.abs(xx)>120||Math.abs(zz)>120)return false;
      if(tower){thing.tx=xx;thing.tz=zz;}else{thing.x=xx;thing.z=zz;}
      return !validate(s);
    };
    if(attempt(0,0))return true;
    for(let r=4;r<=260;r+=4){
      const n=Math.max(12,Math.ceil(2*Math.PI*r/5));
      for(let i=0;i<n;i++){const a=i/n*2*Math.PI;if(attempt(r*Math.cos(a),r*Math.sin(a)))return true;}
    }
    return false;
  }
  function mount(s,t,mode,hostId){
    if(mode!=='roof'){t.mount=mode;t.hostId=null;return '';}
    t.mount='roof';t.padId=null;
    const roofs=s.objects.filter(o=>o.kind==='building'&&(hostId===undefined||o.id===hostId))
      .sort((a,b)=>Math.hypot(a.x-t.tx,a.z-t.tz)-Math.hypot(b.x-t.tx,b.z-t.tz));
    for(const host of roofs){
      t.hostId=host.id;t.roofH=host.h;
      if(!validate(s))return '';
      const roof=footprint(host),slab=reserve(t),delta=(slab.angle-host.angle)*M.rad;
      const rx=(Math.abs(Math.cos(delta))*slab.w+Math.abs(Math.sin(delta))*slab.d)/2;
      const rz=(Math.abs(Math.sin(delta))*slab.w+Math.abs(Math.cos(delta))*slab.d)/2;
      const w=host.l/2-rx,d=host.w/2-rz;if(w<0||d<0)continue;
      const offsets=extent=>{const arr=[0,-extent,extent];for(let x=.5;x<extent;x+=.5)arr.push(-x,x);return [...new Set(arr)];};
      for(const z of offsets(d))for(const x of offsets(w)){
        const p=world(roof,x,z);t.tx=p.x;t.tz=p.z;
        if(!validate(s))return '';
      }
    }
    if(hostId!==undefined)return 'На этой кровле недостаточно свободного места для площадки.';
    const o=M.object(s.nextId++,'building',t.tx,t.tz,0,{l:Math.max(15,M.size(t).w+2),w:Math.max(12,M.size(t).d+2),h:t.roofH});
    const previous=[t.tx,t.tz];s.objects.push(o);t.hostId=o.id;
    for(let r=0;r<240;r+=4){
      const n=Math.max(1,Math.ceil(2*Math.PI*r/5));
      for(let k=0;k<n;k++){
        o.x=t.tx=Math.round(previous[0]+r*Math.cos(k/n*2*Math.PI));o.z=t.tz=Math.round(previous[1]+r*Math.sin(k/n*2*Math.PI));
        if(Math.abs(t.tx)<=120&&Math.abs(t.tz)<=120&&!validate(s))return '';
      }
    }
    return 'Свободное место для здания не найдено.';
  }
  function followHost(s,old,o){
    for(const t of s.towers.filter(v=>v.mount==='roof'&&v.hostId===o.id)){
      const p=M.point(t.tx-old.x,t.tz-old.z,o.angle-old.angle);
      t.tx=o.x+p.x;t.tz=o.z+p.z;t.roofH=o.h;t.towerAngle=M.normalize(t.towerAngle+o.angle-old.angle);
    }
  }
  function inlets(t){
    const m=M.size(t),ref=M.types[t.type],b=casing(t);
    return (t.type==='axial'?[0,90,180,270]:[0]).map((a,face)=>{
      const n=M.point(0,1,t.towerAngle+a),span=a%180?m.d:m.w;
      const width=ref.inletW*span/(a%180?ref.d:ref.w),offset=a%180?m.w/2:m.d/2;
      return {x:b.x+n.x*offset,z:b.z+n.z*offset,y:M.base(t)+ref.inletY*m.h/ref.h,
        n,side:{x:n.z,z:-n.x},width,span,height:M.inletHeight(t),angle:M.normalize(t.towerAngle+a),face};
    });
  }
  function ray(p,dir,b){
    const q=M.local(p,b),d={x:dir.x*b.c+dir.z*b.s,z:-dir.x*b.s+dir.z*b.c};
    let lo=0,hi=Infinity;
    for(const [k,half] of [['x',b.w/2],['z',b.d/2]]){
      if(Math.abs(d[k])<1e-9){if(Math.abs(q[k])>half)return Infinity;continue;}
      const a=(-half-q[k])/d[k],c=(half-q[k])/d[k];lo=Math.max(lo,Math.min(a,c));hi=Math.min(hi,Math.max(a,c));
    }
    return hi>=lo?lo:Infinity;
  }
  return {label,casing,reserve,footprint,world,corners,inside,overlaps,surface,gap,validate,findSpot,mount,followHost,inlets,ray};
})();

const LayoutRules=(()=>{
  const M=LayoutModel,G=SiteGeometry;
  function forObject(t,o){
    const single=t.category==='single',roof=t.mount==='roof',small=t.rated<=100;
    if(roof&&o.id===t.hostId)return [null,single?'Собственная кровля. Положение и воздухоснабжение проверяют по проекту.':'Собственная наружная стена, прим. 11. Повышенную часть здания моделируют отдельно.'];
    if(o.kind==='building'){
      if(o.wallGrade!=='F25')return [null,'Морозостойкость ниже F25 или не подтверждена. Проверить защиту стен от увлажнения и обледенения, прим. 7.'];
      if(small)return [15,'Стена F25 и выше, паспортная производительность до 100 м³/ч, прим. 12.'];
      return [single||!roof?21:9,'До стены F25 и выше, строка 5'+(single?', прим. 2.':'.')];
    }
    if(o.kind==='road'){
      if(o.roadUse==='service')return [null,'Дорога только для обслуживания этих охладителей, прим. 9. Проверить попадание влаги.'];
      if(o.roadUse==='public')return [single?21:roof?9:39,'До края дороги общего пользования, строка 11.'];
      return [small?6:9,'До края подъездной или внутризаводской дороги, '+(small?'прим. 12.':'строка 12.')];
    }
    if(o.kind==='power')return [single?30:42,'До ЛЭП, строка 6. Модель измеряет до наружного габарита участка линии.'];
    if(o.kind==='housing')return [null,'До границы жилого квартала универсального числа в таблице нет. Проверить жилые фасады, шум и санитарные ограничения.'];
    if(o.kind==='path')return [null,'Для пешеходной дорожки число не задано. Проверить увлажнение покрытия, п. 5.27.'];
    return [null,'Для природного водного объекта эта таблица расстояние не задаёт. Учитывают условия конкретного водоёма.'];
  }
  function between(a,b,cold){
    const same=a.row===b.row;
    if(a.category!==b.category)return [null,'Градирни разных нормативных категорий. Проверить сочетание по проекту.'];
    if(a.category==='single'){
      if(same)return [Math.max(3,2*Math.max(M.inletHeight(a),M.inletHeight(b))),'Один ряд. Две высоты входного окна, минимум 3 м, прим. 4.'];
      return [15,'Между рядами одновентиляторных установок. Дополнительно учесть коммуникации, прим. 2.'];
    }
    if(same)return [3,'В одном ряду секционных градирен, прим. 4.'];
    if(a.mount==='roof'||b.mount==='roof')return [null,'Для этой пары строка 4 таблицы не задаёт числового междурядья.'];
    const area=Math.max(...[a,b].map(t=>M.size(t).w*M.size(t).d));
    return [(area<=20?9:area<=100?15:area<=200?21:24)*(cold?1.25:1),'Наземные секции, строка 3, прим. 1'+(cold?' и 6.':'.')];
  }
  function rows(s){
    const rows=[];
    const add=(t,id,g,rule)=>rows.push({t:t.id,id,...g,min:rule[0],reason:rule[1],bad:rule[0]!=null&&g.d+.0001<rule[0]});
    s.towers.forEach((t,i)=>{
      const b=G.casing(t);
      for(const o of s.objects)add(t,o.id,G.gap(b,G.footprint(o)),forObject(t,o));
      for(const u of s.towers.slice(i+1))add(t,'t'+u.id,G.gap(b,G.casing(u)),between(t,u,s.cold));
    });
    return rows;
  }
  return {rows,between,forObject};
})();

const LayoutPlacement=(()=>{
  const M=LayoutModel,G=SiteGeometry;
  const atHeight=(p,y)=>({x:p.x,y,z:p.z});
  const rectAt=(t,x,z,w,d)=>{const p=M.point(x,z,t.towerAngle);return M.box(t.tx+p.x,t.tz+p.z,w,d,0,t.towerAngle,'t'+t.id);};
  const sideText={front:'Передняя сторона',right:'Правая сторона',back:'Задняя сторона',left:'Левая сторона'};
  function serviceRects(t){
    const m=M.size(t),v=t.service,y=M.base(t)+.07;
    const long=m.d+v.front+v.back,middle=(v.front-v.back)/2;
    return [
      ['front',rectAt(t,0,(m.d+v.front)/2,m.w,v.front),m.w,v.front,0],
      ['right',rectAt(t,(m.w+v.right)/2,middle,v.right,long),long,v.right,-90],
      ['back',rectAt(t,0,-(m.d+v.back)/2,m.w,v.back),m.w,v.back,180],
      ['left',rectAt(t,-(m.w+v.left)/2,middle,v.left,long),long,v.left,90]
    ].map(([side,b,length,depth,angle])=>{
      const n=M.point(0,1,t.towerAngle+angle);
      const name=(side==='front'&&t.type==='centrifugal'?'Со стороны всаса':sideText[side])+' ('+M.sector(M.bearingOf(n.x,n.z))+')';
      return {t:t.id,side,b,y,length,depth,name,point:atHeight(b,y),points:G.corners(b).map(p=>atHeight(p,y))};
    });
  }
  function guideZones(site,access){
    const zones=(site.pads||[]).map(pad=>({
      kind:'pad',points:G.corners(G.footprint(pad)).map(p=>atHeight(p,.018))
    }));
    for(const r of access.services)zones.push({kind:'service',points:r.points,blocked:r.blocked,t:r.t});
    return zones;
  }
  function margin(bounds,b){
    if(!bounds)return null;
    const corners=G.corners(b).map(p=>M.local(p,bounds));
    return Math.min(...corners.map(p=>Math.min(bounds.w/2-Math.abs(p.x),bounds.d/2-Math.abs(p.z))));
  }
  function boundsFor(site,t){
    const obj=t.mount==='roof'?site.objects.find(o=>o.id===t.hostId):site.pads?.find(p=>p.id===t.padId);
    return obj?{box:G.footprint(obj),id:t.mount==='roof'?obj.id:'p'+obj.id}:null;
  }
  function inspect(site,blocks){
    const fits=[],services=[],notes=[];
    for(const t of site.towers){
      const bounds=boundsFor(site,t),b=bounds?.box,body=margin(b,G.casing(t)),support=margin(b,G.reserve(t)),base=M.base(t);
      const ss=serviceRects(t);
      for(const r of ss){
        const obstructions=new Set();
        for(const block of blocks){
          if(block.id==='t'+t.id||block.h<=base+.015||(block.y0||0)>=base+2-.015)continue;
          if(G.overlaps(r.b,block))obstructions.add(block.id);
        }
        for(const other of site.towers){
          if(other.id===t.id||other.mount==='ground')continue;
          const low=other.mount==='roof'?other.roofH:0;
          if(low<base+2-.015&&M.base(other)>base+.015&&G.overlaps(r.b,G.reserve(other)))obstructions.add('t'+other.id);
        }
        if(base<.02)for(const o of site.objects){
          if(!['building'].includes(o.kind)&&G.overlaps(r.b,G.footprint(o)))obstructions.add(o.id);
        }
        r.margin=margin(b,r.b);r.obstructions=[...obstructions];r.blocked=obstructions.size>0||(r.margin!==null&&r.margin<-.0005);
        if(obstructions.size)notes.push({t:t.id,id:r.obstructions[0],kind:'service',text:r.name+'. Зону обслуживания '+M.mm(r.length)+' × '+M.mm(r.depth)+' мм занимает '+r.obstructions.map(id=>G.label(site,id)).join(', ')+'.'});
        services.push(r);
      }
      const access=b?Math.min(...ss.map(q=>q.margin)):null,blocked=ss.some(r=>r.obstructions.length);
      const fit={t:t.id,id:bounds?.id??null,body,support,access,blocked,ok:!!bounds&&Math.min(body,support)>=-.0005};
      fits.push(fit);
      if(bounds&&Math.min(body,support,access)<-.0005){
        const part=body<-.0005?'Корпус':support<-.0005?'Опора':'Зона обслуживания';
        const amount=body<-.0005?-body:support<-.0005?-support:-access;
        notes.push({t:t.id,id:bounds.id,kind:'pad',text:part+' выходит за границу на '+M.mm(amount)+' мм.'});
      }
    }
    return {fits,services,notes};
  }
  function inletObstacles(site){
    const blocks=[];
    for(const t of site.towers.filter(t=>t.mount!=='ground')){
      const m=M.size(t),id='t'+t.id,lo=t.mount==='roof'?t.roofH:0,hi=M.base(t);
      const make=(x,z,w,d,y0,top)=>{const b=rectAt(t,x,z,w,d);b.id=id;b.framePart=true;b.y0=y0;b.h=top;blocks.push(b);};
      for(const dx of [-1,1])for(const dz of [-1,1]){
        const x=dx*(m.w/2-.13),z=dz*(m.d/2-.13);
        make(x,z,.18,.19,lo,hi);make(x,z,.44,.44,lo,lo+.07);
      }
      const beam=Math.min(.18,t.frameH*.18);
      for(const dz of [-1,1])make(0,dz*(m.d/2-.13),m.w,.17,hi-beam,hi);
      for(const dx of [-1,0,1])make(dx*(m.w/2-.13),0,.14,m.d,hi-beam,hi);
    }
    return blocks;
  }
  function referenceSize(t){
    const g=M.size(t),r=M.types[t.type];
    return ['w','d','h'].every(k=>Math.abs(g[k]-r[k])<.0005);
  }
  function inletLimits(t){
    const input=t.intake[t.type];
    if(input.mode==='project'||!referenceSize(t))return {wall:input.wall,pair:input.pair,reference:false};
    if(t.type==='axial')return {wall:.9,pair:1.8,reference:true};
    const h=t.mount==='ground'?0:t.frameH;
    if(h>=1.8)return {wall:1.8,pair:3.0,reference:true};
    if(h>=1.2)return {wall:1.8,pair:3.6,reference:true};
    if(h>=.6)return {wall:2,pair:4.0,reference:true};
    return {wall:2.1,pair:4.3,reference:true};
  }
  function clip(poly,coordinate,limit,sign){
    if(!poly.length)return poly;
    let a=poly[poly.length-1];const out=[];
    for(const b of poly){
      const da=(a[coordinate]-limit)*sign,db=(b[coordinate]-limit)*sign;
      if((da>=0)!==(db>=0)){
        const t=da/(da-db);out.push({side:a.side+(b.side-a.side)*t,depth:a.depth+(b.depth-a.depth)*t});
      }
      if(db>=0)out.push(b);a=b;
    }
    return out;
  }
  function distanceInFront(f,b){
    if(b.h<=f.y-f.height/2+.0001||(b.y0||0)>=f.y+f.height/2-.0001)return Infinity;
    let poly=G.corners(b).map(p=>{
      const x=p.x-f.x,z=p.z-f.z;
      return {side:x*f.side.x+z*f.side.z,depth:x*f.n.x+z*f.n.z};
    });
    poly=clip(clip(clip(poly,'side',-f.span/2,1),'side',f.span/2,-1),'depth',0,1);
    if(poly.length<3)return Infinity;
    let area=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];area+=a.side*b.depth-b.side*a.depth;}
    return Math.abs(area)<1e-8?Infinity:Math.min(...poly.map(p=>p.depth));
  }
  function inletPoint(f,d,side,h){
    return {x:f.x+f.n.x*d+f.side.x*side,y:f.y+h,z:f.z+f.n.z*d+f.side.z*side};
  }
  function prism(f,depth){
    const p=f.span/2,q=f.height/2;
    return [-q,q].flatMap(h=>[inletPoint(f,0,-p,h),inletPoint(f,0,p,h),inletPoint(f,depth,p,h),inletPoint(f,depth,-p,h)]);
  }
  function padPlacement(site,t,p){
    const bounds=G.footprint(p),current=G.casing(t),angle=(t.towerAngle-p.angle)*M.rad;
    const a=Math.abs(Math.cos(angle)),c=Math.abs(Math.sin(angle));
    const envelope=G.reserve(t);
    const mx=(p.l-envelope.w*a-envelope.d*c)/2,mz=(p.w-envelope.w*c-envelope.d*a)/2;
    const priorX=t.tx,priorZ=t.tz;
    if(Math.min(mx,mz)<-.0005)return false;
    function found(x,z){
      const v=G.world(bounds,x,z);t.tx=Math.round(v.x*1000)/1000;t.tz=Math.round(v.z*1000)/1000;
      return Math.abs(t.tx)<=120&&Math.abs(t.tz)<=120&&!G.validate(site);
    }
    const prev=M.local({x:t.tx,z:t.tz},bounds);
    // Keep an existing position when the physical footprint fits on the pad.
    if(Math.abs(prev.x)<=mx&&Math.abs(prev.z)<=mz&&found(prev.x,prev.z))return true;
    const offsets=(extent,step)=>{
      const pts=new Set([0,-extent,extent]);
      for(let x=step;x<extent;x+=step){pts.add(x);pts.add(-x);}
      return [...pts];
    };
    const xs=offsets(mx,Math.max(.25,Math.min(current.w/3,p.l/8),p.l/40)),zs=offsets(mz,Math.max(.25,Math.min(current.d/3,p.w/8),p.w/40));
    for(const z of zs)for(const x of xs)if(found(x,z))return true;
    t.tx=priorX;t.tz=priorZ;return false;
  }
  return {serviceRects,guideZones,margin,boundsFor,inspect,inletObstacles,inletLimits,referenceSize,distanceInFront,prism,padPlacement,sideText};
})();

const LayoutState=(()=>{
  const M=LayoutModel,G=SiteGeometry;
  function decode(x){
    if(!x||![1,2,3].includes(x.version))return M.initial();
    const site=M.initial(),v1=x.version===1;
    const num=(v,a,b,fallback)=>typeof v==='number'&&Number.isFinite(v)?M.clamp(v,a,b):fallback;
    const pick=(v,allowed,fallback)=>allowed.includes(v)?v:fallback;
    for(const [k,a,b] of [['bearing',0,359],['wind',0,25],['airT',-30,45],['rh',5,100]])site[k]=num(x[k],a,b,site[k]);
    site.mistStyle=pick(x.mistStyle,['visual','saturation'],'visual');
    site.windMode=pick(x.windMode,['manual','rose'],'manual');site.cold=x.cold===true;
    if(Array.isArray(x.rose)&&x.rose.length===9)site.rose=x.rose.map(v=>num(v,0,100,0));
    const ids=new Set();site.objects=[];site.towers=[];site.pads=[];
    const padIds=new Set();
    if(x.version===3&&Array.isArray(x.pads))for(const a of x.pads){
      if(!a||!Number.isSafeInteger(a.id)||a.id<1||padIds.has(a.id))continue;
      padIds.add(a.id);site.pads.push(M.pad(a.id,num(a.x,-120,120,0),num(a.z,-120,120,0),num(a.l,.1,200,12),num(a.w,.1,200,8),num(a.angle,0,360,0)));
    }
    site.nextPadId=Math.max(0,...padIds)+1;

    for(const o of Array.isArray(x.objects)?x.objects:[]){
      if(!o||!Object.hasOwn(M.kinds,o.kind)||!Number.isSafeInteger(o.id)||o.id<=0||ids.has(o.id))continue;
      ids.add(o.id);const q=M.object(o.id,o.kind,num(o.x,-300,300,0),num(o.z,-300,300,0),num(o.angle,0,360,0));
      if(o.kind==='building'){q.l=num(o.l,3,80,q.l);q.w=num(o.w,3,45,q.w);q.h=num(o.h,1,50,q.h);}
      q.roadUse=pick(o.roadUse,['plant','public','service'],'plant');q.wallGrade=pick(o.wallGrade,['F25','other'],'F25');site.objects.push(q);
    }
    site.nextId=Math.max(0,...ids)+1;const tids=new Set();
    for(const a of (v1?[x]:(Array.isArray(x.towers)?x.towers:[])).slice(0,10)){
      if(!a)continue;const id=v1?1:a.id;if(!Number.isSafeInteger(id)||id<1||tids.has(id))continue;
      tids.add(id);const t=M.tower(id,pick(a.type,Object.keys(M.types),'centrifugal'));
      for(const [k,lo,hi] of [['tx',-120,120],['tz',-120,120],['towerAngle',0,359.99],['frameH',.5,15],['roofH',1,50],['flow',0,1000],['delta',0,25],['manualIntensity',30,100],['rated',1,3000],['row',1,10],['exhaustT',0,55]])t[k]=num(a[k],lo,hi,t[k]);
      for(const type of Object.keys(M.types)){
        const sz=a.sizes?.[type],inlet=a.intake?.[type],q=t.sizes[type];
        for(const k of ['w','d','h'])q[k]=num(sz?.[k],.5,40,q[k]);
        t.intake[type].mode=pick(inlet?.mode,['reference','project'],'reference');
        for(const k of ['wall','pair'])t.intake[type][k]=num(inlet?.[k],.1,40,t.intake[type][k]);
      }
      for(const k of Object.keys(t.service))t.service[k]=num(a.service?.[k],.001,30,t.service[k]);
      t.padId=padIds.has(a.padId)?a.padId:null;
      for(const k of Object.keys(M.types))t.exit[k]=num(a.exit?.[k],0,25,t.exit[k]);
      t.intensityMode=pick(a.intensityMode,['auto','manual'],'auto');t.mount=pick(a.mount,['roof','frame','ground'],'ground');t.category=pick(a.category,['single','section'],'single');
      t.hostId=Number.isInteger(a.hostId)?a.hostId:null;
      if(v1&&t.mount==='roof'){
        const host=M.object(site.nextId++,'building',t.tx,t.tz,t.towerAngle,{l:15,w:12,h:t.roofH});site.objects.unshift(host);t.hostId=host.id;
      }
      if(t.mount==='roof'){t.padId=null;const host=site.objects.find(o=>o.id===t.hostId&&o.kind==='building');if(host)t.roofH=host.h;else t.mount='ground';}
      site.towers.push(t);
    }
    if(!site.towers.length)return M.initial();
    site.nextTowerId=Math.max(0,...tids)+1;
    site.activeId=tids.has(x.activeId)?x.activeId:site.towers[0].id;
    site.nextId=Math.max(site.nextId,num(x.nextId,1,1e6,1));site.nextTowerId=Math.max(site.nextTowerId,num(x.nextTowerId,1,1e6,1));
    site.nextPadId=Math.max(site.nextPadId,num(x.nextPadId,1,1e6,1));
    if(!G.validate(site))return site;
    if(v1){const objects=site.objects;site.objects=objects.filter(o=>site.towers.some(t=>t.hostId===o.id));for(const o of objects){
      if(site.objects.some(q=>q.id===o.id))continue;site.objects.push(o);if(!G.findSpot(site,o,o.x,o.z))site.objects.pop();
    }if(!G.validate(site))return site;}
    return M.initial();
  }
  return {decode};
})();

const LayoutReceptors=(()=>{
  const M=LayoutModel,G=SiteGeometry;
  function ground(p,terrain){
    return terrain.find(({o,b})=>{
      if(o.kind==='building'||o.kind==='power'||!G.inside(p,b))return false;
      if(o.kind==='pond'){
        const q=M.local(p,b),x=2*q.x/b.w,z=2*q.z/b.d,a=Math.atan2(z,x);
        const edge=.945*(.92+.063*Math.sin(3*a-.4)+.036*Math.cos(5*a+.6)+.011*Math.sin(8*a));
        return Math.hypot(x,z)<=edge;
      }
      if(o.kind==='river'){
        const q=M.local(p,b),t=q.x/b.w+.5,bend=b.d*(.04*Math.sin(t*2*Math.PI-.8)+.014*Math.sin(t*5*Math.PI));
        return Math.abs(q.z-bend)<=b.d*(.43+.025*Math.sin(t*2.5*Math.PI+.7))*.93;
      }
      return true;
    });
  }
  function wires(terrain){
    const segs=[];
    for(const {b,o} of terrain.filter(v=>v.o.kind==='power')){
      const end=Math.max(b.w*.15,b.w*.5-Math.min(b.h*.102,b.d*.28)-.32),count=b.w>78?3:2;
      const codes=[[0,.99],[.48,.609],[-.48,.609],[.40,.724],[-.40,.724],[.32,.839],[-.32,.839]];
      const pos=(x,y,z)=>({...G.world(b,x,z),y});
      const line=(a,c,rad)=>{const dx=c.x-a.x,dy=c.y-a.y,dz=c.z-a.z;segs.push({a,c,id:o.id,rad,dx,dy,dz,l2:dx*dx+dy*dy+dz*dz});};
      for(let i=0;i<count-1;i++){
        const left=-end+2*end*i/(count-1),span=2*end/(count-1);
        for(const [z,y] of codes){
          const sag=Math.min(span*.036,b.h*(z===0?.068:.10));
          const p=t=>pos(left+span*t,b.h*y-4*sag*t*(1-t),b.d*z);
          for(let j=0;j<12;j++)line(p(j/12),p((j+1)/12),Math.max(.032,b.h*.0031));
        }
      }
      for(let i=0;i<count;i++){
        const x=-end+2*end*i/(count-1),sx=Math.min(b.h*.102,b.d*.28),sz=Math.min(b.h*.11,b.d*.24);
        for(const dx of [-1,1])for(const dz of [-1,1])line(pos(x+dx*sx,.04*b.h,dz*sz),pos(x,b.h,0),.1);
      }
    }
    return segs;
  }
  function wireHit(p,r,list){
    for(const l of list){
      const t=M.clamp(((p.x-l.a.x)*l.dx+(p.y-l.a.y)*l.dy+(p.z-l.a.z)*l.dz)/l.l2,0,1);
      const v={x:l.a.x+t*l.dx,y:l.a.y+t*l.dy,z:l.a.z+t*l.dz};
      if((p.x-v.x)**2+(p.y-v.y)**2+(p.z-v.z)**2>(r+l.rad)**2)continue;
      return {id:l.id,v};
    }
    return null;
  }
  function wireCollision(a,b,list){
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,len=dx*dx+dy*dy+dz*dz;if(len<1e-10)return null;
    let first=null;
    for(const l of list){
      const tol=l.rad+.01;
      if(Math.max(a.x,b.x)<Math.min(l.a.x,l.c.x)-tol||Math.min(a.x,b.x)>Math.max(l.a.x,l.c.x)+tol||
        Math.max(a.y,b.y)<Math.min(l.a.y,l.c.y)-tol||Math.min(a.y,b.y)>Math.max(l.a.y,l.c.y)+tol||
        Math.max(a.z,b.z)<Math.min(l.a.z,l.c.z)-tol||Math.min(a.z,b.z)>Math.max(l.a.z,l.c.z)+tol)continue;
      const x=a.x-l.a.x,y=a.y-l.a.y,z=a.z-l.a.z,B=dx*l.dx+dy*l.dy+dz*l.dz,D=dx*x+dy*y+dz*z,E=l.dx*x+l.dy*y+l.dz*z,det=len*l.l2-B*B;
      let u=det>1e-10?M.clamp((B*E-l.l2*D)/det,0,1):0;
      let v=M.clamp((B*u+E)/l.l2,0,1);u=M.clamp((B*v-D)/len,0,1);
      const p={x:a.x+u*dx,y:a.y+u*dy,z:a.z+u*dz};
      if((p.x-l.a.x-v*l.dx)**2+(p.y-l.a.y-v*l.dy)**2+(p.z-l.a.z-v*l.dz)**2>tol*tol||first&&first.u<=u)continue;
      first={u,id:l.id,point:p,n:{x:0,y:1,z:0},wire:true};
    }
    return first;
  }
  return {ground,wires,wireHit,wireCollision};
})();

/* Plan-view plume envelopes and contact areas on individual oriented box faces.
   All distances are metres. The scalar field is a geometric coverage field. */
const PlumeFields = (() => {
  "use strict";
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const finite = Number.isFinite;
  const sample = (u, v, r) => ({u, v, r});
  const mix = (a, b, t) => sample(a.u + (b.u-a.u)*t, a.v + (b.v-a.v)*t, a.r + (b.r-a.r)*t);
  const distance = (a, b) => Math.hypot(a.u-b.u, a.v-b.v);

  // Simplify in (u, v, radius) to retain the growth of a nearly stationary jet.
  function simplify(points, tolerance) {
    if (points.length < 3) return points;
    const last = points.length-1, keep = new Uint8Array(points.length), stack = [0, last];
    keep[0] = keep[last] = 1;
    while (stack.length) {
      const end = stack.pop(), start = stack.pop(), a = points[start], b = points[end];
      const du = b.u-a.u, dv = b.v-a.v, dr = (b.r || 0)-(a.r || 0);
      const length2 = du*du + dv*dv + dr*dr;
      let best = tolerance*tolerance, pivot = -1;
      for (let i = start+1; i < end; i++) {
        const p = points[i], x = p.u-a.u, y = p.v-a.v, z = (p.r || 0)-(a.r || 0);
        const t = length2 ? clamp((x*du+y*dv+z*dr)/length2, 0, 1) : 0;
        const d2 = (x-t*du)**2 + (y-t*dv)**2 + (z-t*dr)**2;
        if (d2 > best) { best = d2; pivot = i; }
      }
      if (pivot >= 0) { keep[pivot] = 1; stack.push(start, pivot, pivot, end); }
    }
    return points.filter((_, i) => keep[i]);
  }
  function strokes(points, output, tolerance) {
    if (!points.length) return;
    const path = simplify(points, tolerance);
    if (path.length === 1) output.push([path[0], path[0]]);
    for (let i = 1; i < path.length; i++) output.push([path[i-1], path[i]]);
  }
  function extent(lines) {
    const b = {left:Infinity, right:-Infinity, low:Infinity, high:-Infinity};
    for (const segment of lines) for (const p of segment) {
      b.left = Math.min(b.left,p.u-p.r); b.right = Math.max(b.right,p.u+p.r);
      b.low = Math.min(b.low,p.v-p.r); b.high = Math.max(b.high,p.v+p.r);
    }
    return b;
  }

  // Implicit union of continuously swept discs with linearly changing radius.
  // Row bounds keep the work proportional to a strip even for long diagonal jets.
  function paint(g, a, b) {
    let du = b.u-a.u, dv = b.v-a.v, dr = b.r-a.r;
    let denominator = du*du + dv*dv - dr*dr;
    if (denominator <= 1e-12) {
      if (b.r > a.r) a = b;
      b = a; du = dv = dr = 0; denominator = 1;
    }
    const margin = Math.max(a.r,b.r) + g.step*2;
    let first = Math.max(0,Math.ceil((Math.min(a.v,b.v)-margin-g.v)/g.step));
    const last = Math.min(g.ny-1,Math.floor((Math.max(a.v,b.v)+margin-g.v)/g.step));
    for (; first <= last; first++) {
      const y = g.v+first*g.step-a.v;
      let s = 0, t = 1;
      if (Math.abs(dv) > 1e-12) {
        const t1 = (y-margin)/dv, t2 = (y+margin)/dv;
        s = Math.max(0,Math.min(t1,t2)); t = Math.min(1,Math.max(t1,t2));
        if (s > t) continue;
      }
      const minU = a.u + Math.min(du*s,du*t) - margin, maxU = a.u + Math.max(du*s,du*t) + margin;
      const i0 = Math.max(0,Math.ceil((minU-g.u)/g.step));
      const i1 = Math.min(g.nx-1,Math.floor((maxU-g.u)/g.step));
      g.min[first] = Math.min(g.min[first],i0); g.max[first] = Math.max(g.max[first],i1);
      let x = g.u+i0*g.step-a.u, index = first*g.nx+i0;
      for (let i = i0; i <= i1; i++, index++, x += g.step) {
        const k = Math.max(0,Math.min(1,(x*du+y*dv+a.r*dr)/denominator));
        const r = a.r+dr*k, dx = x-k*du, dy = y-k*dv;
        const value = (r*r-dx*dx-dy*dy)/(2*r);
        if (value > g.values[index]) g.values[index] = value;
      }
    }
  }
  const sides = [[],[3,0],[0,1],[3,1],[1,2],[],[0,2],[3,2],
    [2,3],[0,2],[],[1,2],[1,3],[0,1],[0,3],[]];
  const saddleA = [0,1,2,3], saddleB = [3,0,1,2];
  function contours(g) {
    const nodes = new Map(), values = g.values, width = g.nx;
    function edge(index, vertical) {
      const key = 2*index + vertical;
      let n = nodes.get(key);
      if (!n) {
        const a = values[index], b = values[index+(vertical ? width : 1)], t = a/(a-b);
        n = {u:g.u+(index%width+(vertical ? 0 : t))*g.step,
          v:g.v+(Math.floor(index/width)+(vertical ? t : 0))*g.step, adjacent:[]};
        nodes.set(key,n);
      }
      return n;
    }
    for (let y = 0; y+1 < g.ny; y++) {
      const lo = Math.max(0,Math.min(g.min[y],g.min[y+1])-1), hi = Math.min(width-2,Math.max(g.max[y],g.max[y+1]));
      for (let x = lo, i = y*width+x; x <= hi; x++, i++) {
        const a = values[i], b = values[i+1], c = values[i+width+1], d = values[i+width];
        const mask = (a>0 ? 1 : 0) | (b>0 ? 2 : 0) | (c>0 ? 4 : 0) | (d>0 ? 8 : 0);
        if (!mask || mask === 15) continue;
        let pair = sides[mask];
        if (mask === 5 || mask === 10) {
          const determinant = a*c-b*d;
          pair = determinant>0 || (determinant===0 && mask===10) ? saddleA : saddleB;
        }
        const at = side => edge(i+(side===1 ? 1 : side===2 ? width : 0), side%2);
        for (let k=0;k<pair.length;k+=2) {
          const p=at(pair[k]), q=at(pair[k+1]);
          p.adjacent.push(q); q.adjacent.push(p);
        }
      }
    }
    const result = [];
    for (const first of nodes.values()) {
      if (first.used) continue;
      let p = first, prev = null; const ring = [];
      while (p && !p.used) {
        ring.push({u:p.u,v:p.v}); p.used = true;
        const next = p.adjacent[0]===prev ? p.adjacent[1] : p.adjacent[0]; prev=p; p=next;
      }
      if (p===first && ring.length>=3) result.push(ring);
    }
    return result;
  }
  function signedArea(ring) {
    let sum=0;
    for (let i=0,j=ring.length-1;i<ring.length;j=i++) sum+=ring[j].u*ring[i].v-ring[i].u*ring[j].v;
    return sum/2;
  }
  function inside(p,ring) {
    let yes = false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
      const a=ring[j],b=ring[i];
      if ((a.v>p.v)!==(b.v>p.v) && p.u < a.u+(p.v-a.v)*(b.u-a.u)/(b.v-a.v)) yes=!yes;
    }
    return yes;
  }
  function reduceRing(ring,tolerance) {
    let far=1, d=0;
    for(let i=1;i<ring.length;i++) {
      const next=distance(ring[0],ring[i]); if(next>d){far=i; d=next;}
    }
    const a=simplify(ring.slice(0,far+1),tolerance);
    const b=simplify(ring.slice(far).concat(ring[0]),tolerance);
    const shortened=a.slice(0,-1).concat(b.slice(0,-1));
    return shortened.length>=3 ? shortened : ring;
  }
  function polygons(lines, clip, targetStep) {
    if (!lines.length) return [];
    const e=extent(lines);
    if (clip) {
      e.left=Math.max(e.left,clip.left); e.right=Math.min(e.right,clip.right);
      e.low=Math.max(e.low,clip.low); e.high=Math.min(e.high,clip.high);
    }
    const w=e.right-e.left,h=e.high-e.low;
    if (!(w>0 && h>0)) return [];
    const step=Math.max(targetStep, Math.sqrt(w*h/1800000), w/5400, h/5400);
    const nx=Math.ceil(w/step)+7,ny=Math.ceil(h/step)+7;
    const g={u:e.left-step*2.43,v:e.low-step*2.43,step,nx,ny,values:new Float32Array(nx*ny),
      min:new Int32Array(ny),max:new Int32Array(ny)};
    g.min.fill(nx); g.max.fill(-1); g.values.fill(-2*step);
    for(const [a,b] of lines) paint(g,a,b);
    if (clip) {
      // Clip before contour extraction. Disks outside an edge cannot create a bridge across it.
      const limit=new Float32Array(nx);
      for(let i=0;i<nx;i++){const x=g.u+i*step;limit[i]=Math.min(x-clip.left,clip.right-x);}
      for(let j=0;j<ny;j++) {
        const v=g.v+j*step, ylim=Math.min(v-clip.low,clip.high-v);
        for(let i=g.min[j],idx=j*nx+i;i<=g.max[j];i++,idx++)
          g.values[idx]=Math.min(g.values[idx],limit[i],ylim);
      }
    }
    const rings=contours(g).map(ring=>({ring, area:Math.abs(signedArea(ring)),depth:0,parent:null}))
      .filter(item=>item.area>step*step*1e-8);
    rings.sort((a,b)=>b.area-a.area);
    const out=[];
    for(let i=0;i<rings.length;i++) {
      const item=rings[i];
      for(let j=i-1;j>=0;j--) if(inside(item.ring[0],rings[j].ring)){
        item.parent=rings[j]; item.depth=rings[j].depth+1; break;
      }
      const hole=item.depth%2===1;
      // A pinhole smaller than two raster cells is below the mapping resolution.
      // Suppress its island descendants as part of the same filled area.
      item.absorbed=item.parent?.absorbed || (hole && item.area<2*step*step);
      if(item.absorbed)continue;
      let ring=reduceRing(item.ring,step*.27);
      if ((signedArea(ring)>0)===hole) ring=ring.slice().reverse();
      if(hole) item.parent.polygon.holes.push(ring);
      else {item.polygon={ring,holes:[]};out.push(item.polygon);}
    }
    return out;
  }
  function zone(poly,kind,world) {
    const result={kind,points:poly.ring.map(world)};
    if (poly.holes.length) result.holes=poly.holes.map(r=>r.map(world));
    return result;
  }

  function flowLines(sim) {
    if(!sim || !Array.isArray(sim.lanes) || sim.obstructed || sim.strength<=0 || sim.op?.heat<=0) return [];
    const energy=clamp(sim.energy || 0,0,1), lines=[], tracks=[];
    for (const lane of sim.lanes) {
      if(!lane?.length) continue;
      const last=lane.length-1, end=sim.dt>0 && finite(sim.life) ? Math.min(last,sim.life/sim.dt) : last;
      if(end<0)continue;
      const path=[];
      for(let i=0;i<=Math.ceil(end);i++) {
        const k=Math.min(i,end), at=Math.floor(k), p=lane[at], q=lane[Math.min(at+1,last)];
        if(!p || !q || !finite(p.x)||!finite(p.z)||!finite(q.x)||!finite(q.z)) break;
        // Same sampled air envelope as analysis-engine's airHits.
        const r=.22+(last ? k/last : 0)*(.75+1.1*energy), f=k-at;
        path.push(sample(p.x+f*(q.x-p.x),p.z+f*(q.z-p.z),r));
      }
      if(path.length){tracks.push(path);strokes(path,lines,.055);}
    }
    // Across the compact opening, fill the small sampling gaps between adjacent
    // tracers. Lose this connection as soon as their spacing implies a split.
    // Connections are never generated between sources or distant pieces of a bend.
    const nearest=tracks.map((t,i)=>tracks.reduce((d,s,j)=>{
      const dist=i===j ? Infinity : distance(t[0],s[0]); return dist>.001 ? Math.min(d,dist) : d;
    },Infinity)).filter(finite).sort((a,b)=>a-b);
    if(nearest.length) {
      const pitch=nearest[Math.floor(nearest.length/2)], reach=Math.min(1.15,2*pitch);
      for(let i=0;i<tracks.length;i++)for(let j=0;j<i;j++){
        const a=tracks[i],b=tracks[j],initial=distance(a[0],b[0]);
        if(initial<.05 || initial>reach)continue;
        const mid=[]; const separation=1.45*initial+.08;
        for(let k=0;k<Math.min(a.length,b.length);k++) {
          if(1.45*a[k].r>=separation) break;
          const gap=distance(a[k],b[k]);
          if(gap<=separation && gap>1.45*a[k].r) {
            const m=mix(a[k],b[k],.5);m.r*=.83;mid.push(m);
          } else if(mid.length){strokes(mid,lines,.055);mid.length=0;}
        }
        strokes(mid,lines,.055);
      }
    }
    return lines;
  }
  const overlap=(a,b)=>a.left<=b.right && a.right>=b.left && a.low<=b.high && a.high>=b.low;
  // Two swept discs intersect if |centreA(t)-centreB(s)|²-(rA(t)+rB(s))²
  // has a nonpositive minimum on the unit square. Test its edges and stationary point.
  function touching(a,b,c,d) {
    const x=a.u-c.u, y=a.v-c.v, r=a.r+c.r;
    const vx=b.u-a.u, vy=b.v-a.v, vr=b.r-a.r, wx=d.u-c.u, wy=d.v-c.v, wr=d.r-c.r;
    const aa=vx*vx+vy*vy-vr*vr, bb=wx*wx+wy*wy-wr*wr, ab=-vx*wx-vy*wy-vr*wr;
    const av=x*vx+y*vy-r*vr, bv=-x*wx-y*wy-r*wr, f=x*x+y*y-r*r, eps=1e-9;
    const value=(t,s)=>aa*t*t+bb*s*s+2*ab*t*s+2*av*t+2*bv*s+f;
    if(f<=eps || value(1,0)<=eps || value(0,1)<=eps || value(1,1)<=eps)return true;
    for(const t of [0,1]) {
      if(aa>0 && value(clamp(-(av+ab*t)/aa,0,1),t)<=eps)return true;
      if(bb>0 && value(t,clamp(-(bv+ab*t)/bb,0,1))<=eps)return true;
    }
    const det=aa*bb-ab*ab;
    if(aa<=0 || bb<=0 || det<=1e-12*aa*bb)return false;
    const t=(ab*bv-bb*av)/det,s=(ab*av-aa*bv)/det;
    return t>0 && t<1 && s>0 && s<1 && value(t,s)<=eps;
  }
  function buildIndex(items) {
    const box={left:Infinity,right:-Infinity,low:Infinity,high:-Infinity};
    for(const p of items){
      box.left=Math.min(box.left,p.left);box.right=Math.max(box.right,p.right);
      box.low=Math.min(box.low,p.low);box.high=Math.max(box.high,p.high);
    }
    const w=box.right-box.left,h=box.high-box.low;
    box.size=Math.max(w,h);
    if(items.length<=7)box.items=items;
    else{
      items.sort(w>h ? (a,b)=>a.left+a.right-b.left-b.right : (a,b)=>a.low+a.high-b.low-b.high);
      const mid=items.length>>1;box.first=buildIndex(items.slice(0,mid));box.last=buildIndex(items.slice(mid));
    }
    return box;
  }
  function intersects(a,b) {
    if(!overlap(a,b))return false;
    if(a.items&&b.items){
      for(const p of a.items)for(const q of b.items)
        if(overlap(p,q)&&touching(p.segment[0],p.segment[1],q.segment[0],q.segment[1]))return true;
      return false;
    }
    if(!a.items&&(b.items||a.size>=b.size))return intersects(a.first,b)||intersects(a.last,b);
    return intersects(a,b.first)||intersects(a,b.last);
  }
  function footprints(flows) {
    const fields=[];
    for(const flow of flows || []) {
      const lines=flowLines(flow.sim);
      if(lines.length)fields.push({lines,bounds:extent(lines),component:fields.length});
    }
    const index=g=>g.index || (g.index=buildIndex(g.lines.map(segment=>({...extent([segment]),segment}))));
    // Independently contour physically separate sources, even for sub-pixel gaps.
    // A bounding-box overlap alone is common for parallel diagonal plumes.
    for(let i=0;i<fields.length;i++)for(let j=0;j<i;j++){
      const a=fields[i],b=fields[j];
      if(a.component===b.component || !overlap(a.bounds,b.bounds) || !intersects(index(a),index(b)))continue;
      const old=b.component;
      for(const f of fields)if(f.component===old)f.component=a.component;
    }
    const groups=new Map();
    for(const f of fields){
      if(!groups.has(f.component))groups.set(f.component,[]);
      for(const line of f.lines)groups.get(f.component).push(line);
    }
    const project=p=>({x:p.u,y:.175,z:p.v});
    return [...groups.values()].flatMap(lines=>polygons(lines,null,.17).map(p=>zone(p,"plumeFootprint",project)));
  }

  function faceOf(block,n) {
    const a=(block.angle || 0)*Math.PI/180, c=finite(block.c)?block.c:Math.cos(a), s=finite(block.s)?block.s:Math.sin(a);
    const nx=n.x*c+n.z*s,nz=-n.x*s+n.z*c, y0=block.y0 || 0, y1=block.h;
    const axis=Math.abs(n.y)>=Math.max(Math.abs(nx),Math.abs(nz)) ? "y" : Math.abs(nx)>Math.abs(nz) ? "x" : "z";
    const sign=Math.sign(axis==="y"?n.y:axis==="x"?nx:nz)||1;
    const halfW=block.w/2,halfD=block.d/2;
    const clip={left:axis==="x" ? -halfD : -halfW, right:axis==="x" ? halfD : halfW,
      low:axis==="y" ? -halfD : y0,high:axis==="y" ? halfD : y1};
    return {axis,sign,clip,local(p,r){
      const dx=p.x-block.x,dz=p.z-block.z, x=c*dx+s*dz,z=-s*dx+c*dz;
      return sample(clamp(axis==="x"?z:x,clip.left,clip.right),clamp(axis==="y"?z:p.y,clip.low,clip.high),r);
    },world(p){
      const u=clamp(p.u,clip.left,clip.right),v=clamp(p.v,clip.low,clip.high);
      const x=axis==="x" ? sign*halfW : u, z=axis==="z" ? sign*halfD : axis==="x" ? u : v;
      const y=axis==="y" ? (sign>0 ? y1 : y0) : v;
      return {x:block.x+c*x-s*z,y,z:block.z+s*x+c*z};
    }};
  }
  const adjacentSizes=(a,b)=>b>a && b/a<=2.05 && b-a<=225;
  const across=(a,b)=>distance(a,b)<=Math.min(5,Math.max(2.5,3.5*(a.r+b.r)));
  function wetStrip(hits,lines) {
    const groups=new Map();
    for(const p of hits){if(!groups.has(p.diameter))groups.set(p.diameter,[]);groups.get(p.diameter).push(p);}
    const sizes=[...groups.keys()].sort((a,b)=>a-b);
    for(let k=0;k<sizes.length;k++){
      const row=groups.get(sizes[k]);
      for(let i=0;i<row.length;i++)for(let j=0;j<i;j++)if(across(row[i],row[j]))lines.push([row[i],row[j]]);
      if(!k || !adjacentSizes(sizes[k-1],sizes[k]))continue;
      const pairs=[];
      for(const p of groups.get(sizes[k-1])) {
        const q=row.find(h=>h.lane===p.lane);
        if(q && distance(p,q)<=Math.min(8,Math.max(3,7*(p.r+q.r)))){pairs.push([p,q]);lines.push([p,q]);}
      }
      // Fill a short belt when *both* consecutive size classes of *both* streamlines
      // have landed on this very face. Leave gaps across missing classes and other receptors.
      for(let i=0;i<pairs.length;i++)for(let j=0;j<i;j++){
        const [a,b]=pairs[i],[c,d]=pairs[j];
        if(!across(a,c)||!across(b,d))continue;
        const n=Math.ceil(Math.max(distance(a,c),distance(b,d))/Math.max(.18,1.35*Math.min(a.r,b.r,c.r,d.r)));
        for(let m=1;m<n;m++)lines.push([mix(a,c,m/n),mix(b,d,m/n)]);
      }
    }
  }
  function closeUntagged(hits,lines) {
    // Older callers may supply only a source ID. Interpolate only neighbouring
    // sample supports; this cannot bridge separate contact stretches across a wall.
    const bins=new Map(),cell=.6;
    for(const p of hits) {
      const key=Math.floor(p.u/cell)+","+Math.floor(p.v/cell), prev=bins.get(key);
      if(!prev || p.r>prev.r)bins.set(key,p);
    }
    for(const p of bins.values()) {
      const u=Math.floor(p.u/cell),v=Math.floor(p.v/cell),reach=Math.ceil((p.r+1.7)/cell);
      for(let j=0;j<=reach;j++)for(let i=j===0 ? 1 : -reach;i<=reach;i++){
        const q=bins.get((u+i)+","+(v+j));if(!q)continue;
        const d=distance(p,q),r=p.r+q.r;
        if(d>r && d<=r+Math.min(.55,.8*Math.min(p.r,q.r)))lines.push([p,q]);
      }
    }
  }
  function surfaceLines(group) {
    const lines=group.hits.map(p=>[p,p]),sources=new Map();
    for(const p of group.hits) {
      if(p.source==null)continue;
      if(!sources.has(p.source))sources.set(p.source,[]);
      sources.get(p.source).push(p);
    }
    for(const hits of sources.values()){
      const lanes=new Map(),settled=[],other=[];
      for(const p of hits) {
        if(group.kind==="deposition" && p.lane!=null && finite(p.diameter))settled.push(p);
        else if(group.kind==="impact" && p.lane!=null && finite(p.step)){
          if(!lanes.has(p.lane))lanes.set(p.lane,[]);lanes.get(p.lane).push(p);
        } else other.push(p);
      }
      for(const values of lanes.values()){
        values.sort((a,b)=>a.step-b.step);
        let strip=[];
        for(const p of values){
          const prev=strip[strip.length-1];
          if(prev && (p.step-prev.step>2 || distance(prev,p)>12)){strokes(strip,lines,.04);strip=[];}
          strip.push(p);
        }
        strokes(strip,lines,.04);
      }
      if(settled.length)wetStrip(settled,lines);
      if(other.length>1)closeUntagged(other,lines);
    }
    return lines;
  }
  function create() {
    const groups=new Map();
    return {
      hit(block,point,normal,radius=.45,kind="impact",source){
        if(!block || !point || !normal || ![block.x,block.z,block.w,block.d,block.h,point.x,point.y,point.z,
          normal.x,normal.y,normal.z,radius].every(finite) || !(block.w>0 && block.d>0))return;
        const frame=faceOf(block,normal);
        const key=JSON.stringify([block.id,block.x,block.z,block.w,block.d,block.y0||0,block.h,
          block.c??block.angle,block.s,frame.axis,frame.sign,kind]);
        if(!groups.has(key))groups.set(key,{frame,kind,hits:[]});
        const group=groups.get(key), p=group.frame.local(point,Math.max(.035,radius));
        if(source && typeof source==="object"){
          p.source=source.id;p.lane=source.lane;p.step=source.step;p.diameter=source.diameter;
        } else p.source=source;
        group.hits.push(p);
      },
      zones(){
        const out=[];
        for(const group of groups.values()){
          const step=group.hits.reduce((s,p)=>Math.min(s,p.r/3),.13);
          for(const p of polygons(surfaceLines(group),group.frame.clip,step))
            out.push(zone(p,group.kind,group.frame.world));
        }
        return out;
      }
    };
  }
  return {footprints,create};
})();


const LayoutAnalysis=(()=>{
  const M=LayoutModel,G=SiteGeometry,clamp=M.clamp;
  const V=(x,y,z)=>({x,y,z}), dot=(a,b)=>a.x*b.x+a.z*b.z;
  const between=(a,b,u)=>V(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.z+(b.z-a.z)*u);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
  const at=(f,d,side=0,h=0)=>V(f.x+f.n.x*d+f.side.x*side,f.y+h,f.z+f.n.z*d+f.side.z*side);
  const sat=T=>.61094*Math.exp(17.625*T/(T+243.04));
  const humidity=(T,rh)=>{const p=clamp(sat(T)*rh,.001,99);return .62198*p/(101.325-p);};
  function fogCurve(air,rh,out,sim){
    const a=humidity(air,rh/100),b=humidity(out,1),ha=1.006*air+a*(2501+1.86*air),hb=1.006*out+b*(2501+1.86*out);
    const curve=[];
    for(let i=0;i<sim.lanes[0].length;i++){
      const f=1/(1+i*sim.dt*(.55+.5*(1-sim.energy)))**1.25;
      const w=a+(b-a)*f,h=ha+(hb-ha)*f,temp=(h-2501*w)/(1.006+1.86*w);
      curve.push(clamp((w-humidity(temp,1))*2200,0,1));
    }
    return curve;
  }
  function estimate(s,wind){
    const blocks=M.obstacles(s),terrain=s.objects.map(o=>({o,b:G.footprint(o)}));
    const fields=PlumeFields.create(),access=LayoutPlacement.inspect(s,blocks),framing=LayoutPlacement.inletObstacles(s);
    const shapes={paths:[],zones:[],markers:[],volumes:[],labels:[],lengths:[]},flows=[],issues=[],issueIds=new Set();
    const wetContacts=[],wireMarkers=new Set(),up=V(0,1,0);
    const groundBlock=M.box(0,0,900,900,0,0,'ground');
    const coverHeight={road:.085,path:.075,river:.079,pond:.079,housing:.044};
    const covers=terrain.filter(r=>Object.hasOwn(coverHeight,r.o.kind)).map(r=>({...r,b:{...r.b,h:coverHeight[r.o.kind]}}));
    for(const pad of s.pads||[])covers.push({b:{...G.footprint(pad),h:.018,id:'p'+pad.id}});
    const wireList=LayoutReceptors.wires(terrain),rows=LayoutRules.rows(s),faces=new Map(s.towers.map(t=>[t.id,G.inlets(t)]));
    const issue=(t,id,kind,text)=>{const key=[t.id,id,kind].join('/');if(!issueIds.has(key)){issueIds.add(key);issues.push({t:t.id,id,kind,text});}};
    let source=0;
    const path=(kind,points,extra)=>{if(points.length>1)shapes.paths.push({kind,points,source,...extra});};
    const zone=(kind,points)=>shapes.zones.push({kind,points});
    function wallPatch(t,b,p,n,kind,r,sample){
      fields.hit(b,p,n,r,kind,{id:t.id,...sample});
    }
    function onCover(point,cover){
      if(!G.inside(point,cover.b))return false;
      const kind=cover.o?.kind;
      return kind!=='pond'&&kind!=='river'||!!LayoutReceptors.ground(point,[cover]);
    }
    function groundAt(point){
      return covers.find(c=>onCover(point,c));
    }
    function groundHit(a,b){
      if(a.y<=b.y||b.y>.1)return null;
      const test=(block,cover)=>{
        const u=(a.y-block.h)/(a.y-b.y);
        if(u<0||u>1)return null;
        const point=between(a,b,u);
        if(cover&&!onCover(point,cover))return null;
        return {u,point,n:up,cover,ground:block};
      };
      let first=test(groundBlock,null);
      for(const cover of covers){
        let hit=test(cover.b,cover);
        if(!hit&&(cover.o?.kind==='road'||cover.o?.kind==='path')&&!G.inside(a,cover.b)){
          const curb=slabHit(a,b,cover.b);
          if(curb&&curb.n.y===0)hit={u:curb.u,point:curb.point,n:curb.n,cover,ground:cover.b};
        }
        if(hit&&(!first||hit.u<first.u))first=hit;
      }
      return first;
    }
    function coverRadius(point,block,radius){
      // Rectangular recipients are clipped on their own face by the renderer.
      // Locally trim irregular shorelines and ground marks straddling another material.
      if(block.id!=='ground'&&!covers.some(c=>c.b===block&&['river','pond'].includes(c.o?.kind)))return radius;
      let safe=radius;
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a);
        const same=d=>(groundAt({x:point.x+d*dx,z:point.z+d*dz})?.b.id??'ground')===block.id;
        if(same(safe))continue;
        let lo=0,hi=safe;
        for(let k=0;k<8;k++){const m=(lo+hi)/2;if(same(m))lo=m;else hi=m;}
        safe=lo;
      }
      return safe;
    }
    function wet(t,block,point,normal,radius,arrival,kind,route){
      if(radius<.035)return;
      wetContacts.push({source:t.id,receptorId:block.id,point,normal,block,radius,arrival,kind,route});
    }
    function fogAt(sim,age){
      const index=age/sim.dt,i=Math.floor(index);
      if(i<0||i>=sim.fog.length)return 0;
      return sim.fog[i]+((sim.fog[i+1]??sim.fog[i])-sim.fog[i])*(index-i);
    }
    function nearest(p,b){
      const q=M.local(p,b),hx=b.w/2,hz=b.d/2,lo=b.y0||0;
      const dx=Math.max(0,Math.abs(q.x)-hx),dz=Math.max(0,Math.abs(q.z)-hz),dy=Math.max(0,p.y-b.h,lo-p.y);
      const dist=Math.hypot(dx,dy,dz);
      let x=clamp(q.x,-hx,hx),z=clamp(q.z,-hz,hz),y=clamp(p.y,lo,b.h),n;
      if(p.y>=b.h&&dy>=Math.max(dx,dz))n=V(0,1,0);
      else if(p.y<lo&&dy>=Math.max(dx,dz))return null;
      else if(Math.abs(q.x)-hx>Math.abs(q.z)-hz){x=(Math.sign(q.x)||1)*hx;n=V(Math.sign(x)*b.c,0,Math.sign(x)*b.s);}
      else{z=(Math.sign(q.z)||1)*hz;n=V(-Math.sign(z)*b.s,0,Math.sign(z)*b.c);}
      const v=G.world(b,x,z);return {point:V(v.x,y,v.z),n,dist};
    }
    function slabHit(a,p,b){
      const A=M.local(a,b),B=M.local(p,b),d=[B.x-A.x,p.y-a.y,B.z-A.z],orig=[A.x,a.y,A.z],extent=[[-b.w/2,b.w/2],[b.y0||0,b.h],[-b.d/2,b.d/2]];
      let entry=0,end=1,axis=-1,sign=1;
      for(let k=0;k<3;k++){
        if(Math.abs(d[k])<1e-9){if(orig[k]<extent[k][0]||orig[k]>extent[k][1])return null;continue;}
        const l=(extent[k][0]-orig[k])/d[k],h=(extent[k][1]-orig[k])/d[k],enter=Math.min(l,h);
        if(enter>entry){entry=enter;axis=k;sign=l<h?-1:1;}
        end=Math.min(end,Math.max(l,h));if(end<entry)return null;
      }
      if(axis<0)return null;
      const n=axis===1?V(0,sign,0):axis===0?V(sign*b.c,0,sign*b.s):V(-sign*b.s,0,sign*b.c);
      return {u:entry,b,n,point:between(a,p,entry)};
    }
    function clearRoute(points,solids){
      for(const b of solids){
        for(let i=0;i<points.length;i++){
          const p=points[i];
          if(p.y>(b.y0||0)&&p.y<b.h&&G.inside(p,b,-1e-6))return false;
          if(i&&slabHit(points[i-1],p,b))return false;
        }
      }
      return true;
    }
    function roundRoute(anchors,solids){
      const points=anchors.filter((p,i)=>i===0||distance(anchors[i-1],p)>.0001);
      if(points.length<2||!clearRoute(points,solids))return [];
      const result=[points[0]];
      for(let i=1;i<points.length-1;i++){
        const a=points[i-1],b=points[i],c=points[i+1],ab=distance(a,b),bc=distance(b,c);
        const radius=Math.min(.65,ab*.28,bc*.28),from=between(b,a,radius/ab),to=between(b,c,radius/bc);
        result.push(from);
        for(let j=1;j<=4;j++){const u=j/4;result.push(between(between(from,b,u),between(b,to,u),u));}
      }
      result.push(points[points.length-1]);
      return clearRoute(result,solids)?result:points;
    }
    function timedReturn(points,start,jet){
      // Residence times on the schematic return branch follow its arc length.
      // A wind-driven descending leg slows relative to the initial discharge.
      const times=[start];
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i],length=distance(a,b),rise=(b.y-a.y)/Math.max(.0001,length);
        const blend=clamp(rise,0,1),down=clamp(-rise,0,1);
        const speed=clamp((.44+.45*wind.speed+.13*jet)*(1-.30*down)*(1-blend)+Math.max(.35,jet*.87)*blend,.35,20);
        times.push(times[i-1]+length/speed);
      }
      return times;
    }
    function emitLane(sim,index,stop){
      const lane=sim.lanes[index],end=Math.min(stop??sim.life,sim.life,(lane.length-1)*sim.dt);
      const last=Math.floor(end/sim.dt),points=lane.slice(0,last+1),times=points.map((_,i)=>i*sim.dt);
      if(end-times[last]>1e-6&&last+1<lane.length){
        points.push(between(lane[last],lane[last+1],(end-times[last])/sim.dt));times.push(end);
      }
      path('plume',points,{times,route:'air:'+index});
    }
    function connectWetTraces(sim,drawn,feeds,start){
      const until=index=>drawn.has(index)?sim.life:feeds.get(index)??-1;
      const surfaces=new Map();
      for(let i=start;i<wetContacts.length;i++){
        const w=wetContacts[i],b=w.block,n=w.normal,index=Number(w.route.slice(4));
        const face=[b.id,b.x,b.z,b.h,n.x,n.y,n.z].join('/');
        if(!surfaces.has(face))surfaces.set(face,new Map());
        const candidates=surfaces.get(face);
        if(!candidates.has(index))candidates.set(index,{first:w.arrival,weight:0});
        const candidate=candidates.get(index);
        candidate.first=Math.min(candidate.first,w.arrival);candidate.weight+=w.radius;
      }
      // Keep one visible carrier for each touched face. Existing main streamlines
      // and capture feeders take precedence. Face order avoids adding duplicate carriers.
      for(const candidates of [...surfaces.values()].sort((a,b)=>a.size-b.size)){
        const available=[...candidates];
        if(available.some(([index,c])=>c.first<=until(index)+1e-7))continue;
        const existing=available.filter(([index])=>feeds.has(index));
        const options=existing.length?existing:available;
        const [best]=options.reduce((a,b)=>b[1].weight>a[1].weight?b:a);
        feeds.set(best,sim.life);
      }
      for(const [index,stop] of feeds)emitLane(sim,index,stop);
      let count=start;
      for(let i=start;i<wetContacts.length;i++){
        const w=wetContacts[i],index=Number(w.route.slice(4));
        if(w.arrival<=until(index)+1e-7)wetContacts[count++]=w;
      }
      wetContacts.length=count;
    }
    const obstructs=(b,f)=>b.h>f.y-f.height/2+.03&&(b.y0||0)<f.y+f.height/2-.03;
    function facingTarget(b,f,y){
      if(typeof b.id!=='string'||b.framePart)return false;
      return (faces.get(+b.id.slice(1))||[]).some(other=>{
        if(dot(f.n,other.n)>=-.72||Math.abs(other.y-y)>=(other.height+f.height)/2)return false;
        const dx=other.x-f.x,dz=other.z-f.z,along=dx*f.n.x+dz*f.n.z;
        const lateral=Math.abs(dx*f.side.x+dz*f.side.z);
        return along>0&&lateral<(f.span+Math.abs(dot(f.side,other.side))*other.width)/2;
      });
    }
    function inletDraw(t,f,others){
      const limits=LayoutPlacement.inletLimits(t),restricted=[];
      for(const b of others){
        const clearance=LayoutPlacement.distanceInFront(f,b);
        const req=facingTarget(b,f,f.y)?limits.pair:limits.wall;
        if(clearance+.0005<req)restricted.push({b,clearance,req});
      }
      for(const fraction of [-.44,-.22,0,.22,.44]){
        const origin=at(f,.01,f.width*fraction);let available=Infinity;
        for(const b of others)if(obstructs(b,f))available=Math.min(available,G.ray(origin,f.n,b)+.01);
        const len=Math.min(Math.max(4,limits.wall*1.6),available-.055),pts=[];
        if(len<=.05||t.exit[t.type]<=0)continue;
        for(let i=0;i<=8;i++){const k=1-i/8;pts.push(at(f,.025+(len-.025)*k,f.width*fraction,.14*Math.sin(Math.PI*k)));}
        path('intake',pts);
      }
      if(!restricted.length)return;
      const depth=Math.max(...restricted.map(r=>r.req));
      const corners=LayoutPlacement.prism(f,depth);
      shapes.volumes.push({t:t.id,face:f.face,span:f.span,height:f.height,depth,corners});
      const dims=[f.span,f.height,depth].map(M.mm).join(' × ')+' мм';
      shapes.labels.push({kind:'inlet',t:t.id,point:at(f,depth,.15*f.span,f.height/2),text:'Всас · '+dims,title:'Длина стороны × высота окна × требуемый отступ'});
      for(const r of restricted.sort((a,b)=>a.clearance-b.clearance)){
        issue(t,r.b.id,'inlet','Стеснён всас со стороны '+M.sector(M.bearingOf(f.n.x,f.n.z))+'. Свободно '+M.mm(r.clearance)+' мм, требуется '+M.mm(r.req)+' мм. Штриховкой показан весь объём '+dims+'.');
      }
    }
    function returnPaths(t,sim,others){
      const b0=G.casing(t),top=M.outlet(t),jet=t.exit[t.type];
      if(!sim.strength||wind.speed<.3||jet<=0)return;
      b0.y0=M.base(t);
      const solids=[b0,...others];
      for(const [blockIndex,b] of others.entries()){
        if(typeof b.id==='string'||b.h<=top+.15||(b.y0||0)>top)continue;
        const hit=G.surface({x:t.tx,z:t.tz},b),dx=hit.x-t.tx,dz=hit.z-t.tz,dist=Math.hypot(dx,dz);
        if(dist<.1)continue;
        const n={x:dx/dist,z:dz/dist},w=dot(n,wind),g=G.gap(b0,b).d,dh=b.h-top;
        if(Math.abs(w)<.38||g>Math.min(23,dh*(w>0?1.05:1.5)+1.4))continue;
        const balance=jet/(1+wind.speed),lift=.55+balance*Math.sqrt(Math.max(.5,g)*M.jetScale(t));
        if(dh<lift*(w>0?1.0:1.25))continue;
        const f=faces.get(t.id).slice().sort((x,y)=>dot(y.n,n)-dot(x.n,n))[0],faceDot=dot(f.n,n);
        if(faceDot<.2&&g>Math.max(1.8,dh*.36))continue;
        const y=clamp(top+lift*(w>0?1:.55),top+.1,b.h-.06),standOff=clamp(g*.24,.045,.20);
        const branch=sim.lanes[0][0],rise=V(t.tx+n.x*Math.min(.18,dist*.06),top+.55*(y-top),t.tz+n.z*Math.min(.18,dist*.06));
        const turn=V(hit.x-n.x*standOff,y,hit.z-n.z*standOff),low=V(turn.x,f.y+.42,turn.z);
        const gate=at(f,clamp(g*.42,.075,.9),0,.14),end=at(f,.045);
        const upper=[branch,rise,turn,low];
        if(!clearRoute(upper,solids))continue;
        let lower=[low,gate,end];
        if(!clearRoute(lower,solids)){
          const expanded={...b0,w:b0.w+.46,d:b0.d+.46};
          const ring=G.corners(expanded).map(p=>V(p.x,f.y+.32,p.z));
          let bestLength=Infinity,best=null;
          for(let i=0;i<4;i++)for(const dir of [-1,1]){
            const detour=[];
            for(let j=0;j<4;j++){
              detour.push(ring[(i+4+j*dir)%4]);
              const candidate=[low,...detour,gate,end];
              const len=candidate.slice(1).reduce((sum,p,k)=>sum+distance(p,candidate[k]),0);
              if(len<bestLength&&clearRoute(candidate,solids)){bestLength=len;best=candidate;}
            }
          }
          if(!best)continue;
          lower=best;
        }
        const pts=roundRoute([...upper,...lower.slice(1)],solids);if(pts.length<2)continue;
        const times=timedReturn(pts,0,jet),route='wall:'+b.id+':'+blockIndex;
        path('return',pts,{times,route});
        zone('recirc',[at(f,.065,-f.width*.45,-f.height*.4),at(f,.065,f.width*.45,-f.height*.4),at(f,.065,f.width*.45,f.height*.4),at(f,.065,-f.width*.45,f.height*.4)]);
        shapes.markers.push({kind:'recirc',...end});
        issue(t,b.id,'return',(w>0?'Ветер направлен к высокой стене. Поток может опуститься вдоль фасада и вернуться во всас.':'Градирня в ветровой тени высокой стены. Обратное течение может затянуть выброс во всас.')+' Выпуск +'+M.mm(top)+' мм, препятствие +'+M.mm(b.h)+' мм.');
        // Project the same descending streamline that drives the arrows and vapour.
        // Only the part of its envelope that meets the facade contributes a surface mark.
        const reach=clamp(.26+.11*M.jetScale(t),.26,.72);let step=0;
        for(let i=1;i<pts.length;i++){
          const count=Math.max(1,Math.ceil(distance(pts[i-1],pts[i])/.23));
          for(let j=1;j<=count;j++,step++){
            const u=j/count,p=between(pts[i-1],pts[i],u),contact=nearest(p,b);
            if(!contact||contact.dist>=reach||Math.abs(contact.n.y)>.5)continue;
            const radius=Math.sqrt(reach*reach-contact.dist*contact.dist),age=times[i-1]+u*(times[i]-times[i-1]);
            wallPatch(t,b,contact.point,contact.n,'impact',radius,{lane:-1-blockIndex,step});
            if(fogAt(sim,age)>.012)wet(t,b,contact.point,contact.n,radius,age,'mist',route);
            issue(t,b.id,'cloud','Влажный выброс может касаться фасада. Красное поле показывает участок контакта.');
          }
        }
      }
    }
    function airHits(t,sim,others){
      if(!sim.strength)return;
      const drawn=new Set(t.id===s.activeId?[0,6,13]:[0,11]),feeds=new Map(),wetStart=wetContacts.length;
      const sourceBox=G.casing(t);sourceBox.y0=M.base(t);
      const solids=[sourceBox,...others];
      for(const index of drawn)emitLane(sim,index);
      for(const [laneIndex,lane] of sim.lanes.entries())for(let j=0;j<lane.length;j+=2){
        const age=j*sim.dt;if(age>sim.life)break;
        const p=lane[j],fraction=age/sim.life,r=.22+fraction*(.75+sim.energy*1.1),route='air:'+laneIndex;
        for(const b of others){
          if(Math.abs(p.x-b.x)>Math.max(b.w,b.d)+r||Math.abs(p.z-b.z)>Math.max(b.w,b.d)+r)continue;
          const h=nearest(p,b);if(!h||h.dist>r)continue;
          wallPatch(t,b,h.point,h.n,'impact',.44+.45*fraction,{lane:laneIndex,step:j});
          if(sim.fog[j]>.012)wet(t,b,h.point,h.n,Math.sqrt(Math.max(0,r*r-h.dist*h.dist)),age,'mist',route);
          issue(t,b.id,'cloud',typeof b.id==='string'?'Оболочка влажного шлейфа касается корпуса соседней градирни.':'Оболочка влажного шлейфа достигает фасада или кровли.');
        }
        if(wireList.length){
          const w=LayoutReceptors.wireHit(p,r,wireList);
          if(w){const key='w/'+t.id+'/'+w.id+'/'+Math.round(w.v.x/2)+'/'+Math.round(w.v.z/2);
            if(!wireMarkers.has(key)){wireMarkers.add(key);shapes.markers.push({kind:'impact',...w.v});}
            issue(t,w.id,'cloud','Оболочка влажного шлейфа пересекает провод или опору ЛЭП.');
          }
        }
        if(p.y-r<3){
          const cover=groundAt(p),surface=cover?.b||groundBlock,dy=p.y-surface.h;
          if(dy>=0&&dy<r&&sim.fog[j]>.012){
            const point=V(p.x,surface.h,p.z),radius=coverRadius(point,surface,Math.sqrt(r*r-dy*dy));
            wet(t,surface,point,up,radius,age,'mist',route);
          }
          if(cover?.o){
            const {o,b}=cover;
            if(p.y-r<.14){
              wallPatch(t,{...b,h:.13},V(p.x,.13,p.z),V(0,1,0),'impact',.65,{lane:laneIndex,step:j});
              issue(t,o.id,'cloud','Оболочка влажного шлейфа достигает поверхности объекта.');
            }else if((o.kind==='road'||o.kind==='path')&&p.y-r<(o.kind==='road'?3:2)&&sim.fog[j]>.06){
              wallPatch(t,{...b,h:.13},V(p.x,.13,p.z),V(0,1,0),'impact',.55,{lane:laneIndex,step:j});
              issue(t,o.id,'visibility','Расчётный туман входит в полосу движения до '+(o.kind==='road'?3:2)+' м над покрытием. Поле показывает участок возможного ухудшения видимости.');
            }
          }
        }
        for(const u of s.towers){
          if(u.id===t.id||u.exit[u.type]<=0)continue;
          for(const f of faces.get(u.id)){
            const dx=p.x-f.x,dz=p.z-f.z,out=dx*f.n.x+dz*f.n.z,side=Math.abs(dx*f.side.x+dz*f.side.z);
            if(out<-.05||out>2.7||side>f.width*.5+r||Math.abs(p.y-f.y)>f.height*.5+r)continue;
            const obstruct=others.some(b=>b.id!=='t'+u.id&&obstructs(b,f)&&G.ray(at(f,.025,clamp(dx*f.side.x+dz*f.side.z,-f.width*.45,f.width*.45)),f.n,b)<out-.06);if(obstruct)continue;
            const id='t'+u.id,key=[t.id,id,'cross'].join('/');if(issueIds.has(key))continue;
            const end=at(f,.045),gate=at(f,Math.max(.13,out*.45),clamp((dx*f.side.x+dz*f.side.z)*.35,-f.width*.28,f.width*.28),.12);
            const pts=roundRoute([p,gate,end],solids);if(pts.length<2)continue;
            const times=timedReturn(pts,age,u.exit[u.type]);
            path('return',pts,{times,route:'capture:'+u.id,feedRoute:route});
            if(!drawn.has(laneIndex))feeds.set(laneIndex,Math.max(age,feeds.get(laneIndex)||0));
            shapes.markers.push({kind:'recirc',...end});
            zone('recirc',[at(f,.065,-f.width*.45,-f.height*.4),at(f,.065,f.width*.45,-f.height*.4),at(f,.065,f.width*.45,f.height*.4),at(f,.065,-f.width*.45,f.height*.4)]);
            issue(t,id,'cross','Влажный выброс доходит до области всаса ГР-'+u.id+'.');
          }
        }
      }
      connectWetTraces(sim,drawn,feeds,wetStart);
    }
    function droplets(t,sim,others){
      if(t.flow<=0||sim.obstructed)return {landed:0,airborne:0,samples:[]};
      const result={landed:0,airborne:0};

      const samples=[];const normals=[100,200,400,600],speeds=[.27,.72,1.62,2.47],dt=.24,jet=t.exit[t.type],jetFactor=M.jetScale(t);
      const full=s.towers.length<=4||s.activeId===t.id;
      const body=G.casing(t),mid=sim.lanes[0][0],axial=t.type==='axial';
      const rx=axial?.76*jetFactor:body.w*(1.70/3.60),rz=axial?rx:body.d*(1.10/2.40);
      // Sample both ends of the discharge diameter in the wind direction and its centre.
      // The upstream sample can return into the outlet while a downwind sample clears the casing.
      const lx=wind.speed?dot(wind,{x:body.c,z:body.s}):1,lz=wind.speed?dot(wind,{x:-body.s,z:body.c}):0;
      const length=Math.hypot(lx*rx,lz*rz),edge=G.world(body,rx*rx*lx/length,rz*rz*lz/length);
      const seeds=[mid,V(2*mid.x-edge.x,mid.y,2*mid.z-edge.z),V(edge.x,mid.y,edge.z)];
      for(let k=0;k<normals.length;k++)for(const [laneIdx,seed] of seeds.entries()){
        let p=seed,pts=[p],land=false;
        for(let step=1;step<=Math.ceil(90/dt);step++){
          const age=(step-.5)*dt,field=M.wallField(p,wind,others);
          const mix=1-Math.exp(-age/(.48+.12*jet));
          const vx=mix*(wind.speed*wind.x+field.fx),vz=mix*(wind.speed*wind.z+field.fz);
          const vy=jet/(1+age*(1.15+.19*wind.speed)/jetFactor)**1.36+.30*sim.energy*Math.exp(-age/6)+mix*field.fy-speeds[k];
          const q=V(p.x+dt*vx,p.y+dt*vy,p.z+dt*vz);
          let hit=groundHit(p,q);
          for(const b of blocks){
            if(Math.abs(p.x-b.x)>Math.max(b.w,b.d)+Math.abs(q.x-p.x)+1||Math.abs(p.z-b.z)>Math.max(b.w,b.d)+Math.abs(q.z-p.z)+1)continue;
            const candidate=slabHit(p,q,b);if(candidate&&(!hit||candidate.u<hit.u))hit=candidate;
          }
          const wire=wireList.length&&LayoutReceptors.wireCollision(p,q,wireList);if(wire&&(!hit||wire.u<hit.u))hit=wire;
          if(hit){
            const v=hit.point||between(p,q,hit.u);pts.push(v);result.landed++;land=true;
            const cover=hit.cover,surface=hit.b||hit.ground,age=(step-1+hit.u)*dt;
            const id=hit.id??(surface?.id==='ground'?null:surface?.id),kind=cover?.o?.kind;
            const atOutlet=id===body.id&&hit.n.y>.5?M.local(v,body):null;
            const caught=atOutlet&&(axial?Math.hypot(atOutlet.x/rx,atOutlet.z/rz)<=1:Math.abs(atOutlet.x)<=rx&&Math.abs(atOutlet.z)<=rz);
            const surfaceName=caught?'Возврат в собственный выпуск':hit.wire?'Провод или опора':hit.b?(hit.n.y>.5?'Верхняя поверхность':'Боковая поверхность'):(cover?'Покрытие / поверхность':'Земля');
            samples.push({d:normals[k],lane:laneIdx,id:id??null,point:v,surface:surfaceName,landed:true,arrival:age});
            if(caught)break;
            if(surface){
              const radius=hit.ground?coverRadius(v,surface,.36):.36;
              wet(t,surface,v,hit.n,radius,age,'drop','drops:'+laneIdx);
            }
            if(hit.wire||hit.b||['road','path','housing'].includes(kind)){
              if(!hit.wire)wallPatch(t,hit.b||{...surface,h:.145},v,hit.n,'deposition',.53,{lane:laneIdx,diameter:normals[k]});
              if(hit.wire)shapes.markers.push({kind:'deposition',...V(v.x+hit.n.x*.075,v.y+hit.n.y*.075,v.z+hit.n.z*.075)});
              issue(t,id,'drop','Траектория капель пересекает поверхность. Первая отмеченная фракция '+normals[k]+' мкм, точка на высоте '+M.mm(v.y)+' мм.');
            }else if(laneIdx===0||full){
              const ring=[];for(let j=0;j<=10;j++)ring.push(V(v.x+.34*Math.cos(j*Math.PI/5),.16,v.z+.34*Math.sin(j*Math.PI/5)));
              path('drift',ring);
            }
            break;
          }
          p=q;if(step%3===0)pts.push(p);
          if(Math.hypot(p.x-t.tx,p.z-t.tz)>165)break;
        }
        if(!land){result.airborne++;pts.push(p);samples.push({d:normals[k],lane:laneIdx,id:null,point:p,surface:'За пределами расчёта',landed:false});}
        if(full||laneIdx===0)path('drift',pts);
      }
      result.samples=samples;return result;
    }
    for(const t of s.towers){
      source=t.id;
      const others=blocks.filter(b=>b.id!=='t'+t.id),sim=M.simulate(t,wind,others);
      sim.fog=fogCurve(s.airT,s.rh,t.exhaustT,sim);
      const solids=others.concat(framing.filter(b=>b.id!=='t'+t.id));
      for(const f of faces.get(t.id))inletDraw(t,f,solids);
      airHits(t,sim,others);returnPaths(t,sim,others);
      flows.push({id:t.id,sim,drops:droplets(t,sim,others)});
    }
    shapes.zones.push(...PlumeFields.footprints(flows),...fields.zones());
    shapes.zones.push(...LayoutPlacement.guideZones(s,access));
    issues.push(...access.notes);
    for(const row of rows){
      if(row.t!==s.activeId&&row.id!=='t'+s.activeId)continue;
      const y=.24;shapes.lengths.push({a:V(row.a.x,y,row.a.z),b:V(row.b.x,y,row.b.z),bad:row.bad});
    }
    return {flows,shapes,issues,rows,wind,access,wetContacts};
  }
  return {estimate};
})();


const LayoutSection=(()=>{
  const M=LayoutModel,G=SiteGeometry;
  function svg(site,t,report,layers){
    const dir=report.wind,side={x:dir.z,z:-dir.x},e=(p,n)=>(p.x-t.tx)*n.x+(p.z-t.tz)*n.z;
    const active=report.shapes.paths.filter(p=>p.source===t.id&&(layers[p.kind]||p.kind==='return'&&layers.risks));
    const solids=M.obstacles(site),rects=[];
    function slice(b,base,id){
      const cr=G.corners(b),along=[];
      for(let k=0;k<4;k++){
        const a=cr[k],c=cr[(k+1)%4],va=e(a,side),vc=e(c,side);
        if(Math.abs(va)<.00001)along.push(e(a,dir));
        if(va*vc<0){const f=va/(va-vc);along.push(e(a,dir)+(e(c,dir)-e(a,dir))*f);}
      }
      if(along.length>1)rects.push({lo:Math.min(...along),hi:Math.max(...along),h:b.h,base,id});
    }
    for(const b of solids)slice(b,b.y0||0,b.id);
    for(const o of site.objects.filter(v=>v.kind==='road'||v.kind==='path'))slice({...G.footprint(o),h:.14},0,o.id);
    const points=active.flatMap(p=>p.points),x0=-Math.max(5,Math.min(20,Math.max(0,...points.map(p=>-e(p,dir))))),
      x1=Math.max(18,...points.map(p=>e(p,dir))),y1=Math.max(8,...points.map(p=>p.y+1),...rects.filter(r=>r.hi>x0&&r.lo<x1).map(r=>r.h+1));
    const W=820,H=208,left=42,right=13,top=17,bottom=33;
    const X=v=>left+(v-x0)*(W-left-right)/(x1-x0),Y=v=>H-bottom-v*(H-top-bottom)/y1,fix=v=>Number(v.toFixed(1));
    const xs=(x1-x0)>90?20:(x1-x0)>48?10:5,ys=y1>25?10:y1>11?5:2;
    const chunks=['<svg viewBox="0 0 820 208" role="img" aria-label="Высота и удаление шлейфа вдоль ветра"><defs><clipPath id="ct-profile-clip"><rect x="42" y="17" width="765" height="158"/></clipPath></defs><rect width="820" height="208" fill="#f7faf9"/>'];
    for(let x=Math.ceil(x0/xs)*xs;x<=x1;x+=xs)chunks.push('<path stroke="#dae4e0" d="M'+fix(X(x))+' 17V175"/><text x="'+fix(X(x))+'" y="190" text-anchor="middle">'+x+'</text>');
    for(let y=0;y<=y1;y+=ys)chunks.push('<path stroke="#dae4e0" d="M42 '+fix(Y(y))+'H807"/><text x="34" y="'+fix(Y(y)+4)+'" text-anchor="end">'+y+'</text>');
    chunks.push('<text x="8" y="13">H, м</text><text x="810" y="204" text-anchor="end">Вдоль ветра, м</text><g clip-path="url(#ct-profile-clip)">');
    for(const r of rects){
      const x=X(r.lo),ww=X(r.hi)-x,y=Y(r.h),hh=Math.max(2,Y(r.base)-y),tower=typeof r.id==='string';
      chunks.push('<rect x="'+fix(x)+'" y="'+fix(y)+'" width="'+fix(ww)+'" height="'+fix(hh)+'" fill="'+(tower?'#a7bcc1':'#d6dcda')+'" stroke="'+(tower?'#607b84':'#8c9d99')+'"><title>'+G.label(site,r.id)+'</title></rect>');
    }
    const color={plume:'#087673',intake:'#206bc1',drift:'#a15b09',return:'#bc1733'};
    for(const p of [...active].sort((a,b)=>(a.kind==='return')-(b.kind==='return'))){
      const pts=p.points;if(pts.length<2)continue;
      const d=pts.map((v,i)=>(i?'L':'M')+fix(X(e(v,dir)))+' '+fix(Y(v.y))).join('');
      chunks.push('<path d="'+d+'" fill="none" stroke="'+color[p.kind]+'" stroke-width="'+(p.kind==='return'?2.8:p.kind==='drift'?1.15:1.65)+'" '+(p.kind==='drift'?'stroke-dasharray="5 3"':'')+'/>');
      if(p.kind==='return'){const a=pts[pts.length-1];chunks.push('<circle cx="'+fix(X(e(a,dir)))+'" cy="'+fix(Y(a.y))+'" r="3" fill="#bc1733"/>');}
    }
    chunks.push('</g></svg>');return chunks.join('');
  }
  return {svg};
})();

/* Engineering overlays. All positions are world metres. Dashes follow arc length. */
const FlowAssets = (() => {
  "use strict";
  const T = THREE;
  const styles = {
    padFill: {color:"#d1d5cd", alpha:.61, order:1, physical:true},
    padRim: {color:"#435757", alpha:.93, width:1.9, order:2, physical:true},
    serviceFill: {color:"#ffce38", alpha:.48, order:5, physical:true},
    serviceHatch: {color:"#9a6400", alpha:.73, width:1, order:5.2, physical:true},
    serviceRim: {color:"#997016", alpha:.94, width:1.4, order:5.4, physical:true},
    plumeFootprintFill: {color:"#e44753", alpha:.17, order:6},
    footprintRim: {color:"#b95b62", alpha:.72, width:1.05, order:6.3},
    volumeFill: {color:"#dc2f38", alpha:.145, order:7},
    volumePlanFill: {color:"#dc2f38", alpha:.25, order:7},
    volumeHatch: {color:"#bb1d2e", alpha:.77, width:1.15, order:7.2},
    volumeRim: {color:"#a41123", alpha:.98, width:1.85, order:7.5},
    impactFill: {color:"#d31d32", alpha:.52, order:9, surfaceOffset:true},
    depositionFill: {color:"#db2b31", alpha:.48, order:9.1, surfaceOffset:true},
    inletFill: {color:"#e54939", alpha:.24, order:9.2},
    recircFill: {color:"#ca2b48", alpha:.22, order:9.4},
    hatch: {color:"#b32331", alpha:.7, width:1, order:10},
    rim: {color:"#9f1f2e", alpha:.94, width:1.55, order:11},
    gap: {color:"#385153", alpha:.92, width:1.25, order:13},
    short: {color:"#bd2532", alpha:1, width:1.85, order:13},
    drift: {color:"#a15b09", alpha:.76, width:1.35, order:14},
    plume: {color:"#087673", alpha:.98, width:1.8, order:15},
    intake: {color:"#206bc1", alpha:.98, width:1.85, order:16},
    return: {color:"#bc1733", alpha:.99, width:2.45, order:17},
    markHalo: {color:"#fffcf8", alpha:.95, order:18},
    mark: {color:"#ba1d31", alpha:1, order:19}
  };
  const pathLayers = {plume:"plume", intake:"intake", drift:"drift", return:"risks"};
  const zoneStyles = {
    plumeFootprint:{layer:"field", fill:"plumeFootprintFill", rim:"footprintRim"},
    service:{layer:"service", fill:"serviceFill", rim:"serviceRim"},
    pad:{layer:"pad", fill:"padFill", rim:"padRim", dashed:true},
    impact:{layer:"risks", fill:"impactFill", rim:"rim"},
    deposition:{layer:"risks", fill:"depositionFill", rim:"rim"},
    inlet:{layer:"risks", fill:"inletFill", rim:"rim", hatch:"hatch"},
    recirc:{layer:"risks", fill:"recircFill", rim:"rim", hatch:"hatch"}
  };
  const layerNames = ["plume", "intake", "drift", "risks", "gaps","field","service","pad"];
  const batchesByData = new WeakMap(), canvasCache = new WeakMap();
  const zero = {x:0,y:0,z:0}, EPS = 1e-7;
  const valid = p => p && Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z);
  const between = (a,b,t) => ({x:a.x+(b.x-a.x)*t, y:a.y+(b.y-a.y)*t, z:a.z+(b.z-a.z)*t});
  const distance = (a,b) => Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
  const enabled = (layers,key) => layers?.[key] !== false;
  function keyOf(layers,plan) {
    return layerNames.reduce((bits,name,i) => bits | (enabled(layers,name) ? 1<<i : 0), plan ? 1<<layerNames.length : 0);
  }
  function batchFor(batches,key) {
    if (!batches.has(key)) batches.set(key,{key, lines:[], triangles:[], glyphs:[]});
    return batches.get(key);
  }
  function line(batch,a,b) {
    batch.lines.push(a.x,a.y,a.z,b.x,b.y,b.z);
  }
  function triangle(batch,a,b,c) {
    batch.triangles.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
  }
  function glyph(batch,p,direction,shape,scale=1) {
    batch.glyphs.push({p,d:direction,shape,scale});
  }
  // Symbols are defined in CSS pixels so arrowheads stay legible at site scale.
  function ring(outer,inner=0,n=16) {
    const out=[];
    for(let i=0;i<n;i++){
      const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n;
      const ax=Math.cos(a),ay=Math.sin(a),bx=Math.cos(b),by=Math.sin(b);
      out.push(outer*ax,outer*ay,outer*bx,outer*by,inner*ax,inner*ay);
      if(inner)out.push(inner*ax,inner*ay,outer*bx,outer*by,inner*bx,inner*by);
    }
    return out;
  }
  const plus=[-2,-.45,2,-.45,2,.45,-2,-.45,2,.45,-2,.45,-.45,-2,.45,-2,.45,2,-.45,-2,.45,2,-.45,2];
  const cross=plus.map((_,i,a)=>i%2?(a[i-1]+a[i])*Math.SQRT1_2:(a[i]-a[i+1])*Math.SQRT1_2);
  const symbols = {
    arrow:[0,0,-8,3.9,-5.4,0, 0,0,-5.4,0,-8,-3.9],
    up:ring(3.6,2.5).concat(ring(1.15)), down:ring(3.6,2.5).concat(cross),
    tick:[-.68,-4,.68,-4,.68,4,-.68,-4,.68,4,-.68,4],
    halo:ring(4.8), impact:ring(3.65,1.5), recirc:ring(4.1,2.5).concat(ring(.85)),
    deposition:[0,-3.55,3.55,0,0,3.55,0,-3.55,0,3.55,-3.55,0]
  };
  function dashed(batch,a,b,s0,len,on,off) {
    const period=on+off,end=s0+len;
    for(let k=Math.floor(s0/period);k*period<end;k++){
      const lo=Math.max(s0,k*period),hi=Math.min(end,k*period+on);
      if(hi-lo>EPS)line(batch,between(a,b,(lo-s0)/len),between(a,b,(hi-s0)/len));
    }
  }
  function addPath(batches,path,plan) {
    const p=path.points.filter(valid);
    if(p.length<2)return;
    const batch=batchFor(batches,path.kind),parts=[];
    let length=0;
    for(let i=1;i<p.length;i++){
      const l=distance(p[i-1],p[i]);
      if(l>EPS){parts.push({a:p[i-1],b:p[i],l,start:length});length+=l;}
    }
    if(!parts.length)return;
    const dash=Math.max(.35,Math.min(.85,length/22));
    for(const v of parts){
      if(path.kind==="drift")dashed(batch,v.a,v.b,v.start,v.l,dash,dash*.75);
      else line(batch,v.a,v.b);
    }
    const count=Math.min(path.kind==="intake"?2:4,Math.max(1,Math.ceil(length/(path.kind==="return"?6.5:11))));
    let index=0;
    for(let n=0;n<count;n++){
      const along=length*(n+.72)/count;
      while(index<parts.length-1 && parts[index].start+parts[index].l<along)index++;
      const q=parts[index],t=(along-q.start)/q.l;
      const d={x:(q.b.x-q.a.x)/q.l,y:(q.b.y-q.a.y)/q.l,z:(q.b.z-q.a.z)/q.l};
      const vertical=plan && Math.hypot(d.x,d.z)<.12;
      const shape=vertical?(d.y>0?"up":"down"):"arrow";
      const scale=path.kind==="return"?1.13:path.kind==="drift"?.86:1;
      glyph(batch,between(q.a,q.b,t),vertical?zero:d,shape,scale);
    }
  }
  function cleanRing(points) {
    const p=[];
    for(const q of points)if(valid(q) && (!p.length||distance(p[p.length-1],q)>1e-6))p.push(q);
    if(p.length>2&&distance(p[0],p[p.length-1])<=1e-6)p.pop();
    return p;
  }
  function faceFrame(p) {
    const normal=new T.Vector3(),origin=new T.Vector3().copy(p[0]);
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length];
      normal.x+=(a.y-b.y)*(a.z+b.z);normal.y+=(a.z-b.z)*(a.x+b.x);normal.z+=(a.x-b.x)*(a.y+b.y);
    }
    if(normal.lengthSq()<1e-15)return;
    normal.normalize();
    const u=Math.abs(normal.x)<.85?new T.Vector3(1,0,0):new T.Vector3(0,0,1);
    u.addScaledVector(normal,-u.dot(normal)).normalize();
    const v=new T.Vector3().crossVectors(normal,u);
    return {normal,xy(q){const x=q.x-origin.x,y=q.y-origin.y,z=q.z-origin.z;return new T.Vector2(x*u.x+y*u.y+z*u.z,x*v.x+y*v.y+z*v.z);}};
  }
  function hatchFace(batch,rings,sparse) {
    const edges=[];let low=Infinity,high=-Infinity;
    for(const {points,uv} of rings){
      const bands=uv.map(q=>(q.y-q.x)*Math.SQRT1_2);
      for(let i=0;i<uv.length;i++){
        const j=(i+1)%uv.length;
        low=Math.min(low,bands[i]);high=Math.max(high,bands[i]);
        edges.push({a:points[i],b:points[j],ai:bands[i],aj:bands[j],u:uv[i].x+uv[i].y,du:uv[j].x+uv[j].y-uv[i].x-uv[i].y});
      }
    }
    const span=high-low;
    if(span<.002)return;
    const spacing=sparse?Math.max(.75,Math.min(1.65,span/5),span/24):Math.max(.25,Math.min(.82,span/8),span/54);
    const stripes=Math.max(1,Math.floor(span/spacing)),step=span/stripes;
    for(let k=0;k<stripes;k++){
      const at=low+(k+.5)*step,hits=[];
      for(const e of edges){
        if((e.ai<=at && e.aj>at)||(e.aj<=at && e.ai>at)){
          const f=(at-e.ai)/(e.aj-e.ai);
          hits.push({along:e.u+e.du*f,p:between(e.a,e.b,f)});
        }
      }
      hits.sort((a,b)=>a.along-b.along);
      for(let i=1;i<hits.length;i+=2)if(distance(hits[i-1].p,hits[i].p)>EPS)line(batch,hits[i-1].p,hits[i].p);
    }
  }
  function drawPolygon(batches,outer,holes,appearance){
    const boundary=cleanRing(outer);if(boundary.length<3)return false;
    const frame=faceFrame(boundary);if(!frame)return false;
    // Earcut indexes all rings in input order. The same local plane handles
    // a roof, vertical facade or a ground contour.
    const rings=[boundary,...(holes||[]).filter(Array.isArray).map(cleanRing).filter(h=>h.length>=3)]
      .map(points=>({points,uv:points.map(frame.xy)}));
    const flat=rings.flatMap(r=>r.points);
    const tris=T.ShapeUtils.triangulateShape(rings[0].uv,rings.slice(1).map(r=>r.uv));
    if(!tris.length)return false;
    const fill=batchFor(batches,appearance.fill);
    for(const [i,j,k] of tris)triangle(fill,flat[i],flat[j],flat[k]);
    if(appearance.rim){
      const rim=batchFor(batches,appearance.rim);
      for(const {points} of rings){
        let along=0;
        for(let i=0;i<points.length;i++){
          const a=points[i],b=points[(i+1)%points.length],len=distance(a,b);
          if(appearance.dashed)dashed(rim,a,b,along,len,1.30,.64);else line(rim,a,b);
          along+=len;
        }
      }
    }
    if(appearance.hatch)hatchFace(batchFor(batches,appearance.hatch),rings,appearance.sparse);
    return true;
  }
  function addVolume(batches,volume,plan) {
    const corners=volume.corners;if(corners?.length!==8||!corners.every(valid))return;
    const appearance={fill:plan?"volumePlanFill":"volumeFill",hatch:"volumeHatch"};
    const face=ids=>drawPolygon(batches,ids.map(i=>corners[i]),[],appearance);
    const rim=batchFor(batches,"volumeRim");
    if(plan){
      face([4,5,6,7]);
      for(let i=0;i<4;i++)line(rim,corners[4+i],corners[4+(i+1)%4]);
      return;
    }
    face([0,1,2,3]);face([4,5,6,7]);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;face([i,j,j+4,i+4]);
      line(rim,corners[i],corners[j]);line(rim,corners[i+4],corners[j+4]);line(rim,corners[i],corners[i+4]);
    }
  }
  function collect(data,layers,plan){
    if(!data)return [];
    const key=keyOf(layers,plan),cached=batchesByData.get(data);
    if(cached?.key===key&&cached.revision===data.revision)return cached.list;
    const result=new Map();
    for(const path of data.paths||[]){
      if(pathLayers[path.kind] && enabled(layers,pathLayers[path.kind]) && Array.isArray(path.points))addPath(result,path,plan);
    }
    const filled=new Set();
    for(const zone of data.zones||[]){
      const style=zoneStyles[zone.kind];
      if(!style||!enabled(layers,style.layer)||!Array.isArray(zone.points))continue;
      const appearance=zone.kind==="service"&&zone.blocked?{...style,hatch:"serviceHatch",sparse:true}:style;
      if(drawPolygon(result,zone.points,zone.holes,appearance))filled.add(zone.kind);
    }
    if(enabled(layers,"risks")){
      for(const v of data.volumes||[])addVolume(result,v,plan);
      for(const m of data.markers||[]){
        if(!valid(m)||!["deposition","recirc","impact"].includes(m.kind))continue;
        if(m.kind!=="recirc"&&filled.has(m.kind))continue;
        glyph(batchFor(result,"markHalo"),m,zero,"halo");glyph(batchFor(result,"mark"),m,zero,m.kind);
      }
    }
    if(enabled(layers,"gaps"))for(const measurement of data.lengths||[]){
      const {a,b,bad}=measurement;if(!valid(a)||!valid(b))continue;
      const q=batchFor(result,bad?"short":"gap"),len=distance(a,b);
      if(len<EPS){glyph(q,a,zero,"impact");continue;}
      const d={x:(b.x-a.x)/len,y:(b.y-a.y)/len,z:(b.z-a.z)/len};
      line(q,a,b);glyph(q,a,d,"tick");glyph(q,b,d,"tick");
    }
    const list=[...result.values()].sort((a,b)=>styles[a.key].order-styles[b.key].order);
    batchesByData.set(data,{key,revision:data.revision,list});
    return list;
  }

  const lineVertex=[
    "attribute vec3 other; attribute float side; uniform vec2 viewport; uniform float stroke;",
    "void main(){",
    "vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.0);",
    "vec4 b=projectionMatrix*modelViewMatrix*vec4(other,1.0);",
    "vec2 d=(b.xy/b.w-a.xy/a.w)*viewport; float len=max(length(d),0.00001);",
    "vec2 normal=vec2(-d.y,d.x)/len;",
    "a.xy+=normal*side*stroke*a.w/viewport; a.z-=0.000035*a.w; gl_Position=a;",
    "}"
  ].join("\n");
  const glyphVertex=[
    "attribute vec3 flowDir; attribute vec2 symbolOffset; uniform vec2 viewport;",
    "void main(){",
    "vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.0);",
    "vec4 b=projectionMatrix*modelViewMatrix*vec4(position+flowDir,1.0);",
    "vec2 d=(b.xy/b.w-a.xy/a.w)*viewport; float len=length(d);",
    "vec2 along=len>0.0001?d/len:vec2(1.0,0.0); vec2 across=vec2(-along.y,along.x);",
    "a.xy+=(along*symbolOffset.x+across*symbolOffset.y)*2.0*a.w/viewport;",
    "a.z-=0.000050*a.w; gl_Position=a;",
    "}"
  ].join("\n");
  const fragment=[
    "uniform vec3 tint; uniform float alpha;",
    "void main(){gl_FragColor=vec4(tint,alpha);",
    "#include <encodings_fragment>",
    "}"
  ].join("\n");
  function ribbons(lines) {
    const n=lines.length/6, pos=new Float32Array(n*12),other=new Float32Array(n*12),side=new Float32Array(n*4);
    const index=n*4<=65535?new Uint16Array(n*6):new Uint32Array(n*6);
    for(let i=0;i<n;i++){
      const k=i*6;
      for(let j=0;j<4;j++){
        const s=j<2?0:3,e=3-s,off=i*12+j*3;
        for(let t=0;t<3;t++){pos[off+t]=lines[k+s+t];other[off+t]=lines[k+e+t];}
      }
      side.set([-1,1,1,-1],i*4);
      const a=i*4;index.set([a,a+1,a+2,a+2,a+1,a+3],i*6);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.BufferAttribute(pos,3));geometry.setAttribute("other",new T.BufferAttribute(other,3));
    geometry.setAttribute("side",new T.BufferAttribute(side,1));geometry.setIndex(new T.BufferAttribute(index,1));
    return geometry;
  }
  function glyphGeometry(glyphs) {
    const pos=[],tangent=[],offset=[];
    for(const g of glyphs){const pts=symbols[g.shape];
      for(let i=0;i<pts.length;i+=2){
        pos.push(g.p.x,g.p.y,g.p.z);tangent.push(g.d.x,g.d.y,g.d.z);offset.push(pts[i]*g.scale,pts[i+1]*g.scale);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(pos,3));geometry.setAttribute("flowDir",new T.Float32BufferAttribute(tangent,3));
    geometry.setAttribute("symbolOffset",new T.Float32BufferAttribute(offset,2));return geometry;
  }
  function make(data,layers={},plan=false) {
    const group=new T.Group(),viewport=new T.Vector2(1,1);
    group.name="Инженерные линии и зоны";
    for(const q of collect(data,layers,plan)){
      const s=styles[q.key],color=new T.Color(s.color).convertSRGBToLinear();
      const common={transparent:true,side:T.DoubleSide,depthTest:!plan||!!s.physical,depthWrite:false,toneMapped:false};
      function add(geo,mat,suffix,order){
        const mesh=new T.Mesh(geo,mat);mesh.name=q.key+"-"+suffix;mesh.renderOrder=order;mesh.frustumCulled=false;
        if(mat.isShaderMaterial)mesh.onBeforeRender=(renderer)=>{renderer.getSize(viewport);};
        group.add(mesh);
      }
      function shader(vertexShader){
        return new T.ShaderMaterial({...common,vertexShader,fragmentShader:fragment,
          uniforms:{tint:{value:color},alpha:{value:s.alpha},viewport:{value:viewport},stroke:{value:s.width||1}}});
      }
      if(q.triangles.length){
        const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(q.triangles,3));
        add(g,new T.MeshBasicMaterial({...common,color,opacity:s.alpha,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:s.surfaceOffset?-3:-2}),"fill",s.order);
      }
      if(q.lines.length)add(ribbons(q.lines),shader(lineVertex),"lines",s.order);
      if(q.glyphs.length)add(glyphGeometry(q.glyphs),shader(glyphVertex),"symbols",s.order+.1);
    }
    return group;
  }

  // Orthographic projection used by both scene cameras. Keep the software overlay
  // cached while only the cloud particles move.
  function projection(screen) {
    const a=screen(new T.Vector3()),x=screen(new T.Vector3(1,0,0)),y=screen(new T.Vector3(0,1,0)),z=screen(new T.Vector3(0,0,1));
    const basis=[a,x,y,z].flatMap(p=>[p.x,p.y,p.z]).join(",");
    return {basis,at:(px,py,pz)=>({
      x:a.x+px*(x.x-a.x)+py*(y.x-a.x)+pz*(z.x-a.x),
      y:a.y+px*(x.y-a.y)+py*(y.y-a.y)+pz*(z.y-a.y),
      z:a.z+px*(x.z-a.z)+py*(y.z-a.z)+pz*(z.z-a.z)
    })};
  }
  function clipLine(ctx,a,b,visible,width,height){
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
    let enter=0,leave=1;
    for(const [p,q] of [[-dx,a.x+4],[dx,width+4-a.x],[-dy,a.y+4],[dy,height+4-a.y]]){
      if(Math.abs(p)<EPS){if(q<0)return;continue;}
      const r=q/p;if(p<0)enter=Math.max(enter,r);else leave=Math.min(leave,r);
    }
    if(leave<=enter)return;
    if(!visible){ctx.moveTo(a.x+dx*enter,a.y+dy*enter);ctx.lineTo(a.x+dx*leave,a.y+dy*leave);return;}
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)*(leave-enter)/3));
    let drawing=false;
    for(let i=0;i<steps;i++){
      const t=enter+(leave-enter)*(i+.5)/steps;
      if(visible({x:a.x+dx*t,y:a.y+dy*t,z:a.z+dz*t-.000035})){
        if(!drawing){const from=enter+(leave-enter)*i/steps;ctx.moveTo(a.x+dx*from,a.y+dy*from);}
        const to=enter+(leave-enter)*(i+1)/steps;ctx.lineTo(a.x+dx*to,a.y+dy*to);drawing=true;
      }else drawing=false;
    }
  }
  function fillTriangle(ctx,a,b,c,visible,width,height){
    if(!visible){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath();return;}
    const top=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y)/2)*2),bottom=Math.min(height,Math.ceil(Math.max(a.y,b.y,c.y)));
    const edges=[[a,b],[b,c],[c,a]];
    for(let y=top;y<bottom;y+=2){
      const cy=y+1,ends=[];
      for(const [p,q] of edges){
        if((p.y<=cy&&q.y>cy)||(q.y<=cy&&p.y>cy)){const t=(cy-p.y)/(q.y-p.y);ends.push({x:p.x+(q.x-p.x)*t,z:p.z+(q.z-p.z)*t});}
      }
      if(ends.length!==2)continue;
      const [lo,hi]=ends[0].x<ends[1].x?ends:[ends[1],ends[0]],dx=hi.x-lo.x;
      if(dx<EPS)continue;
      const left=Math.max(0,lo.x),right=Math.min(width,hi.x);
      let start=-1;
      for(let x=left;x<right;x+=3){
        const next=Math.min(x+3,right),cx=(x+next)*.5;
        const open=visible({x:cx,y:cy,z:lo.z+(hi.z-lo.z)*(cx-lo.x)/dx-.000035});
        if(open&&start<0)start=x;
        if(start>=0&&(!open||next===right)){ctx.rect(start,y,(open?next:x)-start,2);start=-1;}
      }
    }
  }
  function paint(ctx,project,list,visible,plan,width,height){
    ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
    for(const q of list){
      const s=styles[q.key],depth=!plan||s.physical?visible:null;ctx.fillStyle=ctx.strokeStyle=s.color;ctx.globalAlpha=s.alpha;
      if(q.triangles.length){ctx.beginPath();
        for(let i=0;i<q.triangles.length;i+=9){
          const p=q.triangles;
          fillTriangle(ctx,project(p[i],p[i+1],p[i+2]),project(p[i+3],p[i+4],p[i+5]),project(p[i+6],p[i+7],p[i+8]),depth,width,height);
        }ctx.fill();
      }
      if(q.lines.length){ctx.beginPath();ctx.lineWidth=s.width||1;
        for(let i=0;i<q.lines.length;i+=6){const p=q.lines;clipLine(ctx,project(p[i],p[i+1],p[i+2]),project(p[i+3],p[i+4],p[i+5]),depth,width,height);}ctx.stroke();
      }
      if(q.glyphs.length){ctx.beginPath();
        for(const g of q.glyphs){
          const p=g.p,a=project(p.x,p.y,p.z);
          if(a.x< -12||a.y< -12||a.x>width+12||a.y>height+12||(depth&&!depth({x:a.x,y:a.y,z:a.z-.00005})))continue;
          const b=project(p.x+g.d.x,p.y+g.d.y,p.z+g.d.z),len=Math.hypot(b.x-a.x,b.y-a.y);
          const ux=len>EPS?(b.x-a.x)/len:1,uy=len>EPS?(b.y-a.y)/len:0,pts=symbols[g.shape];
          for(let i=0;i<pts.length;i+=2){const along=pts[i]*g.scale,across=pts[i+1]*g.scale;
            const px=a.x+ux*along+uy*across,py=a.y+uy*along-ux*across;
            if(i%6===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);if(i%6===4)ctx.closePath();
          }
        }ctx.fill();
      }
    }
    ctx.restore();
  }
  // visible({x,y,z}) can sample the software renderer's static scene z-buffer.
  function draw(ctx,screen,data,layers={},plan=false,visible=null){
    if(!data||!ctx)return;
    const width=ctx.canvas.width,height=ctx.canvas.height,proj=projection(screen),key=keyOf(layers,plan);
    let cache=canvasCache.get(ctx);
    if(!cache && typeof document!=="undefined"){
      const image=document.createElement("canvas");cache={image,ctx:image.getContext("2d")};canvasCache.set(ctx,cache);
    }
    if(!cache?.ctx){paint(ctx,proj.at,collect(data,layers,plan),visible,plan,width,height);return;}
    if(cache.data!==data||cache.revision!==data.revision||cache.key!==key||cache.basis!==proj.basis||cache.depth!==!!visible||cache.image.width!==width||cache.image.height!==height){
      cache.image.width=width;cache.image.height=height;cache.data=data;cache.revision=data.revision;cache.key=key;cache.basis=proj.basis;cache.depth=!!visible;
      paint(cache.ctx,proj.at,collect(data,layers,plan),visible,plan,width,height);
    }
    ctx.save();ctx.globalAlpha=1;ctx.drawImage(cache.image,0,0);ctx.restore();
  }
  return {make,draw};
})();


// Drawing dimensions use model coordinates for their end points and millimetres for their values.
const DrawingDimensions = (() => {
  const svgNS='http://www.w3.org/2000/svg',M=LayoutModel,G=SiteGeometry;
  const colors={body:'#243e44',pad:'#425c61',gap:'#305764',bad:'#9f3040',service:'#79560b',inlet:'#a12939'};
  const at=(p,y)=>({x:p.x,y,z:p.z});
  const mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,z:a.z+(b.z-a.z)*k});
  const offset=(p,d,k)=>({x:p.x+d.x*k,y:p.y+d.y*k});
  const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
  const num=x=>Number(x.toFixed(1));
  const overlaps=(a,b,p=2)=>a.x0<b.x1+p&&a.x1+p>b.x0&&a.y0<b.y1+p&&a.y1+p>b.y0;
  const outer=(p,x,y)=>({x0:p.x-x,x1:p.x+x,y0:p.y-y,y1:p.y+y});
  function node(tag,attrs={},value){
    const el=document.createElementNS(svgNS,tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
    if(value!==undefined)el.textContent=value;
    return el;
  }
  function segment(a,b){return 'M'+num(a.x)+' '+num(a.y)+'L'+num(b.x)+' '+num(b.y);}
  function visibleInterval(origin,dir,bounds,lo,hi){
    for(const [p,d,min,max] of [[origin.x,dir.x,bounds.x0,bounds.x1],[origin.y,dir.y,bounds.y0,bounds.y1]]){
      if(Math.abs(d)<1e-8){if(p<min||p>max)return null;continue;}
      const u=(min-p)/d,v=(max-p)/d;
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
      if(lo>hi)return null;
    }
    return [lo,hi];
  }
  function crossesText(a,b,r){
    return visibleInterval(a,{x:b.x-a.x,y:b.y-a.y},r,0,1)!==null;
  }
  function hull(points){
    const p=points.slice().sort((a,b)=>a.x-b.x||a.y-b.y);
    const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    const chain=list=>{const out=[];for(const v of list){
      while(out.length>=2&&cross(out[out.length-2],out[out.length-1],v)<=0)out.pop();
      out.push(v);
    }out.pop();return out;};
    return chain(p).concat(chain(p.reverse()));
  }
  function inside(p,poly){
    if(poly.length<3)return false;
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length];
      if((b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)<-.01)return false;
    }
    return true;
  }
  function dimensionsOf(box,base,height,kind,plan){
    const foot=G.corners(box).map(p=>at(p,base)),roof=foot.map(p=>at(p,base+height));
    const center=at(box,base+(plan?0:height/2)),levels=plan||height<=0?[foot]:[foot,roof];
    function horizontal(key,title,value,pairs){
      const edges=levels.flatMap((level,i)=>pairs.map(([a,b])=>({a:level[a],b:level[b],center,priority:i*3})));
      return {key,kind,title,value,edges};
    }
    const long=horizontal('length','Длина',box.w,[[0,1],[3,2]]);
    const wide=horizontal('width','Ширина',box.d,[[0,3],[1,2]]);
    const out=[long];
    if(Math.round(box.w*1000)===Math.round(box.d*1000)){
      long.prefix='□ ';long.title='Сторона квадратного габарита';long.edges.push(...wide.edges);
    }else out.push(wide);
    if(!plan&&height>.0005)out.push({key:'height',kind,title:'Высота',value:height,
      edges:foot.map((a,i)=>({a,b:roof[i],center}))});
    if(plan&&height>.0005)out.push({key:'plan-height',kind,title:'Высота',value:height,note:foot});
    return out;
  }
  function getMeasures(state,sim,layers,selected,plan){
    const t=M.active(state),object=state.objects.find(o=>o.id===selected);
    const pad=layers.pad?(state.pads||[]).find(p=>'p'+p.id===selected):null;
    const b=G.casing(t),base=M.base(t),size=M.size(t),chosen=object||pad;
    const measures=chosen?dimensionsOf(G.footprint(chosen),0,chosen.h||0,pad?'pad':'body',plan):
      dimensionsOf(b,base,size.h,'body',plan);
    const gaps=[];
    for(const row of sim?.rows||[]){
      if((row.t!==t.id&&row.id!=='t'+t.id)||!row.a||!row.b||row.d<.0005)continue;
      const peer=row.t===t.id?row.id:'t'+row.t,kind=row.bad?'bad':'gap';
      gaps.push({key:'gap-'+peer,kind,value:row.d,title:'Зазор в свету',peer,
        edges:[{a:at(row.a,.07),b:at(row.b,.07)}]});
    }
    gaps.sort((a,b)=>Number(b.peer===selected)-Number(a.peer===selected)||a.value-b.value);
    measures.push(...gaps);
    if(layers.risks){
      const depths=new Map();
      for(const vol of sim?.shapes?.volumes||[]){
        if(vol.t!==t.id||!vol.corners||!(vol.depth>0))continue;
        const key=Math.round(vol.depth*1000),c=vol.corners;
        if(!depths.has(key))depths.set(key,{key:'inlet-'+key,kind:'inlet',value:vol.depth,
          prefix:'≥ ',title:'Требуемая глубина всаса',edges:[]});
        const spec=depths.get(key);
        for(const k of plan?[0]:[0,4])for(const f of [.83,.16,.5]){
          spec.edges.push({a:mix(c[k],c[k+1],f),b:mix(c[k+3],c[k+2],f)});
        }
      }
      measures.push(...depths.values());
    }
    if(layers.service){
      const grouped=new Map(),serviceRows=sim?.access?.services||LayoutPlacement.serviceRects(t);
      for(const r of serviceRows){
        if(r.t!==t.id||r.depth<.0005)continue;
        const key=Math.round(r.depth*1000);
        if(!grouped.has(key))grouped.set(key,{key:'service-'+key,kind:'service',value:r.depth,title:'Глубина прохода',edges:[]});
        const spec=grouped.get(key),lateral=r.side==='left'||r.side==='right';
        const dir=r.side==='front'||r.side==='right'?1:-1;
        for(const f of [.46,-.46,0,.86,-.86]){
          const x=lateral?dir*size.w/2:f*size.w/2,z=lateral?f*size.d/2:dir*size.d/2;
          spec.edges.push({a:at(G.world(b,x,z),r.y),
            b:at(G.world(b,x+(lateral?dir*r.depth:0),z+(lateral?0:dir*r.depth)),r.y)});
        }
      }
      measures.push(...grouped.values());
    }
    return measures;
  }

  function create(host,project){
    const root=host.id==='ct-dim-labels'?host:host.querySelector('#ct-dim-labels');
    const stage=root.parentElement,svg=node('svg',{width:'100%',height:'100%','aria-hidden':'true',focusable:'false'});
    root.replaceChildren(svg);
    const buffer=new THREE.Vector3(),screen=p=>project(buffer.set(p.x,p.y,p.z));
    const metric=document.createElement('canvas').getContext('2d'),widths=new Map();
    function textWidth(text,px){
      const key=px+'|'+text;
      if(!widths.has(key)){
        if(widths.size>750)widths.clear();
        if(metric)metric.font='600 '+px+'px Inter, Arial, sans-serif';
        widths.set(key,metric?metric.measureText(text).width:text.length*px*.61);
      }
      return widths.get(key);
    }
    const ui=Array.from(stage.querySelectorAll('.ct-wind-pill,.ct-stage-tools,.ct-compass,.ct-scale,.ct-move,#scene-alert,.ct-geometry-hint'));
    let lastKey='',lastReport=null;
    function update({state,sim,layers={},selected=null,w,h,showGrid=false,moving=null,plan=false,showLabels=true}){
      if(w<60||h<60||!state){svg.replaceChildren();lastKey='';return;}
      const stamp=[w,h,plan,selected,state.activeId,showGrid,showLabels,layers.gaps,layers.pad,layers.service,layers.risks,moving];
      for(const p of [{x:0,y:0,z:0},{x:13,y:2,z:0},{x:0,y:0,z:11}]){
        const s=screen(p);stamp.push(num(s.x),num(s.y));
      }
      // render.sync can run before the replacement flow report is ready.
      for(const t of state.towers){const m=M.size(t);stamp.push(t.id,t.tx,t.tz,t.towerAngle,M.base(t),m.w,m.d,m.h);}
      const chosen=state.objects.find(o=>o.id===selected)||(state.pads||[]).find(p=>'p'+p.id===selected);
      if(chosen)stamp.push(chosen.x,chosen.z,chosen.angle,chosen.l,chosen.w,chosen.h);
      const key=stamp.join('/');
      if(key===lastKey&&lastReport===sim)return;
      lastKey=key;lastReport=sim;
      const canvasBounds={x0:5,y0:5,x1:w-5,y1:h-5},stageRect=stage.getBoundingClientRect();
      const fixed=[];
      for(const el of ui){
        if(el.hidden)continue;
        const r=el.getBoundingClientRect();
        if(r.width&&r.height)fixed.push({x0:r.left-stageRect.left,x1:r.right-stageRect.left,y0:r.top-stageRect.top,y1:r.bottom-stageRect.top});
      }
      const occupied=[],leaders=[],labels=[],strokes=[];
      const font=w<475?10.5:11.5;
      function fits(r){return r.x0>=canvasBounds.x0&&r.x1<=canvasBounds.x1&&r.y0>=canvasBounds.y0&&r.y1<=canvasBounds.y1;}
      function textShape(p,text,angle=0,kind='body',px=font){
        const width=textWidth(text,px),a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle));
        const box=outer(p,(a*width+b*px)/2+1.5,(b*width+a*px)/2+1.5);
        return {p,text,angle,kind,px,box};
      }
      function putText(t,id,group){
        const {p,text,angle,kind,px}=t;
        const el=node('text',{'text-anchor':'middle','dominant-baseline':'central',
          transform:'translate('+num(p.x)+' '+num(p.y)+') rotate('+num(angle*180/Math.PI)+')',
          fill:colors[kind]||colors.body,stroke:'#f9faf4','stroke-width':2.5,'stroke-opacity':.93,
          'paint-order':'stroke fill','stroke-linejoin':'round','font-family':'Inter,Arial,sans-serif',
          'font-size':px,'font-weight':id?'700':'590'},text);
        if(id)el.setAttribute('data-tower-id',id);
        group.append(el);
      }
      function chooseId(t){
        const roof=G.corners(G.casing(t)).map(p=>screen(at(p,M.outlet(t))));
        const center=screen({x:t.tx,y:M.outlet(t)+.03,z:t.tz}),value='ГР-'+t.id;
        const xs=roof.map(p=>p.x),ys=roof.map(p=>p.y),top=Math.min(...ys),bottom=Math.max(...ys);
        if(Math.max(...xs)<3||Math.min(...xs)>w-3||bottom<-4||top>h+4)return;
        const basic=[center,{x:center.x,y:top-8},{x:center.x,y:bottom+8},
          {x:Math.max(...xs)+15,y:center.y},{x:Math.min(...xs)-15,y:center.y}];
        for(const p of basic){
          const tShape=textShape(p,value,0,'body',w<475?11:12);
          if(!fits(tShape.box)||fixed.some(r=>overlaps(r,tShape.box,3))||occupied.some(r=>overlaps(r,tShape.box,3)))continue;
          labels.push({...tShape,id:t.id});occupied.push(tShape.box);return;
        }
      }
      if(showLabels){
        const t=M.active(state);chooseId(t);
        for(const u of state.towers)if(u!==t)chooseId(u);
      }
      // Project solid silhouettes only as a placement preference. Measurement anchors stay exact.
      const silhouettes=[];
      if(layers.gaps){
        const solid=(b,base,top)=>{
          const p=G.corners(b);
          silhouettes.push(hull([...p.map(q=>screen(at(q,base))),...p.map(q=>screen(at(q,top)))]));
        };
        for(const t of state.towers)solid(G.casing(t),M.base(t),M.outlet(t));
        for(const o of state.objects)if(o.kind==='building')solid(G.footprint(o),0,o.h);
      }
      let heightNote=null;
      if(layers.gaps)for(const spec of getMeasures(state,sim,layers,selected,plan)){
        if(spec.note){heightNote=spec;continue;}
        const label=(spec.prefix||'')+M.mm(spec.value),width=textWidth(label,font);
        let best=null,bestScore=Infinity;
        for(const edge of spec.edges){
          const a=screen(edge.a),b=screen(edge.b),length=Math.hypot(b.x-a.x,b.y-a.y);
          if(length<.22)continue;
          const u={x:(b.x-a.x)/length,y:(b.y-a.y)/length},mid=offset(a,u,length/2);
          let n={x:-u.y,y:u.x},out=0;
          if(edge.center){
            const c=screen(edge.center);out=(mid.x-c.x)*n.x+(mid.y-c.y)*n.y;
            if(out<0)n={x:-n.x,y:-n.y};
          }
          let angle=Math.atan2(u.y,u.x);
          if(angle>Math.PI/2-.0001)angle-=Math.PI;
          else if(angle<-Math.PI/2)angle+=Math.PI;
          const above={x:Math.sin(angle),y:-Math.cos(angle)};
          const dims=edge.center?[13,23,34,46]:[0,8,-8,18,-18,31,-31];
          for(const d of dims){
            const start=offset(a,n,d),end=offset(b,n,d);
            const clipped=visibleInterval(start,u,canvasBounds,0,length);
            if(!clipped)continue;
            const [near,far]=clipped,room=far-near,margin=width/2+4;
            // On narrow spans keep both witness marks. The number goes on an extension of the same line.
            const positions=room>=2*margin?[limit(length/2,near+margin,far-margin),near+margin,far-margin,
              near+room*.35,near+room*.65]:[];
            if(room<width*2+28)positions.push(-margin,length+margin);
            for(const at of positions){
              const p=offset(offset(start,u,at),above,font*.58+2),tShape=textShape(p,label,angle,spec.kind);
              if(!fits(tShape.box)||fixed.some(r=>overlaps(r,tShape.box,1))||occupied.some(r=>overlaps(r,tShape.box,2)))continue;
              const endsOutside=at<0||at>length;
              let score=(edge.priority||0)+Math.abs(d-(edge.center?13:0))*.62+
                Math.abs(limit(length/2,near,far)-at)*.13+(endsOutside?9:0);
              if(edge.center){
                score+=Math.max(0,9-Math.abs(out))*.75;
                if(spec.key==='length')score+=(1-n.y)*3;
                if(spec.key==='width')score+=(1+n.x)*3;
                if(spec.key==='height')score+=(1-n.x)*3;
              }
              if(score>=bestScore)continue;
              if(silhouettes.some(poly=>inside(p,poly)))score+=32;
              if(leaders.some(l=>crossesText(l[0],l[1],tShape.box)))score+=28;
              if(occupied.some(r=>crossesText(start,end,r)))score+=24;
              if(score<bestScore){
                best={a,b,u,n,start,end,d,at,length,width,tShape};bestScore=score;
              }
            }
          }
        }
        if(!best)continue;
        const {a,b,u,n,start,end,d,at,length,tShape}=best;
        const tick={x:u.x*.55+n.x*.84,y:u.y*.55+n.y*.84};
        const ext=d===0?0:Math.sign(d)*2.6,tail=width/2+3;
        const left=offset(start,u,at<0?at-tail:-3),right=offset(start,u,at>length?at+tail:length+3);
        let detail=segment(left,right);
        for(const p of [start,end])detail+=segment(offset(p,tick,-3.3),offset(p,tick,3.3));
        let witness='';
        if(Math.abs(d)>1){
          witness=segment(offset(a,n,Math.sign(d)*1.6),offset(start,n,ext))+
            segment(offset(b,n,Math.sign(d)*1.6),offset(end,n,ext));
        }
        strokes.push({key:spec.key,kind:spec.kind,title:spec.title,detail,witness});
        labels.push({...tShape,key:spec.key});occupied.push(tShape.box);
        leaders.push([left,right]);
      }
      // In a plan the vertical edge projects to a point. State its value on the footprint.
      if(heightNote){
        const corners=heightNote.note.map(screen),outline=hull(corners),labelsAt=[];
        const center={x:corners.reduce((sum,p)=>sum+p.x,0)/4,y:corners.reduce((sum,p)=>sum+p.y,0)/4};
        const title='H='+M.mm(heightNote.value),px=font-.5,width=textWidth(title,px);
        for(const dy of [13,-13,0,24,-24]){
          const p={x:center.x,y:center.y+dy},t=textShape(p,title,0,heightNote.kind,px);
          if([t.box.x0,t.box.x1].every(x=>[t.box.y0,t.box.y1].every(y=>inside({x,y},outline))))labelsAt.push({t});
        }
        const right=corners.reduce((a,b)=>a.x>b.x?a:b),left=corners.reduce((a,b)=>a.x<b.x?a:b);
        for(const dx of [1,-1])for(const dy of [-12,12,-24,24,0]){
          const a=dx>0?right:left,p={x:a.x+dx*(width/2+10),y:a.y+dy};
          labelsAt.push({t:textShape(p,title,0,heightNote.kind,px),a});
        }
        for(const {t,a} of labelsAt){
          if(!fits(t.box)||fixed.some(r=>overlaps(r,t.box,1))||occupied.some(r=>overlaps(r,t.box,2)))continue;
          if(a){
            const dx=a.x<t.p.x?-1:1,end={x:t.p.x+dx*(width/2+2),y:t.p.y};
            const detail=segment(a,end);
            strokes.push({key:heightNote.key,kind:heightNote.kind,title:heightNote.title,detail,witness:''});
          }
          labels.push({...t,key:heightNote.key});occupied.push(t.box);break;
        }
      }
      if(showGrid){
        const o=screen({x:0,y:0,z:0});
        for(const [key,p] of [['X',{x:1,y:0,z:0}],['Y',{x:0,y:0,z:-1}]]){
          const q=screen(p),dx=q.x-o.x,dy=q.y-o.y,n=Math.hypot(dx,dy);if(n<.1)continue;
          const dir={x:dx/n,y:dy/n},safe={x0:12,y0:14,x1:w-14,y1:h-14};
          const interval=visibleInterval(o,dir,safe,0,n*450);if(!interval)continue;
          const [lo,hi]=interval;
          for(const inset of [0,18,34,52,68]){
            if(hi-inset<lo)break;
            const t=textShape(offset(o,dir,hi-inset),key,0,'gap',10);
            if(fits(t.box)&&!fixed.some(r=>overlaps(r,t.box,4))&&!occupied.some(r=>overlaps(r,t.box,4))){labels.push(t);occupied.push(t.box);break;}
          }
        }
      }
      const graphics=node('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
      for(const item of strokes){
        const g=node('g',{'data-dimension':item.kind,'data-measure':item.key,stroke:colors[item.kind]});
        g.append(node('title',{},item.title));
        if(item.witness)g.append(node('path',{d:item.witness,'stroke-width':.85,'stroke-opacity':.8}));
        g.append(node('path',{d:item.detail,'stroke-width':1.2}));graphics.append(g);
      }
      const numbers=node('g');
      for(const t of labels){putText(t,t.id,numbers);if(t.key)numbers.lastChild.setAttribute('data-value-for',t.key);}
      svg.replaceChildren(graphics,numbers);
    }
    function clear(){svg.replaceChildren();lastKey='';lastReport=null;}
    return {update,clear,dispose(){clear();svg.remove();}};
  }
  return {create};
})();


/* Timed vapour transport on the same world-space polylines as the flow arrows. */
const VapourAnimation=(()=>{
  const TAU=2*Math.PI,capacity=384,textures=new WeakMap();
  const unit=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>{x=unit(x);return x*x*(3-2*x);};
  const fraction=x=>x-Math.floor(x);

  function texture(){
    const canvas=document.createElement('canvas'),n=128;
    canvas.width=n;canvas.height=n;
    const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n);
    const density=new Float32Array(n*n),grain=new Float32Array(n*n);
    const hash=(i,j)=>fraction(Math.sin(i*127.1+j*311.7+94.5)*43758.5453);
    function noise(x,y){
      const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
      const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);
      return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v;
    }
    const lobes=[
      [-.04,.01,.76,.78],[-.37,.10,.50,.47],[.36,-.12,.53,.60],
      [-.18,-.37,.49,.51],[.21,.33,.53,.48]
    ];
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const x=(2*i+1)/n-1,y=(2*j+1)/n-1,k=j*n+i;
      const dx=.18*(noise(3*x+7,3*y+4)-.5),dy=.18*(noise(3*x-9,3*y+2)-.5);
      let body=0;
      for(const [cx,cy,rx,ry] of lobes)body=Math.max(body,1-Math.hypot((x+dx-cx)/rx,(y+dy-cy)/ry));
      const f=.51*noise(3.4*x+3,3.4*y+8)+.31*noise(8*x-4,8*y+9)+.18*noise(17*x+6,17*y-5);
      const halo=unit(1-Math.hypot(x/.97,y/.94))**1.5;
      grain[k]=f;
      density[k]=unit(.89*smooth(1.32*body+.22*smooth(body/.12)*(f-.5))*(.65+.46*f)+.17*halo);
    }
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const k=j*n+i,a=density[k],f=grain[k];
      const light=density[Math.min(n-1,j+2)*n+Math.min(n-1,i+2)]-density[Math.max(0,j-2)*n+Math.max(0,i-2)];
      const lit=unit(.32+.48*Math.sqrt(a)+.53*(f-.45)+1.45*light);
      image.data[4*k]=Math.round(186+69*lit);
      image.data[4*k+1]=Math.round(203+52*lit);
      image.data[4*k+2]=Math.round(213+42*lit);
      image.data[4*k+3]=Math.round(255*a);
    }
    ctx.putImageData(image,0,0);return canvas;
  }

  function acquire(canvas){
    let entry=textures.get(canvas);
    if(!entry){
      const map=new THREE.CanvasTexture(canvas);
      map.generateMipmaps=false;map.minFilter=THREE.LinearFilter;map.magFilter=THREE.LinearFilter;
      entry={map,users:0};textures.set(canvas,entry);
    }
    entry.users++;return entry;
  }

  function readRoute(path,flow){
    if(!path||(path.kind!=='plume'&&path.kind!=='return')||!path.points||path.points.length<2)return null;
    const points=path.points,count=points.length,returning=path.kind==='return';
    let times=path.times;
    const valid=times?.length===count&&Number.isFinite(times[0])&&
      times.every((v,i)=>i===0||(Number.isFinite(v)&&v>times[i-1]));
    let length=0;
    const distance=new Float64Array(count);
    for(let j=0;j<count;j++){
      const p=points[j];if(!p||!Number.isFinite(p.x+p.y+p.z))return null;
      if(j){const q=points[j-1];length+=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);}
      distance[j]=length;
    }
    if(length<.001)return null;
    if(!valid){
      const duration=returning?Math.max(.4,length/1.5):Math.max(.4,flow.life||length/2);
      times=distance.map(d=>d/length*duration);
    }
    const first=times[0],end=times[count-1],duration=end-first;
    const desired=Math.min(returning?64:150,Math.round(returning?10+3.3*length:19+1.65*length));
    return {points,times,first,duration,length,returning,desired,count:0,route:path.route,feed:path.feedRoute,joins:false};
  }

  function allocate(routes,budget){
    let wanted=0;
    for(const r of routes)wanted+=r.desired;
    const count=Math.min(wanted,budget);
    let sum=0,used=0;
    for(const r of routes){
      sum+=r.desired;
      const cumulative=Math.round(sum/wanted*count);
      r.count=cumulative-used;used=cumulative;
    }
    return used;
  }

  function outletWidth(flow){
    const start=flow.lanes?.[0]?.[0];if(!start)return 1;
    let radius=0;
    for(const lane of flow.lanes){const p=lane[0];if(p)radius=Math.max(radius,Math.hypot(p.x-start.x,p.z-start.z));}
    return Math.max(.35,Math.min(5,radius*.7+.22));
  }

  function cloud(canvas){
    const T=THREE,entry=acquire(canvas),geometry=new T.InstancedBufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
    geometry.setIndex([0,1,2,0,2,3]);
    const centres=new Float32Array(capacity*3),props=new Float32Array(capacity*3);
    const position=new T.InstancedBufferAttribute(centres,3).setUsage(T.DynamicDrawUsage);
    const appearance=new T.InstancedBufferAttribute(props,3).setUsage(T.DynamicDrawUsage);
    geometry.setAttribute('centre',position);geometry.setAttribute('props',appearance);
    geometry.instanceCount=0;
    const material=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
      uniforms:{mist:{value:entry.map}},
      vertexShader:[
        'attribute vec3 centre; attribute vec3 props; varying vec2 coord; varying float opacity;',
        'void main(){coord=uv;opacity=props.y;float c=cos(props.z),s=sin(props.z);',
        'vec2 bill=mat2(c,-s,s,c)*position.xy*props.x;',
        'vec4 mv=modelViewMatrix*vec4(centre,1.0);mv.xy+=bill;gl_Position=projectionMatrix*mv;}'
      ].join('\n'),
      fragmentShader:[
        'uniform sampler2D mist; varying vec2 coord; varying float opacity;',
        'void main(){vec4 p=texture2D(mist,coord);float a=p.a*opacity;',
        'if(a<0.002)discard;gl_FragColor=vec4(p.rgb,a);}'
      ].join('\n')});
    const mesh=new T.Mesh(geometry,material);
    mesh.name='Пар';mesh.frustumCulled=false;mesh.renderOrder=12.5;mesh.visible=false;

    const offsets=new Float64Array(capacity),angle=new Float32Array(capacity),sizes=new Float32Array(capacity);
    let routes=[],active=0,flow=null,sourcePhase=0,width=1,physical=false,disposed=false;
    function configure(next,paths,total=1,mode='visual'){
      flow=next;physical=mode==='saturation';routes=[];active=0;mesh.visible=false;geometry.instanceCount=0;
      if(!flow||!(flow.strength>0)||flow.op?.heat===0||flow.obstructed)return;
      routes=(paths||[]).map(p=>readRoute(p,flow)).filter(Boolean);
      if(!routes.length)return;
      const regular=routes.filter(q=>!q.returning),returning=routes.filter(q=>q.returning);
      for(const r of regular)r.joins=!!r.route&&returning.some(next=>next.feed===r.route&&Math.abs(next.first-r.first-r.duration)<.025);
      const budget=Math.min(capacity,Math.ceil(1370/(Math.max(1,total)+2.4)));
      // Split a fixed parcel budget between exhaust and captured air; a bank of towers shares the total.
      const returnCount=allocate(returning,regular.length?Math.floor(budget*.38):budget);
      allocate(regular,budget-returnCount);
      sourcePhase=fraction((Number(paths[0]?.source)||0)*.61803398875)*TAU;
      width=outletWidth(flow);
      for(let r=0;r<routes.length;r++){
        const route=routes[r];
        for(let j=0;j<route.count;j++,active++){
          const seed=fraction((j+1)*.754877666+r*.569840296+sourcePhase*.15915);
          offsets[active]=route.duration*(j+.09+.81*seed)/route.count;
          angle[active]=TAU*fraction((j+1)*.61803398875+r*.381966011+seed*.3);
          sizes[active]=.80+.43*fraction(1.68*seed+(j+1)*.324717957);
        }
      }
      geometry.instanceCount=active;
    }

    function update(clock){
      if(!Number.isFinite(clock)||!active){mesh.visible=false;return;}
      let i=0,visible=false;
      const power=unit(flow.strength),energy=unit(flow.energy||0),fog=flow.fog,dt=flow.dt||.16;
      for(const r of routes){
        const last=r.points.length-1;
        for(let j=0;j<r.count;j++,i++){
          const u=fraction((clock+offsets[i]-r.first)/r.duration),age=r.first+u*r.duration;
          // Evaluate the original polyline at its actual transit time, retaining even sharp descending turns.
          let lo=0,hi=last;
          while(hi-lo>1){const mid=(lo+hi)>>1;if(r.times[mid]<=age)lo=mid;else hi=mid;}
          const mix=(age-r.times[lo])/Math.max(1e-10,r.times[hi]-r.times[lo]),a=r.points[lo],b=r.points[hi],k=3*i;
          centres[k]=a.x+(b.x-a.x)*mix;centres[k+1]=a.y+(b.y-a.y)*mix;centres[k+2]=a.z+(b.z-a.z)*mix;
          let saturation=0;
          if(fog?.length){
            const index=Math.max(0,Math.min(age/dt,fog.length-1)),m=Math.floor(index),n=Math.min(m+1,fog.length-1);
            saturation=unit(fog[m]+(fog[n]-fog[m])*(index-m));
          }
          const maturity=unit(age/(flow.life||r.duration)),tracer=.30+.24*(1-maturity);
          const visibility=physical?saturation:tracer+(1-tracer)*Math.sqrt(saturation);
          // Bright and diffuse parcels originate in the same discharge pulse, including its return branches.
          const birth=clock-age,phase=4.1*birth+sourcePhase+.42*Math.sin(1.37*birth+sourcePhase);
          const pulse=.5+.5*Math.cos(phase);
          const inletTaper=r.returning?1-.44*smooth((u-.79)/.21):1;
          const diameter=r.returning?
            Math.min(2.4,.47+.43*width+.27*Math.sin(Math.PI*u))*inletTaper:
            .48+.53*width+(1.04+1.62*energy+1.1*power)*Math.pow(maturity,.62);
          props[k]=diameter*sizes[i]*(.89+.22*pulse);
          const fadeIn=r.feed?1:smooth(u*r.duration/Math.min(.2,.14*r.duration));
          const fadeOut=r.joins?1:r.returning?smooth((1-u)*r.duration/Math.min(.24,.085*r.duration)):smooth((1-u)/.17);
          const dilution=r.returning?1-.14*u:1-.59*maturity;
          props[k+1]=unit((.42+.49*power+.11*energy)*(r.returning?1.10:1)*visibility*
            (.49+.51*pulse)*dilution*fadeIn*fadeOut);
          props[k+2]=angle[i]+age*(.09+.14*(sizes[i]-.8));
          if(props[k+1]>.004)visible=true;
        }
      }
      mesh.visible=visible;
      position.needsUpdate=true;appearance.needsUpdate=true;
    }
    function dispose(){
      if(disposed)return;disposed=true;mesh.visible=false;geometry.dispose();material.dispose();
      if(--entry.users===0){entry.map.dispose();textures.delete(canvas);}
    }
    return {mesh,centres,props,get n(){return active;},configure,update,dispose};
  }
  return {texture,cloud};
})();


/* Time-dependent wet film on the actual receiving faces. All lengths are metres. */
const WettingTraces=(()=>{
  const TILE=24, STRIDE=TILE+2, CELLS=TILE*TILE;
  const FINE=.14, SOFT_TILE_LIMIT=340, RISE=2.4, DRY=7.5, OPACITY=.60, OFFSET=8;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const smooth=t=>{const x=clamp(t,0,1);return x*x*(3-2*x);};
  const tileKey=(x,y)=>y*65536+x;
  const vector=(x,y,z)=>({x,y,z});
  const finite=Number.isFinite;

  function faceKey(b,axis,sign,receptor){
    return [receptor,b.x,b.z,b.w,b.d,b.y0||0,b.h,b.c??b.angle,b.s,axis,sign].join('/');
  }
  function frame(key,b,c,s,axis,sign){
    const w=b.w/2,d=b.d/2,lo=b.y0||0;
    const u=axis==='x'?vector(-s,0,c):vector(c,0,s);
    const v=axis==='y'?vector(-s,0,c):vector(0,1,0);
    const n=axis==='y'?vector(0,sign,0):axis==='x'?vector(sign*c,0,sign*s):vector(-sign*s,0,sign*c);
    const x=axis==='x'?sign*w:-w, z=axis==='z'?sign*d:-d, y=axis==='y'&&sign>0?b.h:lo;
    return {key,u,v,n,x:b.x+c*x-s*z,y,z:b.z+s*x+c*z,
      width:axis==='x'?b.d:b.w,height:axis==='y'?b.d:b.h-lo};
  }
  function contactGroups(samples){
    const groups=new Map(),known=new WeakMap();
    for(const hit of samples||[]){
      const b=hit?.block,p=hit?.point,n=hit?.normal;
      if(!b||!p||!n||!finite(p.x+p.y+p.z+n.x+n.y+n.z+b.x+b.z+b.w+b.d+b.h+hit.radius+hit.arrival)||b.w<=0||b.d<=0||hit.radius<=0)continue;
      let memo=known.get(b);
      if(!memo){const a=(b.angle||0)*Math.PI/180;
        memo={c:finite(b.c)?b.c:Math.cos(a),s:finite(b.s)?b.s:Math.sin(a),faces:new Map()};known.set(b,memo);}
      const {c,s}=memo,nx=n.x*c+n.z*s,nz=-n.x*s+n.z*c;
      const axis=Math.abs(n.y)>=Math.max(Math.abs(nx),Math.abs(nz))?'y':Math.abs(nx)>Math.abs(nz)?'x':'z';
      const sign=Math.sign(axis==='y'?n.y:axis==='x'?nx:nz)||1;
      const index=axis+sign+':'+hit.receptorId;
      let group=memo.faces.get(index);
      if(!group){
        const key=faceKey(b,axis,sign,hit.receptorId);
        group=groups.get(key);
        if(!group){group={f:frame(key,b,c,s,axis,sign),routes:new Map(),strokes:[]};groups.set(key,group);}
        memo.faces.set(index,group);
      }
      const f=group.f;if(f.height<=0)continue;
      const dx=p.x-f.x,dy=p.y-f.y,dz=p.z-f.z;
      const u=dx*f.u.x+dy*f.u.y+dz*f.u.z, v=dx*f.v.x+dy*f.v.y+dz*f.v.z;
      const r=clamp(hit.radius,.035,12),t=Math.max(0,hit.arrival);
      if(u<-.03||v<-.03||u>f.width+.03||v>f.height+.03)continue;
      const pt={u:clamp(u,0,f.width),v:clamp(v,0,f.height),r,t,power:hit.kind==='drop' ? .94 : .82};
      // A drop trajectory only deposits at its first solid intersection.
      if(hit.kind!=='drop'&&hit.route!=null){
        const id=hit.source+'/'+hit.route;
        let route=group.routes.get(id);if(!route){route=[];group.routes.set(id,route);}route.push(pt);
      }else group.strokes.push([pt,pt]);
    }
    for(const g of groups.values()){
      for(const route of g.routes.values()){
        route.sort((a,b)=>a.t-b.t);
        let start=0;
        for(let j=1;j<=route.length;j++){
          const a=route[j-1],b=route[j];
          if(b&&Math.hypot(b.u-a.u,b.v-a.v)<=a.r+b.r+.24&&b.t-a.t<=1.65)continue;
          compact(g.strokes,route,start,j-1);start=j;
        }
      }
    }
    return groups;
  }
  // A dense calculation can report hundreds of almost identical contacts on a
  // straight facade strip. Preserve bends, arrival time and changing radius;
  // paint each connected strip only once instead of stamping all those discs.
  function compact(strokes,route,begin,end){
    const pending=[[begin,end]];
    while(pending.length){
      const [lo,hi]=pending.pop(),a=route[lo],b=route[hi],duration=b.t-a.t;
      const du=b.u-a.u,dv=b.v-a.v,dr=b.r-a.r;
      let largest=.055*.055,pivot=-1;
      for(let k=lo+1;k<hi;k++){
        const p=route[k],f=duration>.00001?(p.t-a.t)/duration:(k-lo)/(hi-lo);
        const dx=p.u-a.u-f*du,dy=p.v-a.v-f*dv,dRadius=p.r-a.r-f*dr;
        const err=dx*dx+dy*dy+dRadius*dRadius;
        if(err>largest){largest=err;pivot=k;}
      }
      if(pivot>=0){pending.push([pivot,hi],[lo,pivot]);continue;}
      if(lo!==hi&&du*du+dv*dv<.0016&&Math.abs(dr)>.03){strokes.push([a,a],[b,b]);continue;}
      // Chop long diagonals for a tight scan rectangle; no new area is added.
      const pieces=Math.max(1,Math.ceil(Math.min(Math.abs(du),Math.abs(dv))/(2.5+3*Math.max(a.r,b.r))));
      let prev=a;
      for(let k=1;k<=pieces;k++){
        const f=k/pieces,next=k===pieces?b:{u:a.u+du*f,v:a.v+dv*f,r:a.r+dr*f,t:a.t+duration*f,power:a.power};
        strokes.push([prev,next]);prev=next;
      }
    }
  }
  function projectedBounds(f,a,b,side){
    return [Math.floor(Math.max(0,Math.min(a.u-a.r,b.u-b.r))/side),
      Math.floor(Math.max(0,Math.min(a.v-a.r,b.v-b.r))/side),
      Math.floor(Math.min(f.width-1e-8,Math.max(a.u+a.r,b.u+b.r))/side),
      Math.floor(Math.min(f.height-1e-8,Math.max(a.v+a.r,b.v+b.r))/side)];
  }
  function fitsBudget(groups,step,previous){
    const side=step*TILE;let count=0;
    const visited=new Map();
    function seen(f,x,y){
      let g=visited.get(f.key);if(!g){g=new Set();visited.set(f.key,g);}
      const k=tileKey(x,y);if(!g.has(k)){g.add(k);count++;}
    }
    for(const tile of previous)seen(tile.f,Math.floor(tile.u0/side+.0000001),Math.floor(tile.v0/side+.0000001));
    for(const g of groups.values()){
      for(const [a,b] of g.strokes){
        const [x0,y0,x1,y1]=projectedBounds(g.f,a,b,side);
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)seen(g.f,x,y);
        if(count>SOFT_TILE_LIMIT)return false;
      }
    }
    return true;
  }
  function makeRaster(step){
    const sides=new Map(),tiles=[],side=TILE*step;
    function tile(f,ix,iy,create){
      let face=sides.get(f.key);
      if(!face){if(!create)return;face=new Map();sides.set(f.key,face);}
      const key=tileKey(ix,iy);let q=face.get(key);
      if(!q&&create){
        q={f,ix,iy,u0:ix*side,v0:iy*side,target:new Uint8Array(CELLS),retained:new Uint8Array(CELLS),
          onset:new Float32Array(CELLS).fill(Infinity),travel:new Float32Array(CELLS).fill(Infinity)};
        face.set(key,q);tiles.push(q);
      }
      return q;
    }
    function stamp(f,a,b){
      const du=b.u-a.u,dv=b.v-a.v,len2=du*du+dv*dv,dr=b.r-a.r,dt=b.t-a.t;
      const lowU=Math.max(0,Math.min(a.u-a.r,b.u-b.r)),lowV=Math.max(0,Math.min(a.v-a.r,b.v-b.r));
      const highU=Math.min(f.width,Math.max(a.u+a.r,b.u+b.r)),highV=Math.min(f.height,Math.max(a.v+a.r,b.v+b.r));
      const x0=Math.max(0,Math.floor(lowU/step)),y0=Math.max(0,Math.floor(lowV/step));
      const x1=Math.ceil(highU/step)-1,y1=Math.ceil(highV/step)-1;
      for(let ty=Math.floor(y0/TILE);ty<=Math.floor(y1/TILE);ty++){
        for(let tx=Math.floor(x0/TILE);tx<=Math.floor(x1/TILE);tx++){
          let q;const left=tx*TILE,low=ty*TILE;
          for(let y=Math.max(low,y0);y<=Math.min(low+TILE-1,y1);y++){
            const v=Math.min((y+.5)*step,(f.height+y*step)*.5);
            for(let x=Math.max(left,x0);x<=Math.min(left+TILE-1,x1);x++){
              const u=Math.min((x+.5)*step,(f.width+x*step)*.5);
              const along=len2>1e-8?clamp(((u-a.u)*du+(v-a.v)*dv)/len2,0,1):0;
              const dx=u-a.u-along*du,dy=v-a.v-along*dv,r=a.r+along*dr;
              const d2=(dx*dx+dy*dy)/(r*r);if(d2>=1)continue;
              const core=1-d2;
              // The same footprint is not multiplied by the number of air-lane samples.
              const wet=Math.round(255*a.power*smooth(core*1.6));
              if(wet<2)continue;
              q=q||tile(f,tx,ty,true);
              const i=(y-low)*TILE+x-left,arrival=a.t+along*dt+.38*d2;
              if(wet>q.target[i])q.target[i]=wet;
              if(arrival<q.onset[i])q.onset[i]=q.travel[i]=arrival;
            }
          }
        }
      }
    }
    return {step,side,tiles,tile,stamp};
  }
  const wetness=(target,retained,onset,age,fade)=>Math.max(retained*fade,target*smooth((age-onset)/RISE));
  function keepFilm(old,current,age){
    const fade=Math.exp(-age/DRY),equal=old.step===current.step;
    for(const q of old.tiles){
      let dest=equal?current.tile(q.f,q.ix,q.iy,false):null;
      for(let i=0;i<CELLS;i++){
        if(!q.target[i]&&!q.retained[i])continue;
        const residual=Math.round(wetness(q.target[i],q.retained[i],q.onset[i],age,fade));
        const x=i%TILE,y=Math.floor(i/TILE);
        const ux=Math.min(q.u0+(x+.5)*old.step,q.f.width-1e-8),vy=Math.min(q.v0+(y+.5)*old.step,q.f.height-1e-8);
        const ix=Math.floor(ux/current.step),iy=Math.floor(vy/current.step);
        if(!equal)dest=current.tile(q.f,Math.floor(ix/TILE),Math.floor(iy/TILE),residual>1);
        else if(!dest&&residual>1)dest=current.tile(q.f,q.ix,q.iy,true);
        if(!dest)continue;
        const k=equal?i:(iy%TILE)*TILE+ix%TILE;
        if(residual>dest.retained[k])dest.retained[k]=residual;
        if(equal&&q.target[i]&&dest.target[k]&&Math.abs(q.travel[i]-dest.travel[k])<.18){
          // UI selection or a recalculation of the same stream must not restart wetting.
          dest.onset[k]=Math.max(-OFFSET,Math.min(dest.onset[k],q.onset[i]-age));
        }
      }
    }
  }
  function facePoint(f,u,v){
    const lift=f.n.y ? .014 : .035;
    return vector(f.x+u*f.u.x+v*f.v.x+lift*f.n.x,
      f.y+u*f.u.y+v*f.v.y+lift*f.n.y, f.z+u*f.u.z+v*f.v.z+lift*f.n.z);
  }
  function atlasOf(raster){
    const tiles=raster.tiles,count=tiles.length,columns=Math.max(1,Math.ceil(Math.sqrt(count)));
    const w=columns*STRIDE,h=Math.max(1,Math.ceil(count/columns))*STRIDE;
    const bytes=new Uint8Array(w*h*4),onsets=new Float32Array(w*h);
    const vertices=[],uv=[],index=[];
    let horizon=0;
    for(let slot=0;slot<count;slot++){
      const q=tiles[slot],f=q.f,sx=(slot%columns)*STRIDE,sy=Math.floor(slot/columns)*STRIDE;
      const sizeU=Math.min(raster.side,f.width-q.u0),sizeV=Math.min(raster.side,f.height-q.v0);
      q.sx=sx;q.sy=sy;q.cols=sizeU/raster.step;q.rows=sizeV/raster.step;
      // One-texel gutters are copied from neighbouring tiles. They keep linear
      // interpolation continuous across sheet seams, also on partial edge tiles.
      const maxX=Math.ceil(f.width/raster.step)-1,maxY=Math.ceil(f.height/raster.step)-1;
      for(let y=-1;y<=TILE;y++)for(let x=-1;x<=TILE;x++){
        const ix=clamp(q.ix*TILE+x,0,maxX),iy=clamp(q.iy*TILE+y,0,maxY);
        const ox=Math.floor(ix/TILE),oy=Math.floor(iy/TILE);
        const neighbour=ox===q.ix&&oy===q.iy?q:raster.tile(f,ox,oy,false);
        if(!neighbour)continue;
        const cell=(iy%TILE)*TILE+ix%TILE,pos=(sy+y+1)*w+sx+x+1,off=4*pos;
        const target=neighbour.target[cell], retained=neighbour.retained[cell];
        if(!target&&!retained)continue;
        const onset=target?clamp(neighbour.onset[cell],-OFFSET,647):0;
        // Delay is premultiplied by coverage so transparent neighbours cannot
        // bring forward the first visible contact under bilinear filtering.
        const packed=Math.round((onset+OFFSET)*100*target/255);
        bytes[off]=target;bytes[off+1]=packed>>8;bytes[off+2]=packed&255;bytes[off+3]=retained;
        onsets[pos]=onset;
        horizon=Math.max(horizon,target?onset+RISE:0,retained?DRY*6:0);
      }
      const first=vertices.length/3;
      for(const [u,v] of [[0,0],[sizeU,0],[sizeU,sizeV],[0,sizeV]]){
        const p=facePoint(f,q.u0+u,q.v0+v);
        vertices.push(p.x,p.y,p.z);uv.push((sx+1+u/raster.step)/w,(sy+1+v/raster.step)/h);
      }
      index.push(first,first+1,first+2,first,first+2,first+3);
    }
    return {w,h,bytes,onsets,vertices,uv,index,horizon};
  }

  const vertexShader=`
    varying vec2 cellUV;
    void main(){cellUV=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
  `;
  const fragmentShader=`
    uniform sampler2D wetAtlas;
    uniform float elapsed, historyFactor;
    varying vec2 cellUV;
    void main(){
      vec4 s=texture2D(wetAtlas,cellUV);
      float delay=(s.g*65280.0+s.b*255.0)*.01/max(s.r,.00001)-8.0;
      float film=max(s.a*historyFactor, s.r*smoothstep(0.0,2.4,elapsed-delay));
      if(film<.006)discard;
      gl_FragColor=vec4(.1373,.2588,.2941,film*.60);
    }
  `;

  // The software renderer supplies an orthographic screen projection and its
  // current depth test. Mask each potentially wet texel only when the view moves.
  function projectBasis(project,unit){
    const o=project(unit[0]),px=project(unit[1]),py=project(unit[2]),pz=project(unit[3]);
    return {o,x:vector(px.x-o.x,px.y-o.y,px.z-o.z),y:vector(py.x-o.x,py.y-o.y,py.z-o.z),z:vector(pz.x-o.x,pz.y-o.y,pz.z-o.z)};
  }
  function mult(m,p,point){
    return vector((point?m.o.x:0)+m.x.x*p.x+m.y.x*p.y+m.z.x*p.z,
      (point?m.o.y:0)+m.x.y*p.x+m.y.y*p.y+m.z.y*p.z, (point?m.o.z:0)+m.x.z*p.x+m.y.z*p.y+m.z.z*p.z);
  }
  function viewMask(raster,data,view,test,canvasW,canvasH,mask){
    mask.fill(0);const sample=vector(0,0,0);
    for(const q of raster.tiles){
      const f=q.f,o=mult(view,facePoint(f,q.u0,q.v0),true),u=mult(view,f.u,false),v=mult(view,f.v,false);
      const cell=raster.step,ux=u.x*cell,uy=u.y*cell,uz=u.z*cell,vx=v.x*cell,vy=v.y*cell,vz=v.z*cell;
      const x1=ux*q.cols,y1=uy*q.cols,x2=vx*q.rows,y2=vy*q.rows;
      q.view=null;
      if(Math.abs(ux*vy-uy*vx)<.000025||o.x+Math.max(0,x1)+Math.max(0,x2)<0||
        o.x+Math.min(0,x1)+Math.min(0,x2)>canvasW||o.y+Math.max(0,y1)+Math.max(0,y2)<0||o.y+Math.min(0,y1)+Math.min(0,y2)>canvasH)continue;
      q.view={o,ux,uy,vx,vy};
      for(let y=-1;y<=Math.ceil(q.rows);y++){
        const cy=y+.5;
        for(let x=-1;x<=Math.ceil(q.cols);x++){
          const pos=(q.sy+1+y)*data.w+q.sx+1+x;
          if(!data.bytes[pos*4]&&!data.bytes[pos*4+3])continue;
          const cx=x+.5;sample.x=o.x+ux*cx+vx*cy;sample.y=o.y+uy*cx+vy*cy;sample.z=o.z+uz*cx+vz*cy-.000008;
          mask[pos]=!test||test(sample)?1:0;
        }
      }
    }
  }
  function paintBitmap(cache,data,age,fade){
    const output=cache.image.data,field=data.bytes;
    for(let i=0,k=0;i<cache.mask.length;i++,k+=4){
      output[k+3]=cache.mask[i]?Math.round(OPACITY*wetness(field[k],field[k+3],data.onsets[i],age,fade)):0;
    }
    cache.context.putImageData(cache.image,0,0);
  }
  function create(T){
    const group=new T.Group();group.name='Следы влаги на поверхностях';
    const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthTest:true,depthWrite:false,
      toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3,
      uniforms:{wetAtlas:{value:null},elapsed:{value:0},historyFactor:{value:1}},vertexShader,fragmentShader});
    const mesh=new T.Mesh(new T.BufferGeometry(),material);mesh.name='Влажный след';mesh.renderOrder=11.6;
    mesh.frustumCulled=false;mesh.visible=false;group.add(mesh);
    const unit=[new T.Vector3(),new T.Vector3(1,0,0),new T.Vector3(0,1,0),new T.Vector3(0,0,1)];
    let raster=null,atlas=null,cache=null,texture=null,epoch=0,last=null,shown=true;
    function setContacts(samples,geometryChanged,clock=0){
      if(samples===last&&!geometryChanged)return;
      clock=finite(clock)?clock:0;
      const old=!geometryChanged&&clock>=epoch?raster:null;
      const age=Math.max(0,clock-epoch),groups=contactGroups(samples);
      let step=old?.tiles.length?old.step:FINE;
      while(step<3&&!fitsBudget(groups,step,old?.tiles||[]))step*=1.6;
      raster=makeRaster(step);
      for(const g of groups.values()){
        for(const [a,b] of g.strokes)raster.stamp(g.f,a,b);
      }
      if(old)keepFilm(old,raster,age);
      epoch=clock;last=samples;cache=null;
      mesh.geometry.dispose();if(texture)texture.dispose();
      mesh.geometry=new T.BufferGeometry();texture=null;atlas=null;
      mesh.visible=false;material.uniforms.wetAtlas.value=null;
      if(!raster.tiles.length)return;
      atlas=atlasOf(raster);
      texture=new T.DataTexture(atlas.bytes,atlas.w,atlas.h,T.RGBAFormat,T.UnsignedByteType);
      texture.minFilter=texture.magFilter=T.LinearFilter;
      texture.wrapS=texture.wrapT=T.ClampToEdgeWrapping;
      texture.generateMipmaps=false;texture.flipY=false;texture.needsUpdate=true;
      material.uniforms.wetAtlas.value=texture;
      mesh.geometry.setAttribute('position',new T.Float32BufferAttribute(atlas.vertices,3));
      mesh.geometry.setAttribute('uv',new T.Float32BufferAttribute(atlas.uv,2));mesh.geometry.setIndex(atlas.index);
      update(clock,shown);
    }
    function update(clock,visible=true){
      shown=visible!==false;group.visible=shown;mesh.visible=!!atlas&&shown;
      const age=Math.max(0,clock-epoch);material.uniforms.elapsed.value=age;
      material.uniforms.historyFactor.value=Math.exp(-age/DRY);
    }
    function draw(ctx,project,visibleDepth,clock){
      if(!shown||!atlas||!ctx)return;
      const w=ctx.canvas.width,h=ctx.canvas.height,age=Math.max(0,clock-epoch);
      if(!cache){
        const canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(atlas.w,atlas.h):document.createElement('canvas');
        canvas.width=atlas.w;canvas.height=atlas.h;
        const context=canvas.getContext('2d'),image=context.createImageData(atlas.w,atlas.h);
        for(let k=0;k<image.data.length;k+=4){image.data[k]=35;image.data[k+1]=66;image.data[k+2]=75;}
        cache={canvas,context,image,mask:new Uint8Array(atlas.w*atlas.h),key:'',tick:-1};
      }
      const m=projectBasis(project,unit);
      const key=[w,h,...[m.o,m.x,m.y,m.z].flatMap(p=>[p.x,p.y,p.z])].join('/');
      const tick=Math.floor(Math.min(age,atlas.horizon)*12);
      if(cache.key!==key){viewMask(raster,atlas,m,visibleDepth,w,h,cache.mask);cache.key=key;cache.tick=-1;}
      if(cache.tick!==tick){
        paintBitmap(cache,atlas,age,Math.exp(-age/DRY));cache.tick=tick;
      }
      ctx.save();ctx.globalAlpha=1;ctx.imageSmoothingEnabled=true;
      for(const q of raster.tiles){
        const v=q.view;if(!v)continue;
        ctx.save();ctx.transform(v.ux,v.uy,v.vx,v.vy,v.o.x,v.o.y);
        ctx.drawImage(cache.canvas,q.sx+1,q.sy+1,q.cols,q.rows,0,0,q.cols,q.rows);ctx.restore();
      }
      ctx.restore();
    }
    function dispose(){
      if(texture)texture.dispose();mesh.geometry.dispose();material.dispose();group.remove(mesh);
      texture=null;atlas=null;cache=null;raster=null;
    }
    return {group,setContacts,update,draw,dispose};
  }
  return {create};
})();


// The same scene can be viewed on devices that expose only a 2D canvas.
const LayoutSoftware = (() => {
  function create(canvas,texture,T,screen){
    const ctx=canvas.getContext('2d',{alpha:false}),bake=document.createElement('canvas');
    const ground=bake.getContext('2d',{alpha:false});
    let w=1,h=1,zbuf,zw,zh;
    const depthScale=.5, sun=new T.Vector3(-.53,.88,.48).normalize(),col=new T.Color();
    const padOnly={pad:true,field:false,risks:false,service:false,gaps:false,plume:false,intake:false,drift:false};
    const world=new T.Vector3(),normal=new T.Vector3(),nm=new T.Matrix3();
    function resize(a,b){w=Math.round(a);h=Math.round(b);canvas.width=bake.width=w;canvas.height=bake.height=h;
      zw=Math.ceil(w*depthScale);zh=Math.ceil(h*depthScale);zbuf=new Float32Array(zw*zh);}
    function footprint(mesh,cam){
      const box=new T.Box3().setFromObject(mesh);
      if(box.isEmpty())return;
      const ww=box.max.x-box.min.x,dd=box.max.z-box.min.z,up=box.max.y-box.min.y;
      if(up<.6||ww>45||dd>45)return;
      const poly=[],x0=box.min.x+.07*ww,x1=box.max.x-.07*ww,z0=box.min.z+.05*dd,z1=box.max.z-.05*dd;
      for(const [x,z] of [[x0,z0],[x1,z0],[x1+up*.40,z0-up*.31],[x1+up*.40,z1-up*.31],[x1,z1],[x0,z1]])poly.push(screen(world.set(x,.01,z)));
      ground.beginPath();poly.forEach((p,i)=>i?ground.lineTo(p.x,p.y):ground.moveTo(p.x,p.y));ground.closePath();ground.fill();
    }
    function depth(a,b,c){
      const scale=depthScale,ax=a.x*scale,ay=a.y*scale,bx=b.x*scale,by=b.y*scale,cx=c.x*scale,cy=c.y*scale;
      const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(zw-1,Math.ceil(Math.max(ax,bx,cx)));
      const y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(zh-1,Math.ceil(Math.max(ay,by,cy)));
      const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<.01)return;
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const u=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/det,v=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/det;
        if(u<0||v<0||u+v>1)continue;
        const p=y*zw+x,z=c.z+u*(a.z-c.z)+v*(b.z-c.z);if(z<zbuf[p])zbuf[p]=z;
      }
    }
    function groundGrid(cam){
      const y=-.062,limit=450,dir=cam.getWorldDirection(new T.Vector3()),points=[];
      for(const nx of [-1,1])for(const ny of [-1,1]){
        const p=new T.Vector3(nx,ny,-1).unproject(cam);
        if(Math.abs(dir.y)>1e-5)points.push(p.addScaledVector(dir,(y-p.y)/dir.y));
      }
      const limits=axis=>points.length?[Math.max(-limit,Math.min(...points.map(p=>p[axis]))-1),Math.min(limit,Math.max(...points.map(p=>p[axis]))+1)]:[-limit,limit];
      const [x0,x1]=limits('x'),[z0,z1]=limits('z');
      if(x1<=x0||z1<=z0)return;
      const o=screen(world.set(0,y,0)),x=screen(world.set(1,y,0)),z=screen(world.set(0,y,1));
      const dx=x.x-o.x,dy=x.y-o.y,ex=z.x-o.x,ey=z.y-o.y,area=Math.abs(dx*ey-ex*dy);
      const sx=area/Math.max(.001,Math.hypot(ex,ey)),sz=area/Math.max(.001,Math.hypot(dx,dy));
      function lines(alongX,step,alpha,width,color){
        if(alpha<.01)return;
        ground.strokeStyle='rgba('+color+','+alpha.toFixed(3)+')';ground.lineWidth=width;ground.beginPath();
        const a=alongX?z0:x0,b=alongX?z1:x1,first=step?step*Math.ceil(a/step):0;
        for(let i=first;i<=b;i+=step||Infinity){
          if(i<a||step===1&&i%5===0||step===5&&i===0)continue;
          const u=alongX?screen(world.set(x0,y,i)):screen(world.set(i,y,z0));
          const t=alongX?screen(world.set(x1,y,i)):screen(world.set(i,y,z1));
          ground.moveTo(u.x,u.y);ground.lineTo(t.x,t.y);
        }
        ground.stroke();
      }
      for(const [step,alpha,width] of [[1,.20,.9],[5,.36,1.55]]){
        for(const [along,spacing] of [[false,sx],[true,sz]]){
          const fade=Math.max(0,Math.min(1,(spacing*step-.8)/2.4));
          lines(along,step,alpha*fade,width,'61,94,89');
        }
      }
      lines(true,0,.79,1.9,'128,71,51');lines(false,0,.79,1.9,'36,92,112');
    }
    function renderBase(field,cam,grid,shapes,layers,plan){
      ground.fillStyle='#dbe2dc';ground.fillRect(0,0,w,h);zbuf.fill(1);
      if(layers.pad!==false)FlowAssets.draw(ground,screen,shapes,padOnly,plan);
      if(grid)groundGrid(cam);
      ground.fillStyle='rgba(48,67,60,.15)';field.children.forEach(o=>footprint(o,cam));
      const faces=[];
      field.updateMatrixWorld(true);
      field.traverse(mesh=>{
        if(!mesh.isMesh||!mesh.visible)return;
        const g=mesh.geometry,attr=g.attributes.position,index=g.index,n=g.attributes.normal,colors=g.attributes.color;
        if(!attr||mesh.isInstancedMesh)return;
        const flat=new Array(attr.count);
        for(let i=0;i<attr.count;i++){world.fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld);flat[i]=screen(world);}
        const mat=Array.isArray(mesh.material)?mesh.material[0]:mesh.material;
        nm.getNormalMatrix(mesh.matrixWorld);
        const count=index?index.count:attr.count;
        for(let j=0;j<count;j+=3){
          const i=index?index.getX(j):j,ib=index?index.getX(j+1):j+1,ic=index?index.getX(j+2):j+2;
          const a=flat[i],b=flat[ib],c=flat[ic];
          const signed=(b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y);
          if((mat.side!==T.DoubleSide&&signed>0)||Math.abs(signed)<.09)continue;
          if(Math.max(a.x,b.x,c.x)<0||Math.min(a.x,b.x,c.x)>w||Math.max(a.y,b.y,c.y)<0||Math.min(a.y,b.y,c.y)>h)continue;
          col.copy(mat.color||{r:.7,g:.75,b:.75});
          if(colors){col.r*=colors.getX(i);col.g*=colors.getY(i);col.b*=colors.getZ(i);}
          let light=.88;
          if(n){normal.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();if(signed>0)normal.negate();light=.63+.36*Math.max(0,normal.dot(sun))+.11*Math.max(0,normal.y);}
          col.multiplyScalar(light);col.convertLinearToSRGB();
          faces.push({a,b,c,z:(a.z+b.z+c.z)/3,color:'#'+col.getHexString()});
        }
      });
      faces.sort((p,q)=>q.z-p.z);
      for(const f of faces){
        ground.beginPath();ground.moveTo(f.a.x,f.a.y);ground.lineTo(f.b.x,f.b.y);ground.lineTo(f.c.x,f.c.y);ground.closePath();
        ground.fillStyle=ground.strokeStyle=f.color;ground.fill();ground.lineWidth=.45;ground.stroke();
        depth(f.a,f.b,f.c);
      }
    }
    let lastShapes,surfaces,arrows;
    const visible=p=>{
      const ix=Math.floor(p.x*depthScale),iy=Math.floor(p.y*depthScale);
      return ix<0||iy<0||ix>=zw||iy>=zh||p.z<=zbuf[iy*zw+ix]+.00022;
    };
    function draw(field,cam,clouds,grid,dirty,shapes,layers,plan,wet,clock){
      if(lastShapes!==shapes){
        surfaces={zones:shapes.zones,volumes:shapes.volumes,markers:shapes.markers};
        arrows={paths:shapes.paths};lastShapes=shapes;
      }
      if(dirty){
        renderBase(field,cam,grid,surfaces,layers,plan);
        FlowAssets.draw(ground,screen,surfaces,{...layers,pad:false,gaps:false},plan,visible);
      }
      ctx.globalAlpha=1;ctx.drawImage(bake,0,0);
      if(wet.group.visible)wet.draw(ctx,screen,visible,clock);
      const list=[],ratio=h/(cam.top-cam.bottom);
      for(const c of clouds){
        if(!c.mesh.visible)continue;
        for(let i=0;i<c.n;i++){const k=i*3,p=c.centres,a=c.props;
          if(a[k+1]<.003)continue;
          const q=screen(world.set(p[k],p[k+1],p[k+2])),r=a[k]*ratio;
          if(q.x < -r||q.y < -r||q.x>w+r||q.y>h+r||!visible(q))continue;
          list.push({x:q.x,y:q.y,z:q.z,r,alpha:a[k+1],rot:a[k+2]});
        }
      }
      list.sort((a,b)=>b.z-a.z);
      for(const q of list){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rot);ctx.globalAlpha=q.alpha;ctx.drawImage(texture,-q.r/2,-q.r/2,q.r,q.r);ctx.restore();}
      FlowAssets.draw(ctx,screen,arrows,{...layers,gaps:false},plan,visible);
    }
    return {draw,resize};
  }
  return {create};
})();


const LayoutView = (() => {
  const M=LayoutModel, G=SiteGeometry, T=THREE;
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const mm=value=>Math.round(value*1000).toLocaleString('ru-RU')+' мм';
  function siteGrid(){
    // World-space metres, screen-space stroke widths. Fade only below pixel resolution.
    const material=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
      extensions:{derivatives:true},
      vertexShader:`varying vec2 metres;
        void main(){vec4 world=modelMatrix*vec4(position,1.0);metres=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader:`varying vec2 metres;
        float stroke(float d,float width){return 1.0-smoothstep(max(0.0,width*.5-.48),width*.5+.48,d);}
        void main(){vec2 derivative=max(fwidth(metres),vec2(.0001));
        vec2 fine=abs(fract(metres-.5)-.5)/derivative;
        vec2 major=abs(fract(metres/5.0-.5)-.5)*5.0/derivative;
        vec2 px=1.0/derivative;
        vec2 sf=vec2(stroke(fine.x,.9),stroke(fine.y,.9))*smoothstep(vec2(.8),vec2(3.2),px);
        vec2 sm=vec2(stroke(major.x,1.55),stroke(major.y,1.55))*smoothstep(vec2(.7),vec2(2.3),5.0*px);
        float a1=.20*max(sf.x,sf.y),a5=.36*max(sm.x,sm.y);
        float east=.79*stroke(abs(metres.y)/derivative.y,1.9);
        float north=.79*stroke(abs(metres.x)/derivative.x,1.9);
        vec3 rgb=vec3(.24,.37,.35);
        if(east>.05)rgb=vec3(.50,.28,.20);
        if(north>.05)rgb=vec3(.14,.36,.44);
        float alpha=max(max(a1,a5),max(east,north));
        if(alpha<.008)discard;gl_FragColor=vec4(rgb,alpha);}`});
    const mesh=new T.Mesh(new T.PlaneGeometry(900,900),material);
    mesh.rotation.x=-Math.PI/2;mesh.position.y=-.062;mesh.renderOrder=1.5;mesh.name='Сетка 1 м · основные линии 5 м';return mesh;
  }
  function dispose(root){
    const materials=new Set(), geometries=new Set(),textures=new Set();
    root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m));});
    materials.forEach(m=>{if(m.map)textures.add(m.map);m.dispose();});textures.forEach(t=>t.dispose());geometries.forEach(g=>g.dispose());
  }
  function start(host,events){
    let canvas=host.querySelector('canvas.scene'),gl=null;
    try{gl=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});}catch(e){
      const next=canvas.cloneNode(false);canvas.replaceWith(next);canvas=next;
    }
    const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,1100);
    scene.background=new T.Color('#d5e1df');
    if(gl){
      gl.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));gl.outputEncoding=T.sRGBEncoding;
      gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
    }
    scene.add(new T.HemisphereLight(0xfffcf9,0xb3bfb9,.83));
    const sun=new T.DirectionalLight(0xfff4de,.86);sun.position.set(-38,68,34);sun.castShadow=true;
    sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:1,far:260});
    sun.shadow.bias=-.00032;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
    const floor=new T.Mesh(new T.PlaneGeometry(900,900),new T.MeshStandardMaterial({color:new T.Color(0xb0bbb5).convertSRGBToLinear(),roughness:1}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-.09;floor.receiveShadow=true;scene.add(floor);
    const grid=siteGrid();scene.add(grid);
    const field=new T.Group();scene.add(field);
    const texCanvas=VapourAnimation.texture(),clouds=new Map(),wet=WettingTraces.create(T);
    if(gl)scene.add(wet.group);
    let overlay=null,layers={field:true,service:true,pad:true,plume:true,intake:true,drift:true,risks:true,gaps:true,mist:true,traces:true};
    const objects=new Map(),ray=new T.Raycaster(),plane=new T.Plane(v(0,1,0),0);
    const target=v(.5,2,-1.5);
    let angle=.51,elevation=.51,span=33,plan=false,labels=true,moving=null,selected=null;
    let state,sim,geometryStamp=null,placementPreview=false,lastTs=0,clock=0,paused=false,w=1,h=1,previousActive=null;
    let markDirty=true,sw,raf=0,scrollMode=false,dragged=false,lastDraw=0;
    const pointers=new Map(),anchor=v(),proj=v();
    const compass=host.querySelector('#compass-arrow');
    const scaleEl=host.querySelector('#scale-bar'),scaleText=host.querySelector('#scale-text');
    const screen=(p)=>{const u=proj.copy(p).project(cam);return {x:(u.x+1)*w/2,y:(1-u.y)*h/2,z:u.z};};
    const annotations=DrawingDimensions.create(host.querySelector('#ct-dim-labels'),screen);
    if(!gl)sw=LayoutSoftware.create(canvas,texCanvas,T,screen);
    function camera(){
      const aspect=w/h;cam.left=-span*aspect/2;cam.right=span*aspect/2;cam.top=span/2;cam.bottom=-span/2;
      if(plan){cam.up.set(0,0,-1);cam.position.copy(target).add(v(0,320,0));}
      else{cam.up.set(0,1,0);cam.position.copy(target).add(v(320*Math.sin(angle)*Math.cos(elevation),320*Math.sin(elevation),320*Math.cos(angle)*Math.cos(elevation)));}
      cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);markDirty=true;
      const o=screen(target),north=screen(anchor.copy(target).add(v(0,0,-4)));
      compass.style.transform='rotate('+Math.atan2(north.x-o.x,o.y-north.y)+'rad)';
      const unit=[.5,1,2,5,10,20,50,100].filter(n=>n*h/span<=80).pop()||.5;
      scaleEl.style.width=Math.max(12,unit*h/span)+'px';scaleText.textContent=String(unit).replace('.',',')+' м';
      if(state)dimensionLabels();
    }
    function dimensionLabels(){
      annotations.update({state,sim,layers,selected,w,h,showGrid:grid.visible,moving,plan,showLabels:labels});
    }
    function resize(){const rect=host.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);
      if(gl)gl.setSize(w,h,false);else sw.resize(w,h);camera();}
    function addAsset(key,node,x,z,a,y=0){
      node.position.set(x,y,z);node.rotation.y=-a*M.rad;node.userData.pick=key;
      node.traverse(ch=>{if(ch.isMesh){ch.castShadow=true;ch.receiveShadow=true;}});
      objects.set(key,node);field.add(node);
    }
    function remove(key){const g=objects.get(key);if(!g)return;field.remove(g);dispose(g);objects.delete(key);}
    function sync(s){
      state=s;
      const need=new Set([...s.objects.map(o=>o.id),...s.towers.flatMap(t=>['t'+t.id,'s'+t.id])]);
      for(const id of objects.keys())if(!need.has(id))remove(id);
      for(const [id,c] of clouds)if(!need.has('t'+id)){scene.remove(c.mesh);c.dispose();clouds.delete(id);}
      for(const o of s.objects){
        let node=objects.get(o.id), stamp=[o.kind,o.l,o.w,o.h].join('|');
        if(!node||node.userData.stamp!==stamp){remove(o.id);node=SiteAssets.make(o.kind,o.l,o.w,o.h);node.userData.stamp=stamp;addAsset(o.id,node,o.x,o.z,o.angle);}
        node.position.set(o.x,0,o.z);node.rotation.y=-o.angle*M.rad;
      }
      for(const t of s.towers){
        const type=t.type,size=M.size(t),shared=t.padId!=null&&t.mount!=='roof',tk='t'+t.id,sk='s'+t.id;
        const bodyStamp=[type,size.w,size.d,size.h].join('|'),stamp=[t.mount,t.frameH,t.roofH,shared,bodyStamp].join('|');
        let tower=objects.get(tk),support=objects.get(sk);
        if(!tower||tower.userData.stamp!==bodyStamp){remove(tk);tower=TowerAssets.make(type,size);tower.userData.stamp=bodyStamp;addAsset(tk,tower,t.tx,t.tz,t.towerAngle);}
        if(!support||support.userData.stamp!==stamp){remove(sk);support=TowerAssets.support(t.mount,t.frameH,t.roofH,type,true,size,shared);support.userData.stamp=stamp;addAsset(sk,support,t.tx,t.tz,t.towerAngle);support.userData.pick=tk;}
        tower.position.set(t.tx,M.base(t),t.tz);support.position.set(t.tx,0,t.tz);
        tower.rotation.y=support.rotation.y=-t.towerAngle*M.rad;
        if(!clouds.has(t.id)){const c=VapourAnimation.cloud(texCanvas);clouds.set(t.id,c);scene.add(c.mesh);}
      }
      field.updateMatrixWorld(true);
      const t=M.active(s),pos={id:t.id,x:t.tx,y:M.base(t),z:t.tz};
      if(previousActive&&previousActive.id!==pos.id){
        target.x+=pos.x-previousActive.x;target.z+=pos.z-previousActive.z;target.y+=pos.y-previousActive.y;camera();
      }
      previousActive=pos;markDirty=true;dimensionLabels();
    }
    function fit(focus=false){
      if(!state)return;
      if(focus){const t=M.active(state),size=M.size(t);target.set(t.tx,M.base(t)+.55*size.h,t.tz);span=Math.max(13,1.7*Math.max(size.w,size.d)*Math.max(1,h/w),plan?0:2.1*size.h);}
      else{
        const bounds=new T.Box3();
        bounds.setFromObject(field);
        for(const p of state.pads||[])for(const corner of G.corners(G.footprint(p)))bounds.expandByPoint(v(corner.x,0,corner.z));
        if(sim){
          const expand=points=>{for(const p of points||[])bounds.expandByPoint(v(p.x,p.y,p.z));};
          const zoneLayers={plumeFootprint:'field',pad:'pad',service:'service',impact:'risks',deposition:'risks',inlet:'risks',recirc:'risks'};
          for(const track of sim.shapes.paths||[])if(layers[track.kind==='return'?'risks':track.kind])expand(track.points);
          for(const zone of sim.shapes.zones||[])if(layers[zoneLayers[zone.kind]])expand(zone.points);
          if(layers.risks)for(const volume of sim.shapes.volumes||[])expand(volume.corners);
        }
        bounds.getCenter(target);camera();const corners=[];
        for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z])corners.push(v(x,y,z).applyMatrix4(cam.matrixWorldInverse));
        const dx=Math.max(...corners.map(p=>p.x))-Math.min(...corners.map(p=>p.x)),dy=Math.max(...corners.map(p=>p.y))-Math.min(...corners.map(p=>p.y));
        span=M.clamp(1.12*Math.max(16,dx*h/w,dy),12,1300);
      }
      camera();
    }
    function setMode(p){plan=p;setOverlay();camera();canvas.setAttribute('aria-label',p?'План площадки. Север сверху.':'Трёхмерная площадка с градирней и шлейфом.');}
    function zoom(f){span=M.clamp(span*f,6,1300);camera();}
    function pan(dx,dy){const k=span/h;target.x-=k*(Math.cos(plan?0:angle)*dx+Math.sin(plan?0:angle)*dy);
      target.z+=k*(Math.sin(plan?0:angle)*dx-Math.cos(plan?0:angle)*dy);camera();}
    function at(e){const b=canvas.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top};}
    function rayAt(p){ray.setFromCamera(new T.Vector2(p.x/w*2-1,-p.y/h*2+1),cam);}
    function choose(p){
      rayAt(p);const hits=ray.intersectObjects(field.children,true);
      if(hits.length){let obj=hits[0].object;while(obj&&obj.userData.pick===undefined)obj=obj.parent;
        if(obj){events.select(obj.userData.pick);return;}}
      if(!state||layers.pad===false)return;
      const hit=ray.ray.intersectPlane(plane,v());if(!hit)return;
      const pad=(state.pads||[]).find(p=>G.inside(hit,G.footprint(p)));
      if(pad)events.select('p'+pad.id);
    }
    function moveAt(p,precise){rayAt(p);const hit=ray.ray.intersectPlane(plane,v());if(!hit)return;
      const bound=typeof moving==='number'?300:120,factor=precise?1000:10,snap=x=>Math.round(M.clamp(x,-bound,bound)*factor)/factor;events.move(moving,snap(hit.x),snap(hit.z));}
    canvas.addEventListener('pointerdown',e=>{
      if(e.button>2)return;const p=at(e);canvas.setPointerCapture(e.pointerId);
      if(!pointers.size)dragged=false;else dragged=true;
      pointers.set(e.pointerId,{...p,startX:p.x,startY:p.y});scrollMode=e.shiftKey||e.button!==0;
      canvas.classList.add('held');
    });
    canvas.addEventListener('pointermove',e=>{
      const prev=pointers.get(e.pointerId);if(!prev)return;const now=at(e);
      if(Math.hypot(now.x-prev.startX,now.y-prev.startY)>4)dragged=true;
      const other=[...pointers].find(([id])=>id!==e.pointerId);
      if(other){const q=other[1],d0=Math.hypot(prev.x-q.x,prev.y-q.y),d1=Math.hypot(now.x-q.x,now.y-q.y);
        if(d0>2&&d1>2){zoom(d0/d1);pan((now.x-prev.x)*.5,(now.y-prev.y)*.5);}}
      else if(dragged&&moving===null){if(plan||scrollMode)pan(now.x-prev.x,now.y-prev.y);else{
        angle-=(now.x-prev.x)*.007;elevation=M.clamp(elevation+(now.y-prev.y)*.006,.12,1.49);camera();}}
      pointers.set(e.pointerId,{...prev,...now});
    });
    canvas.addEventListener('pointerup',e=>{
      if(!pointers.has(e.pointerId))return;
      if(pointers.size===1&&e.button===0){if(moving!==null)moveAt(at(e),e.shiftKey);else if(!dragged)choose(at(e));}
      pointers.delete(e.pointerId);if(!pointers.size)canvas.classList.remove('held');
    });
    canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);if(!pointers.size)canvas.classList.remove('held');});
    canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(M.clamp(e.deltaY,-130,130)*.0018));},{passive:false});
    canvas.addEventListener('contextmenu',e=>e.preventDefault());
    canvas.addEventListener('keydown',e=>{const actions={'ArrowLeft':()=>pan(24,0),'ArrowRight':()=>pan(-24,0),'ArrowUp':()=>pan(0,24),'ArrowDown':()=>pan(0,-24),'+':()=>zoom(.8),'=':()=>zoom(.8),'-':()=>zoom(1.25),'0':()=>fit(true)};
      if(actions[e.key]){e.preventDefault();actions[e.key]();}});
    const observer=new ResizeObserver(resize);observer.observe(host);resize();
    let observed=true;const visibility=new IntersectionObserver(e=>{observed=e[0].isIntersecting;});visibility.observe(host);
    function draw(ts){
      raf=requestAnimationFrame(draw);
      const dt=Math.min(.12,Math.max(0,(ts-(lastTs||ts))/1000));lastTs=ts;
      if(document.hidden||!observed||!state||!sim)return;
      if(!paused){clock+=dt;events.tick(dt);}
      const dirty=markDirty;
      if(ts-lastDraw<(gl?31:64)&&!dirty)return;
      if(paused&&!dirty)return;
      lastDraw=ts;
      for(const t of state.towers){
        const c=clouds.get(t.id),fan=objects.get('t'+t.id)?.userData.fan;
        if(fan&&!paused)fan.rotation.y=-clock*t.exit.axial*.96;
        if(layers.mist&&!placementPreview)c.update(clock);else c.mesh.visible=false;
      }
      wet.update(clock,layers.traces&&!placementPreview);
      if(gl)gl.render(scene,cam);
      else sw.draw(field,cam,clouds.values(),grid.visible,dirty,sim.shapes,layers,plan,wet,clock);
      markDirty=false;
    }
    raf=requestAnimationFrame(draw);
    function setOverlay(){
      if(overlay){scene.remove(overlay);dispose(overlay);overlay=null;}
      if(gl&&sim){overlay=FlowAssets.make(sim.shapes,{...layers,gaps:false},plan);scene.add(overlay);}
      dimensionLabels();markDirty=true;
    }
    function wetGeometryKey(){
      return JSON.stringify([
        state.objects.map(o=>[o.id,o.kind,o.x,o.z,o.l,o.w,o.h,o.angle]),
        state.towers.map(t=>[t.id,t.tx,t.tz,t.towerAngle,t.type,M.size(t),t.mount,M.base(t),t.frameH,t.hostId]),
        state.pads
      ]);
    }
    function configureMist(){
      if(!sim||placementPreview)return;
      const bySource=new Map();
      for(const path of sim.shapes.paths){
        if(path.kind!=='plume'&&path.kind!=='return')continue;
        if(!bySource.has(path.source))bySource.set(path.source,[]);
        bySource.get(path.source).push(path);
      }
      for(const f of sim.flows)clouds.get(f.id)?.configure(f.sim,bySource.get(f.id)||[],state.towers.length,state.mistStyle||'visual');
      markDirty=true;
    }
    function previewPlacement(site){
      placementPreview=true;
      const access=LayoutPlacement.inspect(site,M.obstacles(site));
      const shapes={zones:LayoutPlacement.guideZones(site,access),paths:[],markers:[],volumes:[],labels:[],lengths:[]};
      sim={shapes,flows:[],rows:LayoutRules.rows(site),access};
      sync(site);setOverlay();
      return sim;
    }
    return {sync,fit,zoom,setMode,previewPlacement,
      setFlow(result){
        sim=result;placementPreview=false;const stamp=wetGeometryKey();
        wet.setContacts(result.wetContacts||[],geometryStamp!==stamp,clock);geometryStamp=stamp;
        configureMist();setOverlay();
      },
      setMistStyle(value){if(state)state.mistStyle=value;configureMist();},
      setLayers(value){layers={...layers,...value};setOverlay();},
      pause(p){paused=p;markDirty=true;},select(id){selected=id;dimensionLabels();},
      labels(b){labels=b;dimensionLabels();}, grid(b){grid.visible=b;dimensionLabels();markDirty=true;},
      moving(id){moving=id;canvas.classList.toggle('moving',id!==null);dimensionLabels();},
      reset(){
        angle=1.26;elevation=.56;
        const aspect=w/h,t=M.active(state),m=M.size(t);
        const platform=plan&&state.pads?.find(p=>'p'+p.id===selected||p.id===t.padId);
        if(platform){
          const box=G.footprint(platform),dx=Math.abs(box.c)*box.w+Math.abs(box.s)*box.d,dz=Math.abs(box.s)*box.w+Math.abs(box.c)*box.d;
          span=Math.max(13,dz*1.6,dx*1.45/aspect);target.set(platform.x,0,platform.z);
        }else{
          span=Math.max(26,41/aspect,2.8*Math.max(m.w,m.d,m.h));
          target.set(t.tx,M.base(t)+m.h*.75,t.tz-1);
          const recirculation=sim?.issues?.find(i=>i.t===t.id&&i.kind==='return');
          const wall=recirculation&&state.objects.find(o=>o.id===recirculation.id);
          if(wall&&!plan){
            const near=G.surface({x:t.tx,z:t.tz},G.footprint(wall));
            angle=Math.atan2(t.tx-near.x,t.tz-near.z)+.94;elevation=.66;
            span=Math.max(18.5,31/aspect,2.8*Math.max(m.w,m.d,m.h));
            target.set(t.tx+(near.x-t.tx)*.20,M.base(t)+m.h*.78,t.tz+(near.z-t.tz)*.20);
          }
        }
        camera();
      },
      get backend(){return gl?'webgl':'canvas';}
    };
  }
  return {start};
})();


(() => {
  'use strict';
  const M=LayoutModel,app=document.querySelector('.ct-app'),$=id=>document.getElementById(id);
  const paths={
    layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    cube:'<path d="m3.5 7.5 8.5-5 8.5 5v9L12 21l-8.5-4.5zM3.5 7.5l8.5 5 8.5-5M12 12.5V21"/>',
    plan:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h7v12M15 3v6h6"/>',
    book:'<path d="M3 4.5c4-1.1 6.4-.5 9 1.3 2.6-1.8 5-2.4 9-1.3v14c-4-1-6.4-.5-9 1.5-2.6-2-5-2.5-9-1.5zM12 6v14"/>',
    wind:'<path d="M3 8h11a3 3 0 1 0-2.9-3.8M2 12h16a3 3 0 1 1-2.7 4.1M4 16h4a2.5 2.5 0 1 1-2.2 3.5"/>',
    focus:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',
    fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
    pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',play:'<path d="m8 5 11 7-11 7z"/>',
    grid:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
    label:'<path d="M3 7V3h6l12 11-7 7L3 10z"/><circle cx="7" cy="7" r="1"/>',
    sliders:'<path d="M3 6h5m6 0h7M3 12h11m6 0h1M3 18h2m6 0h10"/><circle cx="11" cy="6" r="2.5"/><circle cx="17" cy="12" r="2.5"/><circle cx="8" cy="18" r="2.5"/>',
    heat:'<path d="M8 3c3 4-3 6 0 10m5-10c3 4-3 6 0 10m5-10c3 4-3 6 0 10M3 17h18m-15 4h12"/>',
    drop:'<path d="M12 2c-2.6 4.7-7.1 8.6-7.1 12.7a7.1 7.1 0 0 0 14.2 0C19.1 10.6 14.6 6.7 12 2zM8 15a4 4 0 0 0 4 4"/>',
    height:'<path d="M12 3v15m-4-11 4-4 4 4m-8 7 4 4 4-4M3 21h18"/>',
    mist:'<path d="M3 13a3.5 3.5 0 0 1 3-3.4 5 5 0 0 1 9.2-2.1 3.8 3.8 0 1 1 2.8 6.5H5M3 17h13m-9 3h13"/>',
    slab:'<path d="m2 13 9-5 11 5-10 6zM2 13v3l10 6 10-6v-3"/>',
    frame:'<path d="M3 5h18M5 5v15m14-15v15M5 7l14 11M19 7 5 18M2 21h20"/>',
    roof:'<path d="M2 9h20M4 9v12h16V9M6 9V4m12 5V4M5 3h14M7 9l9-5M7 13h3m4 0h3m-10 4h3m4 0h3"/>',
    building:'<path d="M2 21V9l6 3V7l6 4V4h5l2 17zM6 16h2m3 0h2m3 0h2"/>',
    housing:'<path d="M2 21V7h8v14M12 21V3h9v18M5 10h2m-2 4h2m8-7h3m-3 4h3m-3 4h3M1 21h21"/>',
    water:'<path d="M2 8q3-3 6 0t6 0 6 0M2 13q3-3 6 0t6 0 6 0M2 18q3-3 6 0t6 0 6 0"/>',
    road:'<path d="M7 3 3 21m14-18 4 18M12 3v3m0 4v4m0 4v3"/>',
    path:'<circle cx="13" cy="4" r="2"/><path d="m9 10 3-3 2 4 4 1m-6-4-2 7-4 6m5-7 4 3 2 4M4 11l4-1"/>',
    power:'<path d="m12 2-7 19m7-19 7 19M3 8h18M5 13h14M8 18l8-5m-8 0 8 5M4 8v3m16-3v3"/>',
    move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>'
  };
  const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[n]||'')+'</svg>';
  const I=n=>'<i data-icon="'+n+'">'+icon(n)+'</i>';
  app.querySelectorAll('i[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
  const nf=(x,d=0)=>Number(x).toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d});
  const titleCount=n=>n+' '+(n%10===1&&n%100!==11?'объект':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'объекта':'объектов');
  const seg=(action,items,value)=>'<div class="ct-seg ct-wide" role="group">'+items.map(([k,name])=>'<button type="button" data-action="'+action+'" data-value="'+k+'" aria-pressed="'+(k===value)+'">'+name+'</button>').join('')+'</div>';
  const button=(act,text,ic='',style='')=>'<button type="button" class="ct-small-btn '+style+'" data-action="'+act+'">'+(ic?I(ic):'')+text+'</button>';
  const section=(name,body)=>'<section class="ct-section"><h3>'+name+'</h3>'+body+'</section>';
  const note=text=>'<p class="ct-note">'+text+'</p>';
  function field(key,label,unit,min,max,step=1,locked=false){
    const v=value(key),disabled=locked?' disabled':'';
    return '<div class="ct-field"><div class="ct-field-head"><label for="n-'+key+'">'+label+'</label><span class="ct-number"><input id="n-'+key+'" type="number" data-key="'+key+'" aria-label="'+label+', точное значение" value="'+v+'" min="'+min+'" max="'+max+'" step="'+step+'"'+disabled+'><span>'+unit+'</span></span></div><input id="r-'+key+'" aria-label="'+label+'" type="range" class="ct-range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"'+disabled+'></div>';
  }
  function silhouette(type){
    const axial=type==='axial';
    return '<svg class="ct-machine" viewBox="0 0 50 46" aria-hidden="true">'+
      (axial?'<path d="m6 17 19-8 19 6-19 9z" fill="#c5d9d4"/><path d="M10 16V9l14-4 12 4v7l-12 4z" fill="#648d83"/><ellipse cx="23" cy="9" rx="12" ry="4.5" fill="#dce8df" stroke="#608478"/><ellipse cx="23" cy="9" rx="9" ry="3" fill="#3e655e"/><path d="m15 9 8-1 5-1m-5 1 3 4" fill="none" stroke="#aac5b8"/><path d="M6 17l19 7v18L6 35z" fill="#91a6aa"/><path d="m25 24 19-9v20l-19 7z" fill="#647d84"/><path d="m8 29 15 6m-15-3 15 5m5-3 13-6" fill="none" stroke="#b8d9c9" stroke-width="1.3"/>':'<path d="m5 15 22-9 18 6-22 10z" fill="#647982"/><path d="M5 15l18 7v19L5 34z" fill="#b0c0c4"/><path d="m23 22 22-10v20l-22 9z" fill="#81969c"/><path d="m10 15 16-6 12 4-15 6z" fill="#516068"/><path d="m9 24 10 4m-10-1 10 4m-10-1 10 4" stroke="#52696e" fill="none"/>')+'</svg>';
  }
  const key='cooling-consult.layout.v3',G=SiteGeometry,clone=o=>JSON.parse(JSON.stringify(o));
  let site=M.initial();
  try{site=LayoutState.decode(JSON.parse(localStorage.getItem(key)||localStorage.getItem('cooling-consult.layout.v2')||localStorage.getItem('cooling-consult.layout.v1')));}catch(_){}
  let s=M.active(site),report=null,undoSite=null,flashTimer;
  const layers={traces:true,plume:true,intake:true,drift:true,risks:true,gaps:true,mist:true,field:true,service:true,pad:true};
  let tab='tower',selected=site.objects[0]?.id??null,addKind='building',rosePhase=0,slot=-1;
  let paused=false,plan=false,labels=true,grid=true,moving=null,view=null,dirtyFlow=true,dirtyScene=true,queued=false;
  let selectedPad=site.pads[0]?.id??null,nudgeStep=500,axisSpan=30000,saveTimer;
  let axisGesture=null,axisTimer=0,axisFrame=0,axisNeedsFlow=false;
  const axisSpans=[15000,30000,60000,120000,300000];
  const axisBound=target=>target==='o'?300000:120000;
  const obj=()=>site.objects.find(o=>o.id===selected);
  const P=LayoutPlacement;
  const pad=()=>site.pads.find(p=>p.id===selectedPad);
  const toMM=m=>Math.round(m*1000);
  const axisEntity=k=>k==='t'?s:k==='o'?obj():pad();
  function value(k){
    const [group,a,b]=k.split('-'),o=obj(),p=pad();
    if(group==='axis'){const entity=axisEntity(a);if(!entity)return 0;return toMM(a==='t'?(b==='x'?entity.tx:-entity.tz):(b==='x'?entity.x:-entity.z));}
    if(group==='size')return toMM(M.size(s)[a]);
    if(group==='svc')return toMM(s.service[a]);
    if(group==='req')return toMM(P.inletLimits(s)[a]);
    if(group==='pad')return p?(a==='angle'?p.angle:toMM(p[a])):0;
    if(group==='obj')return o?(a==='angle'?o.angle:toMM(o[a])):0;
    if(k==='frameMm')return toMM(s.frameH);
    if(k==='roofMm')return toMM(s.roofH);
    if(k==='exit')return s.exit[s.type];
    if(k==='manualIntensity')return s.intensityMode==='auto'?M.operating(s).intensity:s.manualIntensity;
    return Object.hasOwn(site,k)?site[k]:s[k];
  }
  function dimension(k,label,min,max,unit='мм',locked=false){
    return '<label class="ct-measure"><span>'+label+'</span><span class="ct-measure-in"><input type="number" step="1" min="'+min+'" max="'+max+'" data-key="'+k+'" value="'+value(k)+'" aria-label="'+label+', '+unit+'"'+(locked?' disabled':'')+'><small>'+unit+'</small></span></label>';
  }
  const lineInputs=(...fields)=>'<div class="ct-measures">'+fields.join('')+'</div>';
  function availableSpan(target){
    const extent=Math.max(Math.min(axisSpan,axisBound(target)),Math.abs(value('axis-'+target+'-x')),Math.abs(value('axis-'+target+'-y')));
    return axisSpans.find(limit=>limit>=extent)||axisBound(target);
  }
  function axisControl(target,axis,label,limit){
    const key='axis-'+target+'-'+axis,v=value(key),bound=axisBound(target);
    return '<div class="ct-axis"><div class="ct-axis-head"><label for="sr-'+key+'">'+label+'</label><label class="ct-measure-in"><input type="number" data-key="'+key+'" aria-label="'+label+', мм" min="'+(-bound)+'" max="'+bound+'" step="1" value="'+v+'"><small>мм</small></label></div>'+
      '<input type="range" class="ct-range ct-axis-range" id="sr-'+key+'" data-key="'+key+'" data-axis-owner="'+target+'" aria-label="Переместить по '+axis.toUpperCase()+'" min="'+(-limit)+'" max="'+limit+'" step="1" value="'+v+'"></div>';
  }
  function axes(target){
    const name={t:'tower',o:'object',p:'pad'}[target];
    const keys=[['x',-1,'−X'],['x',1,'+X'],['y',-1,'−Y'],['y',1,'+Y']];
    const steps=[100,500,1000,5000].map(n=>'<option value="'+n+'"'+(n===nudgeStep?' selected':'')+'>'+nf(n)+' мм</option>').join('');
    const limit=availableSpan(target);
    const spanOptions=axisSpans.filter(n=>n<=axisBound(target)).map(n=>'<option value="'+n+'"'+(n===limit?' selected':'')+'>±'+(n/1000)+' м</option>').join('');
    return axisControl(target,'x','X · восток',limit)+axisControl(target,'y','Y · север',limit)+
      '<label class="ct-axis-scale">Шкала ползунков <select data-axis-span="'+target+'" aria-label="Шкала ползунков">'+spanOptions+'</select></label>'+
      '<div class="ct-nudge"><label>Шаг <select data-nudge-step aria-label="Шаг перемещения">'+steps+'</select></label><div>'+keys.map(([axis,sign,text])=>'<button type="button" data-action="nudge" data-target="'+target+'" data-axis="'+axis+'" data-sign="'+sign+'" aria-label="Сдвинуть по '+axis.toUpperCase()+' '+(sign>0?'в плюс':'в минус')+'">'+text+'</button>').join('')+'</div></div>'+
      '<div class="ct-btn-row">'+button('move-'+name,'Указать на плане','move')+'</div>';
  }
  function setAxis(target,axis,m,layout=site){
    const v=target==='t'?M.active(layout):target==='o'?layout.objects.find(o=>o.id===selected):layout.pads.find(p=>p.id===selectedPad);
    if(!v)return;
    const prev=target==='o'?{...v}:null;
    v[target==='t'?(axis==='x'?'tx':'tz'):(axis==='x'?'x':'z')]=axis==='x'?m:-m;
    if(prev)G.followHost(layout,prev,v);
  }
  function finishAxis(endGesture=true){
    clearTimeout(axisTimer);
    if(axisFrame){cancelAnimationFrame(axisFrame);axisFrame=0;}
    if(axisNeedsFlow){axisNeedsFlow=false;invalidate(true);}
    if(endGesture)axisGesture=null;
  }
  function slideAxis(el){
    const key=el.dataset.key,requested=el.valueAsNumber;
    if(!Number.isFinite(requested)||requested===value(key))return;
    if(axisGesture?.key!==key){finishAxis();axisGesture={key,before:clone(site)};}
    const candidate=clone(site),[,target,axis]=key.split('-');
    setAxis(target,axis,requested/1000,candidate);
    const error=G.validate(candidate);
    if(error){el.value=value(key);announce(error,true);return;}
    site=candidate;
    if($('ct-message').classList.contains('bad'))announce('');
    s=M.active(site);undoSite=axisGesture.before;axisNeedsFlow=true;
    syncFields();
    if(!axisFrame)axisFrame=requestAnimationFrame(()=>{
      axisFrame=0;
      if(!axisNeedsFlow)return;
      const guides=view.previewPlacement(site);
      $('scene-alert').hidden=true;
      telemetry(guides.access);
    });
    clearTimeout(axisTimer);axisTimer=setTimeout(()=>finishAxis(false),220);
    preserve();
  }
  function fitInfo(t,access=report?.access){
    const v=access?.fits.find(f=>f.t===t.id);if(!v)return '';
    if(v.id===null)return 'Для проверки края выберите площадку с заданными размерами.';
    const serviceLimited=v.blocked||v.access<-.0005;
    const fitText=!v.ok?'Корпус или опора выходят за край. ':serviceLimited?'Корпус и опора помещаются. ':'Помещается с проходами. ';
    return fitText+'Корпус '+marginText(v.body)+', опора '+marginText(v.support)+', проходы '+marginText(v.access)+'.'+
      (v.blocked?' Часть прохода занята.':'');
  }
  const marginText=m=>m==null?'—':m<-.0005?'за краем на '+M.mm(-m)+' мм':'внутри, запас '+M.mm(Math.max(0,m))+' мм';

  function preserve(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{try{localStorage.setItem(key,JSON.stringify(site));}catch(_){}},220);}
  function chooseRoseStart(){
    const sum=site.rose.reduce((a,b)=>a+b,0);if(!sum){slot=8;rosePhase=0;return;}
    const k=site.rose.indexOf(Math.max(...site.rose));
    rosePhase=(site.rose.slice(0,k).reduce((a,b)=>a+b,0)+site.rose[k]*.07)/sum;slot=k;
  }
  function syncFields(){
    for(const el of app.querySelectorAll('[data-axis-span]')){
      const owner=el.dataset.axisSpan,limit=availableSpan(owner);
      const needed=Math.max(Math.abs(value('axis-'+owner+'-x')),Math.abs(value('axis-'+owner+'-y')));
      for(const option of el.options)option.disabled=Number(option.value)<needed;
      el.value=limit;
      for(const range of app.querySelectorAll('[data-axis-owner="'+el.dataset.axisSpan+'"]')){
        range.min=-limit;range.max=limit;range.setAttribute('aria-valuetext',nf(value(range.dataset.key))+' мм');
      }
    }
    app.querySelectorAll('input[data-key]').forEach(el=>{if(el!==document.activeElement||el.type==='range')el.value=value(el.dataset.key);});
    for(const b of app.querySelectorAll('[data-action=undo]'))b.hidden=!undoSite;
    app.querySelectorAll('[data-set-bearing]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.setBearing)===site.bearing));
  }
  function telemetry(access=report?.access){
    const op=M.operating(s),wi=M.wind(site,slot);
    $('stat-heat').innerHTML=(op.heat>=1000?nf(op.heat/1000,2)+' <small>МВт</small>':nf(op.heat,op.heat&&op.heat<10?1:0)+' <small>кВт</small>');
    $('stat-evap').innerHTML=nf(op.evap,2)+' <small>м³/ч</small>';
    $('stat-height').innerHTML='+'+nf(M.outlet(s),1)+' <small>м</small>';
    $('stat-intensity').innerHTML=nf(op.intensity)+' <small>%</small>';
    $('object-count').textContent='Градирен '+site.towers.length+' / 10 · '+titleCount(site.objects.length);
    $('wind-badge').textContent=wi.speed?('Ветер '+wi.from+' → '+wi.to+' · '+nf(wi.speed,1)+' м/с'):'Штиль · 0 м/с';
    const actual=$('current-direction');if(actual)actual.textContent=wi.speed?'Сейчас ветер '+wi.from+' ('+nf(wi.bearing)+'°), перенос на '+wi.to:'Сейчас штиль, факел поднимается вверх';
    if($('rose-svg'))$('rose-svg').innerHTML=roseGraphic();
    const total=site.rose.reduce((a,b)=>a+b,0);
    if($('rose-sum'))$('rose-sum').textContent=!total?'Все частоты равны нулю. В сцене принят штиль.':total!==100?'Сумма '+nf(total)+'%. Для цикла доли пересчитаны пропорционально на 100%.':'Сумма 100%. Полный цикл длится две минуты.';
    const o=obj();if($('gap')&&o){const gap=G.gap(G.casing(s),G.footprint(o)).d;$('gap').textContent='От корпуса ГР-'+s.id+' до объекта в плане · '+M.mm(gap)+' мм';}
    if($('obj-list'))for(const el of $('obj-list').querySelectorAll('[data-object] small')){
      const peer=site.objects.find(v=>v.id===+el.parentElement.dataset.object);if(peer)el.textContent=M.mm(G.gap(G.casing(s),G.footprint(peer)).d)+' мм';}
    if($('pad-result')&&pad()&&report){
      const assigned=site.towers.filter(t=>t.padId===pad().id&&t.mount!=='roof');
      $('pad-result').textContent=assigned.map(t=>'ГР-'+t.id+' · '+fitInfo(t,access)).join('\n')||'На эту площадку ещё не назначены градирни.';
    }
    if($('load-state'))$('load-state').textContent=op.heat?'Сейчас '+nf(op.intensity)+'% при расходе '+nf(s.flow)+' м³/ч и ΔT '+nf(s.delta,1)+' °C.':'Тепловая нагрузка равна нулю. Образование шлейфа остановлено.';
    if($('mount-stat'))$('mount-stat').textContent='Основание '+(M.base(s)===0?'±0,0':'+'+nf(M.base(s),1))+' м · выброс +'+nf(M.outlet(s),1)+' м';
  }
  function flush(){
    queued=false;if(!view)return;
    if(dirtyScene)view.sync(site);
    if(dirtyFlow||dirtyScene){const wi=M.wind(site,slot);report=LayoutAnalysis.estimate(site,wi);view.setFlow(report);renderReport();}
    dirtyScene=dirtyFlow=false;telemetry();syncFields();
  }
  function invalidate(geometry=false,flow=true){dirtyScene=dirtyScene||geometry;dirtyFlow=dirtyFlow||flow;if(!queued){queued=true;requestAnimationFrame(flush);}preserve();}
  function choose(id,title,items,current){
    return '<label class="ct-select-label" for="'+id+'">'+title+'</label><select class="ct-select-input" id="'+id+'">'+items.map(([k,v])=>'<option value="'+k+'"'+(String(current)===String(k)?' selected':'')+'>'+v+'</option>').join('')+'</select>';
  }
  function towerPanel(){
    const models=Object.entries(M.types).map(([k,t])=>'<button type="button" data-action="type" data-value="'+k+'" class="ct-card" aria-pressed="'+(s.type===k)+'">'+silhouette(k)+'<span><strong>'+t.name+'</strong><small>'+(k==='axial'?'Четыре стороны всаса':'Одна сторона всаса')+'</small></span></button>').join('');
    const selector=choose('current-tower','Выбранная градирня',site.towers.map(t=>[t.id,'ГР-'+t.id]),s.id)+
      '<div class="ct-btn-row"><button type="button" class="ct-small-btn primary" data-action="add-tower" '+(site.towers.length>=10?'disabled':'')+'>'+I('plus')+'Добавить градирню</button><button type="button" class="ct-small-btn" data-action="remove-tower" '+(site.towers.length<2?'disabled':'')+'>Удалить</button></div>'+undoButton();
    const options=[['ground','slab','На бетоне · отметка 0'],['frame','frame','На металлоконструкции'],['roof','roof','На металлоконструкции на кровле']];
    const mount='<div class="ct-choice-list">'+options.map(([k,ic,text])=>'<button type="button" class="ct-choice" data-action="mount" data-value="'+k+'" aria-pressed="'+(s.mount===k)+'">'+I(ic)+'<strong>'+text+'</strong><b class="ct-radio"></b></button>').join('')+'</div>'+
      (s.mount==='roof'?choose('roof-host','Здание под градирней',site.objects.filter(o=>o.kind==='building').map(o=>[o.id,G.label(site,o.id)]),s.hostId):choose('tower-pad','Граница площадки',[[0,'Без заданной границы'],...site.pads.map(p=>[p.id,G.label(site,'p'+p.id)])],s.padId||0))+
      (s.mount!=='ground'?lineInputs(dimension('frameMm','Высота рамы',500,15000),...(s.mount==='roof'?[dimension('roofMm','Высота здания',1000,50000)]:[])):'')+'<div class="ct-readout" id="mount-stat"></div>';
    const category=choose('tower-category','Категория по СП',[['single','Одновентиляторная'],['section','Вентиляторная секционная']],s.category);
    const lim=P.inletLimits(s),isRef=P.referenceSize(s);
    const own=choose('inlet-mode','Расстояния для всаса',isRef?[['reference','По компоновочному аналогу'],['project','Задать по паспорту']]:[['project','Проектные значения']],lim.reference?'reference':'project');
    const access=note('Передняя сторона центробежной градирни совпадает со всасом. Задайте проходы для своего оборудования.')+
      lineInputs(...[['front','Спереди'],['back','Сзади'],['left','Слева'],['right','Справа']].map(([k,l])=>dimension('svc-'+k,l,1,30000)));
    return section('Градирни',selector)+section('Тип вентилятора','<div class="ct-cards">'+models+'</div>')+
      section('Габариты корпуса',lineInputs(dimension('size-w','Длина',500,40000),dimension('size-d','Ширина',500,40000),dimension('size-h','Высота',500,40000)))+
      section('Координаты градирни',axes('t')+lineInputs(dimension('towerAngle','Поворот корпуса',0,359,'°')))+section('Вариант установки',mount)+
      '<details class="ct-subdetails" data-keep="service"><summary>Проходы обслуживания</summary>'+access+'</details>'+
      '<details class="ct-subdetails" data-keep="inlet"><summary>Свободный объём перед всасом</summary>'+own+lineInputs(dimension('req-wall','До препятствия',100,40000,'мм',lim.reference),dimension('req-pair','Встречный всас',100,40000,'мм',lim.reference))+
      note(isRef?'Ориентиры аналога можно заменить паспортными значениями.':'Габариты изменены. Проверьте заданные расстояния по паспорту своей градирни.')+
      note('Размер окна по высоте '+M.mm(M.inletHeight(s))+' мм. Проверяется вся сторона корпуса.')+'</details>'+
      '<details class="ct-subdetails" data-keep="tower-rules"><summary>Исходные данные для СП</summary>'+category+field('rated','Паспортная производительность','м³/ч',1,3000,1)+field('row','Номер ряда градирен','',1,10)+note('Одинаковый номер означает один компоновочный ряд.')+'</details>';
  }
  function objectsPanel(){
    const o=obj(),options=Object.entries(M.kinds).map(([k,v])=>'<option value="'+k+'"'+(k===addKind?' selected':'')+'>'+v.name+'</option>').join('');
    let body='<div class="ct-add"><select id="add-kind" aria-label="Тип добавляемого объекта">'+options+'</select>'+button('add','Добавить','plus','primary')+'</div>';
    body+='<div id="obj-list" class="ct-objects">'+(site.objects.length?site.objects.map(o=>'<button type="button" class="ct-obj" data-object="'+o.id+'" aria-pressed="'+(o.id===selected)+'">'+I(M.kinds[o.kind].icon)+'<span class="objname">'+G.label(site,o.id)+'</span><small></small></button>').join(''):note('Выберите объект для добавления.'))+'</div>'+undoButton();
    let out=section('Окружение',body);if(!o)return out;
    return out+section(G.label(site,o.id),'<div class="ct-readout" id="gap"></div>'+axes('o')+lineInputs(dimension('obj-angle','Поворот объекта',0,359,'°'))+
      (o.kind==='building'?lineInputs(dimension('obj-l','Длина здания',3000,80000),dimension('obj-w','Ширина здания',3000,45000),dimension('obj-h','Высота здания',1000,50000)):
        note('Габарит в плане '+M.mm(o.l)+' × '+M.mm(o.w)+' мм'+(o.h?', высота до '+M.mm(o.h)+' мм.':'.')))+
      (o.kind==='building'?choose('wall-grade','Материал наружной стены',[['F25','Морозостойкость F25 и выше'],['other','Ниже F25 или неизвестно']],o.wallGrade):'')+
      (o.kind==='road'?choose('road-use','Назначение дороги',[['plant','Внутризаводская / подъездная'],['public','Общего пользования'],['service','Только для обслуживания градирен']],o.roadUse):'')+
      '<div class="ct-btn-row">'+button('aim','Ветер к объекту','wind')+button('remove','Удалить','trash','danger')+'</div>');
  }
  function padsPanel(){
    const p=pad();let top=choose('selected-pad','Редактируемая площадка',site.pads.length?site.pads.map(q=>[q.id,G.label(site,'p'+q.id)]):[[0,'Площадки отсутствуют']],selectedPad);
    top+='<div class="ct-btn-row">'+button('add-pad','Добавить площадку','plus','primary')+(p?button('remove-pad','Удалить','trash'):'')+'</div>'+undoButton();
    if(!p)return section('Площадки',top)+section('Пример',button('demo-pad','Свободная площадка 12 × 8 м','plan'));
    const assigned=site.towers.filter(t=>t.mount!=='roof'&&t.padId===p.id);
    return section('Площадки',top)+section('Размеры площадки',lineInputs(dimension('pad-l','Длина площадки',100,200000),dimension('pad-w','Ширина площадки',100,200000),dimension('pad-angle','Поворот площадки',0,359,'°'))) +
      section('Координаты площадки',axes('p')+note('При перемещении площадки градирни сохраняют свои координаты.'))+
      section('Размещение градирен',note('Выбрана ГР-'+s.id+'. Привязано к площадке: '+(assigned.map(t=>'ГР-'+t.id).join(', ')||'0')+'.')+
      '<div class="ct-btn-row">'+(s.mount!=='roof'?button('place-on-pad','Разместить выбранную','move'):'')+(site.towers.length<10?button('tower-on-pad','Добавить градирню сюда','plus'):'')+'</div><div id="pad-result" class="ct-readout"></div>')+
      section('Пример',button('demo-pad','Свободная площадка 12 × 8 м','plan'));
  }

  function roseGraphic(){
    const total=site.rose.reduce((a,b)=>a+b,0)||1, max=Math.max(1,...site.rose.slice(0,8).map(v=>v/total));
    function pt(r,a){return [60+r*Math.sin(a*M.rad),60-r*Math.cos(a*M.rad)].map(v=>v.toFixed(2)).join(',');}
    let svg='<g fill="none" stroke="#b5c7ce" stroke-width=".75"><circle cx="60" cy="60" r="38"/><circle cx="60" cy="60" r="25"/><circle cx="60" cy="60" r="12"/>';
    for(let k=0;k<8;k++)svg+='<path d="M60,60L'+pt(40,k*45)+'"/>';svg+='</g>';
    for(let k=0;k<8;k++){const r=38*site.rose[k]/total/max;if(r<=0)continue;const a=k*45,active=site.windMode==='rose'&&slot===k;
      svg+='<path d="M60,60L'+pt(r,a-15)+'Q'+pt(r*1.06,a)+' '+pt(r,a+15)+'Z" fill="'+(active?'#1a4fb3':'#7fa9a4')+'" stroke="'+(active?'#143d8a':'#568a86')+'" stroke-width=".8"/>';}
    svg+='<circle cx="60" cy="60" r="2.6" fill="#315762"/><g fill="#415e68" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="600">';
    for(let k=0;k<8;k++){const a=k*45,r=49;svg+='<text x="'+(60+r*Math.sin(a*M.rad))+'" y="'+(63-r*Math.cos(a*M.rad))+'">'+M.directions[k]+'</text>';}return svg+'</g>';
  }
  function windPanel(){
    let mode=seg('windmode',[['manual','Заданный ветер'],['rose','По розе ветров']],site.windMode);
    if(site.windMode==='manual'){
      mode+=field('bearing','Откуда дует ветер','°',0,359)+'<div class="ct-dir-pad">'+M.directions.map((d,i)=>'<button type="button" data-set-bearing="'+i*45+'" aria-pressed="'+(site.bearing===i*45)+'">'+d+'</button>').join('')+'</div>';
    }else{
      mode+=note('Введите повторяемость по данным площадки. Начальные значения демонстрационные.')+
        '<div class="ct-rose-layout"><svg id="rose-svg" class="ct-rose-svg" viewBox="0 0 120 120" role="img" aria-label="Роза ветров по восьми румбам"></svg><div class="ct-rose-val-grid">'+M.directions.map((d,i)=>'<label class="ct-rose-val">'+d+'<input type="number" min="0" max="100" step="1" aria-label="Повторяемость '+d+', процентов" data-rose="'+i+'" value="'+site.rose[i]+'"></label>').join('')+'</div></div><div class="ct-rose-calm"><label class="ct-rose-val">Штиль, %<input type="number" min="0" max="100" data-rose="8" value="'+site.rose[8]+'"></label>'+button('next-sector','Следующий румб')+'</div><p class="ct-note" id="rose-sum"></p>';
    }
    return section('Направление ветра',mode+'<div class="ct-readout" id="current-direction"></div>')+
      section('Скорость ветра',field('wind','Скорость на площадке','м/с',0,25,.5))+section('Наружный воздух',field('airT','Температура воздуха','°C',-30,45,1)+field('rh','Относительная влажность','%',5,100,1)+choose('cold-region','Холодная пятидневка',[['no','−36 °C и выше'],['yes','Ниже −36 °C']],site.cold?'yes':'no'));
  }
  function loadPanel(){
    return section('Оборотная вода',field('flow','Расход воды','м³/ч',0,1000,1)+field('delta','Перепад температур ΔT','°C',0,25,.1))+
      section('Выброс воздуха',field('exit','Скорость на выходе','м/с',0,25,.1)+field('exhaustT','Температура влажного выброса','°C',0,55,1))+
      section('Объём шлейфа',seg('intensity',[['auto','По расходу и ΔT'],['manual','Вручную']],s.intensityMode)+
      (s.intensityMode==='manual'?field('manualIntensity','Относительный объём','%',30,100):'')+'<p class="ct-note" id="load-state"></p>'+choose('mist-style','Отображение пара',[['visual','Наглядный перенос влаги'],['saturation','Туман по насыщению']],site.mistStyle||'visual'));
  }
  function panels(){
    const open=new Set([...app.querySelectorAll('details[data-keep][open]')].map(e=>e.dataset.keep));
    $('panel-tower').innerHTML=towerPanel();$('panel-objects').innerHTML=objectsPanel();$('panel-pads').innerHTML=padsPanel();$('panel-wind').innerHTML=windPanel();$('panel-load').innerHTML=loadPanel();
    app.querySelectorAll('details[data-keep]').forEach(e=>{e.open=open.has(e.dataset.keep);});telemetry();syncFields();
  }
  function setTab(name,focus=false){
    tab=name;for(const btn of app.querySelectorAll('[data-tab]')){
      const active=name===btn.dataset.tab;btn.setAttribute('aria-selected',active);btn.tabIndex=active?0:-1;$('panel-'+btn.dataset.tab).hidden=!active;if(active&&focus)btn.focus();}
    app.querySelector('.ct-pane-scroll').scrollTop=0;
    if(view)view.select(tab==='objects'?selected:tab==='pads'&&pad()?'p'+selectedPad:null);
  }
  function mode(p){plan=p;view.setMode(p);$('view-3d').setAttribute('aria-pressed',!p);$('view-plan').setAttribute('aria-pressed',p);
    $('orbit-hint').textContent=p?'Север сверху · стрелки показывают направление потоков':(matchMedia('(pointer:coarse)').matches?'Один палец вращает · два меняют масштаб':'Тяните для поворота · колесо для масштаба');}
  function stopMoving(){moving=null;if(view)view.moving(null);$('move-hint').hidden=true;}
  function announce(t,bad=false){
    $('ct-message').textContent=t;$('ct-message').classList.toggle('bad',bad);
    const h=$('geometry-hint');h.textContent=t;h.hidden=!t;h.classList.toggle('bad',bad);
    clearTimeout(flashTimer);if(t)flashTimer=setTimeout(()=>{h.hidden=true;},bad?8500:3200);
  }
  function moveStart(id){moving=id;mode(true);view.moving(id);$('move-hint').hidden=false;
    if(matchMedia('(max-width:820px)').matches)$('ct-stage').scrollIntoView({block:'center'});}
  function stepRose(){const sum=site.rose.reduce((a,b)=>a+b,0);if(!sum)return;
    for(let j=1;j<=9;j++){const k=(slot+j+9)%9;if(site.rose[k]>0){rosePhase=(site.rose.slice(0,k).reduce((a,b)=>a+b,0)+site.rose[k]*.02)/sum;slot=k;break;}}
    invalidate(false);}
  function renderReport(){
    if(!report)return;
    const {rows,issues,flows,wind}=report,bad=rows.filter(r=>r.bad),n=issues.length+bad.length;
    $('report-scope').textContent='Вся площадка · '+(wind.speed?'ветер с '+wind.from+' на '+wind.to+', '+nf(wind.speed,1)+' м/с':'штиль');
    const overview=$('report-overview');overview.classList.toggle('attention',n>0);
    overview.innerHTML=n?'<strong>Компоновка требует проверки</strong><span>Потоки и всас · '+issues.filter(i=>!['pad','service'].includes(i.kind)).length+' &nbsp; Площадка и проходы · '+issues.filter(i=>['pad','service'].includes(i.kind)).length+' &nbsp; Зазоры · '+bad.length+'</span>':'<strong>Для этого ветра модель не выявила конфликтов</strong><span>Числовые требования и отдельные проектные проверки приведены ниже.</span>';
    const names={pad:'Выход за край площадки',service:'Занята зона обслуживания',return:'Возврат во всас',cross:'Захват соседней градирней',inlet:'Стеснённый воздухозабор',visibility:'Туман в полосе движения',cloud:'Контакт влажного шлейфа',drop:'Попадание капель'};
    const order=['return','cross','inlet','cloud','visibility','drop','pad','service'];
    const cards=issues.slice().sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
    const alert=$('scene-alert');alert.hidden=!n;alert.textContent=cards.length?names[cards[0].kind]+' · ГР-'+cards[0].t+' ↓':bad.length?'Недостаточный зазор · '+M.mm(bad[0].d)+' мм ↓':'';
    $('findings').innerHTML=cards.map(i=>'<article><div><b>'+names[i.kind]+'</b><small>ГР-'+i.t+' → '+G.label(site,i.id)+'</small></div><p>'+i.text+'</p></article>').join('')+
      (bad.length?'<button type="button" class="ct-rule-link" data-action="show-rules">Недостаточные расстояния в свету · '+bad.length+' <span>Открыть таблицу ↓</span></button>':'');
    $('rule-count').textContent=' · '+rows.length;
    $('rules-body').innerHTML=rows.slice().sort((a,b)=>(b.bad-a.bad)||(a.t-b.t)).map(r=>
      '<tr class="'+(r.bad?'bad-row':'')+'"><td>ГР-'+r.t+'</td><td>'+G.label(site,r.id)+'</td><td>'+M.mm(r.d)+' мм</td><td>'+(r.min==null?'—':M.mm(r.min)+' мм')+'</td><td><strong>'+(r.min===null?'По проекту':r.bad?'Недостаточно':'Выдержано')+'</strong> '+r.reason+'</td></tr>').join('');
    const fits=report.access.fits;
    $('fit-count').textContent=' · '+fits.length;
    $('fits-body').innerHTML=fits.map(f=>{
      const result=f.id===null?'Граница не задана':f.ok?'Корпус и опора помещаются':'Корпус или опора выходят за край';
      const access=f.blocked?' · проход частично занят':f.access<-.0005?' · проход за краем':'';
      const warn=(f.id!==null&&!f.ok)||f.blocked||f.access<-.0005;
      return '<tr class="'+(warn?'bad-row':'')+'"><td>ГР-'+f.t+'</td><td>'+(f.id===null?'Без заданной границы':G.label(site,f.id))+'</td><td>'+marginText(f.body)+'</td><td>'+marginText(f.support)+'</td><td>'+marginText(f.access)+'</td><td>'+result+access+'</td></tr>';
    }).join('');
    $('services-body').innerHTML=report.access.services.map(r=>'<tr class="'+(r.blocked?'bad-row':'')+'"><td>ГР-'+r.t+'</td><td>'+r.name+'</td><td>'+M.mm(r.length)+' × '+M.mm(r.depth)+' мм</td><td>'+(r.obstructions.length?'Занято · '+r.obstructions.map(id=>G.label(site,id)).join(', ')+(r.margin<-.0005?'. ':''):r.margin<-.0005?'':'Свободно')+(r.margin<-.0005?'Выход за край на '+M.mm(-r.margin)+' мм':'')+'</td></tr>').join('');
    const f=flows.find(f=>f.id===s.id);if(f){const d=f.drops;
      const pr=document.getElementById('section-plot');
      pr.innerHTML=LayoutSection.svg(site,s,report,layers);
      $('probe-info').textContent='X и Y указаны в координатах площадки. Z указана от поверхности земли.';
      $('probes').innerHTML=(d.samples||[]).map(q=>'<tr><td>'+q.d+' мкм</td><td>'+(q.landed?(q.surface==='Возврат в собственный выпуск'?'Возврат в выпуск ГР-'+s.id:q.id==null?'Земля':G.label(site,q.id)):'За пределами расчёта')+'</td><td>'+M.mm(q.point.x)+'</td><td>'+M.mm(-q.point.z)+'</td><td>'+M.mm(q.point.y)+'</td></tr>').join('');
      $('drop-summary').textContent='ГР-'+s.id+'. '+(!s.flow?'Нет расхода воды.':('Поверхности или собственного выпуска достигли '+d.landed+' из 12 проб капель. '+(d.airborne?'Ещё '+d.airborne+' проб вышли за пределы расчёта. ':'')))+' Результаты относятся к текущему ветру.';}
  }
  function changeSite(fn,options={}){
    const before=clone(site),sel=selected,oldPad=selectedPad;
    const error=fn()||G.validate(site);
    if(error){
      site=before;s=M.active(site);selected=sel;selectedPad=oldPad;
      if(options.rebuild)panels();
      if(view)view.sync(site);
      for(const el of app.querySelectorAll('input[data-key]'))el.value=value(el.dataset.key);
      announce(error,true);return false;
    }
    s=M.active(site);undoSite=before;
    if(options.rebuild)panels();
    invalidate(options.geom!==false);
    if(options.text)announce(options.text);else if($('ct-message').classList.contains('bad'))announce('');
    return true;
  }
  function setActive(id){
    if(!site.towers.some(t=>t.id===id))return;
    site.activeId=id;s=M.active(site);stopMoving();panels();view.select(null);invalidate(true);setTab('tower');
  }
  function changeField(k,num){
    const [group,a,b]=k.split('-');
    const geom=['axis','size','svc','pad','obj','req'].includes(group)||['frameMm','roofMm','towerAngle'].includes(k);
    const beforeRef=group==='size'&&P.referenceSize(s);
    const ok=changeSite(()=>{
      if(group==='axis'){setAxis(a,b,num/1000);return;}
      if(group==='size'){s.sizes[s.type][a]=num/1000;return;}
      if(group==='svc'){s.service[a]=num/1000;return;}
      if(group==='req'){s.intake[s.type][a]=num/1000;return;}
      if(group==='pad'){if(pad())pad()[a]=a==='angle'?num:num/1000;return;}
      if(group==='obj'){
        const o=obj();if(!o)return;const prev={...o};o[a]=a==='angle'?num:num/1000;G.followHost(site,prev,o);return;
      }
      if(k==='exit')s.exit[s.type]=num;
      else if(k==='frameMm')s.frameH=num/1000;
      else if(k==='roofMm'&&s.mount==='roof'){
        const host=site.objects.find(o=>o.id===s.hostId);host.h=num/1000;for(const t of site.towers)if(t.hostId===host.id)t.roofH=host.h;
      }else if(Object.hasOwn(site,k))site[k]=num;else s[k]=num;
    },{geom});
    if(ok&&group==='size'&&beforeRef!==P.referenceSize(s))panels();
  }

  function addObject(){
    changeSite(()=>{
      const o=M.object(site.nextId++,addKind,s.tx,s.tz,0);site.objects.push(o);
      if(!G.findSpot(site,o,s.tx+8,s.tz+5))return 'Свободное место для объекта не найдено.';
      selected=o.id;
    },{rebuild:true,text:'Объект добавлен на свободное место.'});
    view.select(selected);
  }
  function removeObject(){
    if(!obj())return;
    const ok=changeSite(()=>{
      if(site.towers.some(t=>t.hostId===selected&&t.mount==='roof'))return 'На кровле установлена градирня. Сначала переместите её на другую кровлю или на землю.';
      site.objects=site.objects.filter(o=>o.id!==selected);selected=site.objects[0]?.id??null;
    },{rebuild:true,text:'Объект удалён.'});
    if(ok){stopMoving();view.select(selected);}
  }
  function undo(){
    if(!undoSite)return;
    site=undoSite;undoSite=null;s=M.active(site);selectedPad=site.pads.find(p=>p.id===selectedPad)?.id??site.pads[0]?.id??null;selected=site.objects.find(o=>o.id===selected)?.id??site.objects[0]?.id??null;
    stopMoving();chooseRoseStart();panels();invalidate(true);announce('Предыдущее состояние восстановлено.');
  }
  function undoButton(){
    return '<button type="button" class="ct-small-btn" data-action="undo"'+(undoSite?'':' hidden')+'>Отменить изменение</button>';
  }
  function action(a,b){
    const val=b.dataset.value;
    if(a==='show-issues'){$('report-title').scrollIntoView({block:'start'});return;}
    if(a==='show-rules'){$('distances').open=true;$('distances').scrollIntoView({block:'center'});return;}
    if(a==='add'){addObject();return;}if(a==='remove'){removeObject();return;}
    if(a==='undo'){undo();return;}
    if(a==='nudge'){
      const k='axis-'+b.dataset.target+'-'+b.dataset.axis;
      const pos=value(k)+Number(b.dataset.sign)*nudgeStep;
      if(Math.abs(pos)>axisBound(b.dataset.target)){announce('Предел координаты ±'+nf(axisBound(b.dataset.target))+' мм.',true);return;}
      changeField(k,pos);return;
    }
    if(a==='demo'||a==='demo-pad'){
      if(!changeSite(()=>{site=a==='demo'?M.initial():M.fittingSite();s=M.active(site);selected=site.objects[0]?.id??null;selectedPad=site.pads[0]?.id??null;},{rebuild:true,text:'Пример открыт. К предыдущей расстановке можно вернуться кнопкой «Отменить изменение».'}))return;
      chooseRoseStart();stopMoving();setTab(a==='demo'?'tower':'pads');flush();mode(a==='demo-pad');view.reset();return;
    }
    if(a==='add-pad'){
      changeSite(()=>{const p=M.pad(site.nextPadId++,s.tx,s.tz);site.pads.push(p);if(!G.findSpot(site,p,s.tx,s.tz))return 'Нет свободного места для площадки.';selectedPad=p.id;},{rebuild:true,text:'Площадка добавлена. Задайте её размеры и координаты.'});
      view.select(selectedPad==null?null:'p'+selectedPad);return;
    }
    if(a==='remove-pad'&&pad()){
      const id=selectedPad;
      changeSite(()=>{site.pads=site.pads.filter(p=>p.id!==id);for(const t of site.towers)if(t.padId===id)t.padId=null;selectedPad=site.pads[0]?.id??null;},{rebuild:true,text:'Площадка удалена.'});
      view.select(selectedPad==null?null:'p'+selectedPad);return;
    }
    if(a==='place-on-pad'&&pad()){
      changeSite(()=>{if(s.mount==='roof')return 'Выберите установку на земле или на раме.';
        s.padId=selectedPad;if(!P.padPlacement(site,s,pad()))return 'Для габарита опоры на этой площадке нет свободного положения. Измените площадку или задайте координаты вручную для сравнения.';},
        {rebuild:true,text:'Градирня размещена. Результат проверки показан под кнопками.'});return;
    }
    if(a==='add-tower'||a==='tower-on-pad'){
      const dest=a==='tower-on-pad'?pad():site.pads.find(p=>p.id===s.padId);
      const ok=changeSite(()=>{
        if(site.towers.length>=10)return 'На площадке уже десять градирен.';
        const t=clone(s);t.id=site.nextTowerId++;if(a==='tower-on-pad'&&t.mount==='roof'){t.mount='ground';t.hostId=null;}
        t.padId=dest?.id??null;site.towers.push(t);
        if(t.mount==='roof'){const msg=G.mount(site,t,'roof',s.hostId);if(msg)return msg;}
        else if(!dest||!P.padPlacement(site,t,dest)){
          if(a==='tower-on-pad')return 'На выбранной площадке недостаточно места для ещё одной опоры. Увеличьте площадку или расставьте градирни по осям.';
          if(!G.findSpot(site,t,s.tx+M.size(s).w+3,s.tz+3))return 'Свободное место для градирни не найдено.';
        }
        site.activeId=t.id;
      },{rebuild:true,text:'Добавлена отдельная градирня со своими размерами, координатами и проходами.'});
      if(ok){stopMoving();view.select(tab==='pads'&&pad()?'p'+selectedPad:null);}return;
    }

    if(a==='remove-tower'){
      changeSite(()=>{
        if(site.towers.length<=1)return 'На площадке должна остаться одна градирня.';
        site.towers=site.towers.filter(t=>t.id!==s.id);site.activeId=site.towers[0].id;
      },{rebuild:true,text:'Градирня удалена.'});return;
    }
    if(['move-tower','move-object','move-pad'].includes(a)){moveStart(a==='move-tower'?'t'+s.id:a==='move-pad'?'p'+selectedPad:selected);return;}
    if(a==='next-sector'){stepRose();return;}
    if(a==='aim'&&obj()){
      changeSite(()=>{site.windMode='manual';site.bearing=Math.round(M.normalize(M.bearingOf(obj().x-s.tx,obj().z-s.tz)+180))%360;if(!site.wind)site.wind=3;},{rebuild:true,geom:false,text:'Ветер направлен от градирни к выбранному объекту.'});return;
    }
    const ok=changeSite(()=>{
      if(a==='type')s.type=val;
      else if(a==='mount'){
        s.mount=val;if(val==='roof')return G.mount(site,s,'roof');s.hostId=null;
        if(G.validate(site)){if(!G.findSpot(site,s,s.tx,s.tz))return 'На земле нет свободного места для опорной площадки.';}
      }else if(a==='windmode'){site.windMode=val;if(val==='rose')chooseRoseStart();}
      else if(a==='intensity')s.intensityMode=val;
    },{rebuild:true,geom:a==='type'||a==='mount'});
    if(ok){const el=app.querySelector('[data-action="'+a+'"][data-value="'+val+'"]');el?.focus({preventScroll:true});}
  }
  let numericTimer;
  function commitNumber(el){
    if(!el||el.type!=='number'||!el.dataset.key)return;
    clearTimeout(numericTimer);
    const k=el.dataset.key,current=value(k),n=el.valueAsNumber;
    if(!Number.isFinite(n)){el.value=current;return;}
    const step=Number(el.step)||1;
    const q=Number(M.clamp(Math.round(n/step)*step,Number(el.min),Number(el.max)).toFixed(3));
    if(Math.abs(q-current)<.00001){el.value=q;return;}
    el.value=q;changeField(k,q);
  }
  app.addEventListener('focusout',e=>{if(e.target.dataset.axisOwner)finishAxis();else commitNumber(e.target);});
  window.addEventListener('pointerup',()=>{if(axisGesture)finishAxis();});
  window.addEventListener('pointercancel',()=>{if(axisGesture)finishAxis();});
  app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.type==='number')commitNumber(e.target);});
  app.addEventListener('input',e=>{
    const el=e.target;if(el.dataset.rose!==undefined){
      if(el.value===''||!Number.isFinite(el.valueAsNumber))return;site.rose[+el.dataset.rose]=M.clamp(el.valueAsNumber,0,100);
      slot=M.roseSlot(site.rose,rosePhase);invalidate();return;}
    const k=el.dataset.key;if(k&&el.type==='number')return;
    if(!k||el.value===''||!Number.isFinite(el.valueAsNumber))return;
    if(el.valueAsNumber<+el.min||el.valueAsNumber>+el.max)return;
    if(k.startsWith('axis-')){slideAxis(el);return;}
    changeField(k,el.valueAsNumber);
  });
  app.addEventListener('change',e=>{
    const el=e.target;
    if(el.type==='range'&&el.dataset.axisOwner){if(el.valueAsNumber!==value(el.dataset.key))slideAxis(el);finishAxis();return;}
    if(el.hasAttribute('data-axis-span')){axisSpan=Number(el.value);syncFields();return;}
    if(el.id==='mist-style'){site.mistStyle=el.value==='saturation'?'saturation':'visual';view.setMistStyle(site.mistStyle);preserve();return;}
    if(el.hasAttribute('data-nudge-step')){nudgeStep=Number(el.value);for(const sel of app.querySelectorAll('[data-nudge-step]'))sel.value=el.value;return;}
    if(el.id==='selected-pad'){selectedPad=Number(el.value)||null;stopMoving();panels();view.select(selectedPad==null?null:'p'+selectedPad);return;}
    if(el.id==='tower-pad'){changeSite(()=>{s.padId=Number(el.value)||null;},{rebuild:true,text:'Граница для проверки выбрана. Положение градирни сохранено.'});return;}
    if(el.id==='inlet-mode'){const mode=el.value;changeSite(()=>{const old=P.inletLimits(s),input=s.intake[s.type];if(mode==='project'&&old.reference){input.wall=old.wall;input.pair=old.pair;}input.mode=mode;},{rebuild:true});return;}
    if(el.id==='current-tower'){setActive(+el.value);return;}
    const extra=['roof-host','tower-category','cold-region','wall-grade','road-use'];
    if(extra.includes(el.id)){
      const id=el.id,v=el.value;changeSite(()=>{
        if(id==='roof-host')return G.mount(site,s,'roof',+v);
        if(id==='tower-category')s.category=v;
        if(id==='cold-region')site.cold=v==='yes';
        if(id==='wall-grade'&&obj())obj().wallGrade=v;
        if(id==='road-use'&&obj())obj().roadUse=v;
      },{rebuild:true,geom:id==='roof-host'});return;
    }
    if(el.id==='add-kind'){addKind=el.value;return;}
    if(el.dataset.rose!==undefined){const i=Number(el.dataset.rose);site.rose[i]=Math.round(M.clamp(Number(el.value)||0,0,100));el.value=site.rose[i];slot=M.roseSlot(site.rose,rosePhase);invalidate();return;}
    commitNumber(el);
  });
  app.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.layer){const k=b.dataset.layer;layers[k]=!layers[k];view.setLayers(layers);if(report)renderReport();b.setAttribute('aria-pressed',layers[k]);return;}
    if(b.dataset.tab){stopMoving();setTab(b.dataset.tab);return;}
    if(b.dataset.action){action(b.dataset.action,b);return;}
    if(b.dataset.object){selected=+b.dataset.object;stopMoving();panels();view.select(selected);return;}
    if(b.dataset.setBearing!==undefined){changeField('bearing',+b.dataset.setBearing);return;}
    if(b.dataset.cam){const k=b.dataset.cam;if(k==='focus'||k==='fit')view.fit(k==='focus');else view.zoom(k==='plus'?.8:1.25);return;}
    if(b.id==='view-plan'||b.id==='view-3d'){stopMoving();mode(b.id==='view-plan');return;}
    if(b.id==='pause'){paused=!paused;view.pause(paused);b.innerHTML=I(paused?'play':'pause')+'<span>'+(paused?'Продолжить':'Пауза')+'</span>';b.setAttribute('aria-pressed',paused);return;}
    if(b.id==='cancel-move'){stopMoving();return;}
    if(b.id==='grid-toggle'){grid=!grid;view.grid(grid);b.setAttribute('aria-pressed',grid);return;}
    if(b.id==='label-toggle'){labels=!labels;view.labels(labels);b.setAttribute('aria-pressed',labels);}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&moving!==null){stopMoving();return;}
    if(!e.target.dataset?.tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const keys=['tower','objects','pads','wind','load'],index=keys.indexOf(tab);
    const next=e.key==='Home'?0:e.key==='End'?keys.length-1:(index+(e.key==='ArrowLeft'?keys.length-1:1))%keys.length;e.preventDefault();setTab(keys[next],true);
  });
  $('method-link').addEventListener('click',()=>{$('ct-method').open=true;});
  chooseRoseStart();panels();setTab('tower');
  view=LayoutView.start($('ct-stage'),{
    select(id){if(typeof id==='number'){selected=id;panels();setTab('objects');}else if(String(id).startsWith('p')){selectedPad=Number(id.slice(1));panels();setTab('pads');}else setActive(Number(String(id).slice(1)));},
    move(id,x,z){
      const ok=changeSite(()=>{
        if(typeof id==='string'&&id[0]==='p'){const p=site.pads.find(v=>'p'+v.id===id);if(p){p.x=x;p.z=z;}}
        else if(typeof id==='string'){const t=site.towers.find(v=>'t'+v.id===id);if(t){t.tx=x;t.tz=z;}}
        else{const o=site.objects.find(q=>q.id===id);if(o){const prev={...o};o.x=x;o.z=z;G.followHost(site,prev,o);}}
      },{rebuild:true,text:'Новое положение сохранено.'});if(ok)stopMoving();
    },
    tick(dt){if(site.windMode!=='rose')return;rosePhase=(rosePhase+dt/120)%1;const k=M.roseSlot(site.rose,rosePhase);if(k!==slot){slot=k;dirtyFlow=true;if(!queued){queued=true;requestAnimationFrame(flush);}}}
  });
  flush();mode(false);view.reset();app.dataset.renderer=view.backend;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)$('pause').click();
  window.addEventListener('pagehide',()=>{try{localStorage.setItem(key,JSON.stringify(site));}catch(_){}});
})();
