// Theme toggle (storage is optional; page works without it)
var root=document.documentElement,tbtn=document.getElementById('theme');
try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
tbtn.addEventListener('click',function(){
  var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
  var next=dark?'light':'dark';root.setAttribute('data-theme',next);
  try{localStorage.setItem('theme',next)}catch(e){}
});

// Active nav link
var links=document.querySelectorAll('.links a[href^="#"]');
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}
})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(function(s){io.observe(s)});

// Project filters
var chips=document.querySelectorAll('.chip'),cards=document.querySelectorAll('.card');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
  cards.forEach(function(k){k.hidden=c.dataset.f!=='all'&&k.dataset.c!==c.dataset.f});
})});

// Terminal
var out=document.getElementById('out'),cmd=document.getElementById('cmd');
var data={
  help:'Commands: about, skills, projects, contact, clear',
  about:'Computer science student who likes readable code and learning from teammates.',
  skills:'JavaScript, Python, HTML, CSS, SQL, Git, GitHub',
  projects:'Task Board, Expense Splitter, Weather Now, Memory Match, Markdown Notes',
  contact:'you@example.com (replace with your real address)'
};
function run(c){
  c=c.trim().toLowerCase();if(!c)return;
  if(c==='clear'){out.textContent='';return}
  var line=document.createElement('div');line.className='cmd';line.textContent='$ '+c;out.appendChild(line);
  var r=document.createElement('div');
  r.textContent=data[c]||('Command not found: '+c+'. Type help to see what works.');
  out.appendChild(r);out.scrollTop=out.scrollHeight;
}
cmd.addEventListener('keydown',function(e){if(e.key==='Enter'){run(cmd.value);cmd.value=''}});
document.querySelectorAll('.hints button').forEach(function(b){b.addEventListener('click',function(){run(b.textContent)})});

// Copy email
document.getElementById('copy').addEventListener('click',function(){
  var t=document.getElementById('toast');
  try{navigator.clipboard.writeText('you@example.com').then(function(){t.textContent='Email address copied.'},function(){t.textContent='Copy failed. Use the Email me button instead.'})}
  catch(e){t.textContent='Copy failed. Use the Email me button instead.'}
});
