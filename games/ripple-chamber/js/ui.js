'use strict';

var UI = (function () {
  $(function() {
    var resize = function() {
      var h = $(window).height();
      var w = $(window).width();
      var header = w < 768 ? 64 : 72;
      if (w < 768) {
        var chamber = Math.round(Math.min(w - 28, Math.max(200, h * 0.38), 340));
        $('#detector').width(chamber).height(chamber);
        if (detector.width != chamber) detector.init(chamber);
        var used = header + chamber + 86;
        var tabH = Math.max(180, h - used);
        $('.scrollable').height(tabH + 'px');
        $('#column-lab, #column-tabs').removeAttr('style');
      } else {
        var size = 400;
        if (w >= 1200) size = 520;
        else if (w >= 992) size = 420;
        else size = 320;
        $('#detector').width(size).height(size);
        if (detector.width != size) detector.init(size);
        var colH = h - header - 16;
        $('.visible-md-block > .panel .scrollable, .visible-lg-block > .panel .scrollable').height(colH + 'px');
        $('#column-side-right .scrollable').css('height', 'auto');
        $('#column-lab, #column-tabs').removeAttr('style');
      }

      var types = ['research', 'hr', 'upgrades'];
      if (w < 992) {
        for (var i = 0; i < types.length; i++) {
          if ($('#' + types[i] + 'Content').parent().attr('id') == types[i] + 'Large') {
            $('#' + types[i] + 'Content').detach().appendTo('#' + types[i]);
          }
        }
      } else {
        for (var i = 0; i < types.length; i++) {
          if ($('#' + types[i] + 'Content').parent().attr('id') != types[i] + 'Large') {
            $('#' + types[i] + 'Content').detach().appendTo('#' + types[i] + 'Large');
          }
        }
      }
    };

    $(window).resize(resize);
    resize();
  });

  var showModal = function(title, text) {
    var $modal = $('#infoBox');
    $modal.find('#infoBoxLabel').text(title);
    $modal.find('.modal-body').html(text);
    $modal.modal({show: true});
  };

  var showLevels = function(level) {
    $('#infoBox').find('[data-min-level]').each(function() {
      if (level >= $(this).data('min-level')) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  };

  var showUpdateValue = function(ident, num) {
    if (num != 0) {
      var formatted = Helpers.formatNumberPostfix(num);
      var insert;
      if (num > 0) {
        insert = $("<div></div>").attr("class", "update-plus").html("+" + formatted);
      } else {
        insert = $("<div></div>").attr("class", "update-minus").html(formatted);
      }
      showUpdate(ident, insert);
    }
  };

  var showUpdate = function(ident, insert) {
    var elem = $(ident);
    elem.append(insert);
    insert.animate({
      "bottom":"+=30px",
      "opacity": 0
    }, { duration: 500, complete: function() {
      $(this).remove();
    }});
  };

  var showAchievement = function(obj) {
    var alert = $('<div class="alert alert-success alert-dismissible" role="status">' +
      '<button type="button" class="close" data-dismiss="alert"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>' +
      '<span class="icon ' + obj.icon + ' alert-glyph"></span> <span class="alert-text"></span>' +
      '</div>');
    alert.find('.alert-text').text(obj.description);
    var box = $('#achievements-container');
    box.prepend(alert);
    box.children().slice(3).remove();
    window.setTimeout(function() {
      alert.slideUp(300, function() { alert.remove(); });
    }, 2200);
  };

  return {
    showAchievement: showAchievement,
    showModal: showModal,
    showLevels: showLevels,
    showUpdateValue: showUpdateValue
  };
})();

(function() {
    var hidden = "hidden";
    if (hidden in document)
        document.addEventListener("visibilitychange", onchange);
    else if ((hidden = "mozHidden") in document)
        document.addEventListener("mozvisibilitychange", onchange);
    else if ((hidden = "webkitHidden") in document)
        document.addEventListener("webkitvisibilitychange", onchange);
    else if ((hidden = "msHidden") in document)
        document.addEventListener("msvisibilitychange", onchange);
    else if ('onfocusin' in document)
        document.onfocusin = document.onfocusout = onchange;
    else
        window.onpageshow = window.onpagehide = window.onfocus = window.onblur = onchange;

    function onchange (evt) {
        var v = 'visible', h = 'hidden',
            evtMap = { focus:v, focusin:v, pageshow:v, blur:h, focusout:h, pagehide:h };
        evt = evt || window.event;
        if (evt.type in evtMap)
            detector.visible = evtMap[evt.type] == 'visible';
        else
            detector.visible = !this[hidden];
    }
})();
