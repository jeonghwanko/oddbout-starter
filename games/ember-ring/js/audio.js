$.audio = {
	ctx: null,
	buffers: {},
	play: function( sound ) {
		if( !$.mute ){
			if( !$.audio.ctx ) {
				var AC = window.AudioContext || window.webkitAudioContext;
				if( !AC ) {
					return;
				}
				$.audio.ctx = new AC();
			}
			if( $.audio.ctx.state === 'suspended' ) {
				$.audio.ctx.resume();
			}
			var list = $.audio.buffers[ sound ];
			if( !list || !list.length ) {
				return;
			}
			var buffer = list.length > 1 ? list[ Math.floor( $.util.rand( 0, list.length ) ) ] : list[ 0 ];
			var src = $.audio.ctx.createBufferSource();
			src.buffer = buffer;
			src.connect( $.audio.ctx.destination );
			src.start( 0 );
		}
	}
};

$.audio.decodeJsfxr = function( params ) {
	var dataUrl = jsfxr( params );
	var comma = dataUrl.indexOf( ',' );
	var binary = atob( dataUrl.slice( comma + 1 ) );
	var bytes = new Uint8Array( binary.length );
	for( var i = 0; i < binary.length; i++ ) {
		bytes[ i ] = binary.charCodeAt( i );
	}
	var view = new DataView( bytes.buffer );
	var channels = view.getUint16( 22, true );
	var sampleRate = view.getUint32( 24, true );
	var bits = view.getUint16( 34, true );
	var dataOffset = 44;
	for( var o = 12; o + 8 < bytes.length; ) {
		var id = String.fromCharCode( bytes[ o ], bytes[ o + 1 ], bytes[ o + 2 ], bytes[ o + 3 ] );
		var size = view.getUint32( o + 4, true );
		if( id === 'data' ) {
			dataOffset = o + 8;
			break;
		}
		o += 8 + size;
	}
	var samples = Math.floor( ( bytes.length - dataOffset ) / ( bits / 8 * channels ) );
	var offline = ( window.AudioContext || window.webkitAudioContext );
	// Build a bare buffer without starting hardware I/O: use a 1-sample context if needed later.
	if( !$.audio._scratch ) {
		$.audio._scratch = new offline();
	}
	var buffer = $.audio._scratch.createBuffer( channels, samples, sampleRate );
	for( var c = 0; c < channels; c++ ) {
		var chan = buffer.getChannelData( c );
		for( var s = 0; s < samples; s++ ) {
			var index = dataOffset + ( s * channels + c ) * 2;
			var v = view.getInt16( index, true );
			chan[ s ] = v / 32768;
		}
	}
	return buffer;
};

for( var k in $.definitions.audio ) {
	$.audio.buffers[ k ] = [];
	$.definitions.audio[ k ].params.forEach( function( elem ) {
		$.audio.buffers[ k ].push( $.audio.decodeJsfxr( elem ) );
	} );
}
