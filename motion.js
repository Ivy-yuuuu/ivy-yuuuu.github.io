gsap.registerPlugin(SplitText);
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({lerp:0.085, anchors:true});
  const tick = seconds => lenis.raf(seconds * 1000);
  gsap.ticker.add(tick);
  const title = document.querySelector('.ivy-title');
  const replay = document.querySelector('#letter-motion');
  let split, entrance;
  function play() {
    entrance?.kill();
    split?.revert();
    split = SplitText.create(title,{type:'words,chars'});
    entrance = gsap.from(split.chars,{duration:1,opacity:0,scale:0,y:80,rotationX:180,
      transformOrigin:'0% 50% -50px',ease:'back',stagger:.05,onComplete:()=>split.revert()});
  }
  replay.hidden=false;
  replay.addEventListener('click',play);
  play();
  const toggle=document.querySelector('#birds-toggle');
  let birds;
  function flock() {
    birds=VANTA.BIRDS({el:'#birds',alignment:20,backgroundAlpha:0.4013828455623771,backgroundColor:3810162,birdSize:0.9,cohesion:20,color1:1661058,color2:53759,colorMode:'varianceGradient',gyroControls:false,minHeight:200,minWidth:200,mouseControls:true,quantity:5,scale:1,scaleMobile:1,separation:20,speedLimit:5,touchControls:true,wingSpan:30});
    toggle.hidden=!document.querySelector('#birds canvas');
    toggle.textContent='Pause birds';
  }
  function stop(){birds?.destroy();birds=null;toggle.textContent='Play birds';}
  function switchBirds(){if(birds)stop();else flock();}
  try {flock();} catch {toggle.hidden=true;}
  toggle.addEventListener('click',switchBirds);
  return ()=>{stop();toggle.hidden=true;toggle.removeEventListener('click',switchBirds);replay.hidden=true;replay.removeEventListener('click',play);entrance.kill();split.revert();gsap.ticker.remove(tick);lenis.destroy();};
});
