const $=q=>document.querySelector(q);
const all=q=>Array.from(document.querySelectorAll(q));
const mobile=matchMedia('(max-width:760px)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const email='bhavyasavaliya61@gmail.com';
const resume=$('.pdf').getAttribute('href');
const linkedin=$('.social').href;
// Route, wheel label, title, metric, count, 3D geometry.
const pages=[
  ['whoami','whoami','Bhavya Savaliya','projects',2,5],
  ['wifi-lab','wifi-lab','Wi-Fi Deauth & Evil Twin','views',2,2],
  ['hash-auditor','hash-auditor','Hash Auditor','views',2,3],
  ['projects','projects/','Project directory','tools',2,1],
  ['labs','labs/','Lab environment','platforms',3,4],
  ['education','education/','Education','programs',2,3],
  ['work','work/','Experience','internships',1,5],
  ['recognition','hall-of-fame/','Responsible disclosure','credits',6,1],
  ['blog','blog/','Field notes','entries',notes.length,0],
  ['resume','resume/','Curriculum vitae','pages',2,3],
  ['research','research/','Research interests','topics',3,5],
  ['contact','contact/','Get in touch','links',2,2],
  ['certifications','certs/','Certifications','completed',1,1],
  ['stack','stack/','Technical skills','groups',4,4],
  ['themes','themes/','Color themes','palettes',themes.length,0]
];
let theme=0,index=0,article=-1,shot=0,studio;
const currentPage=()=>pages[index][0];
const isProject=()=>['wifi-lab','hash-auditor'].includes(currentPage());
const prompt=(cmd,path=pages[index][0])=>'<div class="identity"><span>bhavya</span>@lab <b>~/'+path+'</b></div><div class="cmd">'+cmd+'</div>';
const block=(cmd,html)=>'<div class="cmd-block">'+prompt(cmd)+html+'</div>';
const stats=(label,value)=>'<div class="stats">'+label+' <b>'+value+'</b></div>';
const link=(href,text)=>'<a href="'+href+'">'+text+'</a>';
const external=(href,text)=>'<a class="external" target="_blank" rel="noopener" href="'+href+'">'+text+'</a>';
const row=(key,value)=>'<div class="row"><span>'+key+'</span><span>'+value+'</span></div>';
const links=(...items)=>'<div class="actions">'+items.join('')+'</div>';
const list=items=>'<ul class="entries">'+items.map(([tag,url,title,summary])=>'<li class="entry"><small>'+tag+'</small><div>'+link(url,title)+'<span>'+summary+'</span></div></li>').join('')+'</ul>';
const figure=label=>'<figure><canvas tabindex="0" id="landscape" aria-label="Interactive 3D surface. Drag or use the arrow keys to rotate."></canvas><figcaption><span>'+label+'</span><span>drag to rotate</span></figcaption></figure>';
function projectShot(wifi){
  const src=wifi?'wireless':'hash';
  return '<figure class="shot"><img src="../assets/'+src+'.svg" alt="'+(wifi?'An antenna above a forest':'A lock surrounded by hexadecimal digits')+'"><figcaption>01 / '+(wifi?'ESP8266 · Wi-Fi simulation':'Hash Auditor · OpenSSL')+'</figcaption></figure>';
}
function paletteCard([name,bg,ink,hot,gold,blue,green,purple],i){
  const colors=[green,gold,blue,ink,hot,purple];
  const lines=colors.map((c,j)=>'<i style="background:'+c+';width:'+([48,68,38,78,24,63][j])+'%"></i>').join('');
  const strip=colors.map((c,j)=>c+' '+j/6*100+'% '+(j+1)/6*100+'%').join(',');
  return '<button data-theme="'+i+'" aria-pressed="'+(theme===i)+'"><span class="sample" style="background:'+bg+';color:'+hot+'">'+lines+'</span>'+name+'<span class="strip" style="background:linear-gradient(to right,'+strip+')"></span></button>';
}
function page(){
  const id=pages[index][0];
  if(article>=0){
    const n=notes[article];
    return block('cat '+n.id+'.md','<div class="article-text"><h1>'+n.title+'</h1>'+n.body.map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')+'</div>')+links(link('../blog/'+n.id+'/index.html','Full article'),link('#blog','← All notes'),link('#'+n.related,'Related work ↗'),link('#blog/'+notes[(article+1)%notes.length].id,'Next →'));
  }
  switch(id){
    case 'blog':
      return block('fetch blog/',stats('entries','04')+'<p class="blurb">Notes on wireless security, custom tools and responsible disclosure.</p>')+
        block('ls blog/',list(notes.map(n=>[n.tag,'../blog/'+n.id+'/index.html',n.title,n.summary])));
    case 'whoami':
      return figure('Surat · Gujarat · India')+block('whoami','<p>I’m <strong>Bhavya Savaliya</strong>, a computer engineering student in Surat, India. I build security tools, hunt bugs and report vulnerabilities responsibly.</p><p class="blurb">My interests span web applications, wireless networks, Active Directory and open-source intelligence.</p>')+links(link('#projects','Projects'),link('#blog','Field notes'),link('#contact','Get in touch'));
    case 'projects':
      return block('ls projects/',list([
        ['ESP8266','#wifi-lab','Wi-Fi Deauth & Evil Twin','A wireless security simulator with a browser interface for reviewing network activity.'],
        ['CLI','#hash-auditor','Hash Auditor','A command-line utility with salt handling and automatic algorithm detection.']
      ]))+links(link('#blog','Read field notes →'));
    case 'wifi-lab':
    case 'hash-auditor':{
      const wifi=id==='wifi-lab';
      const content=wifi?['A simulator for studying Wi-Fi deauthentication and look-alike access points in a test environment.','The browser interface brings network selection and the activity log together. It separates connection events from questions of network identity.']:['A command-line tool I built to generate and audit password hashes. It handles salts and supports the algorithms available in the local OpenSSL installation.','Automatic detection helps narrow down a hash format. Length alone can leave more than one candidate, so context still matters.'];
      return block('fetch '+id,'<h1>'+pages[index][2]+'</h1><p>'+content[shot]+'</p>')+
        (shot?figure(wifi?'RF signal · illustration':'Digest distribution · illustration'):projectShot(wifi))+
        '<div class="shots"><button id="left" aria-label="Previous view">←</button>'+(shot+1)+' / 2<button id="right" aria-label="Next view">→</button>'+link('#blog/'+(wifi?'wireless':'hashes'),'Read project notes')+'</div>';
    }
    case 'education':
      return block('cat education.md',row('2024 – 2027','Bachelor of Computer Engineering<br>Shree Swami Atamanand Saraswati Institute of Technology')+row('2021 – 2024','Diploma in Information Technology<br>Tapi Diploma Engineering College'))+links(link('#certifications','Certifications →'));
    case 'labs':
      return block('ls lab/',row('Virtualization','VMware · VirtualBox')+row('Systems','Kali Linux · Windows')+row('Hardware','ESP8266'))+block('ls lab/notes/',list([['wireless','#blog/wireless','Network identity','Notes from my Wi-Fi simulator.'],['tooling','#blog/interfaces','Choosing an interface','A browser for a live system and a shell for discrete inputs.']]));
    case 'research':
      return block('cat interests.md','<p class="blurb">I want to pursue a master’s in cybersecurity. These are the questions behind my current projects.</p>'+list([['wireless','#blog/wireless','What identifies a network?','How can a user distinguish a familiar name from a trusted access point?'],['tooling','#blog/hashes','How certain is a format match?','What information is lost when a tool receives only a digest?'],['disclosure','#blog/reporting','What makes a useful report?','How can I describe impact without overstating the evidence?']]));
    case 'certifications':
      return block('ls certificates/',row('Apr 2025','Certified Cybersecurity Practitioner (CCP)')+row('In progress','Certified VAPT Practitioner (CVP)'))+links(link('#education','Education'),link('#resume','Résumé →'));
    case 'work':
      return block('fetch work/',stats('internships','01'))+block('git log --oneline',row('Jul – Aug 2026','Intern, Kryptech Cyber Solutions · Surat, Gujarat'))+links(link('#education','Education'),link('#recognition','Disclosure credits'),link('#resume','Résumé'));
    case 'resume':
      return block('open resume.pdf','<h1>Bhavya Savaliya</h1><p>Computer engineering · Surat, India</p>'+links(external(resume,'View résumé'),'<a href="'+resume+'" download>Download PDF ↓</a>'))+block('ls resume/',list([['01','#work','Experience','Kryptech Cyber Solutions'],['02','#education','Education','Computer engineering and information technology'],['03','#certifications','Certifications','CCP and CVP status']]));
    case 'recognition':
      return block('ls acknowledgments/','<p class="blurb">Six organizations acknowledged my security reports.</p>'+$('#honors').innerHTML)+links(link('#blog/reporting','Notes on disclosure →'));
    case 'contact':
      return block('cat contact.md','<h1>Get in touch</h1><p>Want to discuss security research or a project? You can reach me here.</p>'+row('Email',link('mailto:'+email,email))+row('LinkedIn',external(linkedin,'Bhavya Savaliya'))+row('Location','Surat, Gujarat · India'))+links('<button class="text-link" id="copy">Copy email</button>');
    case 'stack':
      return block('stack --summary', [['Pentesting',6],['Research',5],['Scripting',2],['Platforms',5]].map(([name,count])=>'<div class="barline"><span>'+name+'</span><strong>'+'█'.repeat(count*2)+'<i>'+'░'.repeat(12-count*2)+'</i></strong>'+count+'</div>').join(''))+block('stack --tools',row('Pentesting','Burp Suite, Nmap, Metasploit, Nessus, Gobuster, John the Ripper')+row('Research','OSINT, Active Directory, web testing, TCP/IP, Wireshark, wireless security')+row('Scripting','Python, Bash')+row('Platforms','Kali Linux, Windows, GitHub, VMware, VirtualBox'))+links(link('#projects','See projects →'));
    case 'themes':
      return block('theme --list','<p class="blurb">Choose a palette or type <strong>:theme ember</strong>.</p><div class="swatches">'+themes.map(paletteCard).join('')+'</div>');
  }
}
function applyTheme(i){
  theme=i;
  setColors(i);
  all('[data-theme]').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
  studio?.colors();
  all('#cards canvas').forEach(preview);
}
function preview(canvas,number){
  const id=pages[number][0];
  const i=['whoami','projects','wifi-lab','hash-auditor','work','blog','resume','recognition','contact','stack','themes','education','research','labs','certifications'].indexOf(id);
  const c=canvas.getContext('2d');
  const [,bg,ink,hot,gold,blue,green,purple]=themes[theme];
  canvas.width=320;canvas.height=152;c.scale(2,2);
  c.lineWidth=.85;c.strokeStyle=ink;c.fillStyle=ink;
  const line=(x,y,a,b)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()};
  const ring=(x,y,a,b=a)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.stroke()};
  const rect=(x,y,w,h)=>c.strokeRect(x,y,w,h);
  if(i===0){c.lineWidth=7;line(54,19,76,39);line(76,39,54,59);line(81,59,106,59)}
  else if(i===1){
    c.strokeStyle=gold;rect(15,13,36,16);line(33,29,33,59);line(33,40,62,40);line(33,59,62,59);
    rect(62,33,74,13);rect(62,52,54,13);
  }else if(i===2){
    rect(18,16,45,45);rect(25,23,31,31);
    for(let j=0;j<6;j++){line(22+j*7,11,22+j*7,16);line(22+j*7,61,22+j*7,66)}
    c.strokeStyle=hot;for(let j=0;j<4;j++){c.beginPath();c.arc(63,38,12+j*9,-.67,.67);c.stroke()}
    c.strokeStyle=ink;rect(115,19,27,39);line(123,53,134,53);
  }else if(i===3){
    rect(24,10,112,58);c.font='9px Plex, monospace';
    ['a09f 12cc d8a1','2fea d71a 229d','5f4e 36b0 73aa','84c2 d839 1ffa'].forEach((s,j)=>{c.fillStyle=j===1?hot:ink;c.fillText(s,36,25+j*12)});
  }else if(i===7){
    for(let j=0;j<4;j++)ring(80,39,33-j*9,32);
    ring(80,39,33,12);c.fillStyle=gold;for(let j=0;j<6;j++)c.fillRect(56+(j*29)%44,23+j*6,4,4);
  }else if(i===8){
    rect(34,14,92,50);line(34,14,80,46);line(80,46,126,14);line(34,64,68,38);line(126,64,92,38);
  }else if(i===9){
    const glyphs=['>_','Py','⌘','◇','{ }','IP','••','⊞'];
    c.font='bold 15px monospace';glyphs.forEach((s,j)=>{c.fillStyle=[ink,blue,gold,hot][j%4];c.fillText(s,16+35*(j%4),32+27*Math.floor(j/4))});
  }else if(i===13){
    rect(16,14,58,45);c.strokeStyle=hot;line(26,22,26,51);line(26,51,65,51);
    for(let j=0;j<5;j++)line(29,24+j*5,42+j*4,24+j*5);
    c.strokeStyle=gold;line(102,61,102,13);line(102,13,132,21);line(132,21,102,32);
  }else if(i===14){
    for(const x of [48,108]){c.strokeStyle=gold;ring(x,30,18);ring(x,30,14);line(x-8,47,x-11,64);line(x+8,47,x+11,64);line(x-11,64,x,56);line(x+11,64,x,56)}
  }else if(i===10){
    themes.forEach((v,j)=>{c.fillStyle=v[1];c.fillRect(20*j,0,20,60);c.fillStyle=v[2];c.fillRect(6+20*j,31,8,2);c.fillStyle=v[3];c.fillRect(20*j,60,20,16)});
  }else{
    for(let j=0;j<7;j++){
      c.fillStyle=j===0&&i===5?hot:ink;
      c.globalAlpha=j===0?1:.8-j*.06;
      c.fillRect(11,12+j*8.6,Math.max(34,130-j*10-((i+2)*j%3)*17),j===0?3:2.1);
    }
  }
}
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
const tick=()=>{$('#local time').textContent=clock.format(new Date())};
tick();
setInterval(tick,1000);
buildKeyboard(virtualKey);
const cards=pages.map(([id,label])=>{
  const a=document.createElement('a');
  a.draggable=false;
  a.href='#'+id;
  a.innerHTML='<canvas aria-hidden="true"></canvas><span>'+label+'</span>';
  $('#cards').append(a);return a;
});
const viewer=$('#viewer'),sculpture=$('#sculpture');
$('#expand').onclick=()=>{
  viewer.append(sculpture);
  viewer.showModal();
  studio.resize();
  $('#sculpture canvas').focus();
};
$('#close-view').onclick=()=>viewer.close();
viewer.onclose=()=>{
  $('aside').append(sculpture);
  studio.resize();
  $('#expand').focus({preventScroll:true});
};
try{theme=Math.max(0,themes.findIndex(p=>p[0]===localStorage.getItem('bhavya.palette')))}catch{}
const initialPalette=new URLSearchParams(location.search).get('palette');
if(initialPalette!==null && themes[Number(initialPalette)]){
  theme=Number(initialPalette);
  history.replaceState(null,'',location.pathname+location.hash);
}
applyTheme(theme);
studio=makeStudio();

const n=pages.length, menu=$('#mobile-path'),shell=$('.shell'),input=$('input');
let drag=null,suppress=false,step=82;
function place(instant=false,shift=0){
  if(mobile.matches){
    gsap.killTweensOf(cards);
    gsap.set(cards,{clearProps:'all'});return;
  }
  const h=cards[0].offsetHeight;
  step=h*.84;
  const center=Math.floor(n/2);
  cards.forEach((a,i)=>{
    const p=(i-index+n+center)%n-center+shift,d=Math.abs(p);
    const scale=d<1?1-d*.33:Math.max(.48,.67-.013*(d-1));
    const target={
      x:Math.min(1,d)*26+d*d*7,
      y:p*step*.912+Math.sign(p)*Math.min(1,d)*h*.18,
      yPercent:-50,z:-d*4,rotation:-p*5.1,rotationY:Math.min(d*3,13),
      scale,opacity:Math.max(.26,1-d*.155),zIndex:25-Math.round(d*3)
    };
    const wrap=Math.abs(gsap.getProperty(a,'y')-target.y)>step*5;
    if(instant||reduced.matches||wrap){gsap.killTweensOf(a);gsap.set(a,target)}
    else gsap.to(a,{...target,duration:.46,ease:'power3.out',overwrite:true});
  });
}
function changeMenu(open){menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>changeMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('nav'))changeMenu(false)});
let printAnimation;
function render(first=false,keep=false){
  printAnimation?.progress(1);
  const [path,label,title,metric,count,model]=pages[index];
  changeMenu(false);
  $('#mobile-path strong').textContent=label;
  document.title=(article>=0?notes[article].title:title)+' — Bhavya Savaliya';
  $('.path span').textContent=label+' — '+title;
  $('#output').innerHTML=page();
  $('#log').replaceChildren();
  $('#cwd').textContent='~/'+path;
  $('#count-type').textContent=article>=0?'note':metric;
  $('#count').textContent=article>=0?article+1:count;
  cards.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  place(first);
  clearInput();
  studio.setSubject(model);
  studio.surface(path==='wifi-lab'?'radio':path==='hash-auditor'?'hash':'peaks');
  if(!first && !reduced.matches){
    const timeline=printAnimation=gsap.timeline({defaults:{ease:'power2.out',overwrite:'auto'}});
    const cmd=$('.cmd');
    const text=cmd.textContent;
    const type={n:0};
    cmd.textContent='';
    timeline.to(type,{n:text.length,duration:.31,ease:'none',onUpdate(){
      const n=Math.floor(type.n);
      if(cmd.textContent.length!==n){
        cmd.textContent=text.slice(0,n);
        light(text[n-1]||'');
      }
    }},0);
    timeline.from('#output>.cmd-block,figure,.entry,.honors li,.row,.actions,form',{opacity:0,y:5,duration:.23,stagger:.037,clearProps:'opacity,transform'},0)
      .fromTo('#sculpture',{scale:.92,opacity:.4},{scale:1,opacity:1,duration:.42},0);
  }
  if(!keep){
    shell.scrollTop=0;
    if(mobile.matches)window.scrollTo(0,0);
  }
  if($('#copy'))$('#copy').onclick=async e=>{
    const btn=e.currentTarget;
    try{await navigator.clipboard.writeText(email);btn.textContent='Copied'}
    catch{const r=document.createRange();r.selectNodeContents($('[href^="mailto"]'));getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='Email selected'}
  };
  if($('#left'))$('#left').onclick=$('#right').onclick=()=>changeShot(1);
  all('[data-theme]').forEach((b,i)=>b.onclick=()=>applyTheme(i));
}
function route(first=false){
  const [inputPath,slug]=location.hash.slice(1).split('/');
  const aliases={about:'whoami',more:'projects',certs:'certifications','hall-of-fame':'recognition'};
  const path=aliases[inputPath]||inputPath;
  const prev=index;
  index=pages.findIndex(p=>p[0]===path);
  if(index<0)index=0;
  article=currentPage()==='blog'?notes.findIndex(n=>n.id===slug):-1;
  shot=0;
  if(!first)studio.wheelPulse(Math.sign(index-prev));
  render(first);
}
function go(path,replace=false){
  if(location.hash!=='#'+path)history[replace?'replaceState':'pushState'](null,'','#'+path);
  route();
}
function move(d){go(pages[(index+d+n*20)%n][0])}
function changeShot(d){
  if(isProject()){shot=1-shot;render(false,true)}
  else if(currentPage()==='blog')go('blog/'+notes[article<0?(d>0?0:notes.length-1):(article+d+notes.length)%notes.length].id);
  else move(d);
}
function openCurrent(){
  if(article>=0){go('blog');return}
  if(currentPage()==='themes'){applyTheme((theme+1)%themes.length);return}
  if(isProject()){changeShot(1);return}
  const link=$('#output a');if(link)link.click();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();
  if(suppress)return;
  if(a.matches('[aria-current]')&&!mobile.matches)openCurrent();
  else go(a.hash.slice(1));
});
$('#palette').onclick=()=>go('themes');
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
window.addEventListener('popstate',()=>route());
window.addEventListener('resize',()=>place(true));
const wheel=$('#wheel');
wheel.onpointerdown=e=>{
  if(e.button!==0||mobile.matches)return;
  e.preventDefault();
  drag={y:e.clientY,delta:0};suppress=false;
};
wheel.onpointermove=e=>{
  if(!drag)return;
  drag.delta=e.clientY-drag.y;
  if(Math.abs(drag.delta)>4){
    suppress=true;wheel.setPointerCapture(e.pointerId);
    place(true,Math.max(-2,Math.min(2,drag.delta/step)));
  }
};
window.addEventListener('pointerup',()=>{
  if(!drag)return;
  const turns=Math.round(drag.delta/step);
  if(turns)move(-turns);else if(suppress)place();
  drag=null;setTimeout(()=>suppress=false,30);
});
window.addEventListener('pointercancel',()=>{drag=null;suppress=false;place()});
let wheelSum=0,lastTime=-1000,lastEvent=-1000;
window.addEventListener('wheel',e=>{
  if(viewer.open||mobile.matches||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  if(shell.contains(e.target)&&shell.scrollHeight>shell.clientHeight+1){
    if(article>=0||e.deltaY<0&&shell.scrollTop>1||e.deltaY>0&&shell.scrollHeight-shell.scrollTop>shell.clientHeight+2)return;
  }
  e.preventDefault();
  const now=performance.now();
  if(now-lastEvent>150)wheelSum=0;
  lastEvent=now;
  if(now-lastTime<370)return;
  wheelSum+=e.deltaY*(e.deltaMode?20:1);
  if(Math.abs(wheelSum)>=35){move(Math.sign(wheelSum));lastTime=now;wheelSum=0}
},{passive:false});

const past=[];
let cursor=0,shifted=false;
function light(k){
  const b=all('#keys button').find(b=>b.dataset.key===k);
  if(b){b.classList.add('lit');clearTimeout(b.timer);b.timer=setTimeout(()=>b.classList.remove('lit'),215)}
  studio.key(k);
}
function clearInput(){input.value='';$('form').classList.remove('filled');input.blur()}
function edit(text=''){
  input.focus({preventScroll:true});input.value=text;
  input.setSelectionRange(text.length,text.length);
  $('form').classList.toggle('filled',!!text);
  $('form').scrollIntoView({block:'nearest'});
}
function log(text,cmd=false){
  const row=document.createElement(cmd?'b':'div');
  row.textContent=text;$('#log').append(row);
  $('form').scrollIntoView({block:'nearest'});
}
const help='↑ ↓ or j/k   browse sections\n← →          change shot or note\nEnter        open current item\n:theme       choose a palette\n:ls          list directories\n:cd blog     open a directory\n:open 1      read a field note (1–4)\n:clear       clear command history on screen\nEsc          close a note or exit command mode';
function execute(){
  const raw=input.value.trim(),cmd=raw.toLowerCase().replace(/^:\s*/,'').replace(/\/$/,'');
  clearInput();
  if(!cmd){openCurrent();return}
  past.push(raw);cursor=past.length;
  const folder=cmd.replace(/^(cd|open|e|fetch|ls) +/,'').replace(/^~\//,'');
  const dest=pages.find(p=>p[0]===folder||p[1].replace('/','')===folder);
  const note=notes[Number(folder)-1]||notes.find(n=>n.id===folder.replace('.md',''));
  if(dest){go(dest[0]);return}
  if(note){go('blog/'+note.id);return}
  if(cmd==='theme'){go('themes');return}
  if(cmd==='clear'){ $('#log').replaceChildren();return }
  if(cmd==='q'||cmd==='exit'){go(article>=0?'blog':'whoami');return}
  log('❯ '+raw,true);
  if(cmd==='help'||cmd==='?')log(help);
  else if(cmd==='ls')log(pages.map(p=>p[1]).join('   '));
  else if(cmd==='pwd')log('~/'+pages[index][0]);
  else if(cmd.startsWith('theme ')){
    const i=themes.findIndex(p=>p[0].toLowerCase()===cmd.slice(6));
    if(i>=0){applyTheme(i);log(themes[i][0])}
    else log(themes.map(p=>p[0]).join(' · '));
  }else log('Unknown command. Type :help for available commands.');
}
function virtualKey(k){
  light(k);
  if(k==='enter'){if(input.value)execute();else openCurrent()}
  else if(k==='shift')shifted=!shifted;
  else if(k==='escape')clearInput();
  else if(k==='backspace')edit(input.value.slice(0,-1));
  else if(k==='tab')edit(':');
  else{edit(input.value+(shifted&&k===';'?':':k));shifted=false}
}
input.oninput=()=>$('form').classList.toggle('filled',!!input.value);
$('form').onsubmit=e=>{e.preventDefault();execute()};
$('#colon').onclick=()=>edit(':');
$('#help').onclick=()=>{edit(':help');execute()};
document.addEventListener('keydown',e=>{
  if(viewer.open||e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  light(k);
  if(k==='escape'){
    if(menu.getAttribute('aria-expanded')==='true')changeMenu(false);
    else if(e.target===input)clearInput();
    else if(article>=0)go('blog');
    else $('#log').replaceChildren();
    return;
  }
  if(e.target===input){
    if(k==='arrowup'||k==='arrowdown'){
      e.preventDefault();cursor=Math.min(past.length,Math.max(0,cursor+(k==='arrowup'?-1:1)));edit(past[cursor]||'');
    }
    return;
  }
  if(e.repeat)return;
  if(k==='arrowdown'||k==='j'||k==='arrowup'||k==='k'){
    e.preventDefault();move(k==='arrowup'||k==='k'?-1:1);
  }else if(k==='arrowleft'||k==='arrowright'){
    e.preventDefault();changeShot(k==='arrowleft'?-1:1);
  }else if(k==='enter'&&!e.target.closest('a,button')){e.preventDefault();openCurrent()}
  else if(k===':'){e.preventDefault();edit(':')}
  else if(k==='?')$('#help').click();
  else if(k.length===1&&k!==' '){e.preventDefault();edit(e.key)}
});
route(true);
document.fonts.ready.then(()=>{place(true);studio.resize()});
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out',duration:.4}})
    .from('header,footer',{opacity:0},0)
    .from('#wheel',{opacity:0,x:-12},0)
    .from('.shell,.input-view',{opacity:0,y:9,stagger:.09,clearProps:'transform,opacity'},.05);
});

