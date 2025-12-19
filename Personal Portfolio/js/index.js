let sectionList =document.querySelectorAll("section");
let tabsList = document.querySelectorAll("nav .text-slate-600");
let dark = document.getElementById("html");
let themeButton = document.getElementById("theme-toggle-button");
let myTabs = document.querySelectorAll(".portfolio-filter");
let workCards = document.querySelectorAll(".portfolio-item");
let sidebar = document.getElementById("settings-sidebar");
let sidebutton = document.getElementById("settings-toggle");
let closeButton = document.getElementById("close-settings");
let scrollTop = document.getElementById("scroll-to-top");
let btnPrev = document.getElementById("prev-testimonial");
let btnNxt = document.getElementById("next-testimonial");
let carousal = document.getElementById("testimonials-carousel");
let increase=0 ;

scroll();
changeTheme();
navTabs();
showSidebar();
closeSidebar();
scrollToTop();
goPrev();
goNxt();


//done
function scroll(){
for (let i = 0; i < sectionList.length; i++) {
  sectionList[i].addEventListener("mouseenter", function (e) {
    let currenSectId =e.target.getAttribute("id");
    for (let n=0 ; n< tabsList.length; n++){
    let currentHref = tabsList[n].getAttribute("href");
    if(`#${currenSectId}`==currentHref){
tabsList[n].classList.add("active")
    }else{
tabsList[n].classList.remove("active")
    }
    }
});
}
}
//done
function changeTheme(){
    themeButton.addEventListener("click",function(){
        dark.classList.toggle("dark");
    })
}

//done
function showSidebar(){
    sidebutton.addEventListener("click",function(){
        sidebar.classList.remove("translate-x-full");
    })
}

//done
function closeSidebar(){
    closeButton.addEventListener("click",function(){
        sidebar.classList.add("translate-x-full");
    })
}

function goPrev(){
btnPrev.addEventListener("click",function(){
     if(increase>0){
    increase =+ 33;
    carousal.style=`transform: translateX(${increase}%)`
     }else{
          increase =200;
            carousal.style=`transform: translateX(${increase}%)`
     }
    console.log("done")
     }
)

}

function goNxt(){
btnNxt.addEventListener("click",function(){
    if(increase<200){
    increase =+ 33;
    carousal.style=`transform: translateX(-${increase}%)`
    console.log("done")}else{
            increase =0;
            carousal.style=`transform: translateX(-${increase}%)`
    }
})

}

//done بس مش عارفة اشغل اظهر الزرار
function scrollToTop(){
    scrollTop.addEventListener("click",function () {
        window.scrollTo(0,0);
        
    })
}

//  الكود بتاع النافوالتابس مش راضي يشتغل بس دا اللوجيك  بتاعي وكمان استعملت مساعدة من شات عشان يظبطهولي مكنش راضي يشتغل خالص
function navTabs() {

 
  for (var i = 0; i < myTabs.length; i++) {

    myTabs[i].addEventListener("click", function () {

      var workType = this.getAttribute("data-filter");

      for (var j = 0; j < myTabs.length; j++) {
        myTabs[j].className = myTabs[j].className.replace(" active", "");
        myTabs[j].setAttribute("aria-pressed", "false");
      }

      this.className += " active";
      this.setAttribute("aria-pressed", "true");

      for (var k = 0; k < workCards.length; k++) {
        var cardType = workCards[k].getAttribute("data-category");

        if (workType === "all" || workType === cardType) {
          workCards[k].style.display = "block";
          workCards[k].style.opacity = 1;
          workCards[k].style.transform = "scale(1)";
        } else {
          workCards[k].style.opacity = 0;
          workCards[k].style.transform = "scale(0.95)";

          (function (card) {
            setTimeout(function () {
              card.style.display = "none";
            }, 400);
          })(workCards[k]);
        }
      }
    });
  }
}
