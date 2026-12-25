import React,{useEffect,useState,useRef} from 'react'
import {Icon} from './components/Icons.jsx'
import Artwork, {Compare} from './components/Artwork.jsx'
import {email, phone, phoneLink, github, linkedin, projects, others, roles} from './content.js'

function Theme(){
  const [light,setLight]=useState(false)
  useEffect(()=>setLight(document.documentElement.dataset.theme==='light'),[])
  const label='Use '+(light?'dark':'light')+' theme'
  function toggle(){
    const theme=light?'dark':'light'
    document.documentElement.dataset.theme=theme
    document.querySelector('meta[name="theme-color"]').content=light?'#1c1b19':'#faf8f3'
    try{localStorage.setItem('umair-theme',theme)}catch{}
    setLight(!light)
  }
  return <button className="theme" title={label} aria-label={label} onClick={toggle}><Icon name={light?'moon':'sun'}/></button>
}
function Bio(){
  const [long,setLong]=useState(false)
  return <section className="bio" aria-labelledby="bio-title">
    <div className="tabline">
      <h2 id="bio-title">Bio</h2>
      <div role="group" aria-label="Biography length">
        {['Short','Long'].map((label,i)=><button key={label} aria-pressed={long===Boolean(i)} onClick={()=>setLong(Boolean(i))}>{label}</button>)}
      </div>
    </div>
    <div className="intro">
      <p>I’m <strong>Umair Ahmed</strong>, an AI engineer based in Islamabad, Pakistan. My work spans computer vision research, full-stack development and automation.</p>
      <p>I’m currently a Computer Vision Intern at <a href="#experience">NUTECH Research Centre</a>. I’ve also worked in AI engineering at <a href="#mintobook">Mintobook</a> and automation at <a href="#dts">DTS Solution (Dubai)</a>.</p>
      {long&&<div className="long">
        <p>Alongside my research, I’m pursuing a BS in Artificial Intelligence at NUTECH. I’m particularly interested in how models interpret images and how well they perform outside the settings they were trained in.</p>
        <p>I also enjoy the software side of AI, especially designing interfaces that make complex tools easy to use and exploring what can run locally on a personal computer.</p>
      </div>}
    </div>
    <nav aria-label="Contact">
      <a href={github}><Icon name="github"/>GitHub</a>
      <a href={linkedin}><Icon name="linkedin"/>LinkedIn</a>
      <a href={'mailto:'+email}><Icon name="email"/>Email</a>
      <a href={phoneLink} aria-label={'Call '+phone} title={phone}><Icon name="phone"/>Call</a>
    </nav>
  </section>
}

function ProjectDetail({project}){
  const [search,setSearch]=useState(false)
  return <div className="detail">
    <p>{project.detail}</p>
    {project.id==='histo'?<>
      <Compare interactive/>
      <small>Drag the divider to see which regions influenced the prediction. Warmer colors indicate a stronger contribution. Cropped images by <a href="https://doi.org/10.5281/zenodo.53169">Kather et al.</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, with our Grad-CAM overlays.</small>
    </>:<>
      <img loading="lazy" src={'/images/'+(search?'search.png':project.image)} alt={search?'Windows application search in Lumen':project.alt}/>
      {project.id==='lumen'&&<div className="switch" role="group" aria-label="Lumen screenshots">
        <button aria-pressed={!search} onClick={()=>setSearch(false)}>Local chat</button>
        <button aria-pressed={search} onClick={()=>setSearch(true)}>App search</button>
      </div>}
    </>}
    <small>{project.stack}</small>
    <div className="links">{project.links.map(([label,url])=><a key={label} href={url}>{label}<Icon name="arrow"/></a>)}</div>
  </div>
}

function Work({onPreview}){
  const timer=useRef(null)
  function preview(id){
    clearTimeout(timer.current)
    if(id)timer.current=setTimeout(()=>onPreview(id),150)
    else onPreview(null)
  }
  useEffect(()=>()=>clearTimeout(timer.current),[])
  return <section id="work" aria-labelledby="work-title">
    <div className="section-head"><h2 id="work-title">Selected work</h2>
      <a href={github+'?tab=repositories'}>All repositories <Icon name="arrow"/></a></div>
    {projects.map(p=><details key={p.id} id={p.id}>
      <summary onPointerEnter={e=>{if(e.pointerType==='mouse')preview(p.id)}} onPointerLeave={()=>preview(null)}
        onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))preview(p.id)}} onBlur={()=>preview(null)}
        onClick={()=>preview(null)} onKeyDown={e=>{if(e.key==='Escape')preview(null)}}>
        <span className={'mark '+p.id} aria-hidden="true">{p.id==='voice'&&<Icon name="voice"/>}</span>
        <span className="title"><b>{p.name}</b><span>{p.description}</span></span>
        <Icon name="plus"/>
      </summary>
      <ProjectDetail project={p}/>
    </details>)}
    <details className="more">
      <summary>More projects <Icon name="plus"/></summary>
      {others.map(([name,description,href])=><a key={name} href={href}>
        <span className="title"><b>{name}</b><span>{description}</span></span><Icon name="arrow"/>
      </a>)}
    </details>
  </section>
}

function Background(){
  return <>
    <section id="experience">
      <div className="section-head"><h2>Experience</h2><a href="/Umair_Resume.pdf" download>Download résumé <Icon name="download"/></a></div>
      {roles.map((job,i)=><article key={job.company} id={['nutech','mintobook','dts'][i]}>
        <div><h3>{job.company}</h3><span>{job.dates}</span></div>
        <small>{job.role}</small><p>{job.detail}</p>
      </article>)}
    </section>
    <section>
      <div className="section-head"><h2>Education &amp; awards</h2></div>
      <article>
        <div><h3>National University of Technology</h3><span>2023 — Present</span></div>
        <p>BS in Artificial Intelligence, Islamabad.</p>
      </article>
      <article>
        <h3>3rd place at NASCON</h3>
        <p>My team built a sports streaming and league management app in two days at the FAST Islamabad App Development Hackathon.</p>
      </article>
    </section>
  </>
}

function Contact(){
  const [status,setStatus]=useState('')
  async function copy(){
    try{
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    }catch{
      const r=document.createRange()
      r.selectNodeContents(document.querySelector('#address'))
      const selection=window.getSelection()
      selection.removeAllRanges();selection.addRange(r)
      setStatus('Email selected')
    }
    setTimeout(()=>setStatus(''),2200)
  }
  return <footer>
    <h2>Get in touch</h2>
    <div className="address">
      <div><a id="address" href={'mailto:'+email}>{email}</a>
        <button aria-label="Copy email" title="Copy email address" onClick={copy}><Icon name={status==='Copied'?'check':'copy'}/></button>
      </div>
      <a href={phoneLink}>{phone}</a>
      <span role="status">{status}</span>
    </div>
    <div className="end"><span>© 2026 Umair Ahmed</span><a href="#top">Back to top <Icon name="top"/></a></div>
  </footer>
}

export default function App(){
  const [preview,setPreview]=useState(null)
  return <main id="top">
    <a className="skip" href="#work">Skip to projects</a>
    <header>
      <h1><a href={github} aria-label="Umair Ahmed on GitHub">@umairxdev</a></h1>
      <div><a href="/Umair_Resume.pdf" target="_blank" rel="noopener">Résumé <Icon name="arrow"/></a><Theme/></div>
    </header>
    <Bio/>
    <Artwork preview={preview}/>
    <div className="lower">
      <Work onPreview={setPreview}/>
      <Background/>
      <Contact/>
    </div>
  </main>
}
