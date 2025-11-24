document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // === HERO TIMELINE ===
  const tl = gsap.timeline({
    defaults: { ease: 'power2.out', duration: 0.8 },
  });

  // 1. top-info items
  tl.from('.advent-top-item', {
    y: -20,
    opacity: 0,
    stagger: 0.12,
  });

  // 2. Title
  tl.from(
    '.advent-title',
    {
      scale: 0.9,
      opacity: 0,
    },
    '-=0.4'
  );

  // 3. Subtitle
  tl.from(
    '.advent-subtitle',
    {
      y: 20,
      opacity: 0,
    },
    '-=0.5'
  );

  // 4. Text
  tl.from(
    '.advent-text',
    {
      y: 25,
      opacity: 0,
    },
    '-=0.6'
  );

  // 5. Button
  tl.from(
    '.advent-btn',
    {
      y: 20,
      opacity: 0,
    },
    '-=0.6'
  );

  // === BUTTON PULSE (soft, infinite) ===
  gsap.to('.advent-btn', {
    scale: 1.04,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  const formatSection = document.querySelector('.advent-format');

  const formatTl = gsap.timeline({
    scrollTrigger: {
      trigger: formatSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: { ease: 'power2.out', duration: 0.8 },
  });

  // 1. Title bow + title
  formatTl
    .from('.advent-format .format-title-bow', { opacity: 0, y: -20 })
    .from('.advent-format .format-title', { opacity: 0, y: 20 }, '-=0.4')
    .from('.advent-format .format-subtitle', { opacity: 0, y: 20 }, '-=0.4');

  // 2. Frame block
  formatTl
    .from('.advent-format .frame-title', { opacity: 0, y: 25 }, '-=0.3')
    .from(
      '.advent-format .frame-text',
      {
        opacity: 0,
        y: 25,
        stagger: 0.15,
      },
      '-=0.5'
    );

  // 3. Tree image
  formatTl.from(
    '.advent-format .format-tree',
    {
      opacity: 0,
      y: 30,
    },
    '-=0.4'
  );

  // 4. Middle text
  formatTl.from(
    '.advent-format .format-mid-text',
    {
      opacity: 0,
      y: 25,
    },
    '-=0.3'
  );

  // 5. Steps
  formatTl.from(
    '.advent-format .format-steps .step-item',
    {
      opacity: 0,
      y: 25,
      stagger: 0.2,
    },
    '-=0.2'
  );

  formatTl.from(
    '.advent-format .format-steps .step-arrow',
    {
      opacity: 0,
      scale: 0.9,
      stagger: 0.2,
    },
    '-=0.4'
  );

  // === FLOATING ARROW ===
  gsap.to('.advent-format .step-arrow', {
    y: 8,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  const whoSection = document.querySelector('.advent-who');

  const whoTl = gsap.timeline({
    scrollTrigger: {
      trigger: whoSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: { ease: 'power2.out', duration: 0.8 },
  });

  // 1. Title + subtitle
  whoTl
    .from('.advent-who .who-title', { opacity: 0, y: 25 })
    .from('.advent-who .who-subtitle', { opacity: 0, y: 25 }, '-=0.5');

  // 2. List items (li)
  whoTl.from(
    '.advent-who .who-item',
    {
      opacity: 0,
      y: 30,
      stagger: 0.18,
    },
    '-=0.4'
  );

  // 3. Icons inside items (small stagger)
  whoTl.from(
    '.advent-who .who-icon',
    {
      opacity: 0,
      scale: 0.9,
      stagger: 0.15,
    },
    '-=0.6'
  );

  // === BUTTON PULSE (unique!) ===
  gsap.to('.advent-who .advent-btn', {
    scale: 1.04,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  const contentSection = document.querySelector('.advent-content-list');

  const contentTl = gsap.timeline({
    scrollTrigger: {
      trigger: contentSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: { duration: 0.8, ease: 'power2.out' },
  });

  // === 1. Заголовки ===
  contentTl
    .from('.advent-content-list .content-title', {
      opacity: 0,
      y: 25,
    })
    .from(
      '.advent-content-list .content-subtitle',
      {
        opacity: 0,
        y: 25,
      },
      '-=0.5'
    );

  // === 2. Грид с пунктами ===
  contentTl.from(
    '.advent-content-list .content-grid .c-item',
    {
      opacity: 0,
      y: 30,
      stagger: 0.08,
    },
    '-=0.3'
  );

  // === 3. Цена — old → new ===
  contentTl
    .from(
      '.advent-content-list .old-price',
      {
        opacity: 0,
        y: 20,
      },
      '-=0.2'
    )
    .from(
      '.advent-content-list .new-price',
      {
        opacity: 0,
        y: 20,
        scale: 0.9,
      },
      '-=0.3'
    );

  // === 5. Лёгкое появление маленькой декор-кнопочной картинки ===
  contentTl.from(
    '.advent-content-list .content-btn-img',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.4'
  );

  // === 8. CTA-пульсация (уникальная для этой секции) ===
  gsap.to('.advent-content-list .advent-btn', {
    scale: 1.04,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  const reviewSection = document.querySelector('.advent-review');

  const reviewTl = gsap.timeline({
    scrollTrigger: {
      trigger: reviewSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: { duration: 0.8, ease: 'power2.out' },
  });

  // === 1. Заголовки ===
  reviewTl
    .from('.advent-review .review-title', {
      opacity: 0,
      y: 25,
    })
    .from(
      '.advent-review .review-subtitle',
      {
        opacity: 0,
        y: 25,
      },
      '-=0.5'
    );

  // === 2. Свайпер (вся обёртка) ===
  reviewTl.from(
    '.advent-review .swiper',
    {
      opacity: 0,
      y: 30,
    },
    '-=0.3'
  );

  // === 3. Появление самой подсказки (box) ===
  reviewTl.from(
    '.advent-review .review-scroll-box',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.3'
  );

  // === 4. Рука внутри подсказки — качание ===
  gsap.to('.advent-review .review-scroll-box img', {
    x: 12,
    duration: 1.4,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  const authorSection = document.querySelector('.about-author');

  const authorTl = gsap.timeline({
    scrollTrigger: {
      trigger: authorSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: { duration: 0.8, ease: 'power2.out' },
  });

  // === 1. author-left: tag, name, description
  authorTl
    .from('.about-author .author-tag', {
      opacity: 0,
      y: 20,
    })
    .from(
      '.about-author .author-name',
      {
        opacity: 0,
        y: 25,
      },
      '-=0.5'
    )
    .from(
      '.about-author .author-desc',
      {
        opacity: 0,
        y: 25,
      },
      '-=0.5'
    );

  // === 2. Stats image
  authorTl.from(
    '.about-author .author-stats',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.4'
  );

  // === 3. People box (heart + text)
  authorTl.from(
    '.about-author .author-people-box',
    {
      opacity: 0,
      y: 25,
    },
    '-=0.4'
  );

  // === 4. First arrow
  authorTl.from(
    '.about-author .author-arrow-first',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.3'
  );

  // === 5. Partners text
  authorTl.from(
    '.about-author .author-partners',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.4'
  );

  // === 6. Others text
  authorTl.from(
    '.about-author .author-others',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.4'
  );

  // === 7. Second arrow
  authorTl.from(
    '.about-author .author-arrow-second',
    {
      opacity: 0,
      y: 20,
    },
    '-=0.4'
  );

  // === 8. Big card
  authorTl.from(
    '.about-author .author-card',
    {
      opacity: 0,
      y: 25,
    },
    '-=0.3'
  );

  // === HEART pulse ===
  gsap.to('.about-author .author-people-heart', {
    scale: 1.12,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  // === ARROWS wobble ===
  gsap.to(
    '.about-author .author-arrow-first, .about-author .author-arrow-second',
    {
      y: 8,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    }
  );

  const faqSection = document.querySelector('.faq-section');

  const faqTl = gsap.timeline({
    scrollTrigger: {
      trigger: faqSection,
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    defaults: {
      duration: 0.8,
      ease: 'power2.out',
    },
  });

  // === 1. Title ===
  faqTl.from('.faq-section .faq-title', {
    opacity: 0,
    y: 25,
  });

  // === 2. FAQ items ===
  faqTl.from(
    '.faq-section .faq-item',
    {
      opacity: 0,
      y: 30,
      stagger: 0.12,
    },
    '-=0.4'
  );

  // === 4. Tree image (right) ===
  faqTl.from(
    '.faq-section .faq-tree',
    {
      opacity: 0,
      y: 40,
    },
    '-=0.7'
  );

  // === 5. CTA Pulse (unique for this section) ===
  gsap.to('.faq-section .advent-btn', {
    scale: 1.04,
    duration: 1.7,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });

  // === 6. Animated plus icons (very subtle wobble) ===
  gsap.to('.faq-section .faq-plus img', {
    rotate: 5,
    duration: 1.4,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });
});
