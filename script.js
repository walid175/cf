window.addEventListener("scroll", function(){
  const navbar = document.getElementById("navbar");
  if(window.scrollY > 60) navbar.classList.add("shrink");
  else navbar.classList.remove("shrink");
});
lucide.createIcons();

// Typing effect
const text = "نقدم حلول إنشائية متكاملة: الحفر، الترحيل، الردم، الهدم وتأجير المعدات الثقيلة مع التزام تام بمعايير الجودة والسلامة.";
let i = 0;
function typeWriter() {
  if(i < text.length){
    document.getElementById("typing-text").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 30);
  }
}
window.addEventListener('load', () => {
  document.querySelector('.hero-inner').classList.add('visible');
  typeWriter();
});

// Parallax scroll
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('.parallax-item').forEach((el, idx)=>{
    const speed = 0.25 + idx*0.05;
    el.style.transform = `translateY(${scrollY*speed}px)`;
  });
});

// aboutr\
  // Lucide icons
  lucide.createIcons();

  // Fade-up عند scroll
  function revealFadeUp() {
    document.querySelectorAll('.fade-up').forEach(el=>{
      const top = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if(top < windowHeight - 100){
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  }
  window.addEventListener('scroll', revealFadeUp);
  window.addEventListener('load', revealFadeUp);
  // Parallax بسيط للصورة عند التمرير
window.addEventListener('scroll', () => {
  const image = document.querySelector('.about-image img');
  const scrollY = window.scrollY;
  image.style.transform = `translateY(${scrollY * 0.1}px) scale(1.05)`;
});
// حركة Parallax للصورة
window.addEventListener('scroll', () => {
  const img = document.querySelector('.about-image img');
  const scrollY = window.scrollY;
  img.style.transform = `translateY(${scrollY * 0.08}px) scale(1.05)`;
});

// Lucide icons
lucide.createIcons();
