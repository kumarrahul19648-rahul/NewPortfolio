/**
 * ============================================================================
 * PROJECTS FILTERING & INTERACTIVE CASE STUDY MODAL
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-wrapper');
  const modalBackdrop = document.getElementById('case-study-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Modal Content Elements
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalRole = document.getElementById('modal-role');
  const modalTitle = document.getElementById('modal-title');
  const modalMetric = document.getElementById('modal-metric');
  const modalOverview = document.getElementById('modal-overview');
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalArchitecture = document.getElementById('modal-architecture');
  const modalImpact = document.getElementById('modal-impact');
  const modalTags = document.getElementById('modal-tags');
  const modalDemoLink = document.getElementById('modal-demo-link');
  const modalRepoLink = document.getElementById('modal-repo-link');

  // --------------------------------------------------------------------------
  // 1. Projects Category Filtering
  // --------------------------------------------------------------------------
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'block';
          // Trigger slight reflow for smooth animation
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 2. Open Case Study Modal
  // --------------------------------------------------------------------------
  window.openCaseStudyModal = function (projectId) {
    if (!window.PORTFOLIO_DATA || !window.PORTFOLIO_DATA.projects) return;

    const project = window.PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    if (!project) return;

    // Populate Modal Details
    if (modalImage) modalImage.src = project.coverImage;
    if (modalImage) modalImage.alt = `${project.title} Cover`;
    if (modalCategory) modalCategory.textContent = project.categoryLabel || project.category;
    if (modalRole) modalRole.textContent = `Role: ${project.role}`;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalMetric) modalMetric.textContent = project.metric;
    
    if (modalOverview) modalOverview.textContent = project.caseStudy.overview || project.description;
    if (modalProblem) modalProblem.textContent = project.caseStudy.problem;
    if (modalSolution) modalSolution.textContent = project.caseStudy.solution;
    if (modalArchitecture) modalArchitecture.textContent = project.caseStudy.architecture;
    if (modalImpact) modalImpact.textContent = project.caseStudy.impact;

    // Populate Tags
    if (modalTags) {
      modalTags.innerHTML = project.tags.map(t => `<span class="tech-pill">${t}</span>`).join('');
    }

    // Populate Links
    if (modalDemoLink) modalDemoLink.href = project.demoUrl || '#';
    if (modalRepoLink) modalRepoLink.href = project.repoUrl || '#';

    // Show Modal
    if (modalBackdrop) {
      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
  };

  // --------------------------------------------------------------------------
  // 3. Close Case Study Modal
  // --------------------------------------------------------------------------
  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // Unlock background scroll
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
});
