import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const DRIVE = (id) => `https://drive.google.com/file/d/${id}/view`
const PROJECTS = [
  { id:'oma', title:'OMA', role:'Brand reel with animated captions and motion graphics built around the message.', tags:'Brand Reel · Motion', x:38, tilt:-1.6, drive:'1_9mXDdA42hS6VKfDyQBpfWEUG4E99wf5' },
  { id:'atwaj', title:'ATWAJ', role:'Product ad for a Saudi sweets brand, edited at WIDA with animated Arabic captions.', tags:'Product Ad · WIDA', x:76, tilt:2.2, drive:'1PjqD7YQmWFo0fxSP3_1u3P92ybr4DNmI' },
  { id:'success', title:'Success by Action', role:'English motion graphics piece. Type, rhythm and paper-style animation.', tags:'Motion Graphics', x:44, tilt:1.6, drive:'1K-lNmEww4Dr0iqy6AaXC0B2ttIUym3X2' },
  { id:'qubbat', title:'Qubbat Al Omran', role:'Saudi National Day campaign. Idea, script and the full video, start to finish.', tags:'Campaign · Script · Edit', x:24, tilt:-2, drive:'1P6GPN0EhRt-syfbYZiKDBESll8ab_rvB' },
  { id:'lineball', title:'Line Ball Animation', role:'Logo animation built entirely in After Effects. Light, lines and timing.', tags:'Logo Animation · AE', x:68, tilt:-2, drive:'1Na-_HNu8O8xalqTvlTacvoe1kfwPdFzM' },
  { id:'handy', title:'Handy', role:'Before / after product ad. Green screen out, office world in.', tags:'Before After · WIDA', x:64, tilt:-2.2, drive:'1_MSIuuDx-441E2kZW4bdVNQipjkRGABX' },
  { id:'atwaj4', title:'ATWAJ — Oud Al Bait', role:'A different presenter, script and idea for the same Saudi brand.', tags:'Product Ad · WIDA', x:34, tilt:1.7, drive:'1VNPRZAD4bJPQOs7tExUaYU-w4Uj-eqRN' },
  { id:'reputation', title:'OMA — Style B', role:'Reputation protection reel with a different editing style, vectors and graphics.', tags:'Brand Reel · Vectors', x:74, tilt:-1.8, drive:'1wg7Qh1PlOblamI2SXzRVB932iLzs8ESH' },
  { id:'motion3d', title:'Motion & 3D Text', role:'After Effects piece. 3D text, animated type and scene transitions.', tags:'After Effects · 3D Text', x:28, tilt:2, drive:'1C3PkTZSQaGvFY9Jpkzx4oHmzdgdX9CoN' },
  { id:'qershenat', title:'Qershenat', role:'Freelance UGC, filmed and edited by me. In front of the camera and behind it.', tags:'UGC · Freelance', x:22, tilt:1.8, drive:'1Fzg2e4LXH19Jzs1DPigjKvByWIflPNdQ' },
  { id:'gym', title:'Calisthenics Coach', role:'Personal branding series. Idea, script, filming, directing, lighting and editing. A to Z.', tags:'Personal Branding · A to Z', x:72, tilt:2, drive:'1iRZl9ON0NN6IYf0yRAP3i5Df2WrIookp' },
]

const CALLOUTS = [
  { at:0.16, side:'left',  top:'24%', label:'01 · Name', value:'Adel Alkady, 21' },
  { at:0.40, side:'right', top:'34%', label:'02 · Role', value:'Video Editor & Content Creator' },
  { at:0.63, side:'left',  top:'56%', label:'03 · Tools', value:'Premiere Pro · After Effects' },
  { at:0.84, side:'right', top:'62%', label:'04 · Based in', value:'Tanta, Egypt · International brands' },
]

function Cursor(){
  const ref = useRef(null)
  useEffect(()=>{
    if(!window.matchMedia('(pointer:fine)').matches) return
    const el = ref.current; let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf
    const move=e=>{el.style.opacity=1;tx=e.clientX;ty=e.clientY
      const t=e.target.closest('[data-cursor],a,button')
      el.classList.toggle('big',!!t)
      el.querySelector('span').textContent=t?.dataset?.cursor||''}
    const loop=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;raf=requestAnimationFrame(loop)}
    addEventListener('pointermove',move);loop()
    return ()=>{removeEventListener('pointermove',move);cancelAnimationFrame(raf)}
  },[])
  return <div className="cursor" ref={ref}><span></span></div>
}

function Magnetic({children,className='',...props}){
  const ref=useRef(null)
  const move=e=>{const r=ref.current.getBoundingClientRect()
    ref.current.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.3}px)`}
  const leave=()=>{ref.current.style.transform=''}
  return <a ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave} {...props}>{children}</a>
}

function LampSwitch(){
  const canvasRef=useRef(null),haloRef=useRef(null)
  const [dark,setDark]=useState(false)
  const [intro,setIntro]=useState(true)
  const darkRef=useRef(dark),introRef=useRef(true)
  useEffect(()=>{darkRef.current=dark;document.documentElement.dataset.theme=dark?'dark':'light'},[dark])
  useEffect(()=>{introRef.current=intro;document.documentElement.dataset.intro=intro?'1':'0'},[intro])
  useEffect(()=>{
    const cv=canvasRef.current,ctx=cv.getContext('2d')
    const W=760,H=700;cv.width=W*2;cv.height=H*2;ctx.scale(2,2)
    const anchor={x:470,y:150},SEG=13,N=15
    let pts=Array.from({length:N},(_,i)=>({x:anchor.x+38,y:anchor.y+i*SEG,px:anchor.x+38,py:anchor.y+i*SEG}))
    let drag=false,armed=true,glow=0,raf,last=performance.now(),acc=0
    const tick=()=>{try{const ac=new(window.AudioContext||window.webkitAudioContext)(),t=ac.currentTime
      const buf=ac.createBuffer(1,ac.sampleRate*.025,ac.sampleRate),d=buf.getChannelData(0)
      for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.5)
      const src=ac.createBufferSource();src.buffer=buf;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=3400;f.Q.value=7
      const g=ac.createGain();g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.0001,t+.045)
      src.connect(f).connect(g).connect(ac.destination);src.start()}catch(e){}}
    const step=()=>{
      for(let i=1;i<N;i++){const p=pts[i];if(drag&&i===N-1)continue
        const vx=(p.x-p.px)*.985,vy=(p.y-p.py)*.985;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.55}
      pts[0].x=anchor.x+38;pts[0].y=anchor.y
      for(let k=0;k<22;k++)for(let i=0;i<N-1;i++){const a=pts[i],b=pts[i+1]
        let dx=b.x-a.x,dy=b.y-a.y;const dist=Math.hypot(dx,dy)||.001,diff=(dist-SEG)/dist
        const wa=i===0?0:.5,wb=(drag&&i+1===N-1)?0:.5,tot=wa+wb||1
        a.x+=dx*diff*(wa/tot)* (wa?1:0);a.y+=dy*diff*(wa/tot)*(wa?1:0)
        b.x-=dx*diff*(wb/tot)*(wb?1:0);b.y-=dy*diff*(wb/tot)*(wb?1:0)}
      const bead=pts[N-1],travel=bead.y-(anchor.y+(N-1)*SEG)
      if(armed&&travel>58){armed=false;tick();if(introRef.current){setDark(true);setTimeout(()=>{setIntro(false);setTimeout(()=>setDark(false),900)},420)}else setDark(d=>!d)}
      if(travel<18)armed=true
    }
    const draw=()=>{
      ctx.clearRect(0,0,W,H)
      const target=darkRef.current?1:0;glow+=(target-glow)*.07
      const cx=anchor.x,shadeY=anchor.y-58
      // light cone soft
      if(glow>.01){const grd=ctx.createRadialGradient(cx,anchor.y,10,cx,anchor.y+330,360)
        grd.addColorStop(0,`rgba(255,226,165,${.9*glow})`);grd.addColorStop(.25,`rgba(255,205,120,${.55*glow})`);grd.addColorStop(.5,`rgba(255,195,105,${.30*glow})`);grd.addColorStop(.72,`rgba(255,188,95,${.15*glow})`);grd.addColorStop(.88,`rgba(255,182,88,${.05*glow})`);grd.addColorStop(1,'rgba(255,180,85,0)')
        ctx.save();ctx.filter='blur(26px)';ctx.translate(cx,anchor.y);ctx.scale(.72,1.25);ctx.translate(-cx,-anchor.y);ctx.fillStyle=grd;ctx.beginPath();ctx.arc(cx,anchor.y+330,330,0,7);ctx.fill();ctx.restore()
        const halo=ctx.createRadialGradient(cx,anchor.y+6,2,cx,anchor.y+6,120)
        halo.addColorStop(0,`rgba(255,230,170,${.85*glow})`);halo.addColorStop(1,'rgba(255,200,100,0)')
        ctx.fillStyle=halo;ctx.beginPath();ctx.arc(cx,anchor.y+6,120,0,7);ctx.fill()}
      if(glow>.05){ctx.fillStyle=`rgba(255,230,180,${.5*glow})`;const now=performance.now()/1000
        for(let i=0;i<46;i++){const seed=i*137.5;const px=cx+Math.sin(seed)*150+Math.sin(now*.35+i)*14;const py=anchor.y+((seed*7+now*22)%330);const r=1+((i*29)%10)/6;ctx.globalAlpha=.25+.55*Math.abs(Math.sin(now*.8+i));ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill()}ctx.globalAlpha=1}
      // wire
      ctx.strokeStyle='#222';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,shadeY-14);ctx.stroke()
      // cap
      ctx.fillStyle='#c9973f';ctx.fillRect(cx-8,shadeY-16,16,20)
      // shade dome
      const sg=ctx.createRadialGradient(cx-28,shadeY+6,8,cx,shadeY+30,95)
      sg.addColorStop(0,'#63907c');sg.addColorStop(.45,'#28503f');sg.addColorStop(1,'#0e241b')
      ctx.fillStyle=sg;ctx.beginPath();ctx.ellipse(cx,anchor.y,78,58,0,Math.PI,0);ctx.closePath();ctx.fill()
      // bulb
      const bg=ctx.createRadialGradient(cx,anchor.y+8,2,cx,anchor.y+8,20)
      if(glow>.05){bg.addColorStop(0,'#fff8e2');bg.addColorStop(.6,'#ffd873');bg.addColorStop(1,'#f5b93f')}
      else{bg.addColorStop(0,'#55565a');bg.addColorStop(1,'#2c2d30')}
      ctx.fillStyle=bg;ctx.beginPath();ctx.arc(cx,anchor.y+8,17,0,7);ctx.fill()
      // rim
      ctx.fillStyle='#d9a94f';ctx.beginPath();ctx.ellipse(cx,anchor.y,82,5,0,0,7);ctx.fill()
      // rope smooth curve
      ctx.strokeStyle='#cbbd97';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y)
      for(let i=1;i<N-1;i++){const mx=(pts[i].x+pts[i+1].x)/2,my=(pts[i].y+pts[i+1].y)/2;ctx.quadraticCurveTo(pts[i].x,pts[i].y,mx,my)}
      ctx.lineTo(pts[N-1].x,pts[N-1].y);ctx.stroke()
      // bead
      const b=pts[N-1],bgd=ctx.createRadialGradient(b.x-5,b.y-6,2,b.x,b.y,17)
      bgd.addColorStop(0,'#ffe9a8');bgd.addColorStop(.65,'#d9a94f');bgd.addColorStop(1,'#a97c2c')
      ctx.fillStyle=bgd;ctx.beginPath();ctx.arc(b.x,b.y,15,0,7);ctx.fill()
      ctx.fillStyle=darkRef.current?'#cbbd97':'#8a7a5c';ctx.font='600 13px Inter,sans-serif';ctx.fillText('← Pull me',b.x+24,b.y+5)
    }
    const loop=now=>{acc+=Math.min(50,now-last);last=now;while(acc>8.33){step();acc-=8.33}draw();raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop)
    const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}}
    const down=e=>{const p=pos(e),b=pts[N-1];if(Math.hypot(p.x-b.x,p.y-b.y)<42){drag=true;cv.setPointerCapture(e.pointerId)}}
    const move=e=>{if(!drag)return;const p=pos(e);const b=pts[N-1];b.px=b.x;b.py=b.y;b.x=Math.max(anchor.x-90,Math.min(anchor.x+110,p.x));b.y=Math.max(anchor.y+80,Math.min(anchor.y+300,p.y))}
    const up=()=>{drag=false}
    cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up)
    const haloMove=e=>{const h=haloRef.current;if(h)h.style.transform=`translate(${e.clientX-170}px,${e.clientY-170}px)`}
    addEventListener('pointermove',haloMove)
    return ()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',haloMove)}
  },[])
  return <><canvas ref={canvasRef} className="lamp-canvas" aria-label="Pull the cord to toggle dark mode"></canvas><div ref={haloRef} className="cursor-halo" aria-hidden="true"></div></>
}

export default function App(){
  const canvasRef=useRef(null), heroRef=useRef(null), workRef=useRef(null)
  const [progress,setProgress]=useState(0)
  const [avail,setAvail]=useState(0) // 0 hidden, 1 bottom, 2 docked top
  const [isMobile]=useState(()=>typeof window!=='undefined'&&matchMedia('(max-width:640px)').matches)
  const cardRefs=useRef([]),dockRef=useRef(null)

  useEffect(()=>{
    const lenis=new Lenis({lerp:.09,smoothWheel:true});window.__lenis=lenis
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();lenis.scrollTo(el,{offset:-70})}}))
    lenis.on('scroll',ScrollTrigger.update)
    const tick=t=>lenis.raf(t*1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)

    // Hero frame scrub (desktop only; mobile gets photo hero)
    let heroST=null
    if(!isMobile){const canvas=canvasRef.current,ctx=canvas.getContext('2d')
    const frames=[];const N=96;let loaded=0,current=-1
    const draw=i=>{if(i===current||!frames[i]?.complete)return;current=i
      const img=frames[i],cw=canvas.width,ch=canvas.height
      const portrait=cw<ch
      const s=portrait?Math.min(cw/img.width,ch/img.height):Math.max(cw/img.width,ch/img.height),w=img.width*s,h=img.height*s
      if(portrait){ctx.fillStyle='#9aa1a6';ctx.fillRect(0,0,cw,ch)}
      ctx.drawImage(img,(cw-w)/2,portrait?(ch-h)*.38:(ch-h)/2,w,h)}
    const resize=()=>{canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;current=-1;draw(Math.round(progressRef.current*(N-1)))}
    const progressRef={current:0}
    for(let i=1;i<=N;i++){const img=new Image();img.src=`/hero-frames/frame-${String(i).padStart(3,'0')}.webp`
      img.onload=()=>{loaded++;if(i===1)resize()};frames.push(img)}
    addEventListener('resize',resize)
    heroST=ScrollTrigger.create({trigger:heroRef.current,start:'top top',end:'bottom bottom',scrub:.4,
      onUpdate:self=>{progressRef.current=self.progress;setProgress(self.progress);draw(Math.round(self.progress*(N-1)))
        setAvail(self.progress>=.82?1:0)}})
    const onScroll=()=>{const heroH=heroRef.current.offsetHeight
      setAvail(scrollY>heroH-innerHeight*.55?2:(progressRef.current>=.82?1:0))}
    addEventListener('scroll',onScroll,{passive:true})}
    else{setAvail(1);const onScrollM=()=>setAvail(scrollY>innerHeight*.6?2:1);addEventListener('scroll',onScrollM,{passive:true})}

    // Reveal animations
    gsap.utils.toArray('.reveal').forEach(el=>{
      gsap.fromTo(el,{y:56,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 86%'}})})
    gsap.utils.toArray('.reveal-line span').forEach((el,i)=>{
      gsap.fromTo(el,{yPercent:115},{yPercent:0,duration:1.05,ease:'power4.out',delay:(i%3)*.08,
        scrollTrigger:{trigger:el,start:'top 90%'}})})

    // Work scrub — direct DOM updates for smoothness
    let smooth=0,raf,lastActive=-1
    const workLoop=()=>{
      const sec=workRef.current
      if(sec){const total=sec.offsetHeight-innerHeight
        const top=sec.getBoundingClientRect().top+scrollY
        const raw=Math.min(1,Math.max(0,(scrollY-top)/total))
        smooth+=(raw-smooth)*.09;if(Math.abs(raw-smooth)<.00005)smooth=raw
        const vh=innerHeight
        cardRefs.current.forEach((el,i)=>{if(!el)return
          const local=smooth*PROJECTS.length-(i+.5)
          const d=Math.min(1,Math.abs(local)*1.15)
          const y=-local*vh*.8
          const cx=innerWidth<700?50+(PROJECTS[i].x-50)*.42:PROJECTS[i].x; el.style.left=cx+'%'; el.style.transform=`translate(-50%,-50%) translate3d(0,${y}px,0) rotate(${PROJECTS[i].tilt}deg) rotateY(${(PROJECTS[i].x-50)/50*10*(1-d*.4)}deg) rotateX(${d*7*(local>0?-1:1)}deg) scale(${1.1-d*.24})`
          el.style.opacity=1-Math.max(0,d-.84)*3
          el.style.zIndex=4-Math.round(d*3)
          el.style.visibility=d>1.25?'hidden':'visible'})
        const dock=dockRef.current
        if(dock){const secs=smooth*60
          dock.querySelector('.tc').textContent=`00:00:${String(Math.floor(secs)).padStart(2,'0')}:${String(Math.floor((secs%1)*24)).padStart(2,'0')}`
          dock.querySelector('.playhead').style.left=(smooth*100)+'%'
          sec.querySelector('.work-caption').style.opacity=smooth>.015?0:1
          const active=Math.min(PROJECTS.length-1,Math.max(0,Math.floor(smooth*PROJECTS.length)))
          if(active!==lastActive){lastActive=active
            dock.querySelectorAll('.seg').forEach((s,i)=>s.classList.toggle('on',i===active))
            dock.querySelector('.counter-num').textContent=String(active+1).padStart(2,'0')}}}
      raf=requestAnimationFrame(workLoop)}
    workLoop()
    return ()=>{heroST&&heroST.kill();cancelAnimationFrame(raf);removeEventListener('resize',resize);lenis.destroy();gsap.ticker.remove(tick)}
  },[])


  return <>
    <Cursor/><LampSwitch/>
    <div className="fixed-bg"></div><div className="fixed-veil"></div>

    <header className="nav">
      <a href="#top" className="logo" data-cursor="">© Adel Alkady</a>
      <nav>
        <a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
      </nav>
      <Magnetic className="nav-cta" href="https://wa.me/201154618873" target="_blank" rel="noreferrer">WhatsApp</Magnetic>
    </header>
    <a className={`avail avail-${avail}`} href="https://wa.me/201154618873?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%B9%D8%A7%D8%AF%D9%84%D8%8C%20%D9%83%D9%86%D8%AA%20%D8%AD%D8%A7%D8%A8%D8%A8%20%D9%86%D8%A8%D8%AF%D8%A3%20%D9%85%D8%B9%20%D8%A8%D8%B9%D8%B6%20%D8%A8%D8%B1%D9%88%D8%AC%D9%83%D8%AA%20%D8%AC%D8%AF%D9%8A%D8%AF" target="_blank" rel="noreferrer" data-cursor="">
      <i></i><span className="avail-full">Available for new projects</span><span className="avail-start">Start</span></a>

    <section className={`hero ${isMobile?'hero-photo-mode':''}`} id="top" ref={heroRef}>
      <div className="hero-sticky">
        {isMobile?<><div className="hero-circle" aria-hidden="true"></div><img className="hero-photo" src="/hero.png" alt="Adel Alkady"/></>:<canvas ref={canvasRef}></canvas>}
        <div className="hero-role"><span>Video Editor</span><span>& Content Creator</span><span className="hero-role-sub">Software Engineer</span></div>
        <div className="hero-loc"><i></i><div>Based in Tanta, Egypt<small>Worked with international brands</small></div></div>
        {!isMobile&&CALLOUTS.map(c=>(
          <div key={c.label} className={`callout ${c.side} ${progress>=c.at?'on':''}`} style={{top:c.top}}>
            <div className="co-dot"></div>
            <svg width="170" height="80" viewBox="0 0 170 80">
              <path d={c.side==='left'?'M170,40 L64,40 L20,84':'M0,40 L106,40 L150,84'} transform="translate(0,-44)"/>
            </svg>
            <div className="co-tag"><span>{c.label}</span><b>{c.value}</b></div>
          </div>))}
        <div className="marquee"><div className="marquee-track">
          {Array.from({length:4}).map((_,i)=><span key={i}>Adel Alkady — Adel Alkady —&nbsp;</span>)}
        </div></div>
        <div className="scroll-hint" style={{opacity:progress>.03?0:1}}>( SCROLL )</div>
      </div>
    </section>

    <main>
      <section className="about panel" id="about">
        <p className="eyebrow reveal">About</p>
        <h2 className="reveal-line"><span>I turn raw footage into</span></h2>
        <h2 className="reveal-line"><span>reels people actually</span></h2>
        <h2 className="reveal-line"><span>stop scrolling for.</span></h2>
        <div className="about-grid">
          <p className="reveal">I'm Adel Alkady, a video editor and reel creator from Tanta, Egypt. I worked full-time as a video editor with WIDA, a Saudi marketing company, and I edit ads, brand reels and UGC for Saudi and Egyptian clients.</p>
          <p className="reveal">Editing is only half of it. I write scripts, film, direct and build motion graphics, so a video can go from a rough idea to a finished reel with one person who understands the whole picture. I'm also a software engineer from Tanta University.</p>
        </div>
        <div className="stats">
          {[['50+','Videos edited'],['11','Selected projects below'],['3','Book fair editions, targets hit'],['4K · 1080p','Filming & delivery quality']].map(([n,l])=>(
            <div className="stat reveal" key={l} data-cursor=""><b>{n}</b><span>{l}</span></div>))}
        </div>
        <div className="services">
          {[['Video Editing','Reels, ads and short-form, cut for retention. Premiere Pro.'],
            ['Motion Graphics','Animated captions, 3D text and text animation. After Effects.'],
            ['UGC & Filming','Shot on iPhone 13 Pro Max, Egyptian dialect or MSA.'],
            ['Content & Scripts','Ideas and scripts that serve the brand, not just the algorithm.']].map(([t,d],i)=>(
            <div className="service reveal" key={t} data-cursor="">
              <span>0{i+1}</span><h3>{t}</h3><p>{d}</p>
            </div>))}
        </div>
        <div className="brands reveal">
          <span>Brands & clients</span>
          <div>{['Qubbat Al Omran','ATWAJ','OMA','Handy','Qershenat','WIDA','Spark Nursery'].map(b=><b key={b}>{b}</b>)}</div>
        </div>
      </section>

      <section className="work" id="work" ref={workRef}>
        <div className="work-stage">
          <div className="work-title">Selected work</div>
          <div className="work-caption">( SCROLL TO SCRUB )</div>
          {PROJECTS.map((p,i)=>(
            <a key={p.id} ref={el=>cardRefs.current[i]=el} className="card" href={DRIVE(p.drive)} target="_blank" rel="noreferrer" data-cursor="Play"
              style={{left:p.x+'%'}}
              onPointerEnter={e=>e.currentTarget.querySelector('video')?.play().catch(()=>{})}
              onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect()
                const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5
                e.currentTarget.style.setProperty('--ry',(px*11)+'deg')
                e.currentTarget.style.setProperty('--rx',(-py*9)+'deg')}}
              onPointerLeave={e=>{e.currentTarget.querySelector('video')?.pause()
                e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}}>
              <div className="card-inner">
              <video src={`/clips/${p.id}.mp4`} poster={`/posters/${p.id}-poster.webp`} muted loop playsInline preload="metadata"></video>
              <div className="badge"><i></i>C{String(i+1).padStart(2,'0')} · 9:16</div>
              <div className="card-overlay"><h3>{p.title}</h3><p>{p.role}</p>
                <div className="tags">{p.tags}</div><div className="playpill">▶ Watch on Drive</div></div>
              </div>
            </a>))}
          <div className="dock" ref={dockRef}>
            <div><div className="rec"><i></i>REC</div><div className="tc">00:00:00:00</div></div>
            <div className="segs">
              {PROJECTS.map((p,i)=><button key={p.id} className={i===0?'seg on':'seg'}
                onClick={()=>{const sec=workRef.current;window.__lenis?.scrollTo(sec.getBoundingClientRect().top+scrollY+(sec.offsetHeight-innerHeight)*((i+.5)/PROJECTS.length))}}>
                {String(i+1).padStart(2,'0')} <span>{p.title}</span></button>)}
              <div className="ruler"></div><div className="playhead"></div>
            </div>
            <div className="counter"><small>CLIP</small><span className="counter-num">01</span> / {PROJECTS.length}</div>
          </div>
        </div>
      </section>

      <section className="experience panel" id="experience">
        <p className="eyebrow reveal">Experience</p>
        <h2 className="big reveal">Where I've worked</h2>
        {[
          ['Video Editor','WIDA — Riyadah Al Afkar, Saudi Arabia','Full-time editor at a Saudi marketing company. Marketing and advertising videos, brand and product content, reels, motion graphics and text animation, matched to each brand identity and audience.'],
          ['Content Creator & Video Editor','Freelance — Saudi & Egyptian clients','Ads, UGC and brand reels from brief to delivery, including scripts, filming, feedback rounds and revisions.'],
          ['PR & Content Creator','Spark Nursery — Academy for Learning Children','Filming and editing reels, public relations with parents and visitors, and preparing social and educational content with the marketing team.'],
          ['Sales Representative','Cairo International Book Fair','Three editions, sales targets hit every time. Communication and client relations under real pressure.'],
          ['Software Engineer','Tanta University','The technical side behind the edits: web development, systems thinking, and building things that work.'],
        ].map(([role,place,desc])=>(
          <div className="exp-row reveal" key={role+place} data-cursor="">
            <h3>{role}</h3><span>{place}</span><p>{desc}</p>
          </div>))}
        <div className="process reveal">
          {['Idea','Script','Filming','Editing','Publishing'].map((s,i)=>(
            <div key={s}><b>0{i+1}</b><span>{s}</span></div>))}
        </div>
      </section>

      <footer className="contact" id="contact">
        <p className="eyebrow light reveal">Got a brand, a product, or just raw footage?</p>
        <h2 className="reveal">Let's make<br/>your next reel.</h2>
        <Magnetic className="big-cta" href="https://wa.me/201154618873" target="_blank" rel="noreferrer" data-cursor="">Start on WhatsApp</Magnetic>
        <div className="contact-links">
          <a href="https://www.instagram.com/adel_alkady2" target="_blank" rel="noreferrer" className="ig-link"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.15" fill="currentColor" stroke="none"/></svg> Instagram @adel_alkady2</a>
          <a href="mailto:adelalkady02@gmail.com">adelalkady02@gmail.com</a>
          <a href="https://www.linkedin.com/in/adel-alkady-09b38528b" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://drive.google.com/drive/folders/1rvzcMxH2Mp-I3B-eLyd1Isbs3yDjm8FI" target="_blank" rel="noreferrer">All samples on Drive</a>
        </div>
        <div className="foot-meta"><span>© 2026 Adel Alkady</span><span>Tanta, Egypt</span><span>Video Editor & Reel Creator</span></div>
      </footer>
    </main>
  </>
}
