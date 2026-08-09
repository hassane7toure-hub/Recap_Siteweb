(function (global) {
  "use strict";

  function renderQrToCanvas(canvas, text, options) {
    if (!canvas || !text || typeof qrcode !== "function") return false;
    const size = (options && options.size) || 160;
    const margin = (options && options.margin) || 2;
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    const count = qr.getModuleCount();
    const cell = Math.floor((size - margin * 2) / count);
    const dim = cell * count + margin * 2;
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = "#07111f";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.isDark(row, col)) {
          ctx.fillRect(margin + col * cell, margin + row * cell, cell, cell);
        }
      }
    }
    return true;
  }

  function initCardQr() {
    const canvas = document.getElementById("card-qr");
    if (!canvas || !global.SITE_CONFIG) return;
    const cfg = global.SITE_CONFIG;
    const url =
      cfg.canonicalUrl.replace(/\/?$/, "/") +
      (cfg.cardShareHash || "#carte").replace(/^#/, "#");
    renderQrToCanvas(canvas, url, { size: 168, margin: 2 });
    const label = document.getElementById("card-qr-label");
    if (label) {
      label.textContent = url;
    }
  }

  global.CardQr = { renderQrToCanvas: renderQrToCanvas, initCardQr: initCardQr };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCardQr);
  } else {
    initCardQr();
  }
})(typeof window !== "undefined" ? window : globalThis);
