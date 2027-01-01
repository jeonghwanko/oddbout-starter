(() => {
  const el = id => document.getElementById(id);
  const directionKeys = new Map([
    ['KeyW','up'], ['ArrowUp','up'], ['KeyS','down'], ['ArrowDown','down'],
    ['KeyA','left'], ['ArrowLeft','left'], ['KeyD','right'], ['ArrowRight','right'],
    ['KeyF','f'], ['KeyM','m'], ['KeyP','p'], ['Escape','p']
  ]);
  const held = new Map(), pins = {move:null, aim:null};
  const shape = {x:0,y:0,scale:1,portrait:innerHeight>=innerWidth};
  const mouse = {x:400,y:300,id:null};
  const aimVector = {x:1,y:0}, moveVector = {x:0,y:0};
  const coarse = matchMedia('(pointer:coarse)');
  const fmt = new Intl.NumberFormat('en');
  let touch = coarse.matches, refs, focusedRun = false, panelState, lastHud = {};
  const registered = Object.freeze({
    menu: ['','ION RELAY','Dodge the swarm. Keep the signal alive.','Start run'],
    pause: ['','PAUSED','','Resume run'],
    gameover: ['','SIGNAL LOST','','Run again']
  });

  function moveKeys() {
    const named = new Set(held.values());
    for (const [key, test] of Object.entries({
      up:moveVector.y<-.25, down:moveVector.y>.25,
      left:moveVector.x<-.25, right:moveVector.x>.25,
          })) $.keys.state[key] = Number(test || named.has(key));
  }
  function padVisual(name, x, y, active) {
    refs[name].style.setProperty('--dx', `${x}px`);
    refs[name].style.setProperty('--dy', `${y}px`);
    refs[name].classList.toggle('active',active);
  }
  function parkPad(name) {
    const pad=refs[name];
    if(!pad)return;
    pad.classList.remove('live');
    pad.style.left=pad.style.right=pad.style.top=pad.style.bottom='';
  }
  function placePad(name, clientX, clientY) {
    const pad=refs[name], wrap=refs.wrap;
    if(!pad||!wrap)return;
    const rect=wrap.getBoundingClientRect();
    const size=pad.offsetWidth||72, half=size/2;
    let left=clientX-rect.left-half;
    let top=clientY-rect.top-half;
    left=Math.max(4, Math.min(rect.width-size-4, left));
    top=Math.max(4, Math.min(rect.height-size-4, top));
    pad.style.left=`${left}px`;
    pad.style.top=`${top}px`;
    pad.style.right='auto';
    pad.style.bottom='auto';
    pad.classList.add('live');
  }
  function startPad(name, event) {
    if($.state!=='play'||!$.hero||$.hero.life<=0||pins[name])return false;
    event.preventDefault();
    touch=true;
    if($.audio)$.audio.unlock();
    pins[name]={id:event.pointerId,x:event.clientX,y:event.clientY};
    placePad(name, event.clientX, event.clientY);
    try{refs.wrap.setPointerCapture(event.pointerId);}catch(err){/* ignore */}
    if(name==='aim'&&$.mouse)$.mouse.down=1;
    eventOnPad(name,event);
    return true;
  }
  function clearPad(name) {
    const pin=pins[name];
    if(!pin)return;
    pins[name]=null;
    if(refs[name].hasPointerCapture(pin.id))refs[name].releasePointerCapture(pin.id);
    if(refs.wrap.hasPointerCapture(pin.id))refs.wrap.releasePointerCapture(pin.id);
    padVisual(name,0,0,false);
    parkPad(name);
    if(name==='move'){
      moveVector.x=moveVector.y=0;
      if($.keys)moveKeys();
    }else if($.mouse && !($.state==='play' && $.hero && $.hero.life>0 && touch)){
      $.mouse.down=0;
    }
  }
  function resize() {
    if(!$.cmg||!refs?.wrap)return;
    if(typeof $.syncField==='function') $.syncField({render:true, remap:true});
    if(!$.cw)return;
    const {clientWidth:w, clientHeight:h} = refs.wrap;
    const scale = Math.min(w/$.cw,h/$.ch);
    if(!Number.isFinite(scale)||scale<=0)return;
    const previous=shape.scale, portrait=innerHeight>=innerWidth;
    const rotated=portrait!==shape.portrait;shape.portrait=portrait;
    shape.scale=scale; shape.x=(w-$.cw*scale)/2; shape.y=(h-$.ch*scale)/2;
    refs.inner.style.width=`${$.cw}px`;
    refs.inner.style.height=`${$.ch}px`;
    refs.inner.style.transform=`translate(${shape.x}px,${shape.y}px) scale(${shape.scale})`;
    if(rotated||Math.abs(previous-scale)>.16){
      clearPad('move'); clearPad('aim');
    }
  }
  function point(event) {
    const rect = refs.inner.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    mouse.x = (event.clientX-rect.left)*$.cw/rect.width;
    mouse.y = (event.clientY-rect.top)*$.ch/rect.height;
    $.cabinet.syncAim();
  }
  function eventOnPad(name, event) {
    if(pins[name]?.id!==event.pointerId)return;
    const pin=pins[name], dx=event.clientX-pin.x, dy=event.clientY-pin.y;
    const well=Math.min(refs[name].clientWidth,refs[name].clientHeight);
    const length=Math.hypot(dx,dy), radius=Math.max(36,well*0.32), ratio=length>radius?radius/length:1;
    padVisual(name,dx*ratio,dy*ratio,true);
    if(name==='move'){
      moveVector.x=dx*ratio/radius; moveVector.y=dy*ratio/radius; moveKeys();
    }else if(length>=7){
      aimVector.x=dx/length;aimVector.y=dy/length;
    }
  }
  function update(value, key, cb) {
    if(lastHud[key]===value)return;
    lastHud[key]=value; cb(value);
  }
  $.cabinet = {
    init() {
      refs = Object.fromEntries([
        'wrap','move','aim','panel','status','prompt','summary','primary','secondary','pause',
        'sound','health','progress','wave','score','best','boosts','lifetime','save-status'
      ].map(id=>[id,el(id)]));
      refs.inner=el('wrap-inner');refs.title=el('panel-title');refs.logo=el('panel-logo');
      new ResizeObserver(resize).observe(refs.wrap);
      addEventListener('orientationchange',()=>setTimeout(resize,60));
      if(window.visualViewport){
        visualViewport.addEventListener('resize',resize);
        visualViewport.addEventListener('scroll',()=>{if($.state==='play')scrollTo(0,0);});
      }
      const blockScroll=event=>{
        if($.state!=='play')return;
        if(event.target.closest && event.target.closest('button,a,details,summary'))return;
        event.preventDefault();
      };
      document.addEventListener('touchmove',blockScroll,{passive:false});
      document.addEventListener('gesturestart',event=>event.preventDefault());
      refs.wrap.addEventListener('pointerdown',event=>{
        if($.state!=='play'||!$.hero||$.hero.life<=0)return;
        if(event.pointerType==='touch'||event.pointerType==='pen'){
          if(mouse.id!==null)return;
          const rect=refs.wrap.getBoundingClientRect();
          const name=event.clientX < rect.left+rect.width*0.5 ? 'move' : 'aim';
          startPad(name,event);
          return;
        }
        if(event.button!==0||pins.move||pins.aim)return;
        touch=false;point(event);$.audio.unlock();mouse.id=event.pointerId;
        refs.wrap.setPointerCapture(event.pointerId);$.mouse.down=1;
      });
      refs.wrap.addEventListener('pointermove',event=>{
        if($.state!=='play')return;
        if(event.pointerType==='touch'||event.pointerType==='pen'){
          if(pins.move?.id===event.pointerId)eventOnPad('move',event);
          else if(pins.aim?.id===event.pointerId)eventOnPad('aim',event);
          return;
        }
        if(!pins.move&&!pins.aim){touch=false;point(event);}
      });
      for(const type of ['pointerup','pointercancel','lostpointercapture']){
        refs.wrap.addEventListener(type,event=>{
          if(pins.move?.id===event.pointerId)clearPad('move');
          else if(pins.aim?.id===event.pointerId)clearPad('aim');
          if(mouse.id===event.pointerId){mouse.id=null;$.mouse.down=0;}
        });
      }
      addEventListener('keydown',event=>{
        const control=directionKeys.get(event.code);
        if(!control||!$.keys||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
        if(!['play','pause'].includes($.state)&&control!=='m')return;
        event.preventDefault();
        if(event.repeat)return;
        if (control==='p') {
          if($.state==='pause')$.setState('play');
          else if($.hero.life>0)$.setState('pause');
        } else if (control==='m') {
          $.audio.unlock();$.mute=Number(!$.mute);this.soundState();
        } else if (control==='f') {
          if($.state!=='play')return;
          $.autofire=Number(!$.autofire);$.storage.autofire=$.autofire;$.updateStorage();this.hud();
        } else {
          held.set(event.code,control);moveKeys();$.audio.unlock();
        }
      });
      addEventListener('keyup',event=>{
        if(held.delete(event.code)&&$.keys)moveKeys();
      });
      const suspend=()=>{
        this.releaseInputs();
        if($.state==='play'&&$.hero.life>0)$.setState('pause');
        $.audio.silence();
      };
      addEventListener('blur',suspend);
      document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
      refs.primary.addEventListener('click',event=>{
        if(!['menu','pause','gameover'].includes($.state))return;
        if(event.pointerType==='touch')touch=true;
        focusedRun=true;
        $.audio.unlock();
        if($.state!=='pause') { $.reset(); $.audio.play('levelup'); }
        $.setState('play');
      });
      refs.secondary.addEventListener('click',()=>$.setState('menu'));
      refs.pause.addEventListener('click',()=>{
        if($.state==='play'&&$.hero.life>0)$.setState('pause');
      });
      refs.sound.addEventListener('click',()=>{
        $.audio.unlock();$.mute=Number(!$.mute);this.soundState();
        if(!$.mute)$.audio.play('click');
      });
    },
    resize,
    isTouch:()=>touch,
    syncAim() {
      if(touch&&$.hero){
        if(!pins.aim){
          const speed=Math.hypot(moveVector.x,moveVector.y);
          if(speed>0.25){aimVector.x=moveVector.x/speed;aimVector.y=moveVector.y/speed;}
        }
        $.mouse.x=$.hero.x+aimVector.x*1000;
        $.mouse.y=$.hero.y+aimVector.y*1000;
      }else{
        $.mouse.x=mouse.x-$.screen.x;
        $.mouse.y=mouse.y-$.screen.y;
      }
    },
    releaseInputs() {
      clearPad('move');clearPad('aim');
      if(mouse.id!==null){
        const id=mouse.id;mouse.id=null;
        if(refs.wrap.hasPointerCapture(id))refs.wrap.releasePointerCapture(id);
      }
      held.clear();
      if($.keys)moveKeys();
      if($.mouse)$.mouse.down=0;
    },
    soundState(save=true) {
      refs.sound.textContent=$.mute?'Sound off':'Sound on';
      refs.sound.setAttribute('aria-pressed',String(!$.mute));
      if($.mute)$.audio.silence();
      else if($.audio.syncBed)$.audio.syncBed();
      if(save){$.storage.mute=$.mute;$.updateStorage();this.hud();}
    },
    state(state) {
      document.body.dataset.state=state;
      this.soundState(false);
      refs.pause.hidden=state!=='play'; refs.panel.hidden=state==='play';
      if(state==='play'){
        if(touch&&$.mouse&&$.hero&&$.hero.life>0)$.mouse.down=1;
        if(focusedRun)refs.pause.focus({preventScroll:true});
      }else{
        panelState=registered[state];
        refs.status.hidden=!panelState[0];
        if(panelState[0])refs.status.lastChild.nodeValue=' '+panelState[0];
        if(state==='menu'){
          refs.title.classList.add('is-logo');
          refs.title.replaceChildren(refs.logo);
        }else{
          refs.title.classList.remove('is-logo');
          refs.title.textContent=panelState[1];
        }
        refs.prompt.textContent=panelState[2];
        refs.prompt.hidden=!panelState[2];
        refs.primary.textContent=panelState[3];refs.primary.disabled=false;
        refs.secondary.hidden=state==='menu';
        refs.summary.hidden=state!=='gameover';
        if(state==='gameover')refs.summary.textContent=`Score ${fmt.format($.score)} · Wave ${$.level.current+1} · ${$.util.convertTime($.elapsed/60)}`;
        refs.lifetime.textContent=`Local record: ${fmt.format($.storage.rounds)} runs · ${fmt.format($.storage.kills)} drones · ${fmt.format($.storage.powerups)} power-ups.`;
        if(focusedRun)refs.primary.focus({preventScroll:true});
      }
      this.hud();
    },
    hud() {
      if(!$.hero||!$.level)return;
      update($.storageWritable(),'storageWritable',v=>{refs['save-status'].hidden=v;});
      update(Math.max(0,Math.round($.hero.life*100)/100),'health',v=>{refs.health.value=v;});
      update($.level.kills/$.level.killsToLevel,'progress',v=>{refs.progress.value=v;});
      update($.level.current+1,'wave',v=>{refs.wave.textContent=String(v).padStart(2,'0');});
      update($.score,'score',v=>{refs.score.textContent=String(v).padStart(5,'0');});
      update($.storage.score,'best',v=>{refs.best.textContent=String(v).padStart(5,'0');});
      if(touch&&$.state==='play'&&$.mouse&&$.hero)$.mouse.down=$.hero.life>0?1:0;
      const power=$.powerupTimers.map((seconds,i)=>seconds>0?$.definitions.powerups[i].title:'').filter(Boolean).join(' · ');
      update(power,'power',v=>{refs.boosts.hidden=!v;refs.boosts.textContent=v;});
    }
  };
})();
