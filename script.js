
let menuList = document.getElementById('menuList');

function toggleMenu(){
  if(menuList.style.maxHeight == '0px'){
    menuList.style.maxHeight= '350px'
  }

  else{
    menuList.style.maxHeight = '0px';
  }
  
}