$.displayDpr = function( logicalW, logicalH ) {
	const raw = Math.max( 1, window.devicePixelRatio || 1 );
	const maxEdge = 2560;
	return Math.max( 1, Math.min( raw, 2, maxEdge / Math.max( logicalW, logicalH, 1 ) ) );
};

$.fitCanvas = function( canvas, logicalW, logicalH, dpr ) {
	dpr = dpr || $.displayDpr( logicalW, logicalH );
	canvas._lw = logicalW;
	canvas._lh = logicalH;
	canvas.width = Math.max( 1, Math.round( logicalW * dpr ) );
	canvas.height = Math.max( 1, Math.round( logicalH * dpr ) );
	canvas.style.width = logicalW + 'px';
	canvas.style.height = logicalH + 'px';
	const ctx = canvas.getContext( '2d' );
	ctx.setTransform( dpr, 0, 0, dpr, 0, 0 );
	return ctx;
};

$.parallaxLayer = function( canvas ) {
	const lw = canvas._lw, lh = canvas._lh;
	const padX = ( $.ww - $.cw ) / 2, padY = ( $.wh - $.ch ) / 2;
	canvas.style.marginLeft =
		-( ( lw - $.cw ) / 2 )
		- ( ( lw - $.cw ) / 2 )
		* ( ( -$.screen.x - padX ) / padX )
		- $.rumble.x + 'px';
	canvas.style.marginTop =
		-( ( lh - $.ch ) / 2 )
		- ( ( lh - $.ch ) / 2 )
		* ( ( -$.screen.y - padY ) / padY )
		- $.rumble.y + 'px';
};

$.remapWorld = function( sourceW, sourceH, targetW, targetH ) {
	if ( !sourceW || !sourceH || ( sourceW === targetW && sourceH === targetH ) ) return;
	const sx = targetW / sourceW, sy = targetH / sourceH;
	const shift = function( o ) {
		if ( !o ) return;
		if ( typeof o.x === 'number' ) o.x *= sx;
		if ( typeof o.y === 'number' ) o.y *= sy;
		if ( typeof o.ex === 'number' ) o.ex *= sx;
		if ( typeof o.ey === 'number' ) o.ey *= sy;
	};
	shift( $.hero );
	shift( $.screen );
	shift( $.mouse );
	[ $.enemies, $.bullets, $.explosions, $.powerups, $.particleEmitters, $.textPops, $.levelPops ].forEach( function( list ) {
		if ( !list ) return;
		for ( let i = 0; i < list.length; i++ ) {
			shift( list[ i ] );
			if ( list[ i ] && list[ i ].particles ) {
				for ( let p = 0; p < list[ i ].particles.length; p++ ) shift( list[ i ].particles[ p ] );
			}
		}
	} );
};

$.placeMinimap = function() {
	const width = Math.max( 64, Math.floor( Math.min( $.cw, $.ch ) * 0.12 ) );
	const height = Math.max( 48, Math.floor( width * $.wh / $.ww ) );
	$.minimap = {
		x: 14,
		y: $.ch > $.cw ? 14 : $.ch - height - 16,
		width: width,
		height: height,
		scale: width / $.ww,
		color: '#0b1835ae',
		strokeColor: '#526484'
	};
};

/* Logical view keeps the original 800x600 unit scale on a 4:3 desktop
   arena. Portrait maps the short side to 800 so ship speed matches the
   original width. World padding stays 400x300 so spawn travel time matches. */
$.syncField = function( opt ) {
	opt = opt || {};
	const wrap = $.wrap || document.getElementById( 'wrap' );
	const inner = $.wrapInner || document.getElementById( 'wrap-inner' );
	if ( !wrap || !$.cmg ) return false;
	const cssW = Math.max( 1, wrap.clientWidth );
	const cssH = Math.max( 1, wrap.clientHeight );
	const aspect = cssW / cssH;
	let cw, ch;
	if ( aspect >= 1 ) {
		ch = 600;
		cw = Math.max( 600, Math.round( 600 * aspect ) );
	} else {
		cw = 800;
		ch = Math.max( 800, Math.round( 800 / aspect ) );
	}
	const ww = cw + 800;
	const wh = ch + 600;
	const dpr = $.displayDpr( Math.floor( cw * 1.25 ), Math.floor( ch * 1.25 ) );
	const unchanged = $.cw === cw && $.ch === ch && $.ww === ww && $.wh === wh && $._fieldDpr === dpr;
	if ( unchanged && opt.force !== true ) {
		return false;
	}
	const oldW = $.ww, oldH = $.wh;
	$.cw = cw;
	$.ch = ch;
	$.ww = ww;
	$.wh = wh;
	$._fieldDpr = dpr;
	if ( opt.remap !== false && oldW && oldH ) $.remapWorld( oldW, oldH, ww, wh );
	if ( !$.screen ) {
		$.screen = { x: ( ww - cw ) / -2, y: ( wh - ch ) / -2 };
	}
	inner.style.width = cw + 'px';
	inner.style.height = ch + 'px';
	$.ctxbg1 = $.fitCanvas( $.cbg1, Math.floor( cw * 1.1 ), Math.floor( ch * 1.1 ), dpr );
	$.ctxbg2 = $.fitCanvas( $.cbg2, Math.floor( cw * 1.15 ), Math.floor( ch * 1.15 ), dpr );
	$.ctxbg3 = $.fitCanvas( $.cbg3, Math.floor( cw * 1.2 ), Math.floor( ch * 1.2 ), dpr );
	$.ctxbg4 = $.fitCanvas( $.cbg4, Math.floor( cw * 1.25 ), Math.floor( ch * 1.25 ), dpr );
	$.ctxmg = $.fitCanvas( $.cmg, cw, ch, dpr );
	$.ctxfg = $.fitCanvas( $.cfg, cw, ch, dpr );
	$.placeMinimap();
	if ( opt.render !== false ) {
		$.renderBackground1();
		$.renderBackground2();
		$.renderBackground3();
		$.renderBackground4();
		$.renderForeground();
	}
	return true;
};

/*==============================================================================
Init
==============================================================================*/
$.init = function() {
	$.setupStorage();
	$.wrap = document.getElementById( 'wrap' );
	$.wrapInner = document.getElementById( 'wrap-inner' );
	$.cbg1 = document.getElementById( 'cbg1' );
	$.cbg2 = document.getElementById( 'cbg2' );
	$.cbg3 = document.getElementById( 'cbg3' );
	$.cbg4 = document.getElementById( 'cbg4' );
	$.cmg = document.getElementById( 'cmg' );
	$.cfg = document.getElementById( 'cfg' );	
	$.syncField( { render: false, remap: false } );

	$.screen = {
		x: ( $.ww - $.cw ) / -2,
		y: ( $.wh - $.ch ) / -2
	};

	$.mute = $.storage['mute'];
	$.autofire = $.storage['autofire'];
	$.slowEnemyDivider = 3;	

	$.keys = {state:{up:0,down:0,left:0,right:0}};
	$.mouse = {x:$.ww/2,y:$.wh/2,down:0};
	
	$.placeMinimap();

	$.levelCount = $.definitions.levels.length;
	$.states = {};
	$.state = '';
	$.enemies = [];
	$.bullets = [];
	$.explosions = [];
	$.powerups = [];	
	$.particleEmitters = [];
	$.textPops = [];
	$.levelPops = [];
	$.powerupTimers = [];


	$.setupStates();	
	$.renderBackground1();
	$.renderBackground2();
	$.renderBackground3();
	$.renderBackground4();
	$.renderForeground();

	$.setState( 'menu' );
	$.loop();
};

/*==============================================================================
Reset
==============================================================================*/
$.reset = function() {
	$.indexGlobal = 0;
	$.dt = 1;
	$.lt = 0;
	$.elapsed = 0;
	$.tick = 0;

	$.gameoverTick = 0;
	$.gameoverTickMax = 200;
	$.gameoverExplosion = 0;

	$.levelDiffOffset = 0;
	$.enemyOffsetMod = 0;
	$.slow = 0;

	$.screen = {
		x: ( $.ww - $.cw ) / -2,
		y: ( $.wh - $.ch ) / -2
	};
	$.rumble = {
		x: 0,
		y: 0,
		level: 0,
		decay: 0.72
	};
	$.nudgeRumble = function(n) {
		if (!$.rumble) return;
		$.rumble.level = Math.max($.rumble.level, n);
	};	

	$.mouse.down = 0;

	$.level = {
		current: 0,
		kills: 0,
		killsToLevel: $.definitions.levels[ 0 ].killsToLevel,
		distribution: $.definitions.levels[ 0 ].distribution,
		distributionCount: $.definitions.levels[ 0 ].distribution.length
	};

	$.enemies.length = 0;
	$.bullets.length = 0;
	$.explosions.length = 0;
	$.powerups.length = 0;
	$.particleEmitters.length = 0;
	$.textPops.length = 0;
	$.levelPops.length = 0;
	$.powerupTimers.length = 0;

	for( var i = 0; i < $.definitions.powerups.length; i++ ) {
		$.powerupTimers.push( 0 );
	}

	$.kills = 0;
	$.bulletsFired = 0;
	$.powerupsCollected = 0;
	$.score = 0;

	$.hero = new $.Hero();

	$.levelPops.push( new $.LevelPop( {
		level: 1
	} ) );
};

/*==============================================================================
Create Favicon
==============================================================================*/
$.renderBackground1 = function() {
  const c=$.ctxbg1,w=$.cbg1._lw,h=$.cbg1._lh;
  const wash=c.createRadialGradient(w*.68,h*.3,0,w*.52,h*.5,w*.82);
  wash.addColorStop(0,'#2a3560'); wash.addColorStop(.28,'#1a2748');
  wash.addColorStop(.62,'#101b34'); wash.addColorStop(1,'#070b18');
  c.fillStyle=wash; c.fillRect(0,0,w,h);
  const nebula=c.createRadialGradient(w*.22,h*.78,10,w*.28,h*.7,w*.45);
  nebula.addColorStop(0,'#3a1d4a55'); nebula.addColorStop(.55,'#1a2c5240'); nebula.addColorStop(1,'#0000');
  c.fillStyle=nebula; c.fillRect(0,0,w,h);
  const bloom=c.createRadialGradient(w*.78,h*.18,0,w*.78,h*.18,w*.32);
  bloom.addColorStop(0,'#4f7ea833'); bloom.addColorStop(1,'#0000');
  c.fillStyle=bloom; c.fillRect(0,0,w,h);
  const dots=$.artRandom(3849);
  for(let i=0;i<520;i++){
    const bright=i%7===0;
    c.fillStyle=bright?'#c9dff5':(i%3===0?'#7692b2':'#344561');
    c.globalAlpha=bright?0.45:0.28;
    c.fillRect(Math.floor(dots()*w),Math.floor(dots()*h),bright?2:1,bright?2:1);
  }
  c.globalAlpha=1;
};
$.artRandom = function(seed) {
  return () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
};
$.renderBackground2 = function() {
  const c=$.ctxbg2,w=$.cbg2._lw,h=$.cbg2._lh;
  c.strokeStyle='#6f8ab618'; c.lineWidth=1;
  for(const r of [90,150,210,280,360,450,545]){
    c.beginPath();c.arc(w*.62,h*.42,r,0,$.twopi);c.stroke();
  }
  c.strokeStyle='#93e5dd10'; c.lineWidth=3;
  c.beginPath(); c.arc(w*.62,h*.42,236,-0.9,0.55); c.stroke();
  c.lineWidth=1; c.setLineDash([3,14]); c.strokeStyle='#7c97c216';
  c.beginPath();c.moveTo(w*.62,0); c.lineTo(w*.62,h);
  c.moveTo(0,h*.42);c.lineTo(w,h*.42);c.stroke();c.setLineDash([]);
};
$.renderBackground3 = function() {
  const c=$.ctxbg3,w=$.cbg3._lw,h=$.cbg3._lh,dots=$.artRandom(451);
  for(let i=0;i<36;i++){
    const x=Math.floor(dots()*w),y=Math.floor(dots()*h);
    c.fillStyle=i%5===0?'#ec8da740':'#8ecbdf33';
    c.fillRect(x-3,y,7,1); c.fillRect(x,y-3,1,7);
    if(i%5===0){ c.fillStyle='#ec8da730'; c.beginPath(); c.arc(x,y,6,0,Math.PI*2); c.fill(); }
  }
};
$.renderBackground4 = function() {
  const c=$.ctxbg4,w=$.cbg4._lw,h=$.cbg4._lh;
  c.fillStyle='#97b3d728';
  for(let x=20;x<w;x+=50) for(let y=20;y<h;y+=50) c.fillRect(x,y,1,1);
  const planet=c.createRadialGradient(w*.12,h*.18,8,w*.12,h*.18,70);
  planet.addColorStop(0,'#3d5a8455'); planet.addColorStop(.7,'#1a274044'); planet.addColorStop(1,'#0000');
  c.fillStyle=planet; c.beginPath(); c.arc(w*.12,h*.18,70,0,Math.PI*2); c.fill();
};
$.renderForeground = function() {
  const c=$.ctxfg, g=c.createRadialGradient($.cw*.5,$.ch*.5,$.ch*.16,$.cw*.5,$.ch*.5,$.cw*.66);
  g.addColorStop(0,'#080d1800');g.addColorStop(1,'#080d1899');c.fillStyle=g;c.fillRect(0,0,$.cw,$.ch);
  c.strokeStyle='#8eb6c85e';c.lineWidth=1;c.strokeRect(11.5,11.5,$.cw-23,$.ch-23);
  c.strokeStyle='#a1ffe066';
  const s=18;
  c.beginPath();
  c.moveTo(11.5,11.5+s);c.lineTo(11.5,11.5);c.lineTo(11.5+s,11.5);
  c.moveTo($.cw-11.5-s,11.5);c.lineTo($.cw-11.5,11.5);c.lineTo($.cw-11.5,11.5+s);
  c.moveTo(11.5,$.ch-11.5-s);c.lineTo(11.5,$.ch-11.5);c.lineTo(11.5+s,$.ch-11.5);
  c.moveTo($.cw-11.5-s,$.ch-11.5);c.lineTo($.cw-11.5,$.ch-11.5);c.lineTo($.cw-11.5,$.ch-11.5-s);
  c.stroke();
};
$.renderInterface = function() {
  $.cabinet.hud();
  if ($.slow) {
    $.ctxmg.fillStyle='#60cfff11';$.ctxmg.fillRect(0,0,$.cw,$.ch);
  }
};
$.renderMinimap = function() {
	$.ctxmg.fillStyle = $.minimap.color;
	$.ctxmg.fillRect( $.minimap.x, $.minimap.y, $.minimap.width, $.minimap.height );

	$.ctxmg.fillStyle = 'hsla(0, 0%, 100%, 0.1)';
	$.ctxmg.fillRect( 
		Math.floor( $.minimap.x + -$.screen.x * $.minimap.scale ), 
		Math.floor( $.minimap.y + -$.screen.y * $.minimap.scale ), 
		Math.floor( $.cw * $.minimap.scale ), 
		Math.floor( $.ch * $.minimap.scale )
	);

	//$.ctxmg.beginPath();
	for( var i = 0; i < $.enemies.length; i++ ){
		var enemy = $.enemies[ i ],
			x = $.minimap.x + Math.floor( enemy.x * $.minimap.scale ),
			y = $.minimap.y + Math.floor( enemy.y * $.minimap.scale );
		if( $.util.pointInRect( x + 1, y + 1, $.minimap.x, $.minimap.y, $.minimap.width, $.minimap.height ) ) {
			//$.ctxmg.rect( x, y, 2, 2 );
			$.ctxmg.fillStyle = 'hsl(' + enemy.hue + ', ' + enemy.saturation + '%, 50%)';
			$.ctxmg.fillRect( x, y, 2, 2 );
		}
	}
	//$.ctxmg.fillStyle = '#f00';
	//$.ctxmg.fill();

	$.ctxmg.beginPath();
	for( var i = 0; i < $.bullets.length; i++ ){
		var bullet = $.bullets[ i ],
			x = $.minimap.x + Math.floor( bullet.x * $.minimap.scale ),
			y = $.minimap.y + Math.floor( bullet.y * $.minimap.scale );
		if( $.util.pointInRect( x, y, $.minimap.x, $.minimap.y, $.minimap.width, $.minimap.height ) ) {
			$.ctxmg.rect( x, y, 1, 1 );
		}
	}
	$.ctxmg.fillStyle = '#fff';
	$.ctxmg.fill();

	$.ctxmg.fillStyle = $.hero.fillStyle;
	$.ctxmg.fillRect( $.minimap.x + Math.floor( $.hero.x * $.minimap.scale ), $.minimap.y + Math.floor( $.hero.y * $.minimap.scale ), 2, 2 );

	$.ctxmg.strokeStyle = $.minimap.strokeColor;
	$.ctxmg.strokeRect( $.minimap.x - 0.5, $.minimap.y - 0.5, $.minimap.width + 1, $.minimap.height + 1 );
};

/*==============================================================================
Enemy Spawning
==============================================================================*/
$.getSpawnCoordinates = function( radius ) {
	var quadrant = Math.floor( $.util.rand( 0, 4 ) ),
		x,
		y,
		start;
	
	if( quadrant === 0){
		x = $.util.rand( 0, $.ww );
		y = -radius;
		start = 'top';
	} else if( quadrant === 1 ){
		x = $.ww + radius;
		y = $.util.rand( 0, $.wh );
		start = 'right';
	} else if( quadrant === 2 ) {
		x = $.util.rand( 0, $.ww );
		y = $.wh + radius;
		start = 'bottom';
	} else {
		x = -radius;
		y = $.util.rand( 0, $.wh );
		start = 'left';
	}

	return { x: x, y: y, start: start };
};

$.spawnEnemy = function( type ) {
	var params = $.definitions.enemies[ type ],
		coordinates = $.getSpawnCoordinates( params.radius );
	params.x = coordinates.x;
	params.y = coordinates.y;
	params.start = coordinates.start;
	params.type = type;
	return new $.Enemy( params );
};

$.spawnEnemies = function() {
	var floorTick = Math.floor( $.tick );
	for( var i = 0; i < $.level.distributionCount; i++ ) {
		var timeCheck = $.level.distribution[ i ];		
		if( $.levelDiffOffset > 0 ){
			timeCheck = Math.max( 1, timeCheck - ( $.levelDiffOffset * 2) );
		}
		if( floorTick % timeCheck === 0 ) {
			$.enemies.push( $.spawnEnemy( i ) );
		}
	}
};

/*==============================================================================
Events
==============================================================================*/
$.clearScreen = function() {
	$.ctxmg.clearRect( 0, 0, $.cw, $.ch );
};

$.updateDelta = function() { 
	var now = Date.now();
	$.dt = ( now - $.lt ) / ( 1000 / 60 );
	$.dt = ( $.dt < 0 ) ? 0.001 : $.dt;
	$.dt = ( $.dt > 10 ) ? 10 : $.dt;
	$.lt = now;
	$.elapsed += $.dt;
};

$.updateScreen = function() {
	var xSnap,
		xModify, 
		ySnap,
		yModify;

	if( $.hero.x < $.cw / 2 ) {
		xModify = $.hero.x / $.cw;
	} else if( $.hero.x > $.ww - $.cw / 2 ) {
		xModify = 1 - ( $.ww - $.hero.x ) / $.cw;
	} else {
		xModify = 0.5;		
	}

	if( $.hero.y < $.ch / 2 ) {
		yModify = $.hero.y / $.ch;
	} else if( $.hero.y > $.wh - $.ch / 2 ) {
		yModify = 1 - ( $.wh - $.hero.y ) / $.ch;
	} else {
		yModify = 0.5;		
	}

	xSnap = ( ( $.cw * xModify - $.hero.x ) - $.screen.x ) / 30;
	ySnap = ( ( $.ch * yModify - $.hero.y ) - $.screen.y ) / 30;	

	// ease to new coordinates
	$.screen.x += xSnap * $.dt;
	$.screen.y += ySnap * $.dt;

	// update rumble levels, keep X and Y changes consistent, apply rumble
	if( $.rumble.level > 0 ) {
		$.rumble.level -= $.rumble.decay;
		$.rumble.level = ( $.rumble.level < 0 ) ? 0 : $.rumble.level;			
		$.rumble.x = $.util.rand( -$.rumble.level, $.rumble.level );
		$.rumble.y = $.util.rand( -$.rumble.level, $.rumble.level );
	} else {
		$.rumble.x = 0;
		$.rumble.y = 0;
	}

	//$.screen.x -= $.rumble.x;
	//$.screen.y -= $.rumble.y;

	// animate background canvas (logical sizes, not the DPR backing store)
	$.parallaxLayer( $.cbg1 );
	$.parallaxLayer( $.cbg2 );
	$.parallaxLayer( $.cbg3 );
	$.parallaxLayer( $.cbg4 );

	$.cabinet.syncAim();
};

$.updateLevel = function() {
	if( $.level.kills >= $.level.killsToLevel ) {
		if( $.level.current + 1 < $.levelCount ){
			$.level.current++;
			$.level.kills = 0;
			$.level.killsToLevel = $.definitions.levels[ $.level.current ].killsToLevel;
			$.level.distribution = $.definitions.levels[ $.level.current ].distribution;
			$.level.distributionCount = $.level.distribution.length;
		} else {
			$.level.current++;
			$.level.kills = 0;
			// no more level definitions, so take the last level and increase the spawn rate slightly
			//for( var i = 0; i < $.level.distributionCount; i++ ) {
				//$.level.distribution[ i ] = Math.max( 1, $.level.distribution[ i ] - 5 );
			//}
		}
		$.levelDiffOffset = $.level.current + 1 - $.levelCount;
		$.levelPops.push( new $.LevelPop( {
			level: $.level.current + 1
		} ) );
	}
};

$.updatePowerupTimers = function() {
	// HEALTH
	if( $.powerupTimers[ 0 ] > 0 ){
		if( $.hero.life < 1 ) {
			$.hero.life += 0.001;
		}
		if( $.hero.life > 1 ) {
			$.hero.life = 1;
		}
		$.powerupTimers[ 0 ] -= $.dt;
	}

	// SLOW ENEMIES
	if( $.powerupTimers[ 1 ] > 0 ){
		$.slow = 1;
		$.powerupTimers[ 1 ] -= $.dt;
	} else {
		$.slow = 0;
	}

	// FAST SHOT
	if( $.powerupTimers[ 2 ] > 0 ){
		$.hero.weapon.fireRate = 2;
		$.hero.weapon.bullet.speed = 14;
		$.powerupTimers[ 2 ] -= $.dt;
	} else {
		$.hero.weapon.fireRate = 5;
		$.hero.weapon.bullet.speed = 10;
	}

	// TRIPLE SHOT
	if( $.powerupTimers[ 3 ] > 0 ){
		$.hero.weapon.count = 3;
		$.powerupTimers[ 3 ] -= $.dt;
	} else {
		$.hero.weapon.count = 1;
	}

	// PIERCE SHOT
	if( $.powerupTimers[ 4 ] > 0 ){
		$.hero.weapon.bullet.piercing = 1;
		$.powerupTimers[ 4 ] -= $.dt;
	} else {
		$.hero.weapon.bullet.piercing = 0;
	}
};	

$.spawnPowerup = function( x, y ) {
	if( Math.random() < 0.1 ) {
		var min = ( $.hero.life < 0.9 ) ? 0 : 1,
			type = Math.floor( $.util.rand( min, $.definitions.powerups.length ) ),
			params = $.definitions.powerups[ type ];
		params.type = type;
		params.x = x;
		params.y = y;
		$.powerups.push( new $.Powerup( params ) );
	}
};

/*==============================================================================
States
==============================================================================*/
$.setState = function(state) {
  if (state === $.state) return;
  $.cabinet.releaseInputs();
  if (state === 'menu') {
    $.reset();
    $.clearScreen();
  } else if (state === 'play') {
    $.lt = Date.now();
  } else if (state === 'gameover') {
    $.storage.score = Math.max($.storage.score, $.score);
    $.storage.level = Math.max($.storage.level, $.level.current);
    $.storage.rounds++;
    $.storage.kills += $.kills;
    $.storage.bullets += $.bulletsFired;
    $.storage.powerups += $.powerupsCollected;
    $.storage.time += Math.floor($.elapsed);
    $.updateStorage();
  }
  $.state = state;
  $.cabinet.state(state);
};

$.setupStates = function() {
  $.states.menu = () => {};
  $.states.pause = () => {};
  $.states.gameover = () => {};
	$.states['play'] = function() {
		$.updateDelta();
		$.updateScreen();
		$.updateLevel();
		$.updatePowerupTimers();
		$.spawnEnemies();
		$.enemyOffsetMod += ( $.slow ) ? $.dt / 3 : $.dt;
		
		// update entities	
		var i = $.enemies.length; while( i-- ){ $.enemies[ i ].update( i ) }
			i = $.explosions.length; while( i-- ){ $.explosions[ i ].update( i ) }
			i = $.powerups.length; while( i-- ){ $.powerups[ i ].update( i ) }
			i = $.particleEmitters.length; while( i-- ){ $.particleEmitters[ i ].update( i ) }
			i = $.textPops.length; while( i-- ){ $.textPops[ i ].update( i ) }
			i = $.levelPops.length; while( i-- ){ $.levelPops[ i ].update( i ) }
			i = $.bullets.length; while( i-- ){ $.bullets[ i ].update( i ) }
		$.hero.update();

		// render entities
		$.clearScreen();
		$.ctxmg.save();
		$.ctxmg.translate( $.screen.x - $.rumble.x, $.screen.y - $.rumble.y );
		i = $.enemies.length; while( i-- ){ $.enemies[ i ].render( i ) }
		i = $.explosions.length; while( i-- ){ $.explosions[ i ].render( i ) }
		i = $.powerups.length; while( i-- ){ $.powerups[ i ].render( i ) }
		i = $.particleEmitters.length; while( i-- ){ $.particleEmitters[ i ].render( i ) }
		i = $.textPops.length; while( i-- ){ $.textPops[ i ].render( i ) }		
		i = $.bullets.length; while( i-- ){ $.bullets[ i ].render( i ) }
		$.hero.render();		
		$.ctxmg.restore();		
		i = $.levelPops.length; while( i-- ){ $.levelPops[ i ].render( i ) }
		$.renderInterface();
		$.renderMinimap();

		// handle gameover
		if( $.hero.life <= 0 ) {
			var alpha = ( ( $.gameoverTick / $.gameoverTickMax ) * 0.8 );
				alpha = Math.min( 1, Math.max( 0, alpha ) );
			$.ctxmg.fillStyle = 'hsla(0, 100%, 0%, ' + alpha + ')';
			$.ctxmg.fillRect( 0, 0, $.cw, $.ch );
			if( $.gameoverTick < $.gameoverTickMax ){				
				$.gameoverTick += $.dt;				
			} else {
				$.setState( 'gameover' );
			}

			if( !$.gameoverExplosion ) {
				$.audio.play( 'death' );
				$.nudgeRumble(32);
				$.explosions.push( new $.Explosion( {
					x: $.hero.x + $.util.rand( -10, 10 ),
					y: $.hero.y + $.util.rand( -10, 10 ),
					radius: 50,
					hue: 0,
					saturation: 0
				} ) );
				$.particleEmitters.push( new $.ParticleEmitter( {
					x: $.hero.x,
					y: $.hero.y,
					count: 45,
					spawnRange: 10,
					friction: 0.95,
					minSpeed: 2,
					maxSpeed: 20,
					minDirection: 0,
					maxDirection: $.twopi,
					hue: 0,
					saturation: 0
				} ) );
				for( var i = 0; i < $.powerupTimers.length; i++ ){
					$.powerupTimers[ i ] = 0;
				}
				$.gameoverExplosion = 1;
			}		
		}

		// update tick	
		$.tick += $.dt;	

	};

};

$.loop = function() {
  requestAnimationFrame($.loop);
  $.states[$.state]();
};

/*==============================================================================
Start Game on Load
==============================================================================*/
window.addEventListener('load', () => { $.cabinet.init(); $.init(); $.cabinet.resize(); }, {once:true});