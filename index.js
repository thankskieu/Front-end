document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("#navbarNav .nav-link");

  links.forEach(link => {
    link.addEventListener("click", function () {
      links.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
});
function goToContact() {
  const modal = bootstrap.Modal.getInstance(document.querySelector('.modal.show'));
  if (modal) modal.hide();

  setTimeout(() => {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  }, 300);
}
AOS.init({
  duration: 1000,
  once: true
});
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
        bsCollapse.hide(); // thu gọn menu lại
      }
    });
  });
});