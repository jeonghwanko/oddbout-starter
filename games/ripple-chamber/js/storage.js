/** Namespaced localStorage so a restart cannot wipe other oddbout.com games. */
var ObjectStorage = (function() {
  'use strict';
  var PREFIX = 'ripple-chamber:';
  try {
    var _s = localStorage;
    return {
      save: function(key, item) {
        _s.setItem(PREFIX + key, JSON.stringify(item, function(k, val) {
          if (k == '$$hashKey') return undefined;
          return val;
        }));
      },
      load: function(key) {
        var raw = _s.getItem(PREFIX + key);
        return raw ? JSON.parse(raw) : null;
      },
      clear: function() {
        var keys = [];
        for (var i = 0; i < _s.length; i++) {
          var k = _s.key(i);
          if (k && k.indexOf(PREFIX) === 0) keys.push(k);
        }
        keys.forEach(function(k) { _s.removeItem(k); });
      }
    };
  } catch (e) {
    return {
      save: function() {},
      load: function() { return null; },
      clear: function() {}
    };
  }
}());
