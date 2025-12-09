window.RK = window.RK || {};
(function(RK){
  const { state } = RK;

  function activateItem(item, kart){
    if (item.type === "BOOST" || item.type === "BOX"){
      kart.boostTimer = 2.2;
      kart.maxSpeed = kart.baseMaxSpeed + 4;
      kart.speed = Math.max(kart.speed, kart.maxSpeed * 0.8);
      RK.audio.playBoost();
      if (kart === state.player){
        state.hudItemName = item.type === "BOOST" ? "Boost" : "Item-Boost";
      }
    }
  }

  function updateItemInteractions(){
    const items = state.items;
    const p = state.player;
    for(const item of items){
      if (!item.active) continue;
      const d = Math.hypot(p.x - item.x, p.y - item.y);
      if (d < 0.9){
        item.active = false;
        activateItem(item, p);
      }
    }
    for(const opp of state.opponents){
      for(const item of items){
        if (!item.active) continue;
        const d = Math.hypot(opp.x - item.x, opp.y - item.y);
        if (d < 0.9){
          item.active = false;
          activateItem(item, opp);
        }
      }
    }
  }

  RK.items = { updateItemInteractions, activateItem };
})(window.RK);
