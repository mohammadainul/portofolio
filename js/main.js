/**
 * Portofolio Mohammad Ainul Yaqin
 * Interaktivitas: animasi scroll, filter proyek & galeri, pencarian portofolio,
 * modal detail multi-foto, lightbox gambar, dan pratinjau CV siap cetak.
 */

const PROJECT_DETAILS = {
  refugia: {
    org: "Universitas Jember • Penelitian Lapangan",
    title: "Penelitian Tanaman Refugia pada Budidaya Cabai",
    period: "Okt 2025 – Feb 2026",
    desc: "Studi ekologi artropoda pada ekosistem budi daya cabai menggunakan tanaman refugia untuk mendukung Pengendalian Hama Terpadu (PHT) secara berkelanjutan.",
    highlights: [
      "Mengamati komunitas artropoda meliputi kelompok herbivor, detritivor, predator, dan parasitoid.",
      "Melakukan pengamatan lapangan berkala, pemasangan perangkap, dan penyortiran spesimen di laboratorium.",
      "Melaksanakan identifikasi mikroskopis artropoda, perancangan percobaan, serta analisis data statistik."
    ],
    tags: ["Identifikasi Artropoda", "Tanaman Refugia", "Budidaya Cabai", "PHT", "Analisis Data"],
    photos: [
      "research/WhatsApp%20Image%202026-12-01%20at%2011.57.09%20(2).jpeg",
      "research/photo_6073442141960082730_y.jpg",
      "research/WhatsApp%20Image%202026-12-01%20at%2011.57.09%20(4).jpeg",
      "research/WhatsApp%20Image%202026-12-01%20at%2011.57.09%20(5).jpeg",
      "research/WhatsApp%20Image%202026-12-01%20at%2011.57.09%20(1).jpeg",
      "research/WhatsApp%20Image%202026-11-30%20at%2008.07.31%20(1).jpeg",
      "research/WhatsApp%20Image%202026-11-30%20at%2008.09.44.jpeg"
    ]
  },
  nanduro: {
    org: "Nanduro • Bank Indonesia",
    title: "Tim Pengembangan Kebun Mini Atap Gedung (~304,8 m²)",
    period: "Jul 2025 – Des 2025",
    desc: "Inisiatif penghijauan perkotaan (urban farming) melalui pembangunan kebun produktif di atap gedung Bank Indonesia.",
    highlights: [
      "Berpartisipasi dalam pengembangan 1 proyek kebun mini atap gedung sebagai ruang terbuka hijau perkotaan.",
      "Berkontribusi pada perencanaan tata letak kebun atap, penataan area tanam raised bed, dan fasilitas kebun.",
      "Mendukung pengembangan area rancangan seluas sekitar 304,8 m² untuk pemanfaatan lahan berkelanjutan."
    ],
    tags: ["Urban Farming", "Kebun Atap 304,8 m²", "Bank Indonesia", "Nanduro", "Tata Letak Lahan"],
    photos: [
      "project/WhatsApp%20Image%202026-11-28%20at%2010.09.37%20(2).jpeg",
      "project/WhatsApp%20Image%202026-11-28%20at%2010.09.37%20(1).jpeg",
      "project/WhatsApp%20Image%202026-11-28%20at%2010.09.37.jpeg",
      "project/nanduro-rapat-bi-1.jpg",
      "project/nanduro-rapat-bi-2.jpg"
    ]
  },
  permakultur: {
    org: "Promahadesa • Universitas Jember",
    title: "Tim Pengembangan Desain Permakultur",
    period: "Jun 2025 – Nov 2025",
    desc: "Program pengabdian dan pengembangan lahan percontohan permakultur berbasis agroekosistem ramah lingkungan bersama masyarakat desa.",
    highlights: [
      "Berkolaborasi bersama 2 tim dalam perencanaan dan pengembangan proyek desain permakultur seluas 10 m².",
      "Berkontribusi dalam perencanaan lokasi, perancangan tata letak zona tanam, dan praktik pertanian berkelanjutan.",
      "Menghasilkan luaran Modul Desain Permakultur AgroEdukasi yang terdaftar Hak Cipta (EC00202507324) dan dinyatakan LULUS oleh LP2M."
    ],
    tags: ["Permakultur 10 m²", "Agroekosistem", "Promahadesa", "Hak Cipta Modul", "Kolaborasi Tim"],
    photos: [
      "project/WhatsApp%20Image%202026-12-01%20at%2011.49.06%20(1).jpeg",
      "project/WhatsApp%20Image%202026-12-01%20at%2011.49.06.jpeg",
      "project/WhatsApp%20Image%202026-12-01%20at%2011.49.03.jpeg",
      "project/WhatsApp%20Image%202026-12-01%20at%2011.49.04.jpeg"
    ]
  },
  hidroponik: {
    org: "GenBI • Bank Indonesia",
    title: "Perancang Sistem Hidroponik NFT & Pemateri",
    period: "Okt 2024",
    desc: "Program edukasi dan pengembangan pertanian modern Generasi Baru Indonesia (GenBI) bekerja sama dengan Bank Indonesia.",
    highlights: [
      "Merancang dan mengembangkan sistem hidroponik Nutrient Film Technique (NFT) yang aplikatif bagi peserta.",
      "Bertugas sebagai pemateri dengan menyampaikan edukasi budi daya hidroponik, operasional sistem, dan pertanian berkelanjutan.",
      "Berkontribusi dalam perencanaan tata letak instalasi pipa NFT dan sarana penunjang budi daya."
    ],
    tags: ["Hidroponik NFT", "Pemateri Edukasi", "GenBI Farming", "Bank Indonesia"],
    photos: [
      "project/DSC08696.JPG",
      "project/DSC08715.JPG",
      "project/genbi-hidroponik-1.jpg",
      "project/genbi-hidroponik-2.jpg"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgressAndHeader();
  initMobileNav();
  initScrollRevealAndCounters();
  initSearchPill();
  initProjectFilters();
  initGalleryFiltersAndLightbox();
  initProjectModal();
  initCvModal();
  initContactActions();
});

function initScrollProgressAndHeader() {
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (header) header.classList.toggle("scrolled", scrollTop > 16);
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollRevealAndCounters() {
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .skill-panel");
  const counters = document.querySelectorAll(".stat-num");

  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "true";

    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals).replace(".", ",");
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));

  const counterObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => counterObs.observe(el));
}

function initSearchPill() {
  const form = document.getElementById("portfolioSearchForm");
  const categorySelect = document.getElementById("searchCategory");
  const keywordInput = document.getElementById("searchKeyword");
  const feedback = document.getElementById("searchFeedback");
  const focusBtn = document.getElementById("openSearchFocus");
  const items = document.querySelectorAll(".searchable-item");

  if (!form || !categorySelect || !keywordInput) return;

  if (focusBtn) {
    focusBtn.addEventListener("click", () => {
      keywordInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => keywordInput.focus(), 350);
    });
  }

  const applyFilter = (shouldScroll) => {
    const category = categorySelect.value;
    const q = keywordInput.value.trim().toLowerCase();
    const projectsGrid = document.getElementById("projectsGrid");
    let matches = 0;
    let firstMatch = null;

    items.forEach((item) => {
      const itemCat = item.dataset.category || "";
      const hay = `${item.dataset.keywords || ""} ${item.textContent || ""}`.toLowerCase();
      const matchCat = category === "all" || itemCat === category;
      const matchText = !q || hay.includes(q);
      const visible = matchCat && matchText;

      item.classList.toggle("is-hidden", !visible);
      if (visible) {
        item.classList.add("is-visible");
        matches += 1;
        if (!firstMatch) firstMatch = item;
      }
    });

    if (projectsGrid) {
      const hiddenProj = projectsGrid.querySelectorAll(".project-card.is-hidden").length;
      projectsGrid.classList.toggle("is-filtered", hiddenProj > 0);
    }

    if (!q && category === "all") {
      feedback.textContent = "";
    } else if (matches > 0) {
      feedback.textContent = `Menampilkan ${matches} hasil yang cocok di portofolio.`;
      if (shouldScroll && firstMatch) {
        firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      feedback.textContent = "Tidak ada item yang cocok. Coba kata kunci lain (misal: cabai, SPSS, permakultur).";
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilter(true);
  });

  keywordInput.addEventListener("input", () => applyFilter(false));
  categorySelect.addEventListener("change", () => applyFilter(true));
}

function initProjectFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  const grid = document.getElementById("projectsGrid");
  const cards = document.querySelectorAll("#projectsGrid .project-card");
  const dots = document.querySelectorAll("#projectDots .dot");

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filter = tab.dataset.filter;
      if (grid) grid.classList.toggle("is-filtered", filter !== "all");

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.group === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });

      dots.forEach((d, dIdx) => d.classList.toggle("active", dIdx === idx));
    });
  });
}

function initGalleryFiltersAndLightbox() {
  const filters = document.querySelectorAll(".g-filter");
  const cards = document.querySelectorAll("#galleryGrid .gallery-card");
  const lightbox = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const closeBtn = document.getElementById("closeLightbox");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.gfilter;
      cards.forEach((card) => {
        const show = target === "all" || card.dataset.gcat === target;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  const openLightbox = (src, caption) => {
    lbImg.src = src;
    lbImg.alt = caption;
    lbCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      openLightbox(img.src, card.dataset.caption || img.alt);
    });
  });

  document.querySelectorAll(".open-cert-img").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.dataset.src, btn.dataset.title);
    });
  });

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeProjectModal");
  const mainImg = document.getElementById("pmMainImg");
  const thumbsWrap = document.getElementById("pmThumbs");
  const orgEl = document.getElementById("pmOrg");
  const titleEl = document.getElementById("pmTitle");
  const periodEl = document.getElementById("pmPeriod");
  const descEl = document.getElementById("pmDesc");
  const highlightsEl = document.getElementById("pmHighlights");
  const tagsEl = document.getElementById("pmTags");

  const openModal = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data) return;

    orgEl.textContent = data.org;
    titleEl.textContent = data.title;
    periodEl.textContent = data.period;
    descEl.textContent = data.desc;

    highlightsEl.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
    tagsEl.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");

    mainImg.src = data.photos[0];
    mainImg.alt = data.title;

    thumbsWrap.innerHTML = "";
    data.photos.forEach((src, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      if (index === 0) btn.classList.add("active");
      btn.innerHTML = `<img src="${src}" alt="Dokumentasi ${index + 1} ${data.title}" />`;
      btn.addEventListener("click", () => {
        mainImg.src = src;
        thumbsWrap.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
      thumbsWrap.appendChild(btn);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  document.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initCvModal() {
  const modal = document.getElementById("cvModal");
  const openBtn = document.getElementById("openCvModalBtn");
  const closeBtn = document.getElementById("closeCvModal");
  const printBtn = document.getElementById("printCvBtn");

  if (!modal || !openBtn) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initContactActions() {
  const waForm = document.getElementById("quickWaForm");
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("copyToast");

  if (waForm) {
    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const msg = document.getElementById("senderMessage").value.trim();
      const fullText = `Halo Mohammad Ainul Yaqin,%0ASaya ${encodeURIComponent(name)}.%0A%0A${encodeURIComponent(msg)}`;
      window.open(`https://wa.me/6285939403048?text=${fullText}`, "_blank", "noopener,noreferrer");
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("mohammadainul2003@gmail.com");
        toast.textContent = "Email mohammadainul2003@gmail.com berhasil disalin!";
      } catch {
        toast.textContent = "Email: mohammadainul2003@gmail.com";
      }
      setTimeout(() => {
        toast.textContent = "";
      }, 3500);
    });
  }
}
