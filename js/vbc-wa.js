/* Botón flotante de WhatsApp para las páginas legales (el resto de páginas lo crea vbc-extras.js). */
(function () {
  try {
    var css = document.createElement('style');
    css.textContent =
      '.vbc-whatsapp{position:fixed;right:20px;bottom:150px;z-index:8000;width:54px;height:54px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(37,211,102,.45);transition:transform .2s}' +
      '.vbc-whatsapp:hover{transform:scale(1.08)}' +
      '.vbc-whatsapp svg{width:30px;height:30px;fill:#fff}' +
      '@media(max-width:600px){.vbc-whatsapp{width:48px;height:48px;bottom:140px;right:14px}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.className = 'vbc-whatsapp';
    var isEn = (document.documentElement.lang || '').slice(0, 2) === 'en';
    a.href = 'https://wa.me/34670386418?text=' + (isEn ? 'Hi%2C%20I%27d%20like%20info%20about%20the%20tournaments%20(WEB)' : 'Hola%2C%20quiero%20info%20de%20los%20torneos%20(WEB)');
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'WhatsApp');
    a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.003 3C9.373 3 4 8.373 4 15c0 2.385.697 4.607 1.894 6.48L4 29l7.7-1.857A11.94 11.94 0 0 0 16.003 27C22.633 27 28 21.627 28 15S22.633 3 16.003 3zm0 21.8a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-3.67.885.92-3.58-.233-.37A9.77 9.77 0 0 1 6.2 15c0-5.413 4.39-9.8 9.803-9.8 5.41 0 9.797 4.387 9.797 9.8s-4.387 9.8-9.797 9.8zm5.37-7.34c-.295-.147-1.743-.86-2.013-.958-.27-.1-.467-.147-.663.147-.197.295-.76.958-.93 1.155-.172.197-.344.222-.64.074-.295-.147-1.244-.458-2.37-1.46-.876-.78-1.467-1.745-1.64-2.04-.17-.295-.018-.455.13-.6.133-.132.295-.344.443-.516.148-.172.197-.295.295-.49.1-.198.05-.37-.024-.516-.074-.148-.663-1.6-.908-2.19-.24-.575-.483-.497-.663-.506l-.565-.01c-.197 0-.516.074-.787.37-.27.295-1.033 1.01-1.033 2.46s1.057 2.853 1.205 3.05c.147.197 2.08 3.176 5.04 4.454.704.304 1.254.485 1.683.62.707.225 1.35.193 1.858.117.567-.085 1.743-.713 1.99-1.4.245-.688.245-1.277.172-1.4-.074-.123-.27-.197-.565-.345z"/></svg>';
    document.body.appendChild(a);
  } catch (e) {}
})();
