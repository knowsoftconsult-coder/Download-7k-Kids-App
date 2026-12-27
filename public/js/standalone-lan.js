/**
 * Old bottom-left "Wi‑Fi link" button removed.
 * LAN URL + join code are in the Multi-Client panel (multiclient.js).
 */
(function () {
  function remove() {
    var el = document.getElementById('standalone-lan-bar');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', remove);
  else remove();
  setInterval(remove, 3000);
})();
