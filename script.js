window.addEventListener('load', () => {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.08 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Loader
  gsap.timeline()
    .from('#loader span', { opacity: 0, letterSpacing: '0.8em', duration: 1.2, ease: 'power2.out' })
    .to('#loader', { yPercent: -100, duration: 0.9, ease: 'power3.inOut', delay: 0.3 })
    .set('#loader', { display: 'none' });

  if (reduce) return;

  // Hero text entrance
  gsap.from('.hero-text > :not(h1)', { y: 40, opacity: 0, duration: 1.1, stagger: 0.15, delay: 2.2, ease: 'power3.out' });
gsap.from('.hero h1 .inner', { yPercent: 110, duration: 1.3, stagger: 0.15, delay: 1.9, ease: 'power4.out' });
  gsap.from('.hero-photo', { opacity: 0, scale: 1.04, duration: 1.4, delay: 2.0, ease: 'power2.out' });

  // Smooth slow photo drift while scrolling
  gsap.to('.hero-photo img', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  // Think. Create. Build.
  const lines = gsap.utils.toArray('.philosophy .line');
const tl = gsap.timeline({
  scrollTrigger: { trigger: '.philosophy', start: 'top top', end: '+=2000', scrub: 1, pin: true }
});
lines.forEach((el, i) => {
  tl.to(el, { opacity: 1, x: 40, duration: 1 }, i)
    .to(el, { opacity: 0.15, x: 0, duration: 1 }, i + 1.2);
});
// आख़िरी शब्द चमकता रहे
tl.to(lines[lines.length - 1], { opacity: 1, x: 40, duration: 1 }, lines.length + 0.2);

  // Journey, services, work, studying, contact
  const reveal = (selector) => {
    gsap.utils.toArray(selector).forEach((el) => {
      gsap.from(el, {
        y: 50, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  };
  reveal('.journey li');
  reveal('.services li');
  reveal('.case');
  gsap.to('.work-progress', {
  scaleY: 1, ease: 'none',
  scrollTrigger: { trigger: '.work-split', start: 'top 70%', end: 'bottom 60%', scrub: true }
});
  reveal('.studying p');
  reveal('.contact > *');
  gsap.to('.journey .progress', {
  scaleY: 1, ease: 'none',
  scrollTrigger: { trigger: '.journey ol', start: 'top 70%', end: 'bottom 60%', scrub: true }
});

  // Play the video only when visible
  const v = document.querySelector('.video-wrap video');
  if (v) {
    ScrollTrigger.create({
      trigger: v, start: 'top 70%', end: 'bottom 20%',
      onEnter: () => v.play().catch(() => {}),
      onLeave: () => v.pause(),
      onEnterBack: () => v.play().catch(() => {}),
      onLeaveBack: () => v.pause()
    });
  }
})
const photo = document.querySelector('.hero-photo');
const img = document.querySelector('.hero-photo img');
if (photo && window.matchMedia('(hover:hover)').matches) {
  photo.addEventListener('mousemove', (e) => {
    const r = photo.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(img, { rotationY: x * 10, rotationX: -y * 10, duration: 0.6, ease: 'power2.out' });
  });
  photo.addEventListener('mouseleave', () => {
    gsap.to(img, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'power2.out' });
  });
}