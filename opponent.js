window.RK = window.RK || {};
(function(RK){
  const { state, config, random, kart, collisions, math } = RK;

  function spawnOpponents(){
    state.opponents = [];
    for(let i=0;i<config.NUM_OPPONENTS;i++){
      const wpIndex = (i * 4) % state.waypoints.length;
      const wp = state.waypoints[wpIndex];
      const o = {
        x: wp.x + random.range(-0.5,0.5),
        y: wp.y + random.range(-0.5,0.5),
        angle: 0,
        speed: 0,
        baseMaxSpeed: random.range(config.OPP_BASE_MAX_SPEED_MIN, config.OPP_BASE_MAX_SPEED_MAX),
        maxSpeed: 0,
        accel: 7.5,
        friction: 2.8,
        turnSpeed: 2.1,
        boostTimer: 0,
        wpIndex,
        lap: 1,
        progressIndex: 0
      };
      o.maxSpeed = o.baseMaxSpeed;
      state.opponents.push(o);
    }
  }

  function updateOpponent(o, dt){
    kart.updateBoost(o, dt);

    const target = state.waypoints[o.wpIndex % state.waypoints.length];
    const dx = target.x - o.x;
    const dy = target.y - o.y;
    const targetAngle = Math.atan2(dy, dx);
    let angleDiff = targetAngle - o.angle;
    angleDiff = math.wrapAngle(angleDiff);

    if (angleDiff > 0.05) o.angle += o.turnSpeed * dt;
    else if (angleDiff < -0.05) o.angle -= o.turnSpeed * dt;

    o.speed += o.accel * dt * 0.5;
    if (o.speed > o.maxSpeed) o.speed = o.maxSpeed;

    const mx = Math.cos(o.angle)*o.speed*dt;
    const my = Math.sin(o.angle)*o.speed*dt;

    let newX = o.x + mx;
    let newY = o.y + my;

    if (!collisions.isWall(newX, o.y)) o.x = newX;
    if (!collisions.isWall(o.x, newY)) o.y = newY;

    const distToWp = Math.hypot(target.x - o.x, target.y - o.y);
    if (distToWp < 0.8){
      o.wpIndex = (o.wpIndex + 1) % state.waypoints.length;
      if (o.wpIndex === 0){
        o.lap++;
      }
    }

    let bestIdx = o.progressIndex;
    let bestDist = 9999;
    for(let i=0;i<state.trackPath.length;i++){
      const c = state.trackPath[i];
      const cx = c.x + 0.5;
      const cy = c.y + 0.5;
      const d = Math.hypot(cx - o.x, cy - o.y);
      if (d < bestDist){
        bestDist = d;
        bestIdx = i;
      }
    }
    o.progressIndex = bestIdx;
  }

  RK.opponent = { spawnOpponents, updateOpponent };
})(window.RK);
