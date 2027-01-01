/*==============================================================================
Init
==============================================================================*/
$.Explosion = function( opt ) {
	for( var k in opt ) {
		this[k] = opt[k];
	}
	this.tick = 0;
	this.tickMax = 32;
	if( $.nudgeRumble ) {
		$.nudgeRumble( Math.max( 10, Math.min( 22, ( this.radius || 20 ) * 0.22 ) ) );
	}
	if( $.slow ) {
		$.audio.play( 'explosionAlt' );
	} else {
		$.audio.play( 'explosion' );
	}
};

/*==============================================================================
Update
==============================================================================*/
$.Explosion.prototype.update = function( i ) {
	if( this.tick >= this.tickMax ) {
		$.explosions.splice( i, 1 );
	} else {
		this.tick += $.dt;
	}
};

/*==============================================================================
Render
==============================================================================*/
$.Explosion.prototype.render = function( i ) {
	if( $.util.arcInRect( this.x, this.y, this.radius, -$.screen.x, -$.screen.y, $.cw, $.ch ) ) {
		var t = this.tick / this.tickMax,
			radius = 1 + ( this.tick / ( this.tickMax / 2 ) ) * this.radius * 1.25,
			lineWidth = $.util.rand( 2, this.radius / 1.6 );
		$.util.strokeCircle( $.ctxmg, this.x, this.y, radius, 'hsla(' + this.hue + ', ' + this.saturation + '%, ' + $.util.rand( 55, 90 ) + '%, ' + Math.min( 1, Math.max( 0, ( 1 - t ) ) ) + ')', lineWidth);
		$.ctxmg.beginPath();
		var size = $.util.rand( 1.6, 3.2 );
		for( var n = 0; n < 36; n++ ) {
			var angle = $.util.rand( 0, $.twopi ),
				x = this.x + Math.cos( angle ) * radius,
				y = this.y + Math.sin( angle ) * radius;
			$.ctxmg.rect( x - size / 2, y - size / 2, size, size );
		}
		$.ctxmg.fillStyle = 'hsla(' + this.hue + ', ' + this.saturation + '%, ' + $.util.rand( 70, 100 ) + '%, 1)';
		$.ctxmg.fill();

		$.ctxmg.fillStyle = 'hsla(' + this.hue + ', ' + this.saturation + '%, 58%, ' + Math.min( 1, Math.max( 0, ( 0.14 - t * 0.14 ) ) ) + ')';
		$.ctxmg.fillRect( -$.screen.x, -$.screen.y, $.cw, $.ch );
	}
};
