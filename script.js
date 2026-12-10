document.addEventListener("DOMContentLoaded", () => {
  // 1. Rotating hero capability (keeps headline cleanly in 2 lines)
  const capabilities = [
    "AI/ML",
    "Cloud & Data",
    "Web & Mobile",
    "Custom Software",
    "IT Consulting"
  ];
  const capabilityEl = document.getElementById("rotatingCapability");
  let capIndex = 0;

  if (capabilityEl) {
    setInterval(() => {
      capabilityEl.style.opacity = "0";
      capabilityEl.style.transform = "translateY(3px)";
      setTimeout(() => {
        capIndex = (capIndex + 1) % capabilities.length;
        capabilityEl.textContent = capabilities[capIndex];
        capabilityEl.style.opacity = "1";
        capabilityEl.style.transform = "translateY(0)";
      }, 200);
    }, 3000);
  }

  // 2. Mobile navigation toggle & auto-close on link click
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Services mega-dropdown
  const dropdownBtn = document.getElementById("servicesDropdownBtn");
  const dropdownMenu = document.getElementById("servicesDropdownMenu");

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdownMenu.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && e.target !== dropdownBtn) {
        dropdownMenu.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });

    dropdownMenu.querySelectorAll("a[data-service-id]").forEach((link) => {
      link.addEventListener("click", () => {
        dropdownMenu.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
        mainNav?.classList.remove("open");
        applyServiceFilter("all");
        const targetCard = document.querySelector(`.service-card[data-service="${link.dataset.serviceId}"]`);
        if (targetCard) {
          setTimeout(() => {
            targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 120);
        }
      });
    });

    dropdownMenu.querySelectorAll("a[data-filter]").forEach((link) => {
      link.addEventListener("click", () => {
        applyServiceFilter(link.dataset.filter);
        dropdownMenu.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
        mainNav?.classList.remove("open");
      });
    });
  }

  // 4. Service category filtering
  const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
  const serviceCards = document.querySelectorAll(".service-card");

  function applyServiceFilter(category) {
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === category;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    serviceCards.forEach((card) => {
      const match = category === "all" || card.dataset.category === category;
      card.classList.toggle("hidden", !match);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyServiceFilter(tab.dataset.filter));
  });

  // 5. Work / Portfolio filtering
  const workTabs = document.querySelectorAll(".work-filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  workTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.workFilter;
      workTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const cats = (card.dataset.workCategory || "").split(" ");
        const match = cat === "all" || cats.includes(cat);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 6. Service & Project Detail Modal
  const detailRecords = {
    branding: {
      category: "SERVICE • DESIGN & CONTENT",
      title: "Branding",
      desc: "Distinctive visual systems that give digital products a clear identity.",
      items: [
        "Logo suites, typography & color systems",
        "Brand guidelines for web & product teams",
        "Marketing collateral & pitch deck templates"
      ]
    },
    "web-design": {
      category: "SERVICE • DESIGN & CONTENT",
      title: "Web Design",
      desc: "Responsive websites designed around clarity, usability, and business goals.",
      items: [
        "Responsive desktop, tablet & mobile layouts",
        "High-converting landing pages & information architecture",
        "Accessible contrast, typography & interactive states"
      ]
    },
    "web-development": {
      category: "SERVICE • WEB & MOBILE",
      title: "Web Development",
      desc: "Fast, maintainable websites and web applications built for long-term use.",
      items: [
        "Modern front-end (React, Next.js, TypeScript) & APIs",
        "Performance optimization & SEO-ready markup",
        "Automated testing & clean documentation"
      ]
    },
    "mobile-app": {
      category: "SERVICE • WEB & MOBILE",
      title: "Mobile App Development",
      desc: "Mobile products that make essential workflows available wherever users are.",
      items: [
        "Cross-platform iOS & Android applications",
        "Offline-first data sync & push notifications",
        "App Store & Play Store release readiness"
      ]
    },
    "open-source": {
      category: "SERVICE • WEB & MOBILE",
      title: "Open Source Development",
      desc: "Flexible open-source platforms adapted to your requirements and ownership model.",
      items: [
        "No vendor lock-in with full source ownership",
        "Custom modules, plugins & security hardening",
        "Community-backed CMS, ERP & portal stacks"
      ]
    },
    "it-consulting": {
      category: "SERVICE • CONSULTING & SUPPORT",
      title: "IT Consulting",
      desc: "Practical technical guidance for systems, architecture, and delivery decisions.",
      items: [
        "System & legacy code technical assessments",
        "Technology stack & cloud architecture planning",
        "Risk mitigation & technical launch roadmaps"
      ]
    },
    support: {
      category: "SERVICE • CONSULTING & SUPPORT",
      title: "Support & Maintenance",
      desc: "Structured support to keep websites and applications secure and dependable.",
      items: [
        "Proactive monitoring, backups & security patching",
        "Database optimization & uptime SLAs",
        "Continuous feature enhancements as you grow"
      ]
    },
    "ui-ux": {
      category: "SERVICE • DESIGN & CONTENT",
      title: "UI/UX Design",
      desc: "Accessible interfaces shaped around users, tasks, and product requirements.",
      items: [
        "User flows, wireframes & interactive prototypes",
        "Reusable component design systems",
        "Usability testing & accessibility compliance"
      ]
    },
    "custom-software": {
      category: "SERVICE • CLOUD & SYSTEMS",
      title: "Custom Software Development",
      desc: "Purpose-built applications that connect workflows, data, and teams.",
      items: [
        "Tailored internal tools, portals & SaaS platforms",
        "AI/ML & data pipeline integration",
        "Role-based access & audit-ready architecture"
      ]
    },
    ecommerce: {
      category: "SERVICE • WEB & MOBILE",
      title: "E-Commerce Solutions",
      desc: "Commerce experiences designed for customers and day-to-day operations.",
      items: [
        "Custom storefronts, Shopify & headless commerce",
        "Payment gateways, subscriptions & tax workflows",
        "Inventory, order & analytics integrations"
      ]
    },
    cloud: {
      category: "SERVICE • CLOUD & SYSTEMS",
      title: "Cloud Infrastructure",
      desc: "Cloud foundations designed for deployment, resilience, and maintainability.",
      items: [
        "AWS, Azure & GCP setup & migration",
        "CI/CD pipelines & containerized deployments",
        "Cost optimization, logging & observability"
      ]
    },
    automation: {
      category: "SERVICE • CLOUD & SYSTEMS",
      title: "Automation & Integration",
      desc: "Connected processes that reduce manual handoffs between business systems.",
      items: [
        "API integrations across CRM, ERP & data tools",
        "AI-assisted document & workflow automation",
        "Webhook orchestration & scheduled sync jobs"
      ]
    },
    "social-media": {
      category: "SERVICE • DESIGN & CONTENT",
      title: "Social Media & Content Creation",
      desc: "Storytelling, campaign visuals, and consistent digital content that builds brand trust.",
      items: [
        "Social media strategy & content calendars",
        "Campaign graphics, reels & copywriting",
        "Brand-aligned digital storytelling & reporting"
      ]
    },
    "thenudge-lens": {
      category: "PROJECT • MOBILE PLATFORM",
      title: "The/Nudge L.E.N.S",
      desc: "Empowering field healthcare teams with an offline-first mobile platform to run mass vision screenings, manage local eyeglass inventory, and track distribution down to the last mile.",
      items: [
        "Offline-First Data Sync for low-connectivity regions",
        "Inventory & Stock Tracking across distribution hubs",
        "Field Worker Logs & Live Analytics Dashboard"
      ]
    },
    "asude-industryconnect": {
      category: "PROJECT • DATA & ANALYTICS PORTAL",
      title: "Asude — IndustryConnect.app",
      desc: "Bridging education and employment by connecting hundreds of schools and students with industry mentors, real-world site visits, and structured career pathways.",
      items: [
        "School-to-Industry Mapping & Mentor Matching Portals",
        "Experiential Learning Logs & Attendance Tracking",
        "Multi-School Executive Analytics Dashboards"
      ]
    },
    "safa-ledgher": {
      category: "PROJECT • MOBILE PLATFORM",
      title: "Safa — LedgHer",
      desc: "Equipping urban women entrepreneurs and self-help groups with a secure, digital passbook app to track micro-loans, savings, and financial transactions transparently.",
      items: [
        "Digital Micro-Passbooks & Automated Loan Tracking",
        "Multilingual Interface for accessible adoption",
        "Community Group Financial Reports"
      ]
    },
    "raithan-agro": {
      category: "PROJECT • MOBILE MARKETPLACE",
      title: "Raithan — Agro Solutions",
      desc: "Bridging smallholder farmers, landowners, and equipment providers through an integrated mobile marketplace for farming machinery rentals and agricultural services.",
      items: [
        "Equipment Rental Booking & Farm Asset Management",
        "Verified Service Provider Directories",
        "Local Language Search & Scheduling"
      ]
    },
    "sitara-akka": {
      category: "PROJECT • WEB PLATFORM & MIS",
      title: "Sitara Akka",
      desc: "Streamlining district-level administration by enabling educators and administrators to monitor school performance, track student progress, and generate automated reports.",
      items: [
        "District-Level MIS & Student Growth Tracking",
        "Automated Report Generator for administrators",
        "Multi-School Performance Analytics"
      ]
    },
    "iam-wellbeing": {
      category: "PROJECT • WEB PLATFORM",
      title: "I am Wellbeing",
      desc: "Building an accessible, user-centric web platform to deliver trauma-informed care, mental health resources, and seamless therapeutic support services.",
      items: [
        "Accessible Web Design & Trauma-Informed UX",
        "Structured Resource Library Hub",
        "Confidential Session Booking Workflows"
      ]
    },
    umeed: {
      category: "PROJECT • WEB PORTAL",
      title: "Umeed",
      desc: "Engaging web platform showcasing programs across Telangana with cohort registration workflows, career pathway trackers, and clean storytelling layouts.",
      items: [
        "Program Showcase Portals & Storytelling Layouts",
        "Cohort Registration Forms & Intake Workflows",
        "Career Pathway & Placement Trackers"
      ]
    },
    tims: {
      category: "PROJECT • INSTITUTIONAL PORTAL",
      title: "TIMS — Techno Group",
      desc: "Designed and deployed an AICTE-approved institutional portal with high-converting admission funnels, placement hubs, and interactive program showcases.",
      items: [
        "Institutional Admissions Engine & Lead Capture",
        "Academic Program Showcase & Placement Gateway",
        "Mobile-First Campus Portal Architecture"
      ]
    },
    "codeguru-lms": {
      category: "PROJECT • EDTECH & LMS",
      title: "CodeGuru — Barabari LMS",
      desc: "Engineered a responsive Learning Management System designed to deliver outcome-driven tech education, multi-role cohort management, and real-time progress tracking.",
      items: [
        "Interactive LMS Engine & Multi-Role Portal Access",
        "Cohort, Assignment & Skill Tracking",
        "Talent Readiness & Placement Analytics"
      ]
    }
  };

  const serviceModal = document.getElementById("serviceModal");
  const closeServiceModalBtn = document.getElementById("closeServiceModalBtn");
  const serviceModalCategory = document.getElementById("serviceModalCategory");
  const serviceModalTitle = document.getElementById("serviceModalTitle");
  const serviceModalDesc = document.getElementById("serviceModalDesc");
  const serviceModalDeliverables = document.getElementById("serviceModalDeliverables");
  const serviceModalCta = document.getElementById("serviceModalCta");

  function openDetailModal(id) {
    const info = detailRecords[id];
    if (!info || !serviceModal) return;
    serviceModalCategory.textContent = info.category;
    serviceModalTitle.textContent = info.title;
    serviceModalDesc.textContent = info.desc;
    serviceModalDeliverables.innerHTML = info.items.map((d) => `<li>${d}</li>`).join("");
    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".js-service-detail").forEach((btn) => {
    btn.addEventListener("click", () => openDetailModal(btn.dataset.serviceId));
  });
  document.querySelectorAll(".js-project-detail").forEach((btn) => {
    btn.addEventListener("click", () => openDetailModal(btn.dataset.projectId));
  });

  closeServiceModalBtn?.addEventListener("click", closeServiceModal);
  serviceModal?.addEventListener("click", (e) => {
    if (e.target === serviceModal) closeServiceModal();
  });

  serviceModalCta?.addEventListener("click", () => {
    closeServiceModal();
    openProjectModal();
  });

  // 7. FAQs Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const toggle = btn.querySelector(".faq-toggle");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      if (toggle) toggle.textContent = isOpen ? "−" : "+";
    });
  });

  // 8. Discuss a Project modal
  const projectModal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openModalButtons = document.querySelectorAll(".js-open-project-modal");

  function openProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.getElementById("modalName")?.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  }

  openModalButtons.forEach((btn) => btn.addEventListener("click", openProjectModal));
  closeModalBtn?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeServiceModal();
    }
  });

  // 9. Contact forms
  function wireForm(formId, statusId) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please fill in your name, valid work email, and project brief.";
        return;
      }
      const name = form.querySelector("[name='name']").value.trim();
      status.textContent = `Thanks, ${name}! Your inquiry has been recorded—our team will reach out within 1 business day.`;
      form.reset();
    });
  }

  wireForm("inlineContactForm", "inlineFormStatus");
  wireForm("modalContactForm", "modalFormStatus");
});
