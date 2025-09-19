(function() {
  function ready(fn) {
    if (document.readyState !== 'loading'){
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(function() {
    // Placeholder: attach interactions if/when specified in Figma interactions
    // For example, tapping category pills could filter cards if there were data.
    // Keeping structure minimal as per static export requirement.
  });
})();
