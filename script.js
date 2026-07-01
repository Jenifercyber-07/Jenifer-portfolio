const navToggle = document.getElementById('navToggle');
  const sidebar = document.getElementById('sidebar');
  navToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#sideLinks a').forEach(a => {
    a.addEventListener('click', () => {
      sidebar.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('#sideLinks a');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = document.querySelector(`#sideLinks a[href="#${entry.target.id}"]`);
      if(!link) return;
      if(entry.isIntersecting){
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

 document.getElementById('resumeBtn').addEventListener('click', function (e) {
    e.preventDefault();

    const link = document.createElement('a');
    link.href = 'resume/Jenifer_resume.pdf';
    link.download = 'Jenifer_resume.pdf';
    link.click();
});
  const certModal = document.getElementById('certModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSource = document.getElementById('modalSource');
  const modalImg = document.getElementById('modalImg');

  document.querySelectorAll('.view-cert').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.cert-card');
      modalTitle.textContent = card.dataset.title;
      modalSource.textContent = card.dataset.source;
      const imgSrc = card.dataset.img;
      modalImg.innerHTML = imgSrc ? `<img src="${imgSrc}" alt="${card.dataset.title} certificate">` : 'Certificate image';
      certModal.classList.add('open');
    });
  });
  document.getElementById('modalClose').addEventListener('click', () => certModal.classList.remove('open'));
  certModal.addEventListener('click', (e) => { if(e.target === certModal) certModal.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') certModal.classList.remove('open'); });
/* ==========================================
      OTHER PROJECTS HORIZONTAL SLIDER
========================================== */

const slider = document.getElementById("projectsSlider");
const nextBtn = document.getElementById("projectNext");
const prevBtn = document.getElementById("projectPrev");

if (slider && nextBtn && prevBtn) {

    const scrollAmount = 390;

    nextBtn.addEventListener("click", () => {

        slider.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });

    });

    prevBtn.addEventListener("click", () => {

        slider.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });

    });

    // Mouse Wheel Horizontal Scroll

    slider.addEventListener("wheel", (e) => {

        e.preventDefault();

        slider.scrollLeft += e.deltaY;

    }, { passive: false });

}

