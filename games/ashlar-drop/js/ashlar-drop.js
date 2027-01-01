/* global jQuery */
(function ($) {
  "use strict";
  var theme = {
    background: "#2f2b26",
    backgroundGrid: "#3f3a34",
    primary: null,
    secondary: null,
    stroke: "#1c1916",
    innerStroke: null,
    strokeWidth: 2,
    blocks: {
      line: "#6a7a7a",
      square: "#c4a574",
      arrow: "#8a8170",
      rightHook: "#b56a4a",
      leftHook: "#5e6b4a",
      rightZag: "#5a5368",
      leftZag: "#a89070"
    }
  };
  $(function () {
    $(".game").blockrain({
      autoplay: false,
      showFieldOnStart: true,
      asdwKeys: true,
      playText: "Set a course of ashlar.",
      playButtonText: "Begin",
      gameOverText: "The wall is full",
      restartButtonText: "Try again",
      scoreText: "Score",
      theme: theme
    });
  });
})(jQuery);
