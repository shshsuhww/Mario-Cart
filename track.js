window.RK = window.RK || {};
(function(RK){
  const { config, state, random } = RK;

  function carveLine(map, path, x0, y0, x1, y1){
    let x = x0, y = y0;
    const dx = Math.sign(x1 - x0);
    const dy = Math.sign(y1 - y0);
    path.push({x, y});
    while(x !== x1 || y !== y1){
      if (x !== x1) x += dx;
      if (y !== y1) y += dy;
      path.push({x, y});
    }
  }

  function buildTrack(){
    const w = config.MAP_W;
    const h = config.MAP_H;
    const map = [];
    for(let y=0;y<h;y++){
      const row = [];
      for(let x=0;x<w;x++){
        row.push(1);
      }
      map.push(row);
    }

    const path = [];

    // Groß, kurvig, geschlossen – Mario-Kart-artige Strecke
    carveLine(map, path, 4, 4, 30, 4);
    carveLine(map, path, 30, 4, 35, 10);
    carveLine(map, path, 35, 10, 35, 18);
    carveLine(map, path, 35, 18, 28, 24);
    carveLine(map, path, 28, 24, 20, 26);
    carveLine(map, path, 20, 26, 12, 26);
    carveLine(map, path, 12, 26, 6, 22);
    carveLine(map, path, 6, 22, 4, 16);
    carveLine(map, path, 4, 16, 4, 8);
    carveLine(map, path, 4, 8, 4, 4);

    // Fahrbahn verbreitern
    for(const cell of path){
      for(let oy=-2; oy<=2; oy++){
        for(let ox=-2; ox<=2; ox++){
          const tx = cell.x + ox;
          const ty = cell.y + oy;
          if (tx>1 && ty>1 && tx<w-2 && ty<h-2){
            const dist = Math.abs(ox) + Math.abs(oy);
            if (dist <= 2){
              map[ty][tx] = 0;
            }
          }
        }
      }
    }

    for(let x=0;x<w;x++){
      map[0][x]=1; map[h-1][x]=1;
    }
    for(let y=0;y<h;y++){
      map[y][0]=1; map[y][w-1]=1;
    }

    state.map = map;
    state.trackPath = path;

    // Wegpunkte
    const waypoints = [];
    for(let i=0;i<path.length;i+=10){
      const c = path[i];
      waypoints.push({ x: c.x + 0.5, y: c.y + 0.5 });
    }
    state.waypoints = waypoints;

    // Startlinie
    const start = path[0];
    state.race.startLine.x1 = start.x + 0.5;
    state.race.startLine.y1 = start.y - 0.5;
    state.race.startLine.x2 = start.x + 0.5;
    state.race.startLine.y2 = start.y + 0.5;

    // Items
    const items = [];
    const addItem = (idx, type) => {
      const c = path[idx % path.length];
      items.push({
        x: c.x + 0.5 + random.range(-0.4,0.4),
        y: c.y + 0.5 + random.range(-0.4,0.4),
        type,
        active: true
      });
    };
    for(let i=12;i<path.length;i+=32){
      addItem(i, "BOOST");
      addItem(i+12, "BOX");
    }
    state.items = items;
  }

  RK.track = { buildTrack };
})(window.RK);
