(function () {
  if (window.__ALTA_SELFIE) return;
  window.__ALTA_SELFIE = function () {
    return new Promise(function (resolve) {
      var done = false;
      var stream = null;

      var overlay = document.createElement('div');
      overlay.setAttribute('dir', 'rtl');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(8,12,11,.97);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;font-family:inherit;';

      var title = document.createElement('div');
      title.textContent = '\u0635\u0648\u0631\u0629 \u0627\u0644\u062d\u0636\u0648\u0631';
      title.style.cssText = 'color:#fff;font-size:20px;font-weight:800;';

      var sub = document.createElement('div');
      sub.textContent = '\u062e\u064f\u062f \u0633\u064a\u0644\u0641\u064a \u0648\u0634\u0643 \u0648\u0627\u0636\u062d \u0639\u0634\u0627\u0646 \u062a\u0633\u062c\u0644 \u062d\u0636\u0648\u0631\u0643.';
      sub.style.cssText = 'color:#c9d6d1;font-size:14px;text-align:center;max-width:320px;line-height:1.6;';

      var video = document.createElement('video');
      video.autoplay = true;
      video.muted = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      video.style.cssText = 'width:min(86vw,360px);aspect-ratio:3/4;object-fit:cover;border-radius:20px;background:#111;transform:scaleX(-1);box-shadow:0 10px 40px rgba(0,0,0,.5);';

      var err = document.createElement('div');
      err.style.cssText = 'color:#ffb9ab;font-size:14px;text-align:center;max-width:320px;line-height:1.7;display:none;';

      var row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;';

      function mkBtn(label, primary) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.style.cssText = 'border:0;border-radius:16px;padding:14px 24px;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;' +
          (primary ? 'background:#0f7a5a;color:#fff;' : 'background:#2a3230;color:#e6eeea;');
        return b;
      }

      var shoot = mkBtn('\u062e\u064f\u062f \u0627\u0644\u0635\u0648\u0631\u0629', true);
      var retry = mkBtn('\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a', true);
      var cancel = mkBtn('\u0625\u0644\u063a\u0627\u0621', false);
      retry.style.display = 'none';

      var canvas = document.createElement('canvas');

      function finish(blob) {
        if (done) return;
        done = true;
        if (stream) {
          try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
          stream = null;
        }
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        resolve(blob || null);
      }

      function fail(msg) {
        err.textContent = msg;
        err.style.display = 'block';
        shoot.style.display = 'none';
        retry.style.display = '';
        video.style.display = 'none';
      }

      function start() {
        err.style.display = 'none';
        shoot.style.display = '';
        retry.style.display = 'none';
        video.style.display = '';
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          fail('\u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0645\u0634 \u0628\u064a\u062f\u0639\u0645 \u0627\u0644\u0643\u0627\u0645\u064a\u0631\u0627. \u0627\u0641\u062a\u062d \u0627\u0644\u0623\u0628\u0644\u0643\u0646\u0634\u0646 \u0645\u0646 \u0633\u0641\u0627\u0631\u064a \u0623\u0648 \u0643\u0631\u0648\u0645 \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.');
          return;
        }
        navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } },
          audio: false
        }).then(function (s) {
          stream = s;
          video.srcObject = s;
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        }).catch(function (e) {
          var name = (e && e.name) || '';
          if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError') {
            fail('\u0627\u0644\u0643\u0627\u0645\u064a\u0631\u0627 \u0645\u0631\u0641\u0648\u0636\u0629. \u0644\u0627\u0632\u0645 \u062a\u0633\u0645\u062d \u0644\u0644\u0623\u0628\u0644\u0643\u0646\u0634\u0646 \u0628\u0627\u0644\u0643\u0627\u0645\u064a\u0631\u0627 \u0645\u0646 \u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u0645\u062a\u0635\u0641\u062d\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u0627\u0636\u063a\u0637 "\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a".');
          } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
            fail('\u0645\u0641\u064a\u0634 \u0643\u0627\u0645\u064a\u0631\u0627 \u0645\u062a\u0627\u062d\u0629 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632 \u062f\u0647.');
          } else {
            fail('\u0645\u0634 \u0642\u0627\u062f\u0631 \u0623\u0641\u062a\u062d \u0627\u0644\u0643\u0627\u0645\u064a\u0631\u0627. \u0627\u0642\u0641\u0644 \u0623\u064a \u0623\u0628\u0644\u0643\u0646\u0634\u0646 \u062a\u0627\u0646\u064a \u0628\u064a\u0633\u062a\u062e\u062f\u0645\u0647\u0627 \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.');
          }
        });
      }

      shoot.onclick = function () {
        if (!stream) { start(); return; }
        var w = video.videoWidth || 720;
        var h = video.videoHeight || 960;
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        ctx.save();
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, w, h);
        ctx.restore();
        var sent = false;
        function go(blob) { if (!sent) { sent = true; finish(blob); } }
        if (canvas.toBlob) {
          canvas.toBlob(function (b) {
            if (b) { go(b); return; }
            try {
              var data = canvas.toDataURL('image/jpeg', 0.82).split(',')[1];
              var bin = atob(data);
              var arr = new Uint8Array(bin.length);
              for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
              go(new Blob([arr], { type: 'image/jpeg' }));
            } catch (e) { go(null); }
          }, 'image/jpeg', 0.82);
        } else {
          go(null);
        }
      };
      retry.onclick = start;
      cancel.onclick = function () { finish(null); };

      overlay.appendChild(title);
      overlay.appendChild(sub);
      overlay.appendChild(video);
      overlay.appendChild(err);
      row.appendChild(shoot);
      row.appendChild(retry);
      row.appendChild(cancel);
      overlay.appendChild(row);
      document.body.appendChild(overlay);
      start();
    });
  };
})();
