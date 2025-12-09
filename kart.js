window.RK = window.RK || {};
(function(RK){
  const { state, config, math, collisions } = RK;

  function createPlayer(){
    const startCell = state.trackPath[0];
    const p = {
      x: startCell.x + 0.5,
      y: startCell.y + 0.5,
      angle: 0,
      speed: 0,
      baseMaxSpeed: config.PLAYER_BASE_MAX_SPEED,
      maxSpeed: config.PLAYER_BASE_MAX_SPEED,
      accel: 11,
      brake: 16,
      friction: 3,
      turnSpeed: 2.9,
      boostTimer: 0,
      progressIndex: 0
    };
    state.player = p;
  }

  function updateBoost(kart, dt){
    if (kart.boostTimer && kart.boostTimer > 0){
      kart.boostTimer -= dt;
      if (kart.boostTimer <= 0){
        kart.boostTimer = 0;
        kart.maxSpeed = kart.baseMaxSpeed;
      }
    }
  }

  function updatePlayerPhysics(dt, input){
    const p = state.player;
    updateBoost(p, dt);

    if (input.up){
      p.speed += p.accel * dt;
    } else if (input.down){
      p.speed -= p.brake * dt;
    } else {
      if (p.speed > 0){
        p.speed -= p.friction * dt;
        if (p.speed < 0) p.speed = 0;
      } else if (p.speed < 0){
        p.speed += p.friction * dt;
        if (p.speed > 0) p.speed = 0;
      }
    }

    if (p.speed > p.maxSpeed) p.speed = p.maxSpeed;
    if (p.speed < -p.maxSpeed/2) p.speed = -p.maxSpeed/2;

    const turnFactor = Math.min(1, Math.abs(p.speed)/p.maxSpeed);
    const dirSign = p.speed >= 0 ? 1 : -1;
    if (input.left){
      p.angle -= p.turnSpeed * dt * dirSign * (0.6 + 0.4*turnFactor);
    }
    if (input.right){
      p.angle += p.turnSpeed * dt * dirSign * (0.6 + 0.4*turnFactor);
    }
    p.angle = math.wrapAngle(p.angle);

    const prevX = p.x;
    const prevY = p.y;

    const dx = Math.cos(p.angle)*p.speed*dt;
    const dy = Math.sin(p.angle)*p.speed*dt;

    let newX = p.x + dx;
    let newY = p.y + dy;

    if (collisions.isWall(newX, p.y)){
      newX = p.x;
      p.speed *= -0.25;
    }
    if (collisions.isWall(p.x, newY)){
      newY = p.y;
      p.speed *= -0.25;
    }

    p.x = newX;
    p.y = newY;

    // Progress auf der Strecke
    let bestIdx = p.progressIndex;
    let bestDist = 9999;
    for(let i=0;i<state.trackPath.length;i++){
      const c = state.trackPath[i];
      const cx = c.x + 0.5;
      const cy = c.y + 0.5;
      const d = Math.hypot(cx - p.x, cy - p.y);
      if (d < bestDist){
        bestDist = d;
        bestIdx = i;
      }
    }
    p.progressIndex = bestIdx;

    // Laps
    const r = state.race;
    const nearStart =
      p.x > r.startLine.x1 - 0.7 && p.x < r.startLine.x1 + 0.7 &&
      p.y > r.startLine.y1 - 0.7 && p.y < r.startLine.y2 + 0.7;

    if (collisions.crossedStartLine(prevX,prevY,p.x,p.y) && p.speed > 1.5){
      if (!r.wasNearStart){
        r.lap++;
        if (r.lap <= RK.config.MAX_LAPS){
          r.lapTime = 0;
          RK.audio.playLap();
        } else {
          r.lap = RK.config.MAX_LAPS;
          r.finished = true;
        }
      }
    }
    r.wasNearStart = nearStart;
  }

  RK.kart = { createPlayer, updatePlayerPhysics, updateBoost };
})(window.RK);
