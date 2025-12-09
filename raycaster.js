window.RK = window.RK || {};
(function(RK){
  const { config, state, collisions } = RK;

  function castRay(rayOriginX, rayOriginY, rayAngle){
    const sin = Math.sin(rayAngle);
    const cos = Math.cos(rayAngle);
    let dist = 0;
    const step = 0.05;
    while(dist < config.MAX_DIST){
      dist += step;
      const tx = rayOriginX + cos * dist;
      const ty = rayOriginY + sin * dist;
      if (collisions.isWall(tx,ty)) return dist;
    }
    return config.MAX_DIST;
  }

  RK.raycaster = { castRay };
})(window.RK);
