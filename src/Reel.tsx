import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender, Easing} from 'remotion';

const INK='#07090b', PAPER='#e8e2d4', RED='#ff2a1e', GREEN='#19e68c', BLUE='#3a6ea5', AMBER='#e8a33d', FOG='#9aa5a8';
const clamp={extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const rnd=(i:number)=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x);};

const Rain:React.FC<{n?:number;op?:number}> = ({n=90,op=0.35})=>{
  const f=useCurrentFrame();
  return <AbsoluteFill style={{overflow:'hidden'}}>{Array.from({length:n}).map((_,i)=>{
    const x=rnd(i)*1080, sp=28+rnd(i+99)*30, y=((rnd(i+7)*1920 + f*sp)%2100)-100;
    return <div key={i} style={{position:'absolute',left:x,top:y,width:2,height:46+rnd(i+3)*50,background:'linear-gradient(transparent,rgba(190,220,255,.8))',opacity:op,transform:'rotate(8deg)'}}/>;
  })}</AbsoluteFill>;
};
const Grain:React.FC=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{opacity:.14,mixBlendMode:'overlay',backgroundImage:`repeating-conic-gradient(#fff 0 .0001%,#000 .0002% .0003%)`,backgroundSize:'180px 180px',transform:`translate(${(f%5)*7-14}px,${(f%7)*5-15}px) scale(1.05)`}}/>;};
const Vignette:React.FC=()=><AbsoluteFill style={{background:'radial-gradient(ellipse at center,transparent 52%,rgba(0,0,0,.78) 100%)'}}/>;
const Small:React.FC<{children:React.ReactNode;style?:React.CSSProperties}> = ({children,style})=>
  <div style={{fontFamily:'SpaceMono',fontSize:30,letterSpacing:6,color:PAPER,...style}}>{children}</div>;

// word-by-word kinetic reveal
const Kinetic:React.FC<{words:{t:string;c?:string;s?:number}[];start?:number;gap?:number;align?:string}> = ({words,start=0,gap=14,align='left'})=>{
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  return <div style={{textAlign:align as any}}>{words.map((w,i)=>{
    const lf=f-start-i*gap;
    const sp=spring({frame:lf,fps,config:{damping:14,mass:.7,stiffness:180}});
    const y=interpolate(sp,[0,1],[160,0]);
    return <div key={i} style={{overflow:'hidden',lineHeight:.92}}>
      <div style={{fontFamily:'Anton',fontSize:w.s||250,color:w.c||PAPER,letterSpacing:2,transform:`translateY(${y}px) rotate(${(1-sp)*-2}deg)`,opacity:lf<0?0:1,textShadow:w.c?`0 0 34px ${w.c}66`:'none'}}>{w.t}</div>
    </div>;})}</div>;
};
const Typewriter:React.FC<{text:string;start?:number;cps?:number;size?:number;color?:string}> = ({text,start=0,cps=22,size=54,color=PAPER})=>{
  const f=useCurrentFrame(); const n=Math.max(0,Math.floor((f-start)/30*cps));
  const shown=text.slice(0,n);
  return <div style={{fontFamily:'SpecialElite',fontSize:size,color,lineHeight:1.35,whiteSpace:'pre-wrap'}}>{shown}<span style={{opacity:Math.floor(f/8)%2?1:0,color:RED}}>▌</span></div>;
};
const Flicker:React.FC<{children:React.ReactNode;color:string;size:number}> = ({children,color,size})=>{
  const f=useCurrentFrame(); const on = !(f%47>40||f%89>85);
  return <div style={{fontFamily:'Anton',fontSize:size,color,opacity:on?1:.25,textShadow:on?`0 0 18px ${color},0 0 60px ${color}88`:'none',letterSpacing:4}}>{children}</div>;
};

const Scene1:React.FC=()=>{ // manuscript typewriter
  const f=useCurrentFrame();
  const zoom=interpolate(f,[0,120],[1.06,1],clamp); // typewriter (18cps) ends f98, scene 170f => 2.4s read hold
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 38%,#1a2126,${INK} 72%)`,padding:90,transform:`scale(${zoom})`}}>
    <Small style={{color:RED}}>DP// DARK PLACE PRESS — DP-665</Small>
    <div style={{marginTop:300}}><Typewriter start={8} cps={18} size={62} text={'The story edits\nthe street.\n\nLight is how\nyou read it.'}/></div>
    <div style={{position:'absolute',bottom:150,left:90}}><Small style={{color:FOG}}>MANUSCRIPT PAGE 665 — FOUND, NOT WRITTEN</Small></div>
    <Rain op={.22}/><Vignette/>
  </AbsoluteFill>;
};
const Scene2:React.FC=()=>{ // kinetic title neon
  const f=useCurrentFrame();
  const shake=f>52&&f<58?6:0;
  return <AbsoluteFill style={{background:INK,padding:80,transform:`translateX(${shake}px)`}}>
    <div style={{position:'absolute',inset:0,background:`linear-gradient(180deg,rgba(255,42,30,.16),transparent 45%,rgba(25,230,140,.14))`}}/>
    <Small>DESIGN SYSTEM STUDY — 02</Small>
    <div style={{marginTop:210}}><Kinetic gap={16} words={[{t:'ALAN',s:330},{t:'WAKE',c:RED,s:330},{t:'II',c:GREEN,s:330}]}/></div>
    <div style={{marginTop:60,opacity:interpolate(f,[58,72],[0,1],clamp)}}><Flicker color={GREEN} size={64}>NOIR YORK CITY</Flicker></div>
    <Rain n={130} op={.4}/><Vignette/>
  </AbsoluteFill>;
};
const Swatch:React.FC<{c:string;name:string;hex:string;i:number}> = ({c,name,hex,i})=>{
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const sp=spring({frame:f-22-i*9,fps,config:{damping:16,stiffness:160}});
  return <div style={{flex:1,transform:`translateY(${(1-sp)*260}px)`,opacity:sp}}>
    <div style={{height:340,background:c}}/>
    <div style={{fontFamily:'Oswald',fontSize:34,color:PAPER,marginTop:16,letterSpacing:2}}>{name}</div>
    <Small style={{fontSize:24,color:FOG}}>{hex}</Small>
  </div>;
};
const Scene3:React.FC=()=>{ // two realities + palette
  const f=useCurrentFrame();
  const split=interpolate(f,[0,34],[0,50],{...clamp,easing:Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{background:INK,padding:80}}>
    <div style={{position:'absolute',top:0,left:0,bottom:0,width:`${split}%`,background:`linear-gradient(180deg,#5d6a6e,#2c383d)`}}/>
    <div style={{position:'absolute',top:0,right:0,bottom:0,width:`${split}%`,background:`linear-gradient(180deg,#160b10,#071410)`}}/>
    <div style={{position:'relative',display:'flex',justifyContent:'space-between',marginTop:120}}>
      <div><div style={{fontFamily:'Anton',fontSize:92,color:PAPER,lineHeight:.95}}>BRIGHT<br/>FALLS</div><Small style={{color:'#cfd8da',marginTop:18}}>FOG · LAKE BLUE<br/>SUNSET AMBER</Small></div>
      <div style={{textAlign:'right'}}><div style={{fontFamily:'Anton',fontSize:92,color:RED,lineHeight:.95,textShadow:`0 0 30px ${RED}77`}}>DARK<br/>PLACE</div><Small style={{color:GREEN,marginTop:18}}>NEON RED · GREEN<br/>WET ASPHALT</Small></div>
    </div>
    <div style={{position:'relative',marginTop:190}}><Kinetic gap={10} words={[{t:'TWO REALITIES.',s:104},{t:'TWO PALETTES.',c:AMBER,s:104}]}/></div>
    <div style={{position:'relative',display:'flex',gap:22,marginTop:110}}>
      <Swatch i={0} c={FOG} name="FOG" hex="#9AA5A8"/><Swatch i={1} c={BLUE} name="LAKE" hex="#3A6EA5"/>
      <Swatch i={2} c={AMBER} name="AMBER" hex="#E8A33D"/><Swatch i={3} c={RED} name="NEON" hex="#FF2A1E"/><Swatch i={4} c={GREEN} name="SIGNAL" hex="#19E68C"/>
    </div>
    <Vignette/>
  </AbsoluteFill>;
};
const Card:React.FC<{x:number;y:number;r:number;title:string;body:string;i:number}> = ({x,y,r,title,body,i})=>{
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const sp=spring({frame:f-10-i*11,fps,config:{damping:13,stiffness:150}});
  return <div style={{position:'absolute',left:x,top:y,width:400,padding:'34px 36px',background:PAPER,color:'#141414',transform:`rotate(${r}deg) scale(${sp})`,opacity:sp,boxShadow:'0 24px 60px rgba(0,0,0,.6)'}}>
    <div style={{width:26,height:26,borderRadius:13,background:RED,margin:'-48px auto 14px',boxShadow:'0 4px 8px rgba(0,0,0,.5)'}}/>
    <div style={{fontFamily:'Anton',fontSize:52,letterSpacing:1}}>{title}</div>
    <div style={{fontFamily:'SpecialElite',fontSize:32,lineHeight:1.3,marginTop:10}}>{body}</div>
  </div>;
};
const Scene4:React.FC=()=>{ // case board
  const f=useCurrentFrame();
  const draw=interpolate(f,[28,80],[0,1],clamp); // string done f80, scene 165f => 2.83s read hold
  return <AbsoluteFill style={{background:'linear-gradient(160deg,#241a12,#120d09)',padding:80}}>
    <Small style={{color:AMBER}}>DIEGETIC MENU — NO PAUSE SCREEN</Small>
    <div style={{marginTop:60}}><Kinetic gap={12} words={[{t:'MIND PLACE',s:150},{t:"WRITER'S ROOM",c:RED,s:118}]}/></div>
    <svg width="920" height="820" style={{position:'absolute',left:80,top:700}}>
      <path d="M210 190 L660 330 L300 620" fill="none" stroke={RED} strokeWidth="5" strokeDasharray="1400" strokeDashoffset={1400*(1-draw)}/>
    </svg>
    <Card i={0} x={90} y={800} r={-4} title="CASE BOARD" body="Pin the clue. Connect the string."/>
    <Card i={1} x={540} y={950} r={3} title="PLOT BOARD" body="Move the scene. Move the street."/>
    <Card i={2} x={210} y={1260} r={-2} title="PROFILE" body="Ask the dark who they are."/>
    <Vignette/>
  </AbsoluteFill>;
};
const Scene5:React.FC=()=>{ // flashlight sweep
  const f=useCurrentFrame();
  const cx=interpolate(f,[0,72,220],[-15,74,68],{...clamp,easing:Easing.inOut(Easing.quad)}); // sweep settles on text by f72, stays lit
  return <AbsoluteFill style={{background:'#030405',padding:80}}>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(circle 560px at ${cx}% 46%,rgba(255,240,200,.34),rgba(255,240,200,.07) 45%,transparent 70%)`}}/>
    <div style={{marginTop:430}}><Kinetic gap={14} words={[{t:'LIGHT IS',s:190},{t:'THE',c:AMBER,s:190},{t:'INTERFACE.',s:150}]}/></div>
    <div style={{marginTop:80,opacity:interpolate(f,[38,52],[0,1],clamp)}}>
      <Typewriter start={40} cps={20} size={44} color={FOG} text={'Burn the darkness off.\nThen read what remains.'}/>
    </div>
    <Rain n={70} op={.28}/><Vignette/>
  </AbsoluteFill>;
};
const Scene6:React.FC=()=>{ // end card type system
  const f=useCurrentFrame();
  const lines=[['ANTON','DISPLAY — HEAVY CONDENSED CAPS'],['OSWALD','UI — CONDENSED GROTESQUE'],['Special Elite','MANUSCRIPT — TYPEWRITER']];
  return <AbsoluteFill style={{background:INK,padding:80}}>
    <div style={{marginTop:90}}><Flicker color={RED} size={150}>DP//</Flicker></div>
    <div style={{marginTop:30}}><Kinetic gap={12} words={[{t:'DARK PLACE',s:168},{t:'PRESS',c:GREEN,s:168}]}/></div>
    <Small style={{marginTop:36,color:FOG}}>DP-665 · DESIGN SYSTEM PORTFOLIO</Small>
    <div style={{marginTop:120}}>{lines.map(([a,b],i)=>{
      const o=interpolate(f,[30+i*14,44+i*14],[0,1],clamp);
      const x=interpolate(f,[30+i*14,48+i*14],[-70,0],clamp);
      return <div key={a} style={{opacity:o,transform:`translateX(${x}px)`,borderTop:`2px solid ${PAPER}33`,padding:'30px 0'}}>
        <span style={{fontFamily:a==='Special Elite'?'SpecialElite':'Anton',fontSize:76,color:PAPER}}>{a}</span>
        <Small style={{fontSize:25,color:FOG,marginTop:6}}>{b}</Small></div>;})}
    </div>
    <div style={{position:'absolute',bottom:110,left:80,right:80}}>
      <Typewriter start={56} cps={22} size={40} text={'It\'s not a loop. It\'s a spiral.'}/>
      <Small style={{fontSize:21,color:'#6d777c',marginTop:26,letterSpacing:2}}>ORIGINAL CONCEPT STUDY · NOT OFFICIAL ART · MUSIC: NCS (CREDIT IN CAPTION)</Small>
    </div>
    <Rain op={.18}/><Vignette/>
  </AbsoluteFill>;
};

export const Reel:React.FC=()=>{
  const [handle]=useState(()=>delayRender('fonts'));
  useEffect(()=>{
    const faces=[['Anton','Anton.ttf'],['Oswald','Oswald.ttf'],['SpecialElite','SpecialElite.ttf'],['SpaceMono','SpaceMono.ttf']]
      .map(([n,u])=>new FontFace(n,`url(${staticFile(u)})`));
    Promise.all(faces.map(f=>f.load().then(l=>document.fonts.add(l)))).then(()=>continueRender(handle)).catch(()=>continueRender(handle));
  },[handle]);
  return <AbsoluteFill style={{background:INK}}>
    <Audio src={staticFile('reel-audio.mp3')}/>
    {/* READ-TIME audit (30fps): hold after final text block fully revealed >= max(1.5s, words/2.5).
        Earlier blocks are readable while later ones reveal; hold is sized on the last-reading unit.
        S1 typewriter done f98/170 hold 72f=2.40s (last sentence 6w/2.5=2.4)
        S2 flicker in f72/135 hold 63f=2.10s (NOIR YORK CITY 3w -> 1.5 min)
        S3 last swatch settled ~f90/165 hold 75f=2.50s (5 swatch labels -> 2.0)
        S4 string done f80/165 hold 85f=2.83s (last card 7w/2.5=2.8)
        S5 typewriter done f109/220 hold 111f=3.70s (9w/2.5=3.6, >=2.5 required)
        S6 typewriter done f99/185 hold 86f=2.87s (7w/2.5=2.8)
        Total 1040f = 34.67s */}
    <Sequence from={0} durationInFrames={170}><Scene1/></Sequence>
    <Sequence from={170} durationInFrames={135}><Scene2/></Sequence>
    <Sequence from={305} durationInFrames={165}><Scene3/></Sequence>
    <Sequence from={470} durationInFrames={165}><Scene4/></Sequence>
    <Sequence from={635} durationInFrames={220}><Scene5/></Sequence>
    <Sequence from={855} durationInFrames={185}><Scene6/></Sequence>
    <Grain/>
  </AbsoluteFill>;
};
