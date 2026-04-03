const blog_div = document.querySelector("#sticky-blog");

const pages_div = document.querySelector("#sticky-pages");
const unknow = document.querySelector(".unknown");
const unknow2 = document.querySelector(".unknown2");

const logo_fixed = document.querySelector("#logo2-992");

blog_div.addEventListener("mouseleave", (() => {
    unknow.classList.add("unknown");
}))


blog_div.addEventListener("mouseenter", (() => {
     unknow.classList.add("unknown992");
}))

pages_div.addEventListener("mouseleave", (() => {
      unknow2.classList.add("unknown2");
}))


pages_div.addEventListener("mouseenter", (() => {
     unknow2.classList.add("unknown992");
}))


window.addEventListener("scroll", () => {
  
  const sticky_navbar = document.querySelector("#sticky-navbar");

  if (window.scrollY > 120) {
      sticky_navbar.classList.add("stickyNshow")

      
      logo_fixed.classList.add("logo-fixed");
     
   }
  
  else {
    sticky_navbar.classList.remove("stickyNshow");
    logo_fixed.classList.remove("logo-fixed");
  }
});




const menu = document.querySelector("#menu");
const menu2 = document.querySelector("#menu2");
const links = document.querySelector(".links");
const sticky_links = document.querySelector(".sticky-links");

menu.addEventListener("click", (() => {

  links.classList.toggle("links-opacity1");
  
}))

menu2.addEventListener("click", (() => {

  sticky_links.classList.toggle("links-opacity2");
  menu2.classList.toggle("menu2-top");
  
}))


const video_btn = document.querySelector("#videobtn");

video_btn.addEventListener("click", () => {
  document.getElementById("section3-bg").innerHTML = `
    <iframe width="100%" height="100%" 
    src="https://www.youtube.com/embed/HWnXId_Zg4k?si=MNMkQyWFhl7bm-2X" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen>
    </iframe>`
});




 var swiper = new Swiper(".mySwiper", {
      slidesPerView: 2,
      spaceBetween: 60,
      loop: true,
      // autoplay: {
      //   delay: 1000,
      //   disableOnInteraction: false,
      // },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      breakpoints: {
     
        0: {
          slidesPerView: 1,
          spaceBetween: 40,
        },
        992: {
          slidesPerView: 2,
          spaceBetween: 50,
        },
      },
    });






    
 var swiper = new Swiper(".swiper-sec", {
      slidesPerView: 5,
      spaceBetween: 200,
      loop: true,
      
      breakpoints: {
     
        0: {
          slidesPerView: 1,
          spaceBetween: 40,
        },

         375: {
          slidesPerView: 2,
          spaceBetween: 40,
        },

         767: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        992: {
          slidesPerView: 5,
          spaceBetween: 50,
        },
      },
    });



    