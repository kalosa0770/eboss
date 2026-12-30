'use client'

import { motion } from 'framer-motion'
import { Activity, Check, Code2, Database, Headset, Network, Server, ShieldCheck } from 'lucide-react'
import { useMotionPreference } from './motionPreference'

type Visual = 'network' | 'security' | 'infrastructure' | 'code' | 'automation' | 'data' | 'experience' | 'transform'

const points = [[92, 103], [169, 52], [253, 86], [335, 42], [416, 103], [488, 66], [531, 160], [465, 213], [379, 247], [302, 180], [225, 236], [145, 198], [60, 181], [184, 126], [405, 153], [282, 127]]
const edges = [[0,1],[0,12],[0,13],[1,2],[1,13],[2,3],[2,13],[2,15],[3,4],[3,15],[4,5],[4,14],[5,6],[6,7],[6,14],[7,8],[7,14],[8,9],[8,10],[9,10],[9,11],[9,15],[10,11],[11,12],[11,13],[13,15],[14,15],[8,14],[0,11],[2,9],[4,15]]

export function HeroNetwork() {
  const reduced = useMotionPreference()
  return <div className="hero-network" aria-hidden="true"><div className="hero-network-grid" /><svg viewBox="0 0 600 300" fill="none">
    <defs><radialGradient id="hero-halo"><stop stopColor="#C6F021" stopOpacity=".13"/><stop offset="1" stopColor="#C6F021" stopOpacity="0"/></radialGradient><linearGradient id="hero-line"><stop stopColor="#56615E" stopOpacity=".15"/><stop offset=".5" stopColor="#94A35F" stopOpacity=".65"/><stop offset="1" stopColor="#56615E" stopOpacity=".15"/></linearGradient></defs>
    <circle cx="305" cy="145" r="147" fill="url(#hero-halo)"/>
    <g stroke="#78817C" strokeOpacity=".18"><circle cx="305" cy="145" r="133"/><circle cx="305" cy="145" r="104" strokeDasharray="2 8"/><circle cx="305" cy="145" r="74" strokeDasharray="2 8"/><path d="M305 4v282M160 145h290M203 43l204 204M203 247 407 43" strokeOpacity=".22"/></g>
    <g stroke="url(#hero-line)" strokeWidth="1">{edges.map(([from,to], index) => <path key={index} d={`M${points[from][0]} ${points[from][1]}L${points[to][0]} ${points[to][1]}`}/>)}</g>
    <g>{points.map(([x,y],index) => <g key={index}><circle cx={x} cy={y} r={index % 4 === 0 ? 3 : 2} fill={index % 4 === 0 ? '#C6F021' : '#8B949E'} opacity={index % 4 === 0 ? '.8' : '.65'}/>{index % 4 === 0 && <circle cx={x} cy={y} r="7" stroke="#C6F021" strokeOpacity=".23"/>}</g>)}</g>
    <g><path d="m302 112 30 17v35l-30 17-30-17v-35l30-17Z" fill="#151A18" stroke="#77894B" strokeWidth="1.4"/><path d="m302 126 18 10v21l-18 10-18-10v-21l18-10Z" stroke="#A2B45D" strokeOpacity=".75"/><path d="M302 126v41m-18-31 18 11 18-11m-18 11v20" stroke="#C6F021" strokeOpacity=".7"/><circle cx="302" cy="147" r="4" fill="#D4F458"/></g>
    {!reduced && <><motion.circle cx="302" cy="147" r="42" stroke="#C6F021" strokeOpacity=".3" animate={{ r: [34, 73], opacity: [.35, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}/><motion.circle r="2.5" fill="#D7F95A" animate={{ cx: [92,169,253,302,416,531], cy: [103,52,86,147,103,160], opacity: [0,1,1,1,1,0] }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}/><motion.circle r="2" fill="#C6F021" animate={{ cx: [145,225,302,379,465], cy: [198,236,147,247,213], opacity: [0,1,1,1,0] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear', delay: 2 }}/></>}
  </svg><div className="network-caption network-caption--top"><i/> NETWORK ONLINE <span>01</span></div><div className="network-caption network-caption--bottom"><i/> ALWAYS CONNECTED <span>02</span></div></div>
}

export function MiniDiagram({ type, large = false }: { type: Visual; large?: boolean }) {
  const reduced = useMotionPreference()
  if (type === 'network') return <div className={`mini-diagram diagram-network${large ? ' diagram-large' : ''}`} aria-hidden="true"><div className="diagram-network-lines"><i/><i/><i/></div><span className="diagram-node node-a"><Server size={large ? 25 : 18}/></span><span className="diagram-node node-b"><Network size={large ? 30 : 23}/></span><span className="diagram-node node-c"><Server size={large ? 25 : 18}/></span><span className="diagram-node node-d"><Activity size={large ? 25 : 18}/></span><span className="diagram-status"><i/> LIVE NETWORK <b>●</b></span></div>
  if (type === 'security') return <div className={`mini-diagram diagram-security${large ? ' diagram-large' : ''}`} aria-hidden="true"><div className="security-orbit"/><div className="security-orbit second"/><ShieldCheck size={large ? 78 : 55}/><motion.span className="security-scan" animate={reduced ? undefined : { y: [0, 42, 0], opacity: [.15,.65,.15] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}/><span className="diagram-status"><i/> THREAT MONITORING <b>●</b></span></div>
  if (type === 'automation' || type === 'code') return <div className={`mini-diagram diagram-code${large ? ' diagram-large' : ''}`} aria-hidden="true"><div className="code-window"><div><i/><i/><i/><span>{type === 'code' ? 'eBOSS / development' : 'workflow / automation'}</span></div><p><b>01</b> <em>{type === 'code' ? 'const' : 'when'}</em> {type === 'code' ? 'future = {' : 'request.received'}</p><p><b>02</b> &nbsp; {type === 'code' ? 'secure: true,' : 'validate → process'}</p><p><b>03</b> &nbsp; <span>{type === 'code' ? 'connected: true' : 'notify → complete'}</span></p><p><b>04</b> {type === 'code' ? '};' : 'end'}</p></div><span className="code-float"><Code2 size={large ? 27 : 18}/></span></div>
  if (type === 'data') return <div className={`mini-diagram diagram-data${large ? ' diagram-large' : ''}`} aria-hidden="true"><Database size={large ? 62 : 44}/><div><i/><i/><i/></div><span className="diagram-status"><i/> BACKUP VERIFIED <b>●</b></span></div>
  if (type === 'experience') return <div className={`mini-diagram diagram-experience${large ? ' diagram-large' : ''}`} aria-hidden="true"><Headset size={large ? 60 : 43}/><div><span/><span/><span/></div><span className="diagram-status"><i/> HUMAN CONNECTION <b>●</b></span></div>
  if (type === 'infrastructure') return <div className={`mini-diagram diagram-infrastructure${large ? ' diagram-large' : ''}`} aria-hidden="true"><div><Server size={large ? 35 : 24}/><i/><i/><i/></div><div><Server size={large ? 35 : 24}/><i/><i/><i/></div><div><Server size={large ? 35 : 24}/><i/><i/><i/></div></div>
  return <div className={`mini-diagram diagram-transform${large ? ' diagram-large' : ''}`} aria-hidden="true"><span/><span/><span/><span/><span/><span/><i><Check size={large ? 23 : 15}/></i></div>
}
