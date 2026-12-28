import { useEffect, useRef, useState } from 'react'

const chapters = ['Home', 'Projects', 'About', 'Skills', 'Process', 'Contact']
const projects = [
  { id: 'hello-local', name: 'Hello Local', url: 'https://www.figma.com/design/SOaeD0TbSBSdfqz3GvnNF9/Hello-Local---UI?node-id=0-1&t=m9AeWom78t7vzyXa-1', category: 'Local discovery · Mobile app', color: '#dce8d6', ink: '#274936', accent: '#a6ce9c', line: 'Find your neighborhood favorites.', screen: 'Explore nearby', items: ['The Sunday Market', 'Little Leaf Café', 'Around the corner'], idea: 'Make exploring a neighborhood feel like getting a tip from a friend.', focus: 'An easy-to-scan discovery feed pairs local places with categories and a save-for-later flow.' },
  { id: 'mood-tracker', name: 'Mood Tracker', url: 'https://www.figma.com/design/qRVPL1X49oFjMTbxdibtcM/mood-tracker---ui?node-id=0-1&t=5uqh5QWiQ0pgthTs-1', category: 'Wellbeing · Mobile app', color: '#e8def8', ink: '#452b64', accent: '#c4a8ef', line: 'A little space to check in.', screen: 'How are you feeling?', items: ['Daily check-in', 'A moment to reflect', 'Your week in moods'], idea: 'Make daily reflection feel inviting instead of obligatory.', focus: 'A short mood check-in leaves room for an optional note and a weekly view of patterns.' },
  { id: 'ai-career-coach', name: 'AI Career Coach', url: 'https://www.figma.com/design/ISu0yGS55nSvVy6GmEIYLo/AI-career-coach-UI?node-id=0-1&t=iyWpnO3QVX6CPuoX-1', category: 'Career tools · Product concept', color: '#e2e5fa', ink: '#303d74', accent: '#aebaf3', line: 'Make your next move.', screen: 'Your career plan', items: ['Set a direction', 'Practice an interview', 'Review your skills'], idea: 'Make a career transition easier to break down into small steps.', focus: 'Suggested exercises sit beside a clear plan, leaving decisions in the user’s hands.' },
  { id: 'spotify-redesign', name: 'Spotify Redesign', url: 'https://www.figma.com/design/y0EOT8wJSwP4GSPqFh8izL/spotify-redesign?node-id=43-452&t=evYLbdNmHKaGDwAA-1', category: 'Music · Unofficial redesign', color: '#d8ebdd', ink: '#163b30', accent: '#7bcfa2', line: 'Back to what you love.', screen: 'Your rotation', items: ['On repeat', 'Late night mix', 'Saved albums'], idea: 'Explore a quicker way to return to familiar music.', focus: 'Recently played mixes and saved albums are organized around common listening habits.' },
  { id: 'quintern', name: 'Quintern', url: 'https://www.figma.com/design/BkNzIKFJl6OaSq8Guw7v8k/Quintern?node-id=57-2&t=XSAJRvDIUJ05eO9U-1', category: 'Education · Product concept', color: '#f5e6d0', ink: '#503d27', accent: '#efc781', line: 'Find a place to start.', screen: 'Find internships', items: ['Design intern', 'Product research', 'Frontend intern'], idea: 'Make an internship search feel less overwhelming for first-time applicants.', focus: 'Readable role cards and plain-language filters help students compare opportunities.' },
  { id: 'finflow', name: 'FinFlow', url: 'https://www.figma.com/design/cIxV3PukFx5ZRdxz3L0tHN/FinFlow?node-id=0-1&t=H6ByNlHZM994SAOc-1', category: 'Finance · Dashboard', color: '#dce9ef', ink: '#263f55', accent: '#9bc4e3', line: 'See where it all goes.', screen: 'Monthly overview', items: ['Spending summary', 'Budget categories', 'Savings goals'], idea: 'Give everyday spending a clearer visual structure.', focus: 'A focused dashboard highlights categories, trends, and progress without competing for attention.' },
  { id: 'food-versa', name: 'Food Versa', url: 'https://www.figma.com/design/84V8jG6PxzcRk6rVb3SdGV/Food-versa?node-id=0-1&t=4kqC4DghJLHyvQCX-1', category: 'Food discovery · Mobile app', color: '#f3ded6', ink: '#65382c', accent: '#e9ad93', line: 'What sounds good today?', screen: 'Find your next bite', items: ['The lunch edit', 'Under 30 minutes', 'Saved recipes'], idea: 'Help people decide what to eat when they don’t know where to start.', focus: 'Browse by craving or time, then save recipes worth coming back to.' },
]
type Project = (typeof projects)[number]

const paths: Record<string, string> = {
  Home: 'M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9',
  Projects: 'M3 7h7l2 2h9v11H3zM3 7V5h7l2 2h7v2',
  About: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a6 6 0 0 1 6-4h4a6 6 0 0 1 6 4v2',
  Skills: 'm13 2-8 12h6l-1 8 9-12h-6z',
  Process: 'M8 6h8m-8 12h8M6 8v8m12-8v8M4 4h4v4H4zm12 0h4v4h-4zM4 16h4v4H4zm12 0h4v4h-4z',
  Contact: 'M3 5h18v14H3zM3 6l9 7 9-7',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  out: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  close: 'm5 5 14 14M19 5 5 19',
  menu: 'M4 6h16M4 12h16M4 18h16',
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Spark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 45 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M23 2c0 14 5 20 19 21-14 1-18 8-20 22-1-15-6-20-20-22 14-1 20-7 21-21Z" /></svg>
}

function DesignerSketch() {
  return (
    <svg viewBox="0 0 560 500" className="h-auto w-full" role="img" aria-label="Pencil sketch of a designer with round glasses working at a laptop, surrounded by wireframes, a Figma mark, and a cursor">
      <defs>
        <pattern id="desk-pencils" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M1 0v4" stroke="#343137" strokeWidth=".7" opacity=".6" /></pattern>
        <pattern id="desk-crosshatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)"><path d="M1 0v6" stroke="#343137" strokeWidth=".8" opacity=".45" /></pattern>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 330C65 238 103 142 174 105 247 64 372 90 424 154c53 66 41 155-17 214-69 71-264 53-307-38Z" fill="#ede2f5" fillOpacity=".75" />
        <path d="M101 306c-21-89 13-165 87-200m225 50c58 66 43 151-22 212M110 350c38 52 129 71 202 57" stroke="#a588bf" strokeWidth="1.3" strokeDasharray="3 6" />
        <path d="m105 280 107-178m-97 194 114-186m-104 208 118-200m-103 215 118-208m65 260 101-163m-84 165 92-148m-76 149 77-121" stroke="#b697cd" strokeWidth="1.1" opacity=".6" />
      </g>
      <g fill="none" stroke="#2d2a2e" strokeLinecap="round" strokeLinejoin="round">
        <path d="M115 382c-7-59 13-124 36-141 13-10 32 1 38 21l17 123" fill="#e4e1de" strokeWidth="2" />
        <path d="M119 373c-6-45 11-107 30-123 11-9 22-5 28 1l15 121Z" fill="url(#desk-pencils)" stroke="none" />
        <path d="M122 387c7-39 23-78 54-99l44-21 74-2c62 16 80 62 91 118Z" fill="#dedbd7" strokeWidth="2.6" />
        <path d="M135 379c11-26 25-77 67-98l23-8c-14 31-19 51-13 81l86 29H134Zm170-108c35 11 65 47 72 80l-20 28-27-50c-3-20-11-38-25-58Z" fill="url(#desk-pencils)" stroke="none" />
        <path d="M225 232c3 21 1 33-10 39 13 33 63 44 85-3-19-2-24-16-24-41Z" fill="#faf8f3" strokeWidth="2" />
        <path d="M225 239c11 15 36 27 54 10l-3-22Z" fill="url(#desk-pencils)" stroke="none" />
        <path d="M212 272c15 38 66 45 91-3m-98 6c14 43 76 50 104-4m-136 27c15 1 27 14 27 28l-4 30m142-50c-5 12-7 21-7 30" strokeWidth="1.4" />
        <g transform="translate(48 33) rotate(8 200 185)">
        <path d="M143 165c-12-38 3-75 39-84 27-8 67 4 73 36 4 20 1 43-5 60l-6 34c-7 19-23 36-43 38-22 2-40-16-51-40l-9-22Z" fill="#faf8f3" strokeWidth="2.2" />
        <path d="M148 170c-9-8-21-3-19 10 2 12 9 22 21 21m98-33c12-8 19-1 16 11-2 10-10 20-18 22" fill="#faf8f3" strokeWidth="2" />
        <path d="M134 178c5-6 11 1 12 10m114-11c-4-4-8 2-10 9" fill="none" />
        <path d="M148 169c-5-6-9-15-9-23-12-5-19-16-13-26-9-7-8-21 2-26-2-12 7-22 21-24 3-13 19-18 30-14 11-10 29-11 40-2 13-4 29 1 34 11 12 1 22 10 21 19 13 7 15 23 5 33 2 14-10 23-19 26l-8 26-3-24c-7-7-8-16-9-31-11 7-22 3-30-3-10 13-27 14-38 8-5 14-15 15-24 15l4 32Z" fill="#353237" strokeWidth="2.25" />
        <g stroke="#e5e0dd" opacity=".66" strokeWidth="1.05"><path d="M132 112c-3-9 6-16 20-17-3-10 14-23 28-20 3-12 22-16 34-9 10-5 27-1 31 7 11-1 23 10 20 20 9 0 13 10 8 17m-140 14c-4-12 10-16 21-17 6-13 12-19 27-17 9-16 29-16 36-8 9-6 24-2 28 6 15-1 24 11 18 21m-117 17c13-3 18-8 22-17 17 3 27-2 39-13 11 7 24 9 35-1 10 1 12 7 13 18m-113 0c8-9 15-6 18-17m28-36c6-6 18-7 25-3m13 15c6-2 15 0 20 7m-13 27c7-1 14-3 18-9" /><path d="M144 86c4-7 12-11 22-11m91 50c8-2 14-6 16-12m-128 31c-10-4-13-8-14-13m51-16c9 2 17-1 24-6" /></g>
        <path d="M157 153c8-6 17-8 26-3m33 0c8-5 18-4 24 2" fill="none" strokeWidth="2.7" />
        <path d="M151 166c8-6 29-8 37 0 5 6 0 22-8 25-10 4-21 1-25-6-3-4-4-12-4-19Zm61 0c6-7 26-8 36-2 2 7-1 19-7 24-9 7-25 4-28-4-2-5-3-11-1-18Zm-22 4c7-5 14-4 21 0m-60-2-9-3m106 0 9-4" fill="none" strokeWidth="2.5" />
        <path d="M166 174c3-3 8-3 12 0m44-1c3-3 8-3 11 0m-33 1c-1 9-7 17-4 21 2 2 6 2 10 0m-21 17c9 6 21 7 32-1m-26 9c5 2 12 2 17 0" fill="none" strokeWidth="1.4" />
        <path d="M172 173v4m55-5v4" strokeWidth="2.6" />
        <path d="M152 193c6 23 20 43 38 50 18 8 34-3 44-17l9-27c-4 10-10 17-19 22-14 10-34 12-48 2-9-6-18-16-24-30Z" fill="url(#desk-pencils)" opacity=".65" stroke="none" />
        </g>
        <path d="M174 319c-12 7-30 45-24 62 5 12 14 16 37 16l63-3-2-24-60-5 13-31" fill="#dedbd7" strokeWidth="2.1" />
        <path d="M155 373c1 13 10 18 25 18l65-2-2-10-67-3c-9-2-12-6-13-11Z" fill="url(#desk-crosshatch)" stroke="none" />
        <path d="m235 369 15 1 3 24-17 1m2-20 3 14m3-14 2 13" strokeWidth="1.2" />
        <path d="M250 374c10-6 22-8 31-5l28 14-5 6-23-4-29 5Z" fill="#faf8f3" strokeWidth="1.8" />
        <path d="m271 373 15 7m-20-3 16 7m-20-3 13 6" strokeWidth="1.05" />
        <path d="M67 400c81-4 322-6 424-1M86 405l380-2m-343 6 102-1m155 0 62-1" strokeWidth="1.6" />
        <path d="m257 394 17-9 129-7 43 11-2 9-183 3Z" fill="#e2dfdb" strokeWidth="2" />
        <path d="m259 395 184-5m-157 1 54-3" strokeWidth="1.2" />
        <path d="m285 388 28-99q2-7 10-7l139-4q9 0 7 9l-24 102Z" fill="#f0eeeb" strokeWidth="2.5" />
        <path d="m289 385 27-93q2-6 8-6l140-4m-19 100 19-86" strokeWidth=".85" />
        <path d="m289 386 22-75-6 78 139-12-1 10Z" fill="url(#desk-pencils)" stroke="none" />
        <path d="m377 323 5 10 10 3-11 4-4 11-4-10-10-3 10-5Z" fill="#faf8f3" strokeWidth="1.55" />
        <path d="M96 366h37l-5 29q-12 5-26 0Zm36 5c20-4 18 16-3 17" fill="#f8f6f0" strokeWidth="1.9" />
        <ellipse cx="114.5" cy="366" rx="18.5" ry="4" fill="#b7b1ae" strokeWidth="1.5" />
        <path d="M107 389l-2-15m8-15c-13-8 10-10 1-19m10 17c-6-5 6-9 4-14" strokeWidth="1.1" />
        <path d="m75 417 88-3 29 14-86 8Z" fill="#faf8f3" strokeWidth="1.5" />
        <path d="m91 420 73-4m-60 14 70-6m-61-4 14 8m-9-10 14 9" strokeWidth=".9" />
        <g transform="rotate(-13 91 168)">
          <path d="M31 123 151 122l1 81-121 2Z" fill="#faf8f3" strokeWidth="1.8" />
          <path d="M33 140h117m-108-8h1m6 0h1m6 0h1m-13 19h40v40H44zm50 3h43m-43 9h36m-36 9h30m-31 8h29v10H93Zm-49 11 39-40m-39 0 39 40" strokeWidth="1.3" />
        </g>
        <g transform="rotate(12 452 168)">
          <path d="M420 113q30-3 58-1l1 108q-29 4-59 0Z" fill="#faf8f3" strokeWidth="1.9" />
          <path d="M425 127h48m-38-8h27m-36 15h45v32h-45zm0 32 44-32m-44 0 44 31m-42 9h37m-37 7h29m-29 7h39m-39 8h17v11h-17zm23 0h17v11h-17z" strokeWidth="1.15" />
        </g>
        <g transform="translate(335 68) rotate(-11)">
          <rect width="48" height="48" rx="8" fill="#f2e8fa" strokeWidth="1.5" />
          <path d="M24 11h5a4.5 4.5 0 1 1 0 9h-5v-9Zm0 9h-5a4.5 4.5 0 1 1 0-9h5v18h-5a4.5 4.5 0 1 1 0-9m5 9v4.5a4.5 4.5 0 1 1-4.5-4.5Z" strokeWidth="1.5" />
          <circle cx="29" cy="24.5" r="4.5" strokeWidth="1.5" />
        </g>
        <path d="m477 237 6 35 8-11 12-3-26-21Z" fill="#e8d8f5" strokeWidth="1.8" />
        <path d="m489 263 6 9 4-2-6-10m-18-21-9-4m10-2-3-9m9 10 4-8M169 69v18m-9-9h18m334 107v14m-7-7h14M72 247l12 4m-13 4 12 2" strokeWidth="1.4" />
        <path pathLength="1" className="animate-draw" d="M108 91c-21-2-43 3-48 20m-3-10 2 12 10-6M505 117c14 7 12 27 2 38m0-11-2 12 11-5M349 453c38 9 76-3 91-35m-14 7 15-10-1 18" stroke="#53376d" strokeWidth="1.65" />
        <path d="m90 463 68-15 8 4-6 5-71 10-10-1Z" fill="#e8d8f5" strokeWidth="1.4" />
        <path d="m151 450 2 8m6-9 1 8m-77 7 1 3" strokeWidth="1.1" />
      </g>
    </svg>
  )
}

function Preview({ project }: { project: Project }) {
  const mood = project.id === 'mood-tracker'
  const local = project.id === 'hello-local'
  return <div aria-hidden="true" className="relative isolate h-full min-h-[220px] overflow-hidden rounded-[inherit] [container-type:inline-size]" style={{ backgroundColor: project.color, color: project.ink }}>
    <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(currentColor_0.7px,transparent_0.7px)] [background-size:13px_13px]" />
    <svg viewBox="0 0 480 270" className="absolute inset-0 h-full w-full opacity-40" fill="none" stroke="currentColor"><path d="M-20 232c115-87 171-129 278-125s169 37 247-56M-20 252c115-87 171-129 278-125s169 37 247-56M-20 272c115-87 171-129 278-125s169 37 247-56" /><circle cx="381" cy="78" r="55" /><circle cx="381" cy="78" r="62" /></svg>
    <svg viewBox="0 0 480 270" className="preview-wireframe pointer-events-none absolute inset-0 z-20 h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5"><rect x="215" y="24" width="116" height="232" rx="18" /><path d="M231 57h84m-84 12h58m-58 17h84m-84 13h68m-68 25h84v48h-84zm0 61h84m-84 13h57" /><circle cx="273" cy="236" r="4" /></svg>
    <div className="absolute top-[22%] left-[7%] z-10 w-[39%]">
      <div className="mb-[4cqw] grid size-[7cqw] min-h-6 min-w-6 place-items-center rounded-[29%] text-[4.4cqw] font-bold" style={{ background: project.ink, color: project.color }}>{local ? '⌂' : mood ? '☺' : project.name[0]}</div>
      <div className="text-[6.8cqw] leading-[.99] font-extrabold tracking-[-.07em]">{project.name}</div>
      <div className="mt-3 max-w-[145px] text-[max(12px,2.75cqw)] leading-tight font-semibold">{project.line}</div>
    </div>
    <div className="absolute top-[20%] left-[68%] h-[104%] w-[26%] rotate-[14deg] rounded-[4cqw] border-[.75cqw] p-[1.6cqw] shadow-[0_14px_24px_#23173538]" style={{ background: project.color, borderColor: project.ink }}>
      <div className="mx-auto mb-[4cqw] h-[.7cqw] w-[30%] rounded-full bg-current" />
      <div className="text-[2.25cqw] font-extrabold">{project.items[2]}</div>
      <div className="mt-[2cqw] flex h-[13cqw] items-end justify-center gap-[1cqw] rounded-[2cqw] p-[2cqw]" style={{ background: project.accent }}>
        {[30, 70, 50, 90, 65].map((height, index) => <i key={index} className="w-[13%] rounded-full bg-current opacity-60" style={{ height: `${height}%` }} />)}
      </div>
      <div className="mt-[2cqw] h-[2cqw] w-3/4 rounded-full bg-current opacity-30" /><div className="mt-[1.4cqw] h-[1.4cqw] w-1/2 rounded-full bg-current opacity-20" />
    </div>
    <div className="absolute top-[8%] left-[44%] h-[119%] w-[29%] -rotate-[12deg] rounded-[4.4cqw] border-[.78cqw] bg-[#fffdf9] p-[1.7cqw] shadow-[0_13px_23px_#2317353b] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-[9deg]" style={{ borderColor: project.ink }}>
      <div className="mx-auto mb-[3cqw] h-[.85cqw] w-[31%] rounded-full bg-current" />
      <div className="text-[1.8cqw] font-bold">GOOD MORNING</div>
      <div className="mt-[.75cqw] text-[3.25cqw] leading-none font-extrabold tracking-tight">{project.screen}</div>
      <div className="relative mt-[2cqw] grid h-[13cqw] place-items-center overflow-hidden rounded-[1.6cqw]" style={{ background: project.accent }}>
        {local ? <svg className="h-full w-full" viewBox="0 0 120 64"><path fill="#81a77d" d="m0 49 29-31 26 26 18-20 47 30v10H0Z"/><path fill="#fbefd9" d="M49 34h38v25H49z"/><path fill="#9c6449" d="m44 34 24-17 24 17Z"/><path fill="#415e46" d="M62 42h10v17H62z"/><circle cx="20" cy="14" r="6" fill="#f8df88"/></svg> : mood ? <span className="text-[9cqw] leading-none">☺</span> : <svg viewBox="0 0 120 60" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="3"><path d="M10 49q17-5 26-19t19 3 24-10 30-12" /><path d="M10 51h100" opacity=".35" /></svg>}
      </div>
      {project.items.slice(0, 2).map((item, i) => <div className="mt-[1.5cqw] flex items-center gap-[1cqw] rounded-[1cqw] p-[.8cqw] text-[1.65cqw] leading-tight font-bold" key={item} style={{ background: project.color }}><i className="grid size-[3.3cqw] shrink-0 place-items-center rounded-full not-italic" style={{ background: project.accent }}>{i + 1}</i>{item}</div>)}
    </div>
  </div>
}

const skills = ['Figma', 'UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Interaction Design', 'React', 'Frontend Development']
const steps = [
  ['Discover', 'Ask what we’re trying to change and why it matters.'],
  ['Research', 'Listen to people and look for patterns in what they do.'],
  ['Define', 'Turn those patterns into a problem worth solving.'],
  ['Design', 'Sketch several directions before polishing one.'],
  ['Prototype', 'Make the important interactions tangible.'],
  ['Test', 'Watch people use it. Learn what to change next.'],
]
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[8px] px-5 text-sm font-bold transition-transform hover:-translate-y-0.5'
const sectionTitle = 'text-[clamp(2.15rem,5vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-.065em]'

function Chapter({ number, children }: { number: string; children: string }) {
  return <div className="mb-3 flex items-center gap-3 font-hand text-xl font-bold text-[#63428d]"><span>{number} / {children}</span><span className="h-px w-9 bg-[#9b7cbb]" /></div>
}

function App() {
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)
  const [project, setProject] = useState<Project | undefined>()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const heroArt = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
    sections.forEach((section) => {
      if (!section.getClientRects().length) return
      section.classList.add('reveal-ready')
      const bounds = section.getBoundingClientRect()
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        section.classList.add('is-visible')
      } else {
        observer.observe(section)
      }
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const follower = cursor.current
    if (!follower) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0
    function move(event: PointerEvent) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        follower?.style.setProperty('--cursor-x', `${event.clientX}px`)
        follower?.style.setProperty('--cursor-y', `${event.clientY}px`)
        follower?.classList.add('is-active')
      })
    }
    function leave() {
      follower?.classList.remove('is-active')
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  useEffect(() => {
    const art = heroArt.current
    if (!art) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    function parallax() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        art?.style.setProperty('--parallax-y', `${Math.min(window.scrollY * 0.025, 14)}px`)
      })
    }
    window.addEventListener('scroll', parallax, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', parallax)
    }
  }, [])

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1)
      const next = projects.find((item) => hash === `project-${item.id}`)
      setProject(next)
      if (!next && dialog.current?.open) {
        dialog.current.close()
        opener.current?.focus({ preventScroll: true })
      }
      if (!next && chapters.some((item) => item.toLowerCase() === hash)) setActive(hash)
      if (!next) {
        requestAnimationFrame(() => document.getElementById(hash || 'home')?.scrollIntoView())
      }
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    const sections = chapters.map((chapter) => document.getElementById(chapter.toLowerCase())).filter((el): el is HTMLElement => !!el)
    function syncScroll() {
      const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= window.innerHeight * .32)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(atBottom ? 'contact' : current?.id ?? 'home')
    }
    window.addEventListener('scroll', syncScroll, { passive: true })
    window.addEventListener('resize', syncScroll)
    syncScroll()
    return () => {
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('scroll', syncScroll)
      window.removeEventListener('resize', syncScroll)
    }
  }, [])

  useEffect(() => {
    if (!project) return
    if (!dialog.current?.open) dialog.current?.showModal()
    dialog.current?.querySelector('button')?.focus()
    dialog.current?.scrollTo(0, 0)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [project])

  const closeProject = () => {
    window.location.hash = 'projects'
    document.getElementById('projects')?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded bg-white p-3 focus:translate-y-0">Skip to content</a>
      <aside className="fixed inset-x-0 top-0 z-30 border-b border-[#ddd5e4] bg-[#f8f4ee] lg:inset-y-0 lg:right-auto lg:flex lg:w-[230px] lg:flex-col lg:border-r lg:border-b-0 xl:w-[247px]">
        <div className="relative flex h-[68px] items-center justify-between px-5 lg:mx-6 lg:h-[123px] lg:justify-start lg:border-b lg:border-dashed lg:border-[#d8cde0] lg:px-0">
          <a href="#home" onClick={() => setMenu(false)} className="flex min-h-11 items-center gap-3" aria-label="Jagadeesh’s sketchbook home">
            <div className="grid size-10 -rotate-6 place-items-center rounded-[9px] border border-[#a88dc5] bg-[#eaddfa] font-hand text-[31px] leading-none font-bold">J.</div>
            <div><div className="text-[16px] leading-tight font-extrabold tracking-[-.04em]">Jagadeesh</div><div className="font-hand text-[17px] leading-tight font-bold text-[#684a8b]">design sketchbook</div></div>
          </a>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="chapter-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} className="grid size-11 place-items-center rounded-lg border border-[#ddd0e7] lg:hidden"><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
        <nav id="chapter-nav" aria-label="Chapters" className={`${menu ? 'block' : 'hidden'} space-y-1 px-5 pb-4 lg:block lg:px-6 lg:pt-7`}>
          <p className="mb-2 px-2 font-hand text-lg font-bold text-[#74518c]">Index</p>
          {chapters.map((chapter) => <a key={chapter} href={`#${chapter.toLowerCase()}`} onClick={() => { setMenu(false); setActive(chapter.toLowerCase()) }} aria-current={active === chapter.toLowerCase() ? 'location' : undefined} className={`flex min-h-11 items-center gap-3 rounded-[7px] border px-3 text-sm font-semibold transition-colors ${active === chapter.toLowerCase() ? 'border-[#dac8ee] bg-[#eadcf7] text-[#442563]' : 'border-transparent text-[#4d4552] hover:bg-[#efe7f3]'}`}><Icon name={chapter} size={17} />{chapter}</a>)}
        </nav>
        <div className="mt-auto hidden px-6 pb-6 lg:block">
          <div className="relative mb-7 rotate-[-3deg] rounded-[3px] border border-[#e1d3ed] bg-[#eee3f8] px-3.5 pt-4 pb-3 shadow-[2px_4px_0_#3e24400c]">
            <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 rotate-6 bg-[#dac3ef]/75" />
            <span className="font-hand text-xl leading-[1.05] font-bold text-[#4d3565]">always a work<br />in progress.</span>
            <Spark className="absolute right-3 bottom-4 size-5 text-[#765398]" />
          </div>
          <div className="border-t border-dashed border-[#d8cde0] pt-4 font-hand text-[17px] font-bold text-[#6c517e]">Notebook No. 01</div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-9 -right-[7px] bottom-7 hidden w-[13px] flex-col justify-between lg:flex">{Array.from({ length: 13 }, (_, i) => <i key={i} className="h-[10px] rounded-full border border-[#dbd3df] bg-[#eae4e9] shadow-[inset_0_1px_2px_#51415718]" />)}</div>
      </aside>

      <main id="main" className="min-w-0 pt-[68px] [background-image:linear-gradient(to_right,#a992c219_1px,transparent_1px),linear-gradient(to_bottom,#a992c219_1px,transparent_1px)] [background-size:24px_24px] lg:ml-[230px] lg:pt-0 xl:ml-[247px]">
        <div className="mx-auto max-w-[1410px] px-5 sm:px-10 lg:px-12 xl:px-16">
          <section id="home" data-reveal aria-labelledby="hero-title" className="relative grid scroll-mt-24 items-center gap-4 pt-10 pb-14 md:grid-cols-[1.08fr_1fr] md:gap-4 md:pt-14 lg:min-h-[590px] lg:scroll-mt-0 lg:pt-12 lg:pb-16 xl:min-h-[650px]">
            <div className="relative z-10 min-w-0 motion-safe:animate-ink-in">
              <div className="mb-6 flex items-center gap-2.5 font-hand text-xl leading-none font-bold text-[#63428d]"><Spark className="size-[17px] shrink-0" /> The Designer’s Sketchbook <span aria-hidden="true" className="ml-1 h-px w-7 bg-[#a284bf]" /></div>
              <h1 id="hero-title" className="font-extrabold">
                <span className="mb-3 block text-[clamp(1.25rem,2vw,1.7rem)] leading-tight tracking-[-.045em]">Hi, I’m Jagadeesh</span>
                <span className="block text-[clamp(2.2rem,5.7vw,3.25rem)] leading-[1.03] tracking-[-.075em] md:text-[clamp(2.06rem,3.65vw,4.5rem)]">
                  Designing <span className="relative isolate inline-block">Experiences,<svg aria-hidden="true" viewBox="0 0 260 18" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-1 -z-10 h-[.27em] w-full overflow-visible"><path pathLength="1" className="animate-draw" d="M4 12Q117-4 254 7" fill="none" stroke="#d3b6ec" strokeWidth="9" strokeLinecap="round" /><path pathLength="1" className="animate-draw" d="M20 14q101-13 225-6" fill="none" stroke="#996abf" strokeWidth="2.1" strokeLinecap="round" /></svg></span>
                  <span className="mt-[.12em] block">Not Just Interfaces.</span>
                </span>
              </h1>
              <p className="mt-6 max-w-[380px] text-base leading-[1.7] text-[#514758]">I’m a UI/UX and product designer. I sketch, prototype, and test ideas to make digital products easier to use.</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#projects" className={`${button} border border-[#4e316a] bg-[#352343] text-white hover:bg-[#4d3262]`}>View My Work <Icon name="arrow" size={17} /></a>
                <a href="#about" className={`${button} border border-[#b6a2c7] bg-[#fbf7f1] text-[#3c294e] hover:bg-[#eee2f8]`}>About Me <Icon name="out" size={16} /></a>
              </div>
            </div>
            <figure className="relative mx-auto mt-3 w-full max-w-[565px] motion-safe:animate-ink-in motion-safe:[animation-delay:100ms] md:mt-0" onPointerMove={(event) => {
              if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
              const bounds = event.currentTarget.getBoundingClientRect()
              heroArt.current?.style.setProperty('--tilt-x', `${(event.clientX - bounds.left - bounds.width / 2) / -40}deg`)
              heroArt.current?.style.setProperty('--tilt-y', `${(event.clientY - bounds.top - bounds.height / 2) / 40}deg`)
            }} onPointerLeave={() => { heroArt.current?.style.removeProperty('--tilt-x'); heroArt.current?.style.removeProperty('--tilt-y') }}>
              <div ref={heroArt} className="hero-art relative">
                <DesignerSketch />
                <div aria-hidden="true" className="hero-sketchbook">
                  <div className="hero-sketchbook-page"><i /><i /><i /><i /></div>
                </div>
                <span aria-hidden="true" className="hero-orb" />
                <span aria-hidden="true" className="hero-cube" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-hand text-[clamp(1rem,2.1vw,1.65rem)] leading-none font-bold text-[#53376d]">
                  <span className="absolute top-[12%] left-[9%] -rotate-6">first draft</span>
                  <span className="absolute top-[16%] right-[6%] rotate-6">try a flow</span>
                  <span className="absolute right-[26%] bottom-[6%] -rotate-4">one more iteration…</span>
                </div>
              </div>
              <figcaption className="sr-only">A desk sketch with a first draft, a flow to try, and a reminder to iterate.</figcaption>
            </figure>
            <div className="absolute inset-x-0 bottom-1 flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold tracking-[.13em] text-[#63428d] uppercase">Fig. 01 / At the desk</span>
              <a href="#projects" className="inline-flex min-h-11 items-center gap-2 font-hand text-xl font-bold text-[#654680]">flip the page <Icon name="down" size={15} /></a>
            </div>
          </section>

          <section id="projects" data-reveal className="sketch-divider scroll-mt-[82px] border-t border-dashed border-[#baabca] pt-8 pb-16 lg:scroll-mt-6 lg:pt-9">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
              <div><Chapter number="01">selected work</Chapter><h2 className={sectionTitle}>Featured Projects<span className="text-[#7952a4]">.</span></h2><p className="mt-2 text-base text-[#514758]">A few ideas from the sketchbook, brought to life.</p></div>
              <div className="hidden rotate-[-6deg] items-center gap-2 pr-3 pb-2 font-hand text-xl font-bold text-[#4d3860] sm:flex"><svg aria-hidden="true" viewBox="0 0 64 35" className="h-8 w-14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M61 7C39 0 29 8 8 25m4-12-5 14 16-2" /></svg> take a peek!</div>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
              {projects.map((item, index) => <a key={item.id} href={`#project-${item.id}`} onClick={(event) => { opener.current = event.currentTarget }} onPointerMove={(event) => {
                if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
                const bounds = event.currentTarget.getBoundingClientRect()
                event.currentTarget.style.setProperty('--card-tilt-x', `${(event.clientX - bounds.left - bounds.width / 2) / 30}deg`)
                event.currentTarget.style.setProperty('--card-tilt-y', `${(event.clientY - bounds.top - bounds.height / 2) / -35}deg`)
              }} onPointerLeave={(event) => {
                event.currentTarget.style.removeProperty('--card-tilt-x')
                event.currentTarget.style.removeProperty('--card-tilt-y')
              }} className="project-card group min-w-0 rounded-[13px] border border-[#d8ccdf] bg-[#fcf9f3] p-2.5 shadow-[3px_4px_0_#4d345212] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[4px_8px_0_#4d34521a]">
                <div className="relative h-[clamp(220px,23vw,325px)] rounded-[8px]"><Preview project={item} /><span className="absolute top-3 left-3 rounded border border-black/15 bg-[#fffbf2] px-2 py-0.5 font-hand text-base font-bold text-[#42344a]">{String(index + 1).padStart(2, '0')}</span></div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-2"><div><h3 className="text-[23px] leading-tight font-extrabold tracking-[-.045em]">{item.name}</h3><p className="mt-1 text-sm text-[#53465c]">{item.category}</p></div><span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#ddcce9] bg-[#f0e5f7] text-[#4e316a] transition-colors group-hover:bg-[#e0ccf3]"><Icon name="out" size={18} /></span></div>
              </a>)}
            </div>
          </section>

          <section id="about" data-reveal className="sketch-divider grid scroll-mt-[82px] items-center gap-8 border-t border-dashed border-[#baabca] py-14 sm:grid-cols-[1fr_.85fr] lg:scroll-mt-6">
            <div><Chapter number="02">behind the pencil</Chapter><h2 className={sectionTitle}>A bit about me<span className="text-[#7952a4]">.</span></h2><p className="mt-5 max-w-[530px] text-base leading-relaxed text-[#514758]">I’m Jagadeesh, a UI/UX and product designer. I like starting with a rough sketch: it gives me room to try a few ideas before getting attached to any one of them.</p><p className="mt-4 max-w-[530px] text-base leading-relaxed text-[#514758]">I’m drawn to the details that make a product easier and more satisfying to use, from the wording on a button to how an interaction responds.</p></div>
            <div className="relative mx-auto w-full max-w-[340px] rotate-2 rounded-sm border border-[#d8c7e3] bg-[#f1e5f9] p-5 shadow-[5px_6px_0_#dcccdf80]"><span aria-hidden="true" className="absolute -top-3 left-[42%] h-6 w-20 -rotate-6 bg-[#d9bcea]/75" />
              <svg viewBox="0 0 270 145" className="w-full" role="img" aria-label="Sketch of a pencil, wireframe, and coffee mug" fill="none" stroke="#4f3564" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path fill="#fdf7ef" d="m39 25 118 7-8 99-119-6Z" /><path d="m48 42 99 5m-95 7 34 2-2 27-35-2zm45 4 39 3m-40 7 33 2m-35 9 38 2m-84 11 81 5-1 19-81-5Z" /><path fill="#c6a8e8" d="m84 110 99-92 10 10-97 94-17 5Z" /><path d="m175 25 11 11m-99 74 10 10" /><path fill="#fdf7ef" d="M187 77h42l-4 42q-18 8-33 0Zm42 7c27-9 29 22-3 25" /><ellipse cx="208" cy="76" rx="21" ry="5" /><path d="M206 63c-13-9 12-13 1-23m13 21c-8-5 8-10 5-18M175 129q34 7 68 0M23 48l-10-5m12 14-14 2" /></svg>
              <p className="text-center font-hand text-2xl font-bold text-[#563777]">Think on paper first.</p>
            </div>
          </section>

          <section id="skills" data-reveal className="sketch-divider scroll-mt-[82px] border-t border-dashed border-[#baabca] py-14 lg:scroll-mt-6">
            <Chapter number="03">the toolkit</Chapter><h2 className={sectionTitle}>Skills & tools<span className="text-[#7952a4]">.</span></h2>
            <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">{skills.map((skill, index) => <li key={skill} className={`min-h-[84px] rounded-[7px] border border-[#dbcae6] px-3 py-3 text-sm font-bold shadow-[2px_3px_0_#dcccdf66] sm:px-4 ${index % 2 === 0 ? 'bg-[#f0e4f9]' : 'bg-[#fcf8f0]'}`}><span className="mb-1 block font-hand text-lg leading-none text-[#70499a]">{String(index + 1).padStart(2, '0')} /</span>{skill}</li>)}</ul>
          </section>

          <section id="process" data-reveal className="sketch-divider scroll-mt-[82px] border-t border-dashed border-[#baabca] py-14 lg:scroll-mt-6">
            <Chapter number="04">from rough to real</Chapter><h2 className={sectionTitle}>How I design<span className="text-[#7952a4]">.</span></h2><p className="mt-3 text-base text-[#514758]">I start here, but often loop back when I learn something new.</p>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{steps.map(([title, text], index) => <li key={title} className="rounded-[8px] border border-dashed border-[#b9a2ca] bg-[#fbf6ef] p-4"><div className="mb-2 flex items-center justify-between text-[#70499a]"><span className="font-hand text-2xl font-bold">0{index + 1}.</span>{index < steps.length - 1 ? <Icon name="arrow" size={17} /> : <Spark className="size-5" />}</div><h3 className="text-xl font-extrabold tracking-tight">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[#514758]">{text}</p></li>)}</ol>
          </section>

          <section id="contact" data-reveal className="sketch-divider scroll-mt-[82px] border-t border-dashed border-[#baabca] py-14 lg:scroll-mt-6">
            <div className="relative overflow-hidden rounded-[14px] border border-[#d7bfe9] bg-[#eee0f8] p-6 sm:p-10">
              <Spark className="pointer-events-none absolute top-8 right-9 hidden size-12 rotate-12 text-[#70499a] sm:block" /><Spark className="pointer-events-none absolute top-[90px] right-8 hidden size-5 text-[#70499a] sm:block" />
              <Chapter number="05">a fresh page</Chapter><h2 className={sectionTitle}>Let’s make something<span className="text-[#7952a4]">.</span></h2><p className="mt-4 max-w-lg text-base leading-relaxed text-[#514758]">Have a tricky product problem, an early idea, or a project you’d like to sketch out together? I’d love to hear what you’re working on.</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href="https://www.linkedin.com/in/imandi-jagadeesh-1959512bb" target="_blank" rel="noreferrer" className={`${button} border border-[#b6a2c7] bg-[#fbf7f1] text-[#3c294e] hover:bg-white`}>Connect on LinkedIn<Icon name="out" size={16} /></a>
              </div>
            </div>
          </section>
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#baabca] py-4 text-sm text-[#514758]"><span>© {new Date().getFullYear()} Jagadeesh</span><a href="#home" className="inline-flex min-h-11 items-center gap-2 font-hand text-xl font-bold text-[#63428d]">Back to the first page <span className="rotate-180"><Icon name="down" size={16} /></span></a></footer>
        </div>
      </main>

      <dialog ref={dialog} aria-labelledby="project-title" onCancel={(event) => { event.preventDefault(); closeProject() }} onClick={(event) => { if (event.target === event.currentTarget) closeProject() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[700px] overflow-y-auto rounded-xl border border-[#cbb7da] bg-paper p-0 text-ink shadow-2xl backdrop:bg-[#2b1d35]/55">
        {project && <article className="p-5 sm:p-7">
          <header className="mb-4 flex items-start justify-between gap-2"><div><Chapter number={String(projects.indexOf(project) + 1).padStart(2, '0')}>project notes</Chapter><h2 id="project-title" className={sectionTitle}>{project.name}</h2><p className="mt-2 text-sm text-[#514758]">{project.category}</p></div><button type="button" onClick={closeProject} autoFocus aria-label="Close project details" className="grid size-11 shrink-0 place-items-center rounded-full border border-[#d6c2e3] bg-[#eee2f8]"><Icon name="close" /></button></header>
          <div className="h-[clamp(225px,49vw,325px)] rounded-lg"><Preview project={project} /></div>
          <div className="mt-3 grid gap-4 border-t border-dashed border-[#c8b3d8] pt-4 sm:grid-cols-2"><div><h3 className="font-bold">The idea</h3><p className="mt-1 text-sm leading-relaxed text-[#514758]">{project.idea}</p></div><div><h3 className="font-bold">Design focus</h3><p className="mt-1 text-sm leading-relaxed text-[#514758]">{project.focus}</p></div></div>
          <div className="mt-5 flex flex-wrap justify-between gap-2"><button type="button" onClick={closeProject} className={`${button} border border-[#b6a2c7]`}>Back to projects</button><div className="flex flex-wrap gap-2"><a href={project.url} target="_blank" rel="noreferrer" className={`${button} bg-[#352343] text-white`}>View on Figma <Icon name="out" size={16} /></a><a href={`#project-${projects[(projects.indexOf(project) + 1) % projects.length].id}`} className={`${button} bg-[#352343] text-white`}>Next project <Icon name="arrow" size={17} /></a></div></div>
        </article>}
      </dialog>
      <span ref={cursor} aria-hidden="true" className="cursor-follower"><i /></span>
    </div>
  )
}

export default App
