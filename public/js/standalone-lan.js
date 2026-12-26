/**
 * Small Wi‑Fi button, bottom-left. No long explanation.
 */
(function () {
  function mount() {
    if (document.getElementById('standalone-lan-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'standalone-lan-bar';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:13000;';
    bar.innerHTML = '<button type="button" class="btn btn-sm btn-secondary" id="btn-copy-lan">Wi‑Fi link</button>';
    document.body.appendChild(bar);

    fetch('/api/standalone/info').then(function (r) { return r.json(); }).then(function (info) {
      var btn = document.getElementById('btn-copy-lan');
      if (btn && info.lanUrls && info.lanUrls[0]) {
        btn.onclick = function () {
          navigator.clipboard.writeText(info.lanUrls[0]).then(function () {
            btn.textContent = 'Copied';
            setTimeout(function () { btn.textContent = 'Wi‑Fi link'; }, 1200);
          });
        };
      }
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
