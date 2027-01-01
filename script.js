gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("[data-scroll-container]"),
  smooth: true
});

locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("[data-scroll-container]", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },

  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  },
  
  pinType: document.querySelector("[data-scroll-container]").style.transform
    ? "transform"
    : "fixed"
});

ScrollTrigger.addEventListener("refresh", () => {
  locoScroll.update();
});
ScrollTrigger.refresh();


function clickfun() {
  document.querySelector('.contact-btn').addEventListener('click', function (e) {
  e.preventDefault();
  locoScroll.scrollTo('#Page-6');
});

document.querySelector('.contactbtn').addEventListener('click', function (e) {
  e.preventDefault();
  locoScroll.scrollTo('#Page-6');
});
document.querySelector('.contactbtn2').addEventListener('click', function (e) {
  e.preventDefault();
  locoScroll.scrollTo('#Page-6');
});

document.querySelector('.About-page').addEventListener('click', function (e) {
  e.preventDefault();
  locoScroll.scrollTo('.Page-2');
});

}
clickfun();


function menufun() {
  let menubtn = document.querySelector('.menu-btn');
  let navA = document.querySelector('.navpart-2  a');

menubtn.addEventListener('click', () => {
 gsap.to('.navpart-2 a',{
    y:'10%',
    duration:0.5,
    opacity:1,
    display:'block'
 })
});

}
menufun();


const tl = gsap.timeline()
tl.to('.text-content >.cover > h2',{
  y:0,
  duration:0.7
})
tl.from('.text-content > h1',{
  opacity:0,
  y:2,
})
tl.from('.text-content > h3',{
  opacity:0,
  y:2,
})
tl.to('.contact-btn',{
  opacity:1,
  y:0,
  duration:0.2,
})


gsap.to(".Page-2 > h6", {
  y: 20,
  opacity:1,
  scrollTrigger: {
    trigger: ".Page-2",
    scroller: "[data-scroll-container]",
    start: "top 76%",
    end:'top 40%',
    scrub: true
  }
});

gsap.to('.page2-con .left-con h1',{
  y:10,
  opacity:1,
  scrollTrigger:{
    trigger: ".Page-2",
    scroller: "[data-scroll-container]",
    start: "top 20%",
    end:'top -20%',
    scrub: true
  }
})


gsap.to('.Page-3 .text-cover h1',{
  y:'0%',
  stagger:1,
  duration:3,
  scrollTrigger:{
    trigger:'.Page-3 .text-cover h1',
    scroller: "[data-scroll-container]",
    start:'top 80%',
    end:'top 50%',
    scrub:2
  }
})


gsap.to('.card-1',{
  scale:0.9,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-1',
     scroller: "[data-scroll-container]",
    scrub:true,
    start:'top 70%',
    end:'top 50%'
  }
})
gsap.to('.card-2',{
  scale:0.9,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-2',
     scroller: "[data-scroll-container]",
    scrub:true,
    start:'top 70%',
    end:'top 50%'
  }
})
gsap.to('.card-3',{
  scale:0.9,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-3',
     scroller: "[data-scroll-container]",
    scrub:true,
    start:'top 70%',
    end:'top 50%'
  }
})
gsap.to('.card-4',{
  scale:0.9,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-4',
     scroller: "[data-scroll-container]",
    scrub:true,
    start:'top 70%',
    end:'top 50%'
  }
})
gsap.to('.card-5',{
  scale:0.9,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-5',
     scroller: "[data-scroll-container]",
    scrub:true,
    start:'top 70%',
    end:'top 50%'
  }
})


gsap.to('.card-container h1',{
  y:10,
  opacity:1,
  scrollTrigger:{
    trigger:'.card-container',
     scroller: "[data-scroll-container]",
    start:'top 80%',
    end:'top 40%',
    scrub:true,
  }
})


gsap.from('.skillset-heading h2',{
  y:20,
  opacity:0,
  scrollTrigger:{
  trigger:'.skillset',
  scroller: "[data-scroll-container]",
    start:'top 75%',
    end:'top 40%',
    scrub:true,
  }
})


gsap.from('.Page5 .text-content h2',{
  y:20,
  opacity:0,
  scrollTrigger:{
    trigger:'.Page5',
     scroller: "[data-scroll-container]",
    scrub:2,
    start:'top 70%',
    end:'top 10%'
  }
})
gsap.from( '.Page5 .text-content  p',{
  y:20,
  opacity:0,
  duration:3,
  scrollTrigger:{
    trigger:'.Page5',
     scroller: "[data-scroll-container]",
    scrub:2,
    start:'top 20%',
    end:'top top'
  }
})
gsap.from('.Page5 .contactbtn',{
  y:10,
  opacity:0,
  duration:3,
  scrollTrigger:{
    trigger:'.Page5',
     scroller: "[data-scroll-container]",
    scrub:2,
    start:'top 15%',
    end:'top top'
  }
})

gsap.from('.contact-heading h1',{
     y:10,
  opacity:0,
  duration:3,
  scrollTrigger:{
    trigger:'#Page-6',
     scroller: "[data-scroll-container]",
    scrub:2,
    start:'top 15%',
    end:'top top'
     }
})
