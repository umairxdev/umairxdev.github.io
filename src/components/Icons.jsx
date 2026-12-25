import React from 'react'
const icons = {
  phone: <path d="M5 3h3l2 5-2.5 2a16 16 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2.2 2A18 18 0 0 1 3 5.2 2 2 0 0 1 5 3Z"/>,
  arrow: <path d="M5 19 19 5M6 5h13v13"/>,
  top: <path d="M12 21V3M4 11l8-8 8 8"/>,
  sun: <><circle cx="12" cy="12" r="4.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5"/></>,
  moon: <path d="M21 15A9.4 9.4 0 0 1 9 3a9.4 9.4 0 1 0 12 12Z"/>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>,
  email: <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></>,
  github: <path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.56v-2.18c-3.22.7-3.9-1.37-3.9-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.41-1.25.74-1.54-2.57-.29-5.27-1.28-5.27-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.71 5.41-5.29 5.69.42.36.79 1.07.79 2.16v3.18c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .8Z"/>,
  linkedin:<path fill="currentColor" stroke="none" fillRule="evenodd" d="M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6.8 5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 1 1 0-3.4M5.35 10h2.9v9h-2.9zm4.8 0h2.8v1.2h.04a3 3 0 0 1 2.7-1.49c2.93 0 3.48 1.93 3.48 4.44V19h-2.9v-4.3c0-1 0-2.37-1.45-2.37s-1.76 1.13-1.76 2.3V19h-2.91Z"/>,
  pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></>,
  plus:<path d="M12 4v16M4 12h16"/>,
  next:<path d="m9 5 7 7-7 7"/>,
  compare:<path d="M3 12h18m-5-5 5 5-5 5M8 7l-5 5 5 5"/>,
  voice:<path d="M2 10v4m4-8v12m4-16v20m4-15v10m4-12v14m4-9v4"/>,
  copy:<><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>,
  check:<path d="m4 12 5 5L20 6"/>
}
export function Icon({name}) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}
