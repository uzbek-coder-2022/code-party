let AC,OUT,NOISE,mus,beat=0,quiet=false;
const snd=document.createElement('button');snd.id='snd';snd.textContent='🔊';snd.setAttribute('aria-label','Sound');document.body.append(snd);
function audio(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createDynamicsCompressor();OUT.connect(AC.destination);NOISE=AC.createBuffer(1,AC.sampleRate/2,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}AC.resume();return AC}
// one tone: frequency, length, volume, wave, delay, slide-to frequency
function tone(f,len,v,type='triangle',at=0,to){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at+.02;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(OUT);o.start(t);o.stop(t+len)}
function noise(len,v,freq,type='highpass'){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=NOISE;fl.type=type;fl.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(fl).connect(g).connect(OUT);s.start(t);s.stop(t+len)}
const SFX={click:()=>{tone(600,.14,.35,'square',0,900);tone(1200,.1,.25,'triangle',.05)},step:()=>tone(330,.09,.12,'sine',0,520),
dice:()=>[0,1,2,3,4,5,6,7].forEach(n=>tone(180+Math.random()*300,.05,.1,'square',n*n*.02)),
ok:()=>[523,659,784,1047].forEach((f,n)=>tone(f,.2,.14,'triangle',n*.09)),no:()=>[311,233].forEach((f,n)=>tone(f,.3,.12,'sawtooth',n*.18)),
bomb:()=>{noise(.5,.4,700,'lowpass');tone(150,.5,.3,'sine',0,35)},heart:()=>[784,988,1319].forEach((f,n)=>tone(f,.25,.12,'sine',n*.1)),
jump:()=>tone(260,.6,.15,'triangle',0,900),back:()=>tone(800,.6,.15,'triangle',0,180),
win:()=>[523,659,784,1047,784,1047,1319].forEach((f,n)=>tone(f,.35,.16,'triangle',n*.14))};
function sfx(k){if(quiet)return;try{audio().resume().then(()=>SFX[k]())}catch(e){}}
// background loop: C, A minor, F, G with melody, chords, bass and drums
const CHORDS=[[262,330,392],[220,262,330],[175,220,262],[196,247,294]];
const TUNE=[659,0,784,659,523,0,587,659,880,0,784,659,523,0,440,523,698,0,880,698,523,0,587,698,784,0,698,587,494,587,659,0];
function tick(){const n=beat%32,c=CHORDS[n/8|0];if(TUNE[n])tone(TUNE[n],.3,.05);
if(n%8==0)c.forEach(f=>tone(f,1.7,.022,'sine'));if(n%2==0)tone(c[n%4?2:0]/2,.22,.09,'sine');
if(n%4==0)tone(130,.14,.14,'sine',0,45);if(n%4==2)noise(.09,.05,1800);noise(.03,.015,7000);beat++}
function music(on){if(on&&!quiet&&!mus){try{audio()}catch(e){return}mus=setInterval(tick,230)}else if(!on){clearInterval(mus);mus=0}}
snd.onclick=()=>{quiet=!quiet;snd.textContent=quiet?'🔇':'🔊';music(!quiet)};
document.addEventListener('click',e=>{if(e.target.closest('button'))sfx('click')},true);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
