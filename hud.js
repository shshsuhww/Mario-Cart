window.RK = window.RK || {};
(function(RK){
  const hudEls = {
    speed: null,
    lap: null,
    pos: null,
    item: null
  };

  function initHud(){
    hudEls.speed = document.getElementById("hudSpeed");
    hudEls.lap   = document.getElementById("hudLap");
    hudEls.pos   = document.getElementById("hudPos");
    hudEls.item  = document.getElementById("hudItem");
  }

  function updateHud(){
    const { state } = RK;
    const p = state.player;
    const r = state.race;

    const speedKmh = Math.max(0, p.speed * 12);
    hudEls.speed.textContent = speedKmh.toFixed(0);
    hudEls.lap.textContent   = `${Math.min(r.lap, RK.config.MAX_LAPS)}`;
    hudEls.pos.textContent   = `${r.position}`;

    if (state.hudItemName){
      hudEls.item.textContent = state.hudItemName;
    } else {
      hudEls.item.textContent = "—";
    }
  }

  RK.hud = { initHud, updateHud };
})(window.RK);
