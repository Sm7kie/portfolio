const themes=[
  ['Ember','#0b0c0c','#eee9de','#ff9963','#efc580','#81d4e9','#91d8aa','#c8a3e3'],
  ['Paper','#f5f0e5','#24221c','#aa441e','#92420c','#01668c','#176448','#844284'],
  ['Glacier','#0a1118','#e4f0ff','#64d7ff','#abdcff','#a9e3e7','#7ee2bb','#afa6ff'],
  ['Phosphor','#09110c','#ceffd8','#7afa9a','#caf780','#64dab1','#ade78b','#82ce69'],
  ['Solar','#161106','#fbefd1','#ffc14e','#f8dc77','#93d0ec','#b2e49d','#ffa578'],
  ['Orchid','#130e1c','#efe3ff','#ccabff','#f5bbef','#9ebdff','#99ded4','#ee98eb'],
  ['Rose','#190d11','#ffe9ec','#ff8c9e','#ffb1c8','#8ad6e2','#a0e6be','#c5afff'],
  ['Graphite','#101113','#f7f7f7','#ddd','#eee','#afb8c4','#cbd9d0','#aaa']
];

function buildKeyboard(virtualKey){
const pad=$('#keys');
const keyboard=[
  ['escape',...'1234567890-=', 'backspace'],
  ['tab',...'qwertyuiop[]'],
  [...'asdfghjkl;\'','enter'],
  ['shift',...'zxcvbnm,./','shift'],
  [' ']
];
const symbols={escape:'esc',backspace:'←',tab:'⇥',enter:'↵',shift:'↑'};
keyboard.forEach(row=>{
  const r=document.createElement('div');
  row.forEach(k=>{
    const b=document.createElement('button');b.dataset.key=k;b.tabIndex=-1;
    b.textContent=symbols[k]||k;b.setAttribute('aria-label',k===' '?'space':k);
    if(k===' ')b.className='space';
    b.onpointerdown=e=>e.preventDefault();
    b.onclick=()=>virtualKey(k);
    r.append(b);
  });
  pad.append(r);
});
}

function setColors(i){
  const p=themes[i],s=document.documentElement.style;
  'bg ink hot gold blue green purple'.split(' ').forEach((k,j)=>s.setProperty('--'+k,p[j+1]));
  for(const [k,n] of [['muted',69],['dim',55],['edge',20]])s.setProperty('--'+k,'color-mix(in srgb,var(--ink) '+n+'%,var(--bg))');
  document.querySelector('[name="theme-color"]').content=p[1];
  try{localStorage.setItem('bhavya.palette',p[0])}catch{}
}
