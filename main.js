window.RK = window.RK || {};
(function(RK){
  function init(){
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    RK.state.canvas = canvas;
    RK.state.ctx = ctx;

    RK.renderer.resizeCanvas();
    window.addEventListener("resize", RK.renderer.resizeCanvas);

    RK.random.setSeed(Date.now() & 0xffffffff);

    RK.track.buildTrack();
    RK.kart.createPlayer();
    RK.opponent.spawnOpponents();
    RK.hud.initHud();
    RK.input.init();

    RK.menu.initMenu(startRace);
  }

  function startRace(){
    const { race, player } = RK.state;
    race.lap = 1;
    race.lapTime = 0;
    race.totalTime = 0;
    race.finished = false;
    race.wasNearStart = false;
    RK.state.hudItemName = null;

    player.speed = 0;
    player.maxSpeed = player.baseMaxSpeed;
    player.boostTimer = 0;

    RK.state.opponents.forEach(o=>{
      o.speed = 0;
      o.maxSpeed = o.baseMaxSpeed;
      o.boostTimer = 0;
    });

    RK.loop.startLoop(update, RK.renderer.render);
  }

  function update(dt){
    const { state, input, kart, opponent, camera, items, ranking, hud, config } = RK;

    if (state.race.finished){
      if (RK.input.keys.restart){
        location.reload();
      }
      return;
    }

    state.race.totalTime += dt;
    state.race.lapTime += dt;

    kart.updatePlayerPhysics(dt, input.keys);
    state.opponents.forEach(o=> opponent.updateOpponent(o, dt));
    camera.updateCamera();
    items.updateItemInteractions();
    ranking.computePosition();
    hud.updateHud();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window.RK);
