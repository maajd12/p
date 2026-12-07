(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------
     Header state, scroll progress
  ------------------------------------------------------------------ */
  const header = $("#site-header");
  const progress = $(".scroll-progress");
  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 12);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ------------------------------------------------------------------
     Active navigation link
  ------------------------------------------------------------------ */
  const navLinks = $$("[data-nav]");
  const sections = $$("[data-section]");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.section;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
  ------------------------------------------------------------------ */
  const revealItems = $$("[data-reveal]");

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------
     Mobile menu
  ------------------------------------------------------------------ */
  const menuToggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");
  const mobileLinks = mobileMenu ? $$("a", mobileMenu) : [];
  let lastFocused = null;

  function setMenu(open) {
    if (!mobileMenu || !menuToggle) return;

    mobileMenu.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);

    if (open) {
      lastFocused = document.activeElement;
      mobileMenu.removeAttribute("inert");
      const firstLink = mobileLinks[0];
      if (firstLink) {
        window.setTimeout(() => firstLink.focus({ preventScroll: true }), 60);
      }
    } else {
      mobileMenu.setAttribute("inert", "");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus({ preventScroll: true });
      }
      lastFocused = null;
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      setMenu(!mobileMenu.classList.contains("is-open"));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Clicking the brand or header CTA should also dismiss the overlay.
    $$(".site-header a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileMenu.classList.contains("is-open")) setMenu(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Project case studies
  ------------------------------------------------------------------ */
  const projectData = {
    flavorbooking: {
      category: "SaaS · Dental",
      title: "Flavor Booking",
      summary:
        "Flavor Booking is an all-in-one platform for dental practices. Patients, appointments, British (Palmer) tooth charts, billing and growth live in one place, so the whole team works from the same patient record.",
      problem:
        "Dental practices were stitching together a booking tool, paper charts, an invoicing app and a spreadsheet for growth. Patient history, appointment notes and tooth-level treatments were spread across systems, which made handoffs slow and details easy to lose.",
      built: [
        "A shared appointment calendar covering the front desk, clinicians and multiple locations.",
        "Interactive British (Palmer) tooth charts with per-tooth notes, treatment history and charting that mirrors how UK practices actually work.",
        "Billing and invoicing alongside patient management and growth tools, built on a Laravel API with a Next.js front end."
      ],
      impact: [
        "One workspace for patients, appointments, charting, billing and practice growth.",
        "A digital Palmer chart that replaces paper and keeps treatment history attached to the patient.",
        "A clean, responsive interface that stays fast on the front desk and in the surgery."
      ],
      stack: ["Laravel", "Next.js", "Tailwind CSS"]
    },
    ledgerly: {
      category: "Plugin · Wordpress",
      title: "Flavor Admin",
      summary:
        "A powerful WordPress plugin that transforms the default WooCommerce administration experience into a modern, intuitive and feature-rich workspace. Store owners can manage products, orders, customers, payments and store activities from one centralized dashboard, with a clean interface designed to improve productivity and simplify daily operations.",
      problem:
        "The default WooCommerce administration interface can feel cluttered and fragmented, requiring store owners to navigate multiple sections to manage everyday operations. Monitoring orders, updating products, managing customers and tracking store performance often involves unnecessary navigation and repetitive tasks.",
      built: [
        "A fully customized dashboard that provides a modern alternative to the default WooCommerce administration experience.",
        "Centralized order management with detailed order views, status updates, billing information, notes and order actions.",
        "Complete product management with creation, editing, categories, brands, pricing and media handling.",
        "Customer management with customer profiles, roles and organized customer information.",
        "Real-time order notifications with interactive alerts and quick access to new order details.",
        "Dashboard analytics with sales statistics, performance charts and geographical insights.",
        "A responsive interface built with Vanilla and Tailwind CSS, integrated with WordPress and WooCommerce through custom PHP and REST API endpoints."
      ],
      impact: [
        "A unified workspace for managing essential WooCommerce store operations.",
        "Faster access to orders, products and customer information without navigating multiple admin pages.",
        "Improved store monitoring through visual analytics and real-time order notifications.",
        "A cleaner, more intuitive administration experience tailored to modern eCommerce workflows."
      ],
      stack: ["Vanilla", "PHP", "MySQL"]
    },
    atlas: {
      category: "E-commerce",
      title: "Atlas Commerce",
      summary:
        "A headless storefront rebuild for a fast-growing apparel brand. The goal was simple: make the site feel instant, and let the merchandising team work without a developer.",
      problem:
        "The legacy storefront took more than six seconds to become interactive on mobile. Every content change required a developer and a deploy, so the store always felt a week behind.",
      built: [
        "A composable storefront with server-side rendering and edge caching.",
        "A CMS with live preview, so merchandising can publish without engineering.",
        "A design system and component library covering 30+ storefront patterns."
      ],
      impact: [
        "Largest Contentful Paint improved from 6.1s to 1.4s.",
        "Mobile conversion up 38% in the first quarter.",
        "Content changes ship without a deploy or a developer."
      ],
      stack: ["React", "Next.js", "GraphQL", "Shopify Storefront API", "Tailwind CSS", "Sanity", "Vercel"]
    },
    pulse: {
      category: "Productivity",
      title: "Pulse",
      summary:
        "Pulse is a lightweight incident response tool for engineering teams. It brings the timeline, the responders and the status page into one calm place — even when everything is on fire.",
      problem:
        "During an incident, context lived in five places: Slack, PagerDuty, Notion, a status page and someone's head. Handoffs were messy and postmortems were written from memory.",
      built: [
        "A real-time incident timeline with role assignments and Slack sync.",
        "A status page generator with subscriber notifications and custom domains.",
        "Postmortem templates that pull the full timeline in automatically."
      ],
      impact: [
        "Mean time to resolution reduced by 34%.",
        "Every incident documented, without extra admin work.",
        "Rolled out to 15 engineering teams in six months."
      ],
      stack: ["TypeScript", "React", "Node.js", "Socket.IO", "Redis", "PostgreSQL", "Docker"]
    }
  };

  const dialog = $("#project-dialog");
  const dialogClose = $("#dialog-close");

  function fillList(element, items) {
    if (!element) return;
    element.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );
  }

  function openProject(key) {
    const data = projectData[key];
    if (!data || !dialog || typeof dialog.showModal !== "function") return;

    const cat = $("#dialog-cat");
    const title = $("#dialog-title");
    const summary = $("#dialog-summary");
    const problem = $("#dialog-problem");
    const stack = $("#dialog-stack");

    if (cat) cat.textContent = data.category;
    if (title) title.textContent = data.title;
    if (summary) summary.textContent = data.summary;
    if (problem) problem.textContent = data.problem;
    fillList($("#dialog-built"), data.built);
    fillList($("#dialog-impact"), data.impact);

    if (stack) {
      stack.replaceChildren(
        ...data.stack.map((name) => {
          const chip = document.createElement("span");
          chip.className = "chip";
          chip.textContent = name;
          return chip;
        })
      );
    }

    dialog.showModal();
    document.documentElement.classList.add("dialog-open");
  }

  function closeProject() {
    if (dialog && dialog.open) dialog.close();
  }

  $$(".project-hit").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  if (dialog) {
    if (dialogClose) dialogClose.addEventListener("click", closeProject);

    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });

    dialog.addEventListener("close", () => {
      document.documentElement.classList.remove("dialog-open");
    });

    const talkLink = $("[data-close-dialog]", dialog);
    if (talkLink) talkLink.addEventListener("click", closeProject);
  }

  /* ------------------------------------------------------------------
     Copy email
  ------------------------------------------------------------------ */
  const copyButton = $("#copy-email");
  const toast = $("#toast");
  let toastTimer = null;
  let copyResetTimer = null;

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      textarea.remove();
      return copied;
    }
  }

  if (copyButton && toast) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email || "maaajd5@gmail.com";
      const copied = await copyText(email);
      if (!copied) return;

      const label = $("#copy-label");
      const iconUse = $("#copy-icon use");

      toast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);

      if (label) label.textContent = "Copied";
      if (iconUse) iconUse.setAttribute("href", "#i-check");

      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (label) label.textContent = "Copy email";
        if (iconUse) iconUse.setAttribute("href", "#i-copy");
      }, 2400);
    });
  }

  /* ------------------------------------------------------------------
     Spotlight hover on project cards
  ------------------------------------------------------------------ */
  $$(".project").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  /* ------------------------------------------------------------------
     Keep the page still while menus / dialogs are open
  ------------------------------------------------------------------ */
  const lockObserver = new MutationObserver(() => {
    const locked =
      document.documentElement.classList.contains("menu-open") ||
      document.documentElement.classList.contains("dialog-open");
    document.documentElement.style.overflow = locked ? "hidden" : "";
  });
  lockObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
})();
