const NAV = `
<nav class="nav">
  <div class="nav-inner">
    <a href="index.html" class="nav-brand">
      <div class="nav-brand-icon">M</div>
      <span class="nav-brand-name">MMC Digital Labs</span>
    </a>
    <div class="nav-links">
      <a href="ebooks.html">Ebooks</a>
      <a href="apps.html">Apps</a>
      <a href="accesorios.html">Accesorios</a>
      <a href="colecciones.html">Colecciones</a>
      <a href="otros.html">Otros</a>
    </div>
    <a href="https://example.com/checkout" class="nav-cta" target="_blank">Comprar</a>
    <button class="mobile-toggle" onclick="document.getElementById('mob').style.display=document.getElementById('mob').style.display==='block'?'none':'block'">
      <i class="fas fa-bars"></i>
    </button>
  </div>
  <div class="mobile-menu" id="mob">
    <a href="ebooks.html">Ebooks</a>
    <a href="apps.html">Apps</a>
    <a href="accesorios.html">Accesorios</a>
    <a href="colecciones.html">Colecciones</a>
    <a href="otros.html">Otros</a>
    <a href="https://example.com/checkout" target="_blank" style="color:var(--green);font-weight:600;">Comprar ahora →</a>
  </div>
</nav>`;

const FOOTER = `
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-top">
      <div>
        <div class="footer-brand">MMC Digital Labs</div>
        <div class="footer-brand-desc">Productos digitales para profesionales y emprendedores.</div>
        <div class="social-links" style="margin-top:12px;">
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Productos</h4>
        <a href="ebooks.html">Ebooks</a>
        <a href="apps.html">Apps</a>
        <a href="accesorios.html">Accesorios</a>
        <a href="colecciones.html">Colecciones</a>
        <a href="otros.html">Otros</a>
      </div>
      <div class="footer-col">
        <h4>Empresa</h4>
        <a href="#">Nosotros</a>
        <a href="#">Contacto</a>
        <a href="#">Afiliados</a>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <a href="#">Términos</a>
        <a href="#">Privacidad</a>
        <a href="#">Reembolsos</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 MMC Digital Labs. Todos los derechos reservados.</span>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('mmc-nav').outerHTML = NAV;
  document.getElementById('mmc-footer').outerHTML = FOOTER;
  setTimeout(() => {
    document.querySelectorAll('.nav-links a').forEach(a => {
      if (a.href === location.href) a.classList.add('active');
    });
  }, 0);
});
