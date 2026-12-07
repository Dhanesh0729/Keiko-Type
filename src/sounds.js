export const SOUND_PROFILES={
 'Mechanical':{description:'Crisp switch click with a low case knock',tones:[[180,85,.045,'triangle',.28]],noise:[.022,2300,'highpass',.55]},
 'Bubble pop':{description:'Round, elastic water-drop pop',tones:[[460,1500,.025,'sine',.35],[900,200,.12,'sine',.2]]},
 'Dark coder':{description:'Muted bass thock with a filtered tap',tones:[[95,48,.12,'sine',.6]],noise:[.045,380,'lowpass',.3]},
 'Retro arcade':{description:'Two stepped square-wave arcade notes',tones:[[660,660,.035,'square',.12],[990,990,.04,'square',.08,.04]]},
 'Shōnen':{description:'Bright rising power-up with a metallic overtone',tones:[[300,1400,.09,'sawtooth',.1],[1200,1800,.13,'triangle',.12]]},
 'Soft rain':{description:'A soft, airy noise droplet without a pitched beep',tones:[],noise:[.16,3200,'bandpass',.3]},
 'Typewriter':{description:'Dry metal strike followed by a carriage tick',tones:[[230,110,.025,'square',.13],[1600,950,.018,'triangle',.1,.045]],noise:[.018,1600,'highpass',.65]},
 'Marimba':{description:'Warm wooden mallet with a hollow overtone',tones:[[440,435,.19,'sine',.35],[1232,1220,.06,'sine',.14]]},
 'Crystal':{description:'Long, delicate glass harmonics',tones:[[1320,1320,.32,'sine',.15],[2112,2112,.24,'sine',.08],[2904,2904,.16,'sine',.035]]},
 'Space sonar':{description:'A soft descending sci-fi ping',tones:[[1100,420,.24,'sine',.23],[550,210,.18,'triangle',.06,.025]]},
 'Paper tap':{description:'Short papery rustle with no musical tone',tones:[],noise:[.055,1100,'bandpass',.6]},
 '8-bit coin':{description:'Quick ascending chiptune coin pickup',tones:[[988,988,.045,'square',.1],[1976,1976,.12,'square',.08,.045]]},
};
export const SOUNDS=['Off',...Object.keys(SOUND_PROFILES)];
export function playTypingSound(ref,name,volume){
 if(name==='Off'||volume<=0)return;
 const profile=SOUND_PROFILES[name]||SOUND_PROFILES.Mechanical;
 try{
  const ctx=ref.current||(ref.current=new(window.AudioContext||window.webkitAudioContext)());if(ctx.state==='suspended')ctx.resume();
  const master=ctx.createGain();master.gain.value=Math.min(100,Math.max(0,volume))/100*.35;master.connect(ctx.destination);
  let longest=.01;
  for(const [from,to,length,type,amount,delay=0] of profile.tones){const at=ctx.currentTime+delay,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=type;osc.frequency.setValueAtTime(from,at);osc.frequency.exponentialRampToValueAtTime(to,at+length);gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(amount,at+.003);gain.gain.exponentialRampToValueAtTime(.0001,at+length);osc.connect(gain);gain.connect(master);osc.start(at);osc.stop(at+length+.01);osc.onended=()=>{osc.disconnect();gain.disconnect()};longest=Math.max(longest,delay+length+.02);}
  if(profile.noise){const [length,frequency,type,amount]=profile.noise;const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*length),ctx.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(ctx.sampleRate*length*.2));const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();noise.buffer=buffer;filter.type=type;filter.frequency.value=frequency;gain.gain.value=amount;noise.connect(filter);filter.connect(gain);gain.connect(master);noise.start();noise.onended=()=>{noise.disconnect();filter.disconnect();gain.disconnect()};longest=Math.max(longest,length+.02);}
  setTimeout(()=>master.disconnect(),longest*1000+100);
 }catch{/* Audio is optional when the browser blocks it. */}
}
