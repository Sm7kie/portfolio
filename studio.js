function makeStudio(intro=false){
  const $=s=>document.querySelector(s),mobile=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const fields=new Map(),observer=new ResizeObserver(()=>resize());
  let dirty=true,active=true,palette,keys=[],origin={};
  function field(s){
    const canvas=$(s),f={canvas,c:canvas.getContext('2d')};
    fields.set(canvas,f);observer.observe(canvas);return f;
  }
  const eye=field('#eye canvas'),gaze=field('#look'),hands=field('#hands'),model=!intro&&field('#sculpture canvas'),pet=!intro&&field('#pet'),orbit=!intro&&field('#orbit');
  function resize(){
    const scale=Math.min(2,devicePixelRatio);
    for(const f of fields.values()){
      const {width:w,height:h}=f.canvas.getBoundingClientRect();
      f.w=w;f.h=h;
      if(!w||!h)continue;
      f.canvas.width=Math.round(w*scale);f.canvas.height=Math.round(h*scale);f.c.scale(scale,scale);
    }
    const r=eye.canvas.getBoundingClientRect(),area=hands.canvas.getBoundingClientRect();
    origin={x:r.x+r.width/2,y:r.y+r.height/2};
    keys=Array.from(document.querySelectorAll('#keys button'),btn=>{
      const a=btn.getBoundingClientRect();
      return {x:a.x+a.width/2-area.x,y:a.y+a.height/2-area.y,key:btn.dataset.key};
    });
    dirty=true;
  }
  function colors(){
    const css=getComputedStyle(document.documentElement);
    palette=Object.fromEntries('ink bg hot gold edge muted dim blue green purple'.split(' ').map(k=>[k,css.getPropertyValue('--'+k).trim()]));
    dirty=true;
  }
  function clear(f){f.c.clearRect(0,0,f.w,f.h);return f.c}
  function line(c,x,y,X,Y){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
  function dot(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function corners(c,x,y,w,h,n=6){
    for(const a of [0,1])for(const b of [0,1]){
      const X=x+w*a,Y=y+h*b;
      c.beginPath();c.moveTo(X+(a?-n:n),Y);c.lineTo(X,Y);c.lineTo(X,Y+(b?-n:n));c.stroke();
    }
  }
  function state(s,v){const el=$(s+' output');if(el&&el.textContent!==v)el.textContent=v}
  let tracking=true,ghost=true,worm=false,down=false,lastPointer=-1e4,lastType=-1e4,pressed,px=0,py=0;
  if(!intro){
  $('#eye').onclick=$('#tracking').onclick=()=>{
    tracking=!tracking;$('#eye').setAttribute('aria-pressed',tracking);dirty=true;
  };
  $('#ghost').onclick=()=>{ghost=!ghost;dirty=true};
  $('#worm').onclick=()=>{
    worm=!worm;
    state('#worm',worm?'awake':'asleep');
    dirty=true;
  };
  }
  addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;lastPointer=performance.now();dirty=true},{passive:true});
  addEventListener('pointerdown',()=>{down=true;dirty=true});
  addEventListener('pointerup',()=>{down=false;dirty=true});
  function key(k){pressed=keys.find(p=>p.key===k.toLowerCase());lastType=performance.now();dirty=true}
  const alphabet='bhavya@lab ./network /Python /usr/bin/ bash 0101 { OSINT } security TCP/IP ~ wireless | toolchain ';
  let ax=0,ay=0;
  function drawEye(t,mouse){
    const {w,h}=eye;if(!w)return;
    const c=clear(eye),g=clear(gaze),dx=px-origin.x,dy=py-origin.y;
    const angle=Math.atan2(dy,dx),amt=tracking&&mouse?Math.min(1,Math.hypot(dx,dy)/230):0;
    ax+=(Math.cos(angle)*amt-ax)*(reduced.matches?1:.22);
    ay+=(Math.sin(angle)*amt-ay)*(reduced.matches?1:.22);
    const x=w*(.5+.127*ax),y=h*(.5+.13*ay),R=w*.13;
    c.save();c.translate(0,h/2);c.scale(1,reduced.matches?1:Math.min(1,.035+Math.abs(t%6200-3120)/108));c.translate(0,-h/2);
    const step=w/68;
    c.font='600 '+step*1.6+'px Plex,monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=palette.ink;
    for(let j=-12;j<=12;j++)for(let i=-33;i<=33;i++){
      const X=w/2+i*step,Y=h/2+j*step*1.55,r=Math.hypot(X-x,Y-y)/R;
      const edge=12*Math.cos(i/34*Math.PI/2)-Math.abs(j);
      if(edge<-.2||r<.66)continue;
      c.globalAlpha=Math.min(1,(r<1?.88:.42)+.14*Math.sin(i*15+j*3)+(edge<1?.29:0));
      c.fillText(alphabet[(i+33+(j+12)*21+j*j)%alphabet.length],X,Y);
    }
    c.strokeStyle=palette.ink;c.lineWidth=.8;
    for(let i=0;i<96;i++){
      const a=Math.PI*i/48,X=R*Math.cos(a),Y=R*Math.sin(a);
      c.globalAlpha=.32+.23*Math.cos(i*7);line(c,x+.5*X,y+.5*Y,x+X,y+Y);
    }
    c.globalAlpha=1;c.fillStyle=palette.bg;dot(c,x,y,.54*R);
    c.fillStyle=palette.ink;dot(c,x-R*.23,y-R*.25,.11*R);dot(c,x+.12*R,y-.16*R,.049*R);
    c.strokeStyle=palette.gold;corners(c,x-R*1.1,y-R*1.1,2.2*R,2.2*R);c.restore();
    state('#eye',(x/w).toFixed(3)+' , '+(y/h).toFixed(3));
    state('#tracking',!tracking?'paused':mouse?'tracking':'focused');
    if(!mobile.matches&&tracking&&mouse&&!reduced.matches&&Math.hypot(dx,dy)>100){
      g.save();g.globalAlpha=.43;g.strokeStyle=palette.gold;g.lineWidth=.8;g.setLineDash([4,5]);
      line(g,origin.x+x-w/2+Math.cos(angle)*R,origin.y+y-h/2+Math.sin(angle)*R,px,py);
      g.setLineDash([]);corners(g,px-12,py-9,24,18,4);g.restore();
    }
  }
  // Finger tips follow physical or virtual key events. Intermediate joints
  // bend between the palm and each active key instead of moving as one sprite.
  const tips=[[],[]];
  function drawHands(t,mouse,typing){
    const {w,h}=hands;if(!w||!keys.length)return;
    const c=clear(hands),k=intro?$('#keys').offsetWidth/16:Math.min(w*.46,h*3.2,558)/16;
    const mx=w/2+k*8.9,my=.34*h;
    if(!intro){
    c.save();c.strokeStyle=palette.dim;c.lineWidth=.86;
    c.beginPath();c.roundRect(mx-.62*k,my-.87*k,1.24*k,1.76*k,.62*k);c.stroke();
    line(c,mx-.61*k,my,mx+.61*k,my);line(c,mx,my-.87*k,mx,my);
    c.fillStyle=down?palette.hot:palette.muted;c.fillRect(mx-1,my-.59*k,2,7);
    }
    state('#ghost',!ghost?'off':typing?'typing':mouse?'mouse':'idle');
    if(!ghost){c.restore();return}
    for(let s=0;s<2;s++){
      const sign=s?1:-1,hold=!intro&&s&&mouse&&!typing;
      const home=s?';lkj ':'asdf ';
      const mid=(keys.find(p=>p.key===home[1]).x+keys.find(p=>p.key===home[2]).x)/2;
      const x=hold?mx:mid,y=hold?my+.23*k:.674*h;
      const palm=[x+sign*.33*k,Math.min(h-10,y+k*1.36)];
      const base=[];
      const which=typing&&pressed&&((pressed.x>w/2)===!!s)?pressed.key===' '?4:Math.max(0,Math.min(3,Math.round(4.7-Math.abs(pressed.x-w/2)/k))):-1;
      for(let j=0;j<5;j++){
        const b=j===4?[x-sign*.94*k,y+.55*k]:[x+sign*(1.49-j*.98)*k,y+Math.abs(j-1.5)*.086*k];
        base.push(b);
        const target=keys.find(a=>a.key===home[j]);
        let dest=hold?[mx+sign*(1.01-j*.53)*k,my+(-.51+.14*Math.abs(2-j))*k]:[target.x,target.y+(j===0?.10:-.25)*k];
        if(j===4)dest=[x-sign*k*1.39,y+.07*k];
        if(which===j)dest=[pressed.x,pressed.y];
        const pos=tips[s][j]||=[...dest];
        for(let l=0;l<2;l++)pos[l]+=(dest[l]-pos[l])*.39;
        let prev=b;
        c.strokeStyle=palette.muted;
        for(let n=1;n<=3;n++){
          const r=n/3;
          const joint=[b[0]+(pos[0]-b[0])*r+Math.sin(r*Math.PI)*sign*2,b[1]+(pos[1]-b[1])*r-Math.sin(Math.PI*r)*3];
          c.globalAlpha=.57;line(c,...prev,...joint);c.globalAlpha=1;
          c.fillStyle=j===which?palette.hot:palette.ink;dot(c,...joint,n===3?1.75:1.15);prev=joint;
        }
      }
      c.globalAlpha=.64;
      for(let j=1;j<5;j++)line(c,...base[j-1],...base[j]);
      for(let j of [0,3,4])line(c,...base[j],...palm);
      c.fillStyle=palette.ink;dot(c,...palm,1.5);
      const X=x-1.72*k,Y=Math.max(16,y-k*1.51);
      c.strokeStyle=palette.dim;c.strokeRect(X,Y,3.44*k,palm[1]-Y+5);
      c.font='9px Plex,monospace';c.fillStyle=palette.muted;c.globalAlpha=.92;
      c.fillText((hold?'mouse':s?'hand:R':'hand:L')+' '+(x/w).toFixed(3),X,Y-4);
    }
    c.restore();
  }
  if(intro){
    let then=0;
    function update(t){
      requestAnimationFrame(update);
      if(document.hidden||t-then<32||reduced.matches&&!dirty)return;
      then=t;dirty=false;
      const r=eye.canvas.getBoundingClientRect();
      origin={x:r.left+r.width/2,y:r.top+r.height/2};
      if(r.width)drawEye(reduced.matches?0:t,t-lastPointer<3200);
      drawHands(t,false,t-lastType<330);
    }
    colors();resize();requestAnimationFrame(update);
    return {colors,key,resize};
  }
  let burst=-1000,flow=1;
  function wheelPulse(d){burst=performance.now();flow=d;dirty=true}
  function drawOrbit(t){
    const {w,h}=orbit,c=clear(orbit);if(!w)return;
    const pulse=Math.max(0,1-(performance.now()-burst)/800);
    const radius=Math.max(h*1.13,w*2.18);
    const X=y=>w*.45+radius-Math.sqrt(radius*radius-(y-.49*h)**2);
    c.strokeStyle=palette.edge;c.lineWidth=.7;
    c.beginPath();for(let y=0;y<=h;y+=3)c.lineTo(X(y),y);c.stroke();
    for(let i=0;i<72;i++){
      const p=((i*.61803+t*.000018+flow*pulse*.14)%1+1)%1;
      const y=p*h,x=X(y)-w*.408+Math.sin(i*29+t*.00052)*6;
      c.globalAlpha=(.34+.64*Math.sin(Math.PI*p))*(i%4?.72:1);
      c.strokeStyle=i%6?palette.muted:palette.gold;
      line(c,x,y,x-3-(i%6)*1.7-pulse*16,y+(Math.cos(i*12)+flow*pulse)*5);
      c.fillStyle=i%6?palette.ink:palette.gold;dot(c,x,y,i%4?.96:2.2);
      if(i%4===0){
        for(let j=0;j<5;j++)line(c,x+1,y,x-3-j*1.8-pulse*12,y+Math.sin(i*7+j)*5);
      }
    }
    c.globalAlpha=1;
  }
  function drawPet(t){
    const {w}=pet,c=clear(pet);
    for(let i=worm?11:0;i>=0;i--){
      const x=worm?w*(.5+.45*Math.cos(t*.00048))+i*5*Math.sin(t*.00048):w-16;
      const y=worm?17+3*Math.sin(t*.006+i*.79):21;
      c.fillStyle=palette.bg;c.strokeStyle=i?palette.dim:palette.muted;dot(c,x,y,i?3.6:8);c.stroke();
      if(!i){c.fillStyle=palette.green;dot(c,x-2.5,y,1.26);dot(c,x+2.5,y,1.26)}
    }
  }
  // Real 3D surfaces. Project the Three.js mesh to line art in the same
  // drawing plane as the tracking overlays, including on non-WebGL devices.
  const T=THREE, meshCache=new Map();
  let subject=0,style=0,phase=0,paused=false;
  $('#pause').onclick=()=>{
    paused=!paused;
    $('#pause').textContent=paused?'play':'pause';
  };
  const pose={x:.28,y:0};
  function rotate(canvas,state,onChange){
    let start;
    canvas.onpointerdown=e=>{
      canvas.setPointerCapture(e.pointerId);
      start={x:e.clientX,y:e.clientY,a:state.x,b:state.y};
    };
    canvas.onpointermove=e=>{
      if(!start)return;
      state.x=start.a+(e.clientY-start.y)*.019;state.y=start.b+(e.clientX-start.x)*.019;
      onChange();
    };
    canvas.onlostpointercapture=()=>{start=null};
    canvas.ondblclick=()=>{state.x=.28;state.y=0;onChange()};
    canvas.onkeydown=e=>{
      if(!e.key.startsWith('Arrow'))return;
      e.preventDefault();e.stopPropagation();
      state.x+=(e.key==='ArrowDown')*.15-(e.key==='ArrowUp')*.15;
      state.y+=(e.key==='ArrowRight')*.15-(e.key==='ArrowLeft')*.15;
      onChange();
    };
  }
  rotate(model.canvas,pose,()=>dirty=true);
  function sculpture(index){
    if(meshCache.has(index))return meshCache.get(index);
    const shapes=[
      ()=>new T.TorusKnotGeometry(1,.345,114,13,2,3),
      ()=>new T.IcosahedronGeometry(1,2),
      ()=>new T.TorusGeometry(1,.41,18,54),
      ()=>new T.OctahedronGeometry(1,3),
      ()=>new T.TorusKnotGeometry(1,.248,168,9,3,5),
      ()=>new T.SphereGeometry(1,24,18)
    ];
    const geo=shapes[index]();
    geo.computeBoundingSphere();
    const R=geo.boundingSphere.radius;
    const pos=geo.attributes.position;
    const coords=Array.from({length:pos.count},(_,i)=>new T.Vector3().fromBufferAttribute(pos,i).divideScalar(R));
    const points=coords.map(p=>p.clone());
    const faces=[];
    const indices=geo.index?.array||coords.map((_,i)=>i);
    const quad=[0,2,4].includes(index);
    for(let i=0;i<indices.length;i+=quad?6:3){
      const face=[indices[i],indices[i+1],indices[i+2]];
      if(quad)face.splice(2,0,indices[i+4]);
      faces.push({face,z:0});
    }
    const data={coords,points,faces};meshCache.set(index,data);geo.dispose();return data;
  }
  const names=['trefoil','icosphere','torus','octahedron','cinquefoil','globe'];
  const modes=['mesh','points','wire'];
  function setSubject(i){
    subject=i;pose.x=.28;pose.y=0;
    $('#model-mode span').textContent=names[subject]+' / '+modes[style];
    dirty=true;
  }
  $('#model-mode').onclick=()=>{style=(style+1)%3;setSubject(subject)};
  function drawModel(t){
    const {w,h}=model;if(!w)return;
    const c=clear(model),r=w*.411;
    const {coords,points,faces}=sculpture(subject);
    const rotation=new T.Euler(pose.x+.29*Math.sin(t*.00045),pose.y+t*.00029,.31,'XYZ');
    const mat=new T.Matrix4().makeRotationFromEuler(rotation);
    c.strokeStyle=palette.edge;c.lineWidth=.85;
    corners(c,4,4,w-8,h-8,8);
    for(let j=0;j<4;j++){
      const x=j%2?w*.5:(j?w-6:6),y=j%2?(j===1?6:h-6):h*.5;
      line(c,x-3,y,x+3,y);line(c,x,y-3,x,y+3);
    }
    for(let i=0;i<points.length;i++){
      const v=points[i].copy(coords[i]).applyMatrix4(mat);
      const s=r*4.1/(4.1-v.z);
      v.x=w/2+v.x*s;v.y=h/2-v.y*s;
    }
    if(style===1){
      for(const v of points){
        c.fillStyle=v.z>.27?palette.gold:palette.muted;
        c.globalAlpha=.55+.42*v.z;dot(c,v.x,v.y,1+v.z*.6);
      }
    }else{
      for(const f of faces){
        f.z=0;for(const i of f.face)f.z+=points[i].z;
      }
      faces.sort((a,b)=>a.z-b.z);
      c.fillStyle=palette.bg;
      for(const {face,z} of faces){
        const depth=z/face.length;
        c.beginPath();
        for(const i of face)c.lineTo(points[i].x,points[i].y);
        c.closePath();
        if(style===0){c.globalAlpha=1;c.fill()}
        c.strokeStyle=depth>.42?palette.gold:palette.muted;
        c.globalAlpha=Math.max(.08,.53+depth*.58)*(style===2?.44:1);
        c.lineWidth=style===0?.79:.52;c.stroke();
      }
    }
    c.globalAlpha=1;
  }
  let terrain=null;
  function surface(type){
    if(terrain){observer.unobserve(terrain.f.canvas);fields.delete(terrain.f.canvas);terrain=null}
    if(!$('#landscape'))return;
    const f=field('#landscape');
    terrain={f,type,angle:{x:.28,y:0}};
    rotate(f.canvas,terrain.angle,()=>dirty=true);
    resize();
  }
  function drawTerrain(t){
    const {f,type,angle}=terrain,{w:width,h}=f;
    const panel=type==='peaks'&&width>440;
    const w=panel?width*.61:width;
    const c=clear(f);
    c.fillStyle=palette.dim;
    for(let i=8;i<w;i+=18)for(let j=8;j<h;j+=18)c.fillRect(i,j,.68,.68);
    const yaw=.14+angle.y+.08*Math.sin(t*.00035);
    const co=Math.cos(yaw),si=Math.sin(yaw);
    const lines=[];
    for(let j=-21;j<=21;j++){
      const z=j/21, row=[];
      for(let i=-72;i<=72;i++){
        const x=i/72;
        const X=x*co+z*si,Z=z*co-x*si;
        const distance=Math.hypot(X,Z);
        const u=t*.0008;
        let v;
        if(type==='radio')v=.32*Math.cos(distance*25-u*3)*Math.exp(-distance*2);
        else if(type==='hash')v=.4*Math.abs(Math.sin(31*X+7*Z)*Math.cos(17*Z+u))*Math.exp(-distance*distance*2);
        else v=(.8*Math.exp(-((X-.18)**2*13+Z*Z*5))+.53*Math.exp(-((X+.45)**2*19+(Z+.2)**2*8)))*(.83+.11*Math.sin(23*X+8*Z+u)+.07*Math.sin(35*Z-9*X));
        row.push([w*(.5+x*.47*(1+z*.04)),h*((type==='radio'?.54:.67)+z*(.19+.08*Math.sin(angle.x))-v*.66*Math.cos(angle.x)),v]);
      }
      lines.push(row);
    }
    let peak=[0,h,0];
    lines.forEach((row,j)=>{
      c.beginPath();c.moveTo(row[0][0],h);
      for(const p of row){c.lineTo(p[0],p[1]);if(p[2]>peak[2])peak=p}
      c.lineTo(row.at(-1)[0],h);c.fillStyle=palette.bg;c.globalAlpha=1;c.fill();
      c.beginPath();for(const v of row)c.lineTo(v[0],v[1]);
      c.globalAlpha=.53+.35*Math.sin(j*.29);c.lineWidth=.9;c.strokeStyle=j%9?palette.muted:palette.gold;c.stroke();
    });
    c.globalAlpha=1;c.fillStyle=palette.gold;dot(c,peak[0],peak[1],2.9);
    c.strokeStyle=palette.gold;line(c,peak[0],peak[1],peak[0],peak[1]-13);
    c.fillStyle=palette.muted;c.font='10px Plex,monospace';
    c.fillText(type==='radio'?'ESP8266   /   RF':type==='hash'?'OPENSSL   /   CLI':'BS    │    SURFACE STUDY',12,19);
    c.fillText('x '+yaw.toFixed(2),w-65,19);
    if(!panel)return;
    const left=w+11,right=width-13,W=right-left;
    const cut=Math.round(21+16*Math.sin(t*.0009)),trace=lines[cut];
    c.save();
    c.strokeStyle=palette.gold;c.lineWidth=1;
    c.beginPath();
    trace.forEach(([x,y])=>c.lineTo(x,y));
    c.stroke();
    c.globalAlpha=.6;c.setLineDash([4,3]);
    line(c,trace[0][0],trace[0][1],trace.at(-1)[0],trace.at(-1)[1]);
    c.setLineDash([]);c.globalAlpha=1;
    c.strokeStyle=palette.edge;
    c.strokeRect(left,32,W,h*.185);
    c.fillStyle=palette.ink;
    c.fillText('section A–A',left,20);
    c.fillStyle=palette.gold;
    c.fillText('A',trace[0][0]-3,trace[0][1]-6);
    c.fillText('A',trace.at(-1)[0]-3,trace.at(-1)[1]-6);
    c.beginPath();c.strokeStyle=palette.gold;
    trace.forEach((p,i)=>c.lineTo(left+W*i/144,30+h*(.185-p[2]*.17)));
    c.stroke();
    const values=[['slice',String(cut+1)+' / 43'],['vertices','6,235'],['peak',peak[2].toFixed(3)],['projects','2'],['credits','6']];
    const top=h*.185+54, step=(h-top-22)/5;
    for(let j=0;j<values.length;j++){
      const y=top+j*step;
      c.textAlign='left';c.fillStyle=palette.muted;c.fillText(values[j][0],left,y);
      c.textAlign='right';c.fillStyle=palette.ink;c.fillText(values[j][1],right,y);
      c.strokeStyle=palette.edge;line(c,left,y+5,right,y+5);
    }
    c.restore();
  }
  let last=0;
  function frame(now){
    if(!active)return;
    requestAnimationFrame(frame);
    if(reduced.matches ? !dirty : now-last<30)return;
    const mouse=now-lastPointer<2900,typing=now-lastType<720;
    const t=reduced.matches?0:now;
    if(!paused&&!model.canvas.matches(':active')&&!reduced.matches)phase+=Math.min(now-last,50);
    last=now;dirty=false;
    drawEye(t,mouse);
    if(!mobile.matches){drawOrbit(t);drawHands(t,mouse,typing)}
    drawPet(t);drawModel(phase);if(terrain)drawTerrain(t);
  }
  document.addEventListener('visibilitychange',()=>{
    active=!document.hidden;if(active){dirty=true;requestAnimationFrame(frame)}
  });
  colors();resize();requestAnimationFrame(frame);
  return {colors,surface,key,wheelPulse,setSubject,resize};
}



