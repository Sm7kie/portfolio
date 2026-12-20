// Regenerate the standalone journal after editing notes.js.
const fs=require('node:fs');
const path=require('node:path');
const notes=require('./notes.js');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function publish(note,content){
  const folder=path.join(__dirname,'blog',note?.id||'');
  fs.mkdirSync(folder,{recursive:true});
  const prefix=note?'../../':'../';
  const title=note?.title||'Field notes';
  const page=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} — Bhavya Savaliya</title>
  <meta name="description" content="${escape(note?.summary||'Field notes by Bhavya Savaliya on security tools, wireless research and disclosure.')}">
  <link rel="stylesheet" href="${prefix}blog/reader.css">
  <link rel="icon" href="${prefix}assets/cube.svg">
</head>
<body>
  <nav><a href="${prefix}index.html">home</a> <a href="${prefix}site/index.html#blog">editor</a> <a href="${prefix}blog/index.html">blog</a></nav>
  <main>
    <h1>${escape(title)}</h1>
    ${content}
  </main>
  <footer>Bhavya Savaliya · <a href="${prefix}site/index.html#contact">contact</a></footer>
</body>
</html>`;
  fs.writeFileSync(path.join(folder,'index.html'),page);
}
publish(null,notes.map(n=>`<article><a href="${n.id}/index.html">${escape(n.title)}</a><div class="meta">${escape(n.tag)}</div><p>${escape(n.summary)}</p></article>`).join('\n    '));
notes.forEach((n,i)=>{
  const next=notes[(i+1)%notes.length];
  const body=n.body.map(([h,p],j)=>(j?'<h2>'+escape(h)+'</h2>':'')+'<p>'+escape(p)+'</p>').join('\n    ');
  publish(n,`<div class="meta">${escape(n.tag)} · Bhavya Savaliya</div>
    ${body}
    <nav class="next"><a href="../../site/index.html#${n.related}">related work</a><a href="../${next.id}/index.html">next note →</a></nav>`);
});
