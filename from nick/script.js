// doc : HTML 入面嘅 document  
// window - (HTML入面果個 window) 

// when the object is being loaded , add object ("DOMContentLoaded") to EventListener

document.addEventListener("DOMContentLoaded",() => {
const header = document.querySelector(".header");

// develop function toggleHeaderTransparency
function toggleHeaderTransparency() {
  if(window.scrollY > 0) { // check HTML page 係咪向上執行
    // add css class
   header.classList.add("transparent");
  } else {
   // remove css class  // 個 page 係個頂果道
   header.classList.remove("transparent");
  }
} 
// 係 eventListener 入面 run toggleHeaderTransparency() 
window.addEventListener("scroll",toggleHeaderTransparency); 
}); 
