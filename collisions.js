window.RK = window.RK || {};
(function(RK){
  const { state, config } = RK;
  function isWall(x,y){
    const mx = Math.floor(x);
    const my = Math.floor(y);
    if (mx < 0 || my < 0 || mx >= config.MAP_W || my >= config.MAP_H) return true;
    return state.map[my][mx] === 1;
  }

  function segmentsIntersect(x1,y1,x2,y2,x3,y3,x4,y4){
    const denom = (x1 - x2)*(y3 - y4) - (y1 - y2)*(x3 - x4);
    if (denom === 0) return false;
    const t = ((x1 - x3)*(y3 - y4) - (y1 - y3)*(x3 - x4)) / denom;
    const u = -((x1 - x2)*(y1 - y3) - (y1 - y2)*(x1 - x3)) / denom;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1;
  }

  function crossedStartLine(px,py,nx,ny){
    const s = state.race.startLine;
    return segmentsIntersect(px,py,nx,ny, s.x1,s.y1,s.x2,s.y2);
  }

  RK.collisions = { isWall, crossedStartLine };
})(window.RK);
