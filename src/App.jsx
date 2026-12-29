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
  { at:0.40, side:'right', top:'17%', label:'02 · Role', value:'Video Editor & Content Creator' },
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


function PullCord(){
  const [dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark')
  const groupRef=useRef(null),lampRef=useRef(null)
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark])
  const click=()=>{try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const t=ctx.currentTime;const buf=ctx.createBuffer(1,ctx.sampleRate*.03,ctx.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);const src=ctx.createBufferSource();src.buffer=buf;const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=6;const g=ctx.createGain();g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05);src.connect(f).connect(g).connect(ctx.destination);src.start();const o=ctx.createOscillator(),g2=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(2100,t);o.frequency.exponentialRampToValueAtTime(900,t+.04);g2.gain.setValueAtTime(.12,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g2).connect(ctx.destination);o.start();o.stop(t+.06)}catch(e){}}
  const toggle=()=>{click();setDark(d=>!d)}
  useEffect(()=>{
    const group=groupRef.current,lamp=lampRef.current,bead=group.querySelector('.pull-bead')
    let startY=0,startX=0,drag=false,dy=0,dx=0,moved=false
    const down=e=>{drag=true;moved=false;startY=e.clientY;startX=e.clientX;bead.setPointerCapture(e.pointerId);gsap.killTweensOf([group,lamp])}
    const move=e=>{if(!drag)return;dy=Math.max(0,Math.min(130,e.clientY-startY));dx=Math.max(-70,Math.min(70,e.clientX-startX));if(Math.abs(dy)+Math.abs(dx)>6)moved=true
      group.style.transform=`translate(${dx}px,0) rotate(${dx*.1}deg)`;const cord=group.querySelector('.pull-cord'),beadEl=group.querySelector('.pull-bead'),lab=group.querySelector('.pull-label');cord.style.transform=`scaleY(${1+dy/170})`;beadEl.style.transform=`translateY(${dy}px)`;if(lab)lab.style.transform=`translateY(${dy}px)`}
    const up=()=>{if(!drag)return;drag=false
      if(!moved||dy>44)toggle()
      let px=dx,py=dy,vx=0,vy=0;const cord=group.querySelector('.pull-cord'),beadEl=group.querySelector('.pull-bead'),lab=group.querySelector('.pull-label');const spring=()=>{vx+=(-px*.10-vx*.10);vy+=(-py*.16-vy*.09);px+=vx;py+=vy;group.style.transform=`translate(${px}px,0) rotate(${px*.1}deg)`;cord.style.transform=`scaleY(${Math.max(.55,1+py/170)})`;beadEl.style.transform=`translateY(${py}px)`;if(lab)lab.style.transform=`translateY(${py}px)`;if(Math.abs(px)+Math.abs(py)+Math.abs(vx)+Math.abs(vy)>.5)requestAnimationFrame(spring);else{group.style.transform='';cord.style.transform='';beadEl.style.transform='';if(lab)lab.style.transform=''}};requestAnimationFrame(spring)
      gsap.fromTo(lamp,{rotation:dx*.12},{rotation:0,duration:1.6,ease:'elastic.out(1,.22)'})
      dy=0;dx=0}
    bead.addEventListener('pointerdown',down);bead.addEventListener('pointermove',move);bead.addEventListener('pointerup',up)
    return ()=>{bead.removeEventListener('pointerdown',down);bead.removeEventListener('pointermove',move);bead.removeEventListener('pointerup',up)}
  },[dark])
  return <div className={`pull-lamp ${dark?'off':'on'}`} ref={lampRef}>
    <div className="lamp-wire"></div><div className="lamp-cap"></div><div className="lamp-shade"></div><div className="lamp-rim"></div>
    <div className="lamp-bulb"><i></i></div><div className="lamp-cone"></div>
    <div className="pull-group" ref={groupRef}>
      <div className="pull-cord"></div>
      <button className="pull-bead" role="switch" aria-checked={!dark} aria-label="Pull to toggle light"></button><span className="pull-label">← Pull me</span>
    </div>
  </div>
}
function Spotlight(){
  const ref=useRef(null)
  useEffect(()=>{const el=ref.current;let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf
    const move=e=>{tx=e.clientX;ty=e.clientY};addEventListener('pointermove',move)
    const loop=()=>{x+=(tx-x)*.16;y+=(ty-y)*.16;el.style.transform=`translate(${x-160}px,${y-160}px)`;raf=requestAnimationFrame(loop)};loop()
    return ()=>{removeEventListener('pointermove',move);cancelAnimationFrame(raf)}},[])
  return <div className="spotlight-halo" ref={ref} aria-hidden="true"></div>
}


function ThemeButton(){
  const [dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark')
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('theme',dark?'dark':'light')},[dark])
  const toggle=e=>{
    const x=e.clientX,y=e.clientY
    if(document.startViewTransition){
      document.documentElement.style.setProperty('--tx',x+'px');document.documentElement.style.setProperty('--ty',y+'px')
      document.startViewTransition(()=>setDark(d=>!d))
    }else setDark(d=>!d)
  }
  return <button className="theme-btn" onClick={toggle} aria-label="Toggle dark mode">{dark?'☀':'☾'}</button>
}

export default function App(){
  const heroRef=useRef(null), workRef=useRef(null)
  const [progress,setProgress]=useState(0)
  const [avail,setAvail]=useState(0) // 0 hidden, 1 bottom, 2 docked top
  const cardRefs=useRef([]),dockRef=useRef(null)

  useEffect(()=>{
    const lenis=new Lenis({lerp:.09,smoothWheel:true});window.__lenis=lenis
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();lenis.scrollTo(el,{offset:-70})}}))
    lenis.on('scroll',ScrollTrigger.update)
    const tick=t=>lenis.raf(t*1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)

    // Hero photo intro + parallax
    gsap.fromTo('.hero-photo',{scale:1.14},{scale:1,duration:1.8,ease:'power3.out'})
    gsap.to('.hero-photo',{yPercent:12,ease:'none',
      scrollTrigger:{trigger:heroRef.current,start:'top top',end:'bottom top',scrub:true}})
    const timers=CALLOUTS.map((c,i)=>setTimeout(()=>setProgress((i+1)/CALLOUTS.length),700+i*550))
    const availTimer=setTimeout(()=>setAvail(1),1500)
    const onScroll=()=>{setAvail(scrollY>innerHeight*.72?2:1)}
    addEventListener('scroll',onScroll,{passive:true})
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
    return ()=>{removeEventListener('scroll',onScroll);timers.forEach(clearTimeout);clearTimeout(availTimer);cancelAnimationFrame(raf);removeEventListener('resize',resize);lenis.destroy();gsap.ticker.remove(tick)}
  },[])


  return <>
    <Cursor/><ThemeButton/>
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

    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-sticky">
        <div className="hero-circle" aria-hidden="true"></div>
        <img className="hero-photo" src="/hero.png" alt="Adel Alkady"/>
        <div className="hero-role"><span>Video Editor</span><span>& Content Creator</span><span className="hero-role-sub">Software Engineer</span></div>
        <div className="hero-loc"><i></i><div>Based in Tanta, Egypt<small>Worked with international brands</small></div></div>
        <div className="marquee"><div className="marquee-track">
          {Array.from({length:4}).map((_,i)=><span key={i}>Adel Alkady — Adel Alkady —&nbsp;</span>)}
        </div></div>
        <div className="scroll-hint">( SCROLL )</div>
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
