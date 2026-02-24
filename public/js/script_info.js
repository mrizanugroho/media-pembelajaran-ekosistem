document.addEventListener("DOMContentLoaded", () => {

  /* animasi muncul bertahap */
  const sections = document.querySelectorAll(".info-section");

  sections.forEach((sec, i) => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(20px)";

    setTimeout(() => {
      sec.style.transition = "0.6s";
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }, 300 * i);
  });

  /* optional: update progress sidebar */
  if (window.__setKuis1Progress) {
    window.__setKuis1Progress(100);
  }

});
