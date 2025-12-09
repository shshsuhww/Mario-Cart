window.RK = window.RK || {};
(function(RK){
  const menu = {
    overlay: null,
    startBtn: null,
    visible: true
  };

  function initMenu(onStart){
    menu.overlay = document.getElementById("menuOverlay");
    menu.startBtn = document.getElementById("btnStart");
    menu.startBtn.addEventListener("click", ()=>{
      hide();
      onStart();
    });
  }

  function hide(){
    if (menu.overlay){
      menu.overlay.classList.add("hidden");
    }
    menu.visible = false;
  }

  function show(){
    if (menu.overlay){
      menu.overlay.classList.remove("hidden");
    }
    menu.visible = true;
  }

  RK.menu = { initMenu, show, hide, menu };
})(window.RK);
