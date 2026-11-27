document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link').forEach((link) => {
    const target = link.getAttribute('href');
    const isActive = target === currentPage || (target === 'index.html' && currentPage === '');

    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const toggle = document.getElementById('navtoggle');
  const mobileLinks = document.getElementById('mobilelinks');

  if (toggle && mobileLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const domainButtons = document.querySelectorAll('.domain');
  const domainTitle = document.getElementById('domain-title');
  const domainDescription = document.getElementById('domain-description');
  const domainNumber = document.getElementById('domain-number');

  if (domainButtons.length && domainTitle && domainDescription && domainNumber) {
    const domainDetails = [
      ['Observe — Observing', 'The first canonical domain in the Primary Cycle. The approved seven-domain and 49-subdomain registry provides the controlled vocabulary for deeper explanation.'],
      ['Understand — Understanding', 'The second canonical domain. Detailed explanation should use approved subdomain names and distinguish canonical identity from interpretation.'],
      ['Think — Thinking', 'The third canonical domain. Proposed mechanisms or transition pathways should be labelled according to their status in controlled sources.'],
      ['Decide — Deciding', 'The fourth canonical domain. The website should not claim every human decision follows one universal sequence.'],
      ['Perform — Performing', 'The fifth canonical domain. Application examples should be tied to defined contexts and should not imply guaranteed outcomes.'],
      ['Experience — Experiencing', 'The sixth canonical domain. Interpretations of experience remain distinct from established causal or biological mechanisms.'],
      ['Repeat — Repeating', 'The seventh canonical domain, continuing into subsequent Observe. The diagram represents the canonical cycle and does not establish a universal causal pathway.']
    ];

    domainButtons.forEach((button) => {
      button.addEventListener('click', () => {
        domainButtons.forEach((item) => item.classList.toggle('selected', item === button));
        const index = Number(button.dataset.domain || 0);
        domainNumber.textContent = String(index + 1).padStart(2, '0');
        domainTitle.textContent = domainDetails[index][0];
        domainDescription.textContent = domainDetails[index][1];
      });
    });
  }

  const makeFeedback = document.getElementById('makefeedback');
  if (makeFeedback) {
    makeFeedback.addEventListener('click', () => {
      const topic = document.getElementById('topic')?.value || 'Not specified';
      const rating = document.getElementById('rating')?.value || 'Not specified';
      const notes = document.getElementById('feedback')?.value.trim() || '(No additional notes entered)';
      const output = [
        'TEAM REVIEW FEEDBACK',
        `Topic: ${topic}`,
        `Direction: ${rating}`,
        `Notes: ${notes}`,
        '',
        'Prototype only — feedback has not been sent or saved.'
      ].join('\n');

      const result = document.getElementById('feedbackresult');
      if (result) result.textContent = output;
    });
  }

  const clearFeedback = document.getElementById('clearfeedback');
  if (clearFeedback) {
    clearFeedback.addEventListener('click', () => {
      const feedback = document.getElementById('feedback');
      const result = document.getElementById('feedbackresult');
      if (feedback) feedback.value = '';
      if (result) result.textContent = '';
    });
  }

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealTargets = document.querySelectorAll('.hero-grid > *, .value-card, .tile, .journey-card, .status, .whitecard, .cyclecard');

    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-item');
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px' });

    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  const cycleSequence = [6, 0, 1, 2, 3, 4, 5, 6];

  document.querySelectorAll('.primary-cycle').forEach((cycle) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const domains = Array.from(cycle.querySelectorAll('.cycle-domain'));
    const arrows = Array.from(cycle.querySelectorAll('.cycle-arrows path'));

    if (!domains.length) return;

    let step = 0;

    const showStep = () => {
      const activeIndex = cycleSequence[step];

      domains.forEach((domain) => {
        domain.classList.toggle('is-active', Number(domain.dataset.domain) === activeIndex);
      });

      arrows.forEach((arrow, index) => {
        arrow.classList.toggle('is-active', index === activeIndex);
      });

      step = (step + 1) % cycleSequence.length;
    };

    showStep();
    window.setInterval(showStep, 1500);
  });
});
