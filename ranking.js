window.RK = window.RK || {};
(function(RK){
  const { state } = RK;

  function computePosition(){
    const all = [];
    const maxLaps = RK.config.MAX_LAPS;
    const totalPath = state.trackPath.length;

    function scoreKart(k){
      const lapScore = Math.min(k.lap, maxLaps);
      const progressScore = k.progressIndex / totalPath;
      return lapScore + progressScore;
    }

    all.push({ who: "player", score: scoreKart(state.player) });
    state.opponents.forEach((o, idx)=>{
      all.push({ who: "opp"+idx, score: scoreKart(o) });
    });

    all.sort((a,b)=> b.score - a.score);
    let pos = 1;
    for(let i=0;i<all.length;i++){
      if (all[i].who === "player"){
        pos = i+1;
        break;
      }
    }
    state.race.position = pos;
  }

  RK.ranking = { computePosition };
})(window.RK);
