// Navbar Shadow on Scroll
window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 0);
});


// Reveal Animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", revealSections);

function revealSections() {

  const triggerBottom = window.innerHeight / 1.2;

  sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    if(sectionTop < triggerBottom){
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }

  });
}

// Initial Hidden State
sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition = "all 1s ease";
});