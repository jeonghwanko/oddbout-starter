/*==============================================================================
Init
==============================================================================*/
$.LevelPop = function( opt ) {
	for( var k in opt ) {
		this[k] = opt[k];
	}
	this.x = $.cw - 20;
	this.y = $.ch - 20;
	this.tick = 0;
	this.tickMax = 150;
	this.baseAlpha = 0.55;
	$.waveBurst = { tick: 0, tickMax: 70, level: this.level };
	if ($.nudgeRumble) $.nudgeRumble(8);
	if( $.tick != 0 ) {
		$.audio.play( 'levelup' );
	}
};

/*==============================================================================
Update
==============================================================================*/
$.LevelPop.prototype.update = function( i ) {
	if( this.tick >= this.tickMax ) {
		$.levelPops.splice( i, 1 );
	} else {
		this.tick += $.dt;
	}
};

/*==============================================================================
Render
==============================================================================*/
$.LevelPop.prototype.render = function( i ) {
	var life = this.tick / this.tickMax;
	var alpha;
	if( this.tick < this.tickMax * 0.2 ) {
		alpha = ( this.tick / ( this.tickMax * 0.2 ) ) * this.baseAlpha;
	} else if( this.tick > this.tickMax - this.tickMax * 0.3 ) {
		alpha = ( ( this.tickMax - this.tick ) / ( this.tickMax * 0.3 ) ) * this.baseAlpha;
	} else {
		alpha = this.baseAlpha;
	}
	alpha = Math.min( 1, Math.max( 0, alpha ) );

	// center banner
	var cx = -$.screen.x + $.cw / 2;
	var cy = -$.screen.y + $.ch * 0.28;
	var pop = 1 + Math.max(0, 0.18 - life) * 1.4;
	$.ctxmg.save();
	$.ctxmg.globalAlpha = Math.min(1, alpha * 1.6);
	$.ctxmg.beginPath();
	$.text( {
		ctx: $.ctxmg,
		x: cx,
		y: cy,
		text: 'WAVE ' + $.util.pad( this.level, 2 ),
		hspacing: 3,
		vspacing: 0,
		halign: 'center',
		valign: 'center',
		scale: Math.round(8 * pop),
		snap: 1,
		render: 1
	} );
	$.ctxmg.fillStyle = 'hsla(160, 90%, 88%, 1)';
	$.ctxmg.shadowColor = '#a1ffe0';
	$.ctxmg.shadowBlur = 18;
	$.ctxmg.fill();
	$.ctxmg.restore();

	// expanding ring
	if (life < 0.55) {
		$.ctxmg.save();
		$.ctxmg.strokeStyle = 'hsla(160, 100%, 80%, ' + (0.7 * (1 - life / 0.55)) + ')';
		$.ctxmg.lineWidth = 3;
		$.ctxmg.beginPath();
		$.ctxmg.arc(cx, cy, 30 + life * 280, 0, Math.PI * 2);
		$.ctxmg.stroke();
		$.ctxmg.restore();
	}

	// quieter corner numeral
	$.ctxmg.beginPath();
	$.text( {
		ctx: $.ctxmg,
		x: this.x,
		y: this.y,
		text: $.util.pad( this.level, 2 ),
		hspacing: 3,
		vspacing: 0,
		halign: 'right',
		valign: 'bottom',
		scale: 10,
		snap: 1,
		render: 1
	} );
	$.ctxmg.fillStyle = 'hsla(0, 0%, 100%, ' + (alpha * 0.45) + ')';
	$.ctxmg.fill();
};
