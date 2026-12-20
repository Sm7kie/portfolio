const $=sel=>document.querySelector(sel);
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const small=matchMedia('(max-width:760px)');
const enter=$('#enter'),menu=$('#menu'),filter=$('#menu input');
const site=location.protocol==='file:'?'site/index.html':'site/';
enter.href=site;
if(location.hash)location.replace(site+location.hash);
let selected=0;
try{selected=Math.max(0,themes.findIndex(t=>t[0]===localStorage.getItem('bhavya.palette')))}catch{}
setColors(selected);
buildKeyboard(k=>{
  if(k==='enter')launch();
  else if(k==='escape')toggle();
  else if(k===';')pick();
  else press(k);
});
const rig=makeStudio(true);
const buttons=new Map(Array.from(document.querySelectorAll('#keys button'),b=>[b.dataset.key,b]));
function press(k){
  const code=k.toLowerCase();
  rig.key(code);
  const btn=buttons.get(code);
  if(btn){clearTimeout(btn.timer);btn.classList.add('lit');btn.timer=setTimeout(()=>btn.classList.remove('lit'),195)}
}

// The opening buffers describe this portfolio and expose the math behind its graphics.
const files=[
  {name:'profile.js',line:15,notes:['// I build security tools.','// I study wireless networks.','// I report what I find.'],lines:[
    'export const profile = {',
    '  name: "Bhavya Savaliya",',
    '  location: "Surat, India",',
    '  field: "Offensive security",',
    '  interests: [',
    '    "Wireless security",',
    '    "Responsible disclosure",',
    '    "Open-source intelligence",',
    '  ],',
    '};',
    '',
    'const projects = new Map();',
    'const notes = [];',
    '',
    '',
    'export function register(project) {',
    '  const { name, tags } = project;',
    '  projects.set(name, project);',
    '  return tags.length;',
    '}',
    '',
    'register({',
    '  name: "Wi-Fi Deauth & Evil Twin",',
    '  tags: ["ESP8266", "wireless"],',
    '});',
    '',
    'register({',
    '  name: "Hash Auditor",',
    '  tags: ["CLI", "OpenSSL"],',
    '});',
    '',
    'export function subjects() {',
    '  const topics = new Set();',
    '  for (const project of projects.values()) {',
    '    project.tags.forEach(t => topics.add(t));',
    '  }',
    '  return Array.from(topics);',
    '}',
    '',
    'export default profile;'
  ]},
  {name:'surface.js',line:12,notes:['// Project the terrain into the editor.','// Follow the highest point.'],lines:[
    'const TAU = Math.PI * 2;',
    'const rows = 42;',
    'const columns = 144;',
    '',
    'function ripple(x, z, time) {',
    '  const r = Math.hypot(x, z);',
    '  const wave = 25 * r - time * 3;',
    '  return Math.cos(wave) * Math.exp(-2 * r);',
    '}',
    '',
    'const grid = [];',
    '',
    'export function trace(time) {',
    '  for (let j = 0; j <= rows; j++) {',
    '    const row = [];',
    '    const z = 2 * j / rows - 1;',
    '    for (let i = 0; i <= columns; i++) {',
    '      const x = 2 * i / columns - 1;',
    '      const y = ripple(x, z, time);',
    '      row.push([x, y, z]);',
    '    }',
    '    grid[j] = row;',
    '  }',
    '  return grid;',
    '}',
    '',
    'function project(x, y, z) {',
    '  const scale = 1 / (4 - z);',
    '  return [x * scale, y * scale];',
    '}',
    '',
    'export function frame(time) {',
    '  const data = trace(time);',
    '  return data.map(row =>',
    '    row.map(v => project(...v))',
    '  );',
    '}'
  ]},
  {name:'journal.js',line:9,notes:['// Make every field note easy to find.'],lines:[
    'export const topics = [',
    '  "wireless",',
    '  "hashes",',
    '  "reporting",',
    '  "interfaces",',
    '];',
    '',
    'const directory = "./blog/";',
    '',
    'function address(id) {',
    '  const slug = encodeURIComponent(id);',
    '  return directory + slug + "/";',
    '}',
    '',
    'function note(id) {',
    '  const a = document.createElement("a");',
    '  a.href = address(id);',
    '  a.textContent = id;',
    '  return a;',
    '}',
    '',
    'export function buildIndex(list) {',
    '  const fragment = new DocumentFragment();',
    '  for (const id of topics) {',
    '    const li = document.createElement("li");',
    '    li.append(note(id));',
    '    fragment.append(li);',
    '  }',
    '  list.replaceChildren(fragment);',
    '}',
    '',
    'export const total = topics.length;'
  ]}
];
function highlight(line){
  const node=document.createDocumentFragment();
  const tokens=line.match(/\/\/.*|"[^"]*"|\b(?:export|function|const|let|return|new|for|of|default)\b|\b\d+\b|\b[A-Za-z_]\w*(?=\()|\b[A-Z]\w*\b|[^]/g)||[];
  for(const part of tokens){
    const type=part.startsWith('//')?'comment':part[0]==='"'?'str':/^\d/.test(part)?'num':/^[A-Z]/.test(part)?'name':/^(?:export|function|const|let|return|new|for|of|default)$/.test(part)?'kw':part.length>1?'fn':'';
    if(!type){node.append(part);continue}
    const span=document.createElement('span');span.className=type;span.textContent=part;node.append(span);
  }
  return node;
}
const views=files.map((file,index)=>{
  const panel=document.createElement('div');
  panel.className='buffer';panel.hidden=index>0;
  panel.innerHTML='<div class="source"><div class="file"></div></div><div class="mode"><b>NORMAL</b><span></span><small>1:1 Top</small></div>';
  const source=panel.firstChild;
  source.firstChild.textContent='// ── bhavya.sh/'+file.name+' ──';
  const lines=file.lines.map(text=>{
    const line=document.createElement('span');line.className='ln';
    line.append(highlight(text));source.append(line);return line;
  });
  const current=lines[file.line-1];current.classList.add('current');
  const mode=panel.lastChild;
  mode.children[1].textContent='~/Projects/bhavya.sh/'+file.name;
  $('#buffers').append(panel);
  return {panel,source,current,mode,file};
});
function update(view,text,insert){
  const {current,mode,file}=view;
  current.textContent=text;
  current.classList.toggle('insert',insert);
  mode.firstChild.textContent=insert?'INSERT':'NORMAL';
  mode.firstChild.classList.toggle('insert',insert);
  mode.lastChild.textContent=file.line+':'+(text.length+1)+' '+Math.round(100*file.line/file.lines.length)+'%';
}
let paused=false,transition=false,active=0;
const timeline=gsap.timeline({repeat:-1,paused:true});
const message=$('#message');
function type(text,write,rate=.065){
  const state={idx:0};
  timeline.fromTo(state,{idx:0},{idx:text.length,duration:rate*text.length,ease:'none',snap:{idx:1},immediateRender:false,onUpdate(){
    write(text.slice(0,state.idx));
    if(state.idx)press(text[state.idx-1]);
  }});
}
function lineEdit(i,j){
  const v=views[i];
  timeline.call(()=>{active=i;message.textContent='-- INSERT --';press('i')});
  const text=v.file.notes[j%v.file.notes.length];
  type(text,s=>update(v,s,true));
  timeline.call(()=>{update(v,text,false);message.textContent='';press('escape')});
  timeline.to({},{duration:1.65});
  timeline.call(()=>{update(v,'',false);message.textContent='1 line undone';press('u')});
}
function split(i){
  const v=views[i];
  type(':vsplit '+v.file.name,t=>message.textContent=t,.052);
  timeline.call(()=>{
    active=i;
    views.forEach((v,n)=>{v.panel.hidden=n!==i&&(n!==0||small.matches)});
    v.panel.style.width=small.matches?'100%':'55%';
    message.textContent='';press('enter');
  });
  timeline.to(views[0].panel,{width:'45%',duration:.46,ease:'power2.inOut'});
  timeline.fromTo(v.panel,{opacity:0},{opacity:1,duration:.35,immediateRender:false},'<');
  lineEdit(i,0);
  timeline.call(()=>{views[0].panel.hidden=false;v.panel.hidden=true;active=0});
  timeline.to(views[0].panel,{width:'100%',duration:.44,ease:'power2.out'});
}
timeline.call(()=>{
  active=0;
  message.classList.add('typing');
  views.forEach((v,i)=>{v.panel.hidden=i!==0;v.panel.style.width='100%';update(v,'',false)});
});
type(':colorscheme '+themes[selected][0].toLowerCase(),s=>message.textContent=s,.072);
timeline.call(()=>{message.classList.remove('typing');press('enter')});
timeline.to({},{duration:.48});
lineEdit(0,0);
timeline.to('#eye',{xPercent:-94,yPercent:14,duration:1.05,ease:'power3.inOut'});
split(1);lineEdit(0,1);
timeline.to('#eye',{xPercent:-158,yPercent:-12,duration:.9,ease:'power2.inOut'});
split(2);lineEdit(0,2);
timeline.to('#eye',{xPercent:0,yPercent:0,duration:1.1});
function playback(){
  timeline.paused(paused||menu.open||transition||document.hidden||reduced.matches);
  $('#motion').textContent=paused?'▶':'Ⅱ';
  $('#motion').title=paused?'Play intro':'Pause intro';
  $('#motion').setAttribute('aria-label',$('#motion').title);
}
function toggle(){paused=!paused;playback()}
$('#motion').onclick=toggle;
if(reduced.matches)update(views[0],files[0].notes[0],false);
playback();
document.addEventListener('visibilitychange',playback);
reduced.addEventListener('change',playback);
document.fonts.ready.then(()=>rig.resize());

let match=[],cursor=0;
function options(){
  const q=filter.value.toLowerCase().trim().replace(/^theme\b\s*/,'');
  match=themes.map((t,i)=>i).filter(i=>themes[i][0].toLowerCase().includes(q));
  cursor=Math.max(0,Math.min(cursor,match.length-1));
  $('#options').replaceChildren();
  match.forEach((i,j)=>{
    const b=document.createElement('button');
    b.classList.toggle('on',j===cursor);
    b.innerHTML=themes[i][0].toLowerCase()+'<i></i><em>'+(i===selected?'✓':'')+'</em>';
    const colors=themes[i].slice(2);
    b.querySelector('i').style.background='linear-gradient(to right,'+colors.map((c,n)=>c+' '+n/6*100+'% '+(n+1)/6*100+'%').join(',')+')';
    b.onclick=()=>choose(i);$('#options').append(b);
  });
  if(!match.length)$('#options').textContent='No matching theme';
  $('#menu small').textContent=(match.length?cursor+1:0)+'/'+match.length;
}
function choose(i){
  if(i===undefined)return;
  selected=i;setColors(i);rig.colors();menu.close();
  enter.focus({preventScroll:true});
  message.textContent=':colorscheme '+themes[i][0].toLowerCase();
}
function pick(){cursor=selected;filter.value='';options();menu.showModal();filter.focus();playback()}
$('#theme').onclick=pick;
menu.onclose=playback;
filter.oninput=()=>{cursor=0;options()};
menu.onclick=e=>{if(e.target===menu&&e.clientY<menu.getBoundingClientRect().top)menu.close()};

function launch(){
  if(transition)return;
  transition=true;playback();
  const destination=site+(location.protocol==='file:'?'?palette='+selected:'');
  if(reduced.matches){location.assign(destination);return}
  const canvas=$('#portal'),ctx=canvas.getContext('2d');
  canvas.hidden=false;
  const w=canvas.width=innerWidth,h=canvas.height=innerHeight;
  const css=getComputedStyle(document.documentElement);
  const ink=css.getPropertyValue('--ink'),bg=css.getPropertyValue('--bg'),gold=css.getPropertyValue('--gold');
  const rays=Array.from({length:850},()=>[Math.random()*Math.PI*2,Math.random(),Math.random()]);
  const glyphs='@#{}<>_01.';
  const view={u:0};
  const warp=gsap.timeline({onComplete:()=>location.assign(destination)});
  warp.to('.launch,#look',{opacity:0,duration:.42},0);
  warp.to(view,{u:1,duration:1.25,ease:'none',onUpdate(){
    const u=view.u,r=Math.hypot(w,h)*.5;
    ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,h/2);
    ctx.font='13px monospace';ctx.lineWidth=.75;
    for(const [a,z,v] of rays){
      const d=r*.072/(1.1-z+u*.16);
      const x=Math.cos(a),y=Math.sin(a);
      ctx.globalAlpha=Math.min(1,u*6)*(.25+v*.75);
      ctx.strokeStyle=ctx.fillStyle=v>.9?gold:ink;
      if(u<.32)ctx.fillText(glyphs[Math.floor(v*glyphs.length)],x*d*2,y*d*2);
      const p=d+u*u*r*(.1+v*1.65);
      ctx.beginPath();ctx.moveTo(x*p,y*p);ctx.lineTo(x*p*(1+u*.78),y*p*(1+u*.78));ctx.stroke();
    }
    ctx.globalAlpha=1;ctx.beginPath();ctx.arc(0,0,r*u**3*1.16,0,Math.PI*2);
    ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle=ink;ctx.stroke();ctx.restore();
  }},0);
}
enter.onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();launch()}};
window.addEventListener('pageshow',e=>{if(e.persisted){transition=false;$('#portal').hidden=true;gsap.set('.launch,#look',{opacity:1});playback()}});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();press(k);
  if(menu.open){
    if(k==='arrowup'||k==='arrowdown'){
      e.preventDefault();cursor=(cursor+(k==='arrowdown'?1:-1)+match.length)%(match.length||1);options();
    }else if(k==='enter'&&e.target===filter){e.preventDefault();choose(match[cursor])}
    return;
  }
  if(k==='enter'&&!e.target.closest('a,button')){e.preventDefault();launch()}
  else if(k===':'||k==='t'){e.preventDefault();pick()}
  else if(k===' '&&!e.target.closest('button')){e.preventDefault();toggle()}
});
$('#buffers').addEventListener('wheel',e=>{
  if(menu.open)return;
  const pane=e.target.closest('.source')||views[active].source;
  pane.scrollTop+=e.deltaY;
},{passive:true});
