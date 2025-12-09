window.RK = window.RK || {};
(function(RK){
  const { state, config, raycaster } = RK;

  function resizeCanvas(){
    const canvas = state.canvas;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    state.width = canvas.width;
    state.height = canvas.height;
  }

  function render(){
    const ctx = state.ctx;
    const w = state.width;
    const h = state.height;
    const halfH = h / 2;

    // Sky
    const sky = ctx.createLinearGradient(0,0,0,halfH);
    sky.addColorStop(0, "#0f172a");
    sky.addColorStop(1, "#1d1b4a");
    ctx.fillStyle = sky;
    ctx.fillRect(0,0,w,halfH);

    // Floor
    const floor = ctx.createLinearGradient(0,halfH,0,h);
    floor.addColorStop(0, "#111827");
    floor.addColorStop(1, "#020617");
    ctx.fillStyle = floor;
    ctx.fillRect(0,halfH,w,h);

    const numRays = w;
    const angleStep = config.FOV / numRays;
    const cam = state.camera;
    const startAngle = cam.angle - config.FOV/2;

    const depthBuffer = new Array(numRays);

    // Walls
    for(let x=0;x<numRays;x++){
      const rayAngle = startAngle + x * angleStep;
      const dist = raycaster.castRay(cam.x, cam.y, rayAngle);
      const correctedDist = dist * Math.cos(rayAngle - cam.angle);
      depthBuffer[x] = correctedDist;

      const wallHeight = Math.min(
        halfH * 1.8,
        (config.TILE_SIZE * h) / (correctedDist + 0.0001)
      );
      const shade = Math.max(0, 1 - correctedDist / config.MAX_DIST);
      const r = Math.floor(50 + 60*shade);
      const g = Math.floor(90 + 100*shade);
      const b = Math.floor(150 + 90*shade);
      const alpha = 0.95;
      ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.beginPath();
      ctx.moveTo(x, halfH - wallHeight/2);
      ctx.lineTo(x, halfH + wallHeight/2);
      ctx.stroke();
    }

    function drawSprite(worldX, worldY, baseSize, drawFn){
      const relX = worldX - cam.x;
      const relY = worldY - cam.y;
      const dist = Math.hypot(relX, relY);
      if (dist < 0.0001) return;

      const angleToSprite = Math.atan2(relY, relX);
      let angleDiff = angleToSprite - cam.angle;
      angleDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));

      const halfFov = config.FOV / 2;
      if (angleDiff < -halfFov || angleDiff > halfFov) return;

      const screenX = Math.floor((angleDiff + halfFov)/config.FOV * w);
      const size = Math.min(
        h * 0.9,
        (baseSize * h) / (dist + 0.0001)
      );
      const spriteH = size;
      const spriteW = size;
      const spriteBottom = halfH + spriteH*0.5;
      const spriteTop = spriteBottom - spriteH;
      const spriteLeft = screenX - spriteW/2;

      const centerX = Math.floor(screenX);
      if (centerX < 0 || centerX >= w) return;
      if (depthBuffer[centerX] < dist) return;

      drawFn(spriteLeft, spriteTop, spriteW, spriteH, dist);
    }

    // Items
    for(const item of state.items){
      if (!item.active) continue;
      drawSprite(item.x, item.y, config.TILE_SIZE*0.8, (x,y,wd,ht)=>{
        if (item.type === "BOOST"){
          const grad = ctx.createLinearGradient(0,y,0,y+ht);
          grad.addColorStop(0, "#22c55e");
          grad.addColorStop(1, "#16a34a");
          ctx.fillStyle = grad;
          ctx.fillRect(x,y,wd,ht);
          ctx.fillStyle = "rgba(248,250,252,0.7)";
          ctx.fillRect(x+wd*0.2, y+ht*0.35, wd*0.6, ht*0.2);
        } else {
          ctx.fillStyle = "#f97316";
          ctx.fillRect(x,y,wd,ht);
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(x+wd*0.2, y+ht*0.2, wd*0.6, ht*0.6);
          ctx.fillStyle = "#facc15";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `${Math.floor(ht*0.45)}px sans-serif`;
          ctx.fillText("?", x+wd/2, y+ht/2);
        }
      });
    }

    // Opponents
    state.opponents.forEach((o, idx)=>{
      const colors = ["#ef4444","#22c55e","#eab308","#06b6d4"];
      const color = colors[idx % colors.length];
      drawSprite(o.x, o.y, config.TILE_SIZE*1.3, (x,y,wd,ht)=>{
        ctx.fillStyle = color;
        ctx.fillRect(x,y,wd,ht);
        ctx.fillStyle = "rgba(15,23,42,0.85)";
        ctx.fillRect(x+wd*0.2, y+ht*0.15, wd*0.6, ht*0.25);
        ctx.fillStyle = "#020617";
        const wheelH = ht*0.2;
        const wheelW = wd*0.2;
        ctx.fillRect(x-wheelW*0.2, y+ht-wheelH, wheelW, wheelH);
        ctx.fillRect(x+wd-wheelW*0.8, y+ht-wheelH, wheelW, wheelH);
      });
    });

    // Player
    const p = state.player;
    drawSprite(p.x, p.y, config.TILE_SIZE*1.5, (x,y,wd,ht)=>{
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(x,y,wd,ht);
      ctx.fillStyle = "rgba(15,23,42,0.9)";
      ctx.fillRect(x+wd*0.2, y+ht*0.15, wd*0.6, ht*0.25);
      ctx.fillStyle = "#020617";
      const wheelH = ht*0.2;
      const wheelW = wd*0.2;
      ctx.fillRect(x-wheelW*0.2, y+ht-wheelH, wheelW, wheelH);
      ctx.fillRect(x+wd-wheelW*0.8, y+ht-wheelH, wheelW, wheelH);
    });
  }

  RK.renderer = { render, resizeCanvas };
})(window.RK);
