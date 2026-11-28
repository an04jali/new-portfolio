// ========================================
// HERO LAYOUT FIXES & BEHAVIOR
// ========================================

(function() {
  'use strict';

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    fixHeroLayout();
    removeHeroStats();
    fixSocialLinks();
    fixNavigationButtons();
    fixSkillsSpacing();
    removeContestStats();
    hide3DErrorPopup();
  }

  // ----------------------------------------
  // 1. HERO TWO-COLUMN LAYOUT
  // ----------------------------------------
  function fixHeroLayout() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const heroContent = hero.querySelector('.hero-content');
    if (!heroContent) return;

    // Remove duplicate subtitle
    const duplicateSubtitle = heroContent.querySelector('p:has(br)');
    if (duplicateSubtitle && duplicateSubtitle.textContent.includes('Building Intelligent Systems')) {
      duplicateSubtitle.remove();
    }

    // Convert to two-column layout
    heroContent.style.display = 'grid';
    heroContent.style.gridTemplateColumns = '1fr 1fr';
    heroContent.style.alignItems = 'center';
    heroContent.style.gap = '4rem';
    heroContent.style.textAlign = 'left';
    heroContent.style.maxWidth = '1200px';
    heroContent.style.margin = '0 auto';
    heroContent.style.padding = '4rem 2rem';

    // Move social icons to left column
    const socialContainer = document.createElement('div');
    socialContainer.className = 'hero-social';
    socialContainer.style.display = 'flex';
    socialContainer.style.gap = '1rem';
    socialContainer.style.marginTop = '2rem';

    const socialLinks = hero.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
      socialContainer.appendChild(link);
    });

    // Find the button container and insert social after it
    const btnContainer = heroContent.querySelector('.flex.flex-col.sm\\:flex-row');
    if (btnContainer) {
      btnContainer.parentNode.insertBefore(socialContainer, btnContainer.nextSibling);
    }

    // Ensure hero canvas is on right side
    const heroCanvas = document.getElementById('hero-canvas');
    if (heroCanvas) {
      heroCanvas.style.position = 'absolute';
      heroCanvas.style.right = '0';
      heroCanvas.style.top = '0';
      heroCanvas.style.width = '55%';
      heroCanvas.style.height = '100%';
      heroCanvas.style.zIndex = '0';
      heroCanvas.style.pointerEvents = 'none';
    }

    // Remove text-center from hero content
    heroContent.classList.remove('text-center');
  }

  // ----------------------------------------
  // 2. REMOVE HERO STATS COMPLETELY
  // ----------------------------------------
  function removeHeroStats() {
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroStats.remove();

    // Also remove any stats in the hero badge area
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => item.remove());
  }

  // ----------------------------------------
  // 3. FIX SOCIAL LINKS
  // ----------------------------------------
  function fixSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
      const href = link.getAttribute('href');
      const ariaLabel = link.getAttribute('aria-label') || '';

      // GitHub
      if (href.includes('github') || ariaLabel.toLowerCase().includes('github')) {
        link.href = 'https://github.com/an04jali';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      // LinkedIn
      else if (href.includes('linkedin') || ariaLabel.toLowerCase().includes('linkedin')) {
        link.href = 'https://www.linkedin.com/in/aarti-singh-355b7b1a3/';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      // Email
      else if (href.includes('mailto') || ariaLabel.toLowerCase().includes('email')) {
        link.href = 'mailto:aarti.singhh1518@gmail.com';
        link.target = '_self';
        link.rel = '';
      }
      // X/Twitter
      else if (href.includes('x.com') || href.includes('twitter') || ariaLabel.toLowerCase().includes('x') || ariaLabel.toLowerCase().includes('twitter')) {
        link.href = 'https://x.com/anjali17singh';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }

      // Ensure consistent styling
      link.style.display = 'flex';
      link.style.alignItems = 'center';
      link.style.justifyContent = 'center';
      link.style.width = '44px';
      link.style.height = '44px';
      link.style.flexShrink = '0';
    });

    // Fix social container alignment
    const heroSocial = document.querySelector('.hero-social');
    if (heroSocial) {
      heroSocial.style.display = 'flex';
      heroSocial.style.alignItems = 'center';
      heroSocial.style.gap = '0.75rem';
    }
  }

  // ----------------------------------------
  // 4. FIX NAVIGATION & BUTTONS
  // ----------------------------------------
  function fixNavigationButtons() {
    // Explore My Work -> Projects section
    const exploreBtn = document.querySelector('a[href="#projects"]');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('projects');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // Download Resume buttons
    const resumeBtns = document.querySelectorAll('a[download], a[href="assets/resume.pdf"]');
    resumeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (btn.getAttribute('href') === 'assets/resume.pdf') {
          e.preventDefault();
          generateAndDownloadResume();
        }
      });
    });

    // Get In Touch -> Contact section
    const contactBtns = document.querySelectorAll('a[href="#contact"], a[href="#contact-form"]');
    contactBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('contact') || document.getElementById('contact-form');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Navigation links smooth scroll
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          // Close mobile menu
          const mobileMenu = document.getElementById('mobile-menu');
          if (mobileMenu) mobileMenu.classList.add('hidden');
        }
      });
    });
  }

  // ----------------------------------------
  // 5. FIX SKILLS SECTION SPACING
  // ----------------------------------------
  function fixSkillsSpacing() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    // Remove excessive min-height
    skillsSection.style.minHeight = 'auto';
    skillsSection.style.paddingBottom = '4rem';

    // Fix skills canvas container
    const skillsCanvas = document.getElementById('skills-canvas');
    if (skillsCanvas) {
      skillsCanvas.style.height = '500px';
      skillsCanvas.style.maxHeight = '70vh';
    }

    // Fix legend grid
    const legend = document.getElementById('skills-legend');
    if (legend) {
      legend.style.marginTop = '2rem';
      legend.style.marginBottom = '0';
    }

    // Remove any empty spacers after skills
    const nextSection = skillsSection.nextElementSibling;
    if (nextSection) {
      nextSection.style.marginTop = '0';
      nextSection.style.paddingTop = '4rem';
    }
  }

  // ----------------------------------------
  // 6. REMOVE CONTEST STATISTICS
  // ----------------------------------------
  function removeContestStats() {
    // Remove from About section
    const aboutStats = document.querySelectorAll('.stat-item, .hero-stats, [class*="stat"]');
    aboutStats.forEach(el => {
      const text = el.textContent.toLowerCase();
      if (text.includes('codechef') || text.includes('codeforces') ||
          text.includes('rating') || text.includes('ranking') ||
          text.includes('repository') || text.includes('repos')) {
        el.remove();
      }
    });

    // Remove from Achievements section
    const achievementItems = document.querySelectorAll('#achievements li, #achievements .card');
    achievementItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes('codechef') || text.includes('codeforces') ||
          text.includes('rating') || text.includes('ranking')) {
        item.remove();
      }
    });

    // Remove any counter elements
    const counters = document.querySelectorAll('[class*="counter"], [class*="count"]');
    counters.forEach(el => el.remove());
  }

  // ----------------------------------------
  // 7. HIDE 3D ERROR POPUP
  // ----------------------------------------
  function hide3DErrorPopup() {
    // Remove any existing error popups
    const errorPopups = document.querySelectorAll('[class*="error"], [class*="popup"], [id*="error"], [id*="popup"]');
    errorPopups.forEach(el => {
      const text = el.textContent.toLowerCase();
      if (text.includes('couldn\'t load') || text.includes('failed to load') ||
          text.includes('3d model') || text.includes('model load')) {
        el.remove();
      }
    });

    // Prevent future error popups by overriding console.error for 3D load errors
    const originalError = console.error;
    console.error = function(...args) {
      const msg = args.join(' ');
      if (msg.includes('Couldn\'t load') || msg.includes('GLTFLoader') || msg.includes('model')) {
        return; // Suppress
      }
      originalError.apply(console, args);
    };
  }

  // ----------------------------------------
  // RESUME GENERATION
  // ----------------------------------------
  function generateAndDownloadResume() {
    const resumeContent = `AARTI SINGH
Computer Science Engineer | Full Stack Developer | AI Enthusiast
Email: aarti.singhh1518@gmail.com | GitHub: github.com/an04jali
LinkedIn: linkedin.com/in/aarti-singh-355b7b1a3

EDUCATION
Madan Mohan Malaviya University of Technology
B.Tech - Computer Science and Engineering (2023-2027)
CGPA: 7.62

TECHNICAL SKILLS
Programming: C++, Java, Python, JavaScript, TypeScript, SQL
Frontend: HTML, CSS, Tailwind CSS, React.js, Vite
Backend: Node.js, Express.js, Flask, FastAPI
Databases: MongoDB, MySQL, PostgreSQL, SQLite
AI & ML: LLM APIs, RAG, LangChain, LangGraph, Gemini, Groq, FAISS, Pinecone
Cloud & DevOps: AWS (EC2, S3, Lambda, DynamoDB), Docker, Kubernetes, Git, GitHub Actions, Render, Vercel
Design: Figma, Jupyter Notebook, Streamlit

FEATURED PROJECTS
1. CYBERNOVA AI - Full Stack AI SaaS Platform
   Tech: React.js, Tailwind CSS, Node.js, Express.js, MongoDB, Clerk, Groq API, Vercel, Render
   Features: AI Article Writer, Blog Title Generator, AI Image Generation, Background Removal,
   Object Removal, Resume Reviewer, ATS Resume Scorer, AI Mock Interview, Job Application Assistant

2. SURAKSHANET – AI-Powered Crowd Monitoring System
Tech: Python, YOLOv8, OpenCV, PyTorch, Streamlit
Features: Real-time crowd detection, density analysis, movement tracking, risk identification, and automated safety alerts.

3. AGENT RADAR - Agentic MCP Compatibility System
   Tech: Python, LangGraph, MCP, Agentic AI, Pytest
   Features: MCP tool schema snapshotting, Breaking change detection, Workflow dependency analysis,
   Agentic impact investigation, Migration suggestions, Regression testing

EXPERIENCE
AI Implementation Intern - MNB Research (2024)
- Developed and integrated 6+ REST APIs using Node.js, Express.js, and MongoDB.
- Integrated Groq LLM APIs for AI-powered ATS resume scoring and skill-gap analysis.
- Implemented JWT authentication, file uploads, and API testing using Postman.

Freelance Frontend Developer - DocAppointment (2024)
- Built responsive doctor appointment booking system with React.js & Tailwind CSS
- Implemented patient-doctor scheduling, availability management, notifications

ACHIEVEMENTS
- 1st Runner-Up in CTF 2.0 (Capture The Flag), an inter-branch competition at MMMUT.
- Cleared Round 2 of the Erricson Pan-India Hackathon.

CERTIFICATES
- AWS Certified Cloud Practitioner
- Oracle Cloud Infrastructure 2025 Certified Generative AI Professional
- Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate
`.trim();

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aarti_Singh_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
})();
