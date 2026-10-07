'use strict';
const root = document.documentElement;
const themeButton = document.getElementById('theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function dark(){return root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;}
function themeLabel(){themeButton.textContent=dark()?'Light':'Dark';themeButton.setAttribute('aria-label',`Switch to ${dark()?'light':'dark'} theme`);}
themeLabel();
systemDark.addEventListener('change',themeLabel);
themeButton.addEventListener('click',()=>{root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('sh-theme',root.dataset.theme)}catch{}themeLabel();});
const demo = document.getElementById('demo');
const play = document.getElementById('run-demo');
const controls = [...document.querySelectorAll('.state-controls button')];
const states = {
 busy:{color:'amber',title:'Working. Go do your thing.',detail:'Yellow means the agent is thinking or running tools.',status:'running tests',count:'01 / 03'},
 waiting:{color:'red',title:'Waiting. Your turn to respond.',detail:'Red means a permission, question or choice needs you.',status:'needs your permission',count:'02 / 03'},
 idle:{color:'green',title:'Done. The turn has finished.',detail:'Green means ready for your next prompt. Review the result.',status:'ready',count:'03 / 03'}
};
let timer;let playing=false;let phase='rest';
function render(state){const s=states[state];demo.dataset.state=state;document.querySelectorAll('.lamp').forEach(l=>l.classList.toggle('on',l.dataset.c===s.color));document.querySelector('.pill').dataset.c=s.color;document.querySelector('.what').textContent=s.status;document.getElementById('demo-title').textContent=s.title;document.getElementById('demo-detail').textContent=s.detail;document.getElementById('demo-count').textContent=s.count;controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===state)));}
function stop(){clearTimeout(timer);playing=false;phase='rest';play.textContent='Play a task →';}
function waitForHuman(){render('waiting');phase='approval';play.textContent='Allow & continue →';}
controls.forEach(b=>b.addEventListener('click',()=>{stop();render(b.dataset.state);}));
play.addEventListener('click',()=>{
 if(phase==='approval'){render('busy');phase='finishing';play.textContent='Pause demo';timer=setTimeout(()=>{render('idle');stop();play.textContent='Replay task →';},2000);return;}
 if(playing){stop();return;}
 playing=true;phase='working';render('busy');play.textContent='Pause demo';
 // Reduced motion gets a deliberate next step rather than a timed transition.
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){waitForHuman();return;}
 timer=setTimeout(waitForHuman,2000);
});
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
 const text=document.getElementById(button.dataset.copy).textContent;
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText(text);status.textContent='Commands copied.';button.textContent='Copied';}
 catch{status.textContent='Clipboard unavailable. Select and copy the commands above.';}
}));
