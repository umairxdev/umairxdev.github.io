import React, {useEffect, useState} from 'react'
import {Icon} from './Icons.jsx'
import {projects} from '../content.js'

const inIslamabad = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Karachi', hour:'numeric', minute:'2-digit', hour12:true})
function LocalTime(){
  const [now,setNow] = useState(null)
  useEffect(()=>{
    const update=()=>setNow(new Date())
    update()
    const timer=setInterval(update,10000)
    return ()=>clearInterval(timer)
  },[])
  return <time dateTime={now?.toISOString()}>{now?inIslamabad.format(now):'PKT'}</time>
}

// Two samples per row in the project's published Grad-CAM figure.
const samples=[
  ['Complex stroma',0,1],['Mucosa',1,2],['Stroma',1,0],['Lymphocytes',1,1],
  ['Debris',0,2],['Adipose',0,3],['Tumor',0,0],['Background',1,3]
]
export function Compare({interactive=false}){
  const [index,setIndex]=useState(0)
  const [amount,setAmount]=useState(55)
  const [name,col,row]=samples[index]
  const offsets={
    '--reveal':amount+'%',
    '--x':(17+867*col)/(1706-372)*100+'%',
    '--y':(50+434*row)/(1741-372)*100+'%',
    '--heat':(451+867*col)/(1706-372)*100+'%'
  }
  return <div className="comparison">
    <div className="cells" style={offsets}>
      <div className="cell" /><div className="cell heat"/>
      {amount>33&&<span>Grad-CAM</span>}{amount<67&&<span className="right">Original</span>}
      <div className="seam">{interactive&&<Icon name="compare"/>}</div>
      {interactive&&<input aria-label="Reveal Grad-CAM heatmap" type="range" min="0" max="100" value={amount} onChange={e=>setAmount(Number(e.target.value))}/>}
    </div>
    {interactive&&<div className="selectors">
      <button aria-label="Previous example" onClick={()=>setIndex((index+7)%8)}><Icon name="next"/></button>
      <span aria-live="polite">{name} · {index+1} / 8</span>
      <button aria-label="Next example" onClick={()=>setIndex((index+1)%8)}><Icon name="next"/></button>
    </div>}
  </div>
}

export default function Artwork({preview}){
  const [night,setNight]=useState(false)
  const change=night?'Show Islamabad by day':'Show Islamabad at night'
  return <aside aria-label="Illustration of Islamabad">
    <figure>
      <div className="frame">
        <button className="landscape" onClick={()=>setNight(!night)} aria-label={change} title={change}>
          <img width="1122" height="1402" src="/images/islamabad.webp" fetchPriority="high" alt="Faisal Mosque, Margalla Hills and a little yellow car among the flowers"/>
          <img width="1122" height="1402" alt="" className={night?'visible':''} src="/images/islamabad-night.webp" fetchPriority="low"/>
        </button>
        {projects.map(p=><div key={p.id} aria-hidden="true" className={'print '+p.id+(p.id===preview?' visible':'')}>
          <div className="plate">
            {p.id==='histo'?<Compare/>:<img alt="" src={'/images/'+p.image} loading="lazy"/>}
          </div>
          <div className="legend"><span>{p.name}</span><small>{p.id==='histo'?'Complex stroma · Kather et al. (2016)':p.stack}</small></div>
        </div>)}
      </div>
      <figcaption>
        <span><Icon name="pin"/>Islamabad, Pakistan</span>
        <button aria-label={change} title={change} onClick={()=>setNight(!night)}><Icon name={night?'moon':'sun'}/><LocalTime/></button>
      </figcaption>
    </figure>
  </aside>
}
