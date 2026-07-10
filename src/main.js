import "./style.css";
import { client } from "./sanityClient.js";

const fallbackWhatsAppNumber = "6282244911102";
const fallbackInstagramUsername = "annacakejember";

const settingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  whatsappNumber,
  instagramUsername,
  aboutText
}`;

const menuQuery = `*[_type == "menuItem" && isAvailable == true] | order(order asc) {
  _id,
  name,
  description,
  price,
  "imageUrl": image.asset->url
}`;

const testimonialQuery = `*[_type == "testimonial" && isPublished == true] | order(order asc) {
  _id,
  customerName,
  quote,
  rating,
  "screenshotUrl": whatsappScreenshot.asset->url
}`;

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"]|'/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return replacements[character] ?? character;
  });

const formatPrice = (value) =>
  new Intl.NumberFormat("id-ID").format(Number(value ?? 0));

const whatsappLinks = document.querySelectorAll('a[href*="wa.me/"]');
const instagramLinks = document.querySelectorAll(
  'a[href*="instagram.com/"]',
);
  const renderStarIcons = (ratingValue) =>
  Array.from({ length: 5 }, (_, index) => {
    const isFilled = index < ratingValue;

    return `
      <span 
        class="material-symbols-outlined text-[18px] leading-none ${
          isFilled ? "text-secondary-fixed" : "text-secondary-fixed/30"
        }"
        style="font-variation-settings: 'FILL' ${isFilled ? 1 : 0}"
      >
        star
      </span>
    `;
  }).join("");

const scrollTargets = Array.from(
  document.querySelectorAll("header[id], section[id]"),
);
const topNavbar = document.querySelector("nav.fixed");
const mobileNavToggle = document.querySelector("#mobile-nav-toggle");
const mobileNavPanel = document.querySelector("#mobile-nav-panel");
const mobileNavIcon = document.querySelector("#mobile-nav-icon");
const navLinks = topNavbar
  ? Array.from(topNavbar.querySelectorAll('a[href^="#"]'))
  : [];

const ensureTestimonialModal = () => {
  if (document.querySelector("#testimonial-modal")) {
    return;
  }

  const modalMarkup = `
    <div id="testimonial-modal" class="fixed inset-0 z-[60] hidden items-center justify-center px-gutter">
        <button
        type="button"
        data-modal-backdrop
        class="absolute inset-0 bg-warm-espresso/70 backdrop-blur-sm"
        aria-label="Close testimonial modal"
        ></button>
        <div class="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-soft-border bg-cream-bg shadow-2xl">
        <button
            type="button"
            data-modal-close
            class="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-border bg-white/95 text-warm-espresso transition-colors hover:bg-dusty-rose hover:text-white"
            aria-label="Close testimonial modal"
        >
            <span class="material-symbols-outlined">close</span>
        </button>
        <div class="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
            <div class="bg-white p-4 md:p-6">
            <img
                data-modal-image
                src=""
                alt="Bukti testimoni"
                class="h-full w-full max-h-[70vh] rounded-xl object-contain"
            />
            </div>
            <div class="flex flex-col justify-between gap-6 p-6 md:p-8">
            <div class="space-y-4">
                <div>
                <p class="font-label-caps text-label-caps text-brass-accent">Bukti Testimoni</p>
                <h3 data-modal-name class="mt-2 font-headline-lg text-headline-lg text-warm-espresso"></h3>
                </div>
                <p data-modal-quote class="font-body-lg text-on-surface-variant"></p>
                <div data-modal-rating class="flex items-center gap-1 text-secondary-fixed"></div>
            </div>
            <p class="text-sm text-warm-espresso/60">
                Klik area gelap atau tombol X untuk menutup.
            </p>
            </div>
        </div>
        </div>
    </div>
    `;

  document.body.insertAdjacentHTML("beforeend", modalMarkup);
};

const testimonialModal = {
  element: null,
  image: null,
  name: null,
  quote: null,
  rating: null,
};

const setModalContent = (testimonial) => {
  if (!testimonialModal.element) {
    return;
  }

  const ratingValue = Math.max(0, Math.min(5, Number(testimonial.rating || 0)));

  if (testimonialModal.image) {
    testimonialModal.image.src = testimonial.screenshotUrl || "";
  }

  if (testimonialModal.name) {
    testimonialModal.name.textContent = testimonial.customerName || "Testimoni";
  }

  if (testimonialModal.quote) {
    testimonialModal.quote.textContent = testimonial.quote || "";
  }

  if (testimonialModal.rating) {
    testimonialModal.rating.innerHTML = renderStarIcons(ratingValue);
  }
};

const openTestimonialModal = (testimonial) => {
  if (!testimonialModal.element) {
    return;
  }

  setModalContent(testimonial);
  testimonialModal.element.classList.remove("hidden");
  testimonialModal.element.classList.add("flex");
  document.body.classList.add("overflow-hidden");
};

const closeTestimonialModal = () => {
  if (!testimonialModal.element) {
    return;
  }

  testimonialModal.element.classList.add("hidden");
  testimonialModal.element.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
};

const setActiveNavLink = (sectionId) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("text-dusty-rose", isActive);
    link.classList.toggle("border-b-2", isActive);
    link.classList.toggle("border-brass-accent", isActive);
    link.classList.toggle("pb-1", isActive);
    link.classList.toggle("font-bold", isActive);
    link.classList.toggle("text-warm-espresso/70", !isActive);
  });
};

const applyContactLinks = ({ whatsappNumber, instagramUsername }) => {
  const normalizedWhatsAppNumber = whatsappNumber || fallbackWhatsAppNumber;
  const normalizedInstagramUsername =
    instagramUsername || fallbackInstagramUsername;

  whatsappLinks.forEach((link) => {
    link.href = `https://wa.me/${normalizedWhatsAppNumber}`;
  });

  instagramLinks.forEach((link) => {
    link.href = `https://instagram.com/${normalizedInstagramUsername}`;
  });
};

const setMobileNavState = (isOpen) => {
  if (!mobileNavToggle || !mobileNavPanel || !mobileNavIcon) {
    return;
  }

  mobileNavPanel.classList.toggle("hidden", !isOpen);
  mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
  mobileNavToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
  mobileNavIcon.textContent = isOpen ? "close" : "menu";
};

const closeMobileNav = () => setMobileNavState(false);

const renderAboutText = (aboutText) => {
  const aboutNode = document.querySelector("#about-text");

  if (!aboutNode || !aboutText) {
    return;
  }

  aboutNode.textContent = aboutText;
};

const renderMenuItems = (items) => {
  const menuGrid = document.querySelector("#menu-grid");

  if (!menuGrid || !items.length) {
    return;
  }

  menuGrid.innerHTML = items
    .map(
      (item) => `
        <article class="group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] xl:w-[calc(25%-1.5rem)] max-w-xs mx-auto">
          <div class="aspect-square overflow-hidden mb-6 rounded-lg border border-soft-border bg-white p-2">
            <img
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="${escapeHtml(item.imageUrl || "")}" 
              alt="${escapeHtml(item.name)}"
              loading="lazy"
            />
          </div>
          <div class="text-center">
            <h3 class="font-headline-md text-2xl text-warm-espresso mb-1">
              ${escapeHtml(item.name)}
            </h3>
            <p class="text-on-surface-variant text-sm mb-2">
              ${escapeHtml(item.description)}
            </p>
            <span class="font-label-caps text-brass-accent">
              Mulai dari Rp ${formatPrice(item.price)}
            </span>
          </div>
        </article>
      `,
    )
    .join("");
};

const renderTestimonials = (items) => {
  const testimonialGrid = document.querySelector("#testimonials-grid");

  if (!testimonialGrid || !items.length) {
    return;
  }

  testimonialGrid.innerHTML = items
    .map((item) => {
      const rating = Math.max(0, Math.min(5, Number(item.rating || 0)));
      const stars = renderStarIcons(rating);
      const hasScreenshot = Boolean(item.screenshotUrl);

      return `
        <button
          type="button"
          class="w-full max-w-sm mx-auto bg-white p-10 border border-soft-border rounded-lg text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-dusty-rose ${
            hasScreenshot ? "cursor-zoom-in" : "cursor-default opacity-80"
          }"
          data-testimonial-card
          data-testimonial-name="${escapeHtml(item.customerName)}"
          data-testimonial-quote="${escapeHtml(item.quote)}"
          data-testimonial-rating="${rating}"
          data-testimonial-image="${escapeHtml(item.screenshotUrl || "")}"
          data-testimonial-has-image="${hasScreenshot ? "true" : "false"}"
          ${hasScreenshot ? "aria-label=\"Buka bukti testimoni\"" : "disabled aria-disabled=\"true\""}
        >
          <span class="material-symbols-outlined text-dusty-rose mb-4 block scale-150">
            format_quote
          </span>
          <p class="italic text-on-surface-variant font-body-lg">
            ${escapeHtml(item.quote)}
          </p>
          <p class="mt-4 font-label-caps text-brass-accent">
            ${escapeHtml(item.customerName)}
          </p>
              ${renderStarIcons(rating)}
        </button>
      `;
    })
    .join("");
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleEntries = entries.filter((entry) => entry.isIntersecting);

    visibleEntries.forEach((entry) => {
      setActiveNavLink(entry.target.id);
    });
  },
  {
    rootMargin: "-35% 0px -50% 0px",
    threshold: 0,
  },
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-10");
      }
    });
  },
  { threshold: 0.1 },
);

const applyScrollBehavior = () => {
  scrollTargets.forEach((target) => {
    target.style.scrollMarginTop = "96px";
    sectionObserver.observe(target);
  });

  document.querySelectorAll("section, .group").forEach((element) => {
    element.classList.add(
      "transition-all",
      "duration-1000",
      "opacity-0",
      "translate-y-10",
    );
    revealObserver.observe(element);
  });

  if (scrollTargets.length > 0) {
    setActiveNavLink(scrollTargets[0].id);
  }
};

const wireTestimonialModal = () => {
  ensureTestimonialModal();

  testimonialModal.element = document.querySelector("#testimonial-modal");
  testimonialModal.image = document.querySelector("[data-modal-image]");
  testimonialModal.name = document.querySelector("[data-modal-name]");
  testimonialModal.quote = document.querySelector("[data-modal-quote]");
  testimonialModal.rating = document.querySelector("[data-modal-rating]");

  if (!testimonialModal.element) {
    return;
  }

  testimonialModal.element.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
        return;
    }

    const trigger = target.closest("[data-modal-backdrop], [data-modal-close]");

    if (trigger) {
        closeTestimonialModal();
    }
    });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const card = target.closest("[data-testimonial-card]");

    if (!card) {
      return;
    }

    if (card.getAttribute("data-testimonial-has-image") !== "true") {
      return;
    }

    const screenshotUrl = card.getAttribute("data-testimonial-image") || "";

    if (!screenshotUrl) {
      return;
    }

    openTestimonialModal({
      customerName: card.getAttribute("data-testimonial-name") || "Testimoni",
      quote: card.getAttribute("data-testimonial-quote") || "",
      rating: card.getAttribute("data-testimonial-rating") || "0",
      screenshotUrl,
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeTestimonialModal();
    }
  });
};

if (mobileNavToggle && mobileNavPanel) {
  mobileNavToggle.addEventListener("click", () => {
    const isOpen = mobileNavPanel.classList.contains("hidden");
    setMobileNavState(isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileNav();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMobileNav();
    }
  });
}

const bootstrap = async () => {
  applyContactLinks({
    whatsappNumber: fallbackWhatsAppNumber,
    instagramUsername: fallbackInstagramUsername,
  });
  wireTestimonialModal();

  try {
    const [settings, menuItems, testimonials] = await Promise.all([
      client.fetch(settingsQuery),
      client.fetch(menuQuery),
      client.fetch(testimonialQuery),
    ]);

    applyContactLinks({
      whatsappNumber: settings?.whatsappNumber,
      instagramUsername: settings?.instagramUsername,
    });
    renderAboutText(settings?.aboutText);
    renderMenuItems(menuItems);
    renderTestimonials(testimonials);
  } catch (error) {
    console.warn("Sanity content could not be loaded, using the fallback page.", error);
  }

  applyScrollBehavior();
};

bootstrap();
