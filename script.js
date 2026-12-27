/* ==========================================================================
   Neverland by Malva — Interactive Gallery, Museum Archive & Atelier Logic
   ========================================================================== */

function escapeXml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function makePlaceholder(title, subtitle, bg = "#F5ECE0", accent = "#6E1423", text = "#28060D") {
    const safeTitle = escapeXml(title);
    const safeSub = escapeXml(subtitle.toUpperCase());
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
        <rect width="600" height="750" fill="${bg}"/>
        <rect x="24" y="24" width="552" height="702" fill="none" stroke="#C8A252" stroke-width="1.5" stroke-opacity="0.7"/>
        <rect x="34" y="34" width="532" height="682" fill="none" stroke="#C8A252" stroke-width="0.7" stroke-opacity="0.4"/>
        <circle cx="300" cy="270" r="78" fill="none" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.65"/>
        <path d="M225 460 C225 380 375 380 375 460" fill="none" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.65"/>
        <text x="300" y="555" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="30" fill="${text}">${safeTitle}</text>
        <text x="300" y="592" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="3" fill="${accent}">${safeSub}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const AVAILABLE_DOLLS = [
    {
        id: "ballerina",
        name: "The Ballerina",
        collection: "Ballet & Music",
        collectionTag: "THE BALLET COLLECTION",
        price: "€75",
        stock: 1,
        sold: false,
        year: "2026",
        dimensions: "18 cm · Hand-painted porcelain clay, silk tulle, vintage lace",
        certificate: "Signed & numbered Certificate of Authenticity included (1 of 1)",
        story: "Poised between the curtain's hush and the first note of strings, The Ballerina wears layers of hand-dyed ivory tulle and a bodice stitched with antique gold thread. Created in France as a tribute to classical theatre.",
        images: [
            makePlaceholder("The Ballerina", "Ballet Collection · 1 of 1", "#F7F0E6", "#6E1423", "#28060D"),
            makePlaceholder("Silk Tulle & Lace", "Detail Study", "#F4E8EC", "#6E1423", "#28060D"),
            makePlaceholder("Pointe & Ribbon", "Atelier Craft", "#EFE5D8", "#6E1423", "#28060D")
        ]
    },
    {
        id: "masquerade-lady",
        name: "The Masquerade Lady",
        collection: "Masquerade",
        collectionTag: "THE MASQUERADE COLLECTION",
        price: "€75",
        stock: 1,
        sold: false,
        year: "2026",
        dimensions: "19 cm · Polymer clay, burgundy velvet, brass filigree mask",
        certificate: "Signed & numbered Certificate of Authenticity included (1 of 1)",
        story: "Dressed in deep wine velvet and holding a delicate gilded mask, she carries the whispered secrets of a candlelit winter ball. Every fold of her collar is hand-pleated.",
        images: [
            makePlaceholder("The Masquerade Lady", "Masquerade Collection · 1 of 1", "#3B0912", "#C8A252", "#FAF6F0"),
            makePlaceholder("Gilded Filigree", "Detail Study", "#28060D", "#C8A252", "#FAF6F0")
        ]
    },
    {
        id: "berehynia",
        name: "Malva Berehynia",
        collection: "Ukrainian Heritage",
        collectionTag: "UKRAINIAN HERITAGE",
        price: "€95",
        stock: 1,
        sold: false,
        year: "2026",
        dimensions: "21 cm · Natural linen, hand-embroidered motif, dried botanicals",
        certificate: "Signed & numbered Certificate of Authenticity included (1 of 1)",
        story: "A gentle guardian figure inspired by traditional Ukrainian embroidery and the blooming mallow flower. Created with linen woven in small batches and fine crimson thread.",
        images: [
            makePlaceholder("Malva Berehynia", "Ukrainian Heritage · 1 of 1", "#F5ECE0", "#8B1E2D", "#28060D"),
            makePlaceholder("Flax & Embroidery", "Detail Study", "#EFE5D8", "#8B1E2D", "#28060D")
        ]
    },
    {
        id: "starlight-prince",
        name: "Keeper of Lanterns",
        collection: "Fairy Tales",
        collectionTag: "FAIRY TALES COLLECTION",
        price: "€85",
        stock: 1,
        sold: false,
        year: "2026",
        dimensions: "17 cm · Wool felt, antique brass charm, hand-painted face",
        certificate: "Signed & numbered Certificate of Authenticity included (1 of 1)",
        story: "An original fairy-tale wanderer who lights quiet windows at dusk. Sculpted entirely by hand with a tiny brass lantern suspended from his coat.",
        images: [
            makePlaceholder("Keeper of Lanterns", "Fairy Tales · 1 of 1", "#2B0810", "#E2C785", "#FAF6F0"),
            makePlaceholder("Brass Lantern", "Detail Study", "#1B0308", "#E2C785", "#FAF6F0")
        ]
    }
];

const COLLECTIONS_DATA = [
    {
        id: "ballet",
        name: "Ballet & Music",
        tag: "Ongoing Series · Theatre & Grace",
        cover: "images/ballet-music.jpg",
        story: "Inspired by rehearsal rooms, silk ribbons, and timeless classical scores. Each figure captures a fleeting moment of movement frozen in fabric and clay."
    },
    {
        id: "masquerade",
        name: "Masquerade",
        tag: "Ongoing Series · Velvet & Mystery",
        cover: "images/masquerade.jpg",
        story: "A candlelit theatre of gilded masks, deep burgundy brocade, and quiet intrigue—celebrating the poetry of disguise and European carnival traditions."
    },
    {
        id: "ukrainian",
        name: "Ukrainian Heritage",
        tag: "Ongoing Series · Roots & Memory",
        cover: "images/ukrainian-christmas.jpg",
        story: "Honoring Anna's homeland through authentic embroidery motifs, natural flax linen, winter carolers, and the symbolic mallow flower."
    },
    {
        id: "fairytales",
        name: "Fairy Tales",
        tag: "Ongoing Series · Original Fables",
        cover: "images/fairy-tales.jpg",
        story: "Original storybook characters born from winter evenings, folklore, and imagination—each crafted as a one-of-a-kind companion."
    },
    {
        id: "winter",
        name: "Winter Stories",
        tag: "Ongoing Series · Frost & Memory",
        cover: "images/winter-stories.jpg",
        story: "A frosty collection of dolls inspired by winter evenings, snow‑dusted mallow flowers, and quiet memories by the fireplace."
    }
];

const ARCHIVE_DOLLS = [
    {
        id: "arch-koliada",
        archiveNo: "No. 018",
        name: "Koliada",
        collection: "Ukrainian Heritage",
        year: "2025",
        materials: "20 cm · Linen, sheepskin trim, brass star, natural pigments",
        story: "Created for the winter solstice season, Koliada carries a hand-cut eight-pointed star and traditional embroidered sash. Now in a private collection in Lyon.",
        image: makePlaceholder("Koliada", "Archive No. 018", "#350811", "#C8A252", "#FAF6F0")
    },
    {
        id: "arch-black-swan",
        archiveNo: "No. 015",
        name: "Black Swan",
        collection: "Ballet & Music",
        year: "2025",
        materials: "19 cm · Black silk organza, hand-stitched feathers, gold leaf",
        story: "A dramatic stage figure in obsidian tulle and subtle gold accents, sculpted with poised arms and a delicate crown. Now in a private collection in Paris.",
        image: makePlaceholder("Black Swan", "Archive No. 015", "#24040A", "#C8A252", "#FAF6F0")
    },
    {
        id: "arch-masquerade",
        archiveNo: "No. 012",
        name: "Masquerade",
        collection: "Masquerade",
        year: "2024",
        materials: "18 cm · Burgundy velvet, antique lace, Venetian-style miniature mask",
        story: "The inaugural piece of the Masquerade world, dressed in hand-aged silk and crimson velvet. Now in a private collection in Zurich.",
        image: makePlaceholder("Masquerade", "Archive No. 012", "#3D0A14", "#E2C785", "#FAF6F0")
    },
    {
        id: "arch-childhood-1988",
        archiveNo: "No. 021",
        name: "Solomiya's Red Coat",
        collection: "Memory Collection",
        year: "2026",
        materials: "17 cm · Boiled wool, knitted scarf, archival keepsake box",
        story: "Commissioned from a 1988 family photograph as an anniversary gift for the client's mother. Now in a private collection in Montreal.",
        image: makePlaceholder("Solomiya's Coat", "Archive No. 021", "#47101B", "#C8A252", "#FAF6F0")
    },
    {
        id: "arch-snow-maiden",
        archiveNo: "No. 009",
        name: "Winter Lantern",
        collection: "Fairy Tales",
        year: "2024",
        materials: "16 cm · Cotton velvet, hand-painted porcelain face, glass beads",
        story: "A quiet winter traveler wrapped in frost-blue velvet and antique lace. Now in a private collection in Brussels.",
        image: makePlaceholder("Winter Lantern", "Archive No. 009", "#28060D", "#C8A252", "#FAF6F0")
    }
];

const LEGAL_CONTENT = {
    shipping: {
        title: "Shipping Conditions",
        body: `
            <p>All collectible dolls are shipped directly from Anna Mospan's atelier in France via tracked, insured postal or courier service (Colissimo International / Chronopost).</p>
            <ul class="modal-meta-list">
                <li><strong>Preparation Time:</strong> Available 1-of-1 works ship within 3–5 business days in archival protective packaging.</li>
                <li><strong>Destinations:</strong> France, European Union, United Kingdom, North America, and worldwide.</li>
                <li><strong>Customs:</strong> Buyers outside the EU are responsible for any local import duties or taxes.</li>
            </ul>
        `
    },
    returns: {
        title: "Returns & Care",
        body: `
            <p>Each Neverland by Malva doll is a delicate, one-of-a-kind work of art—not a toy—intended for adult collectors and display.</p>
            <ul class="modal-meta-list">
                <li><strong>Returns:</strong> For ready-to-ship works within the EU, a 14-day return right applies provided the doll is returned unused in its original archival box. Custom Memory Collection commissions are bespoke and non-refundable once sculpting begins.</li>
                <li><strong>Care:</strong> Keep away from direct sunlight, humidity, and dust. Clean gently with a soft dry brush.</li>
            </ul>
        `
    },
    payment: {
        title: "Payment Methods",
        body: `
            <p>Payments are accepted in Euros (€) via secure bank transfer (SEPA), major credit/debit cards, PayPal, or through our official Etsy storefront.</p>
            <p>For custom commissions, a 40% deposit secures your place in the studio schedule, with the remaining balance due upon completion and final photograph approval.</p>
        `
    },
    privacy: {
        title: "Confidentiality & Privacy",
        body: `
            <p>Personal photographs, family stories, and contact details shared for Memory Collection commissions are treated with strict confidentiality in accordance with European GDPR standards.</p>
            <p>Reference photographs are never published or shared publicly without your explicit written permission.</p>
        `
    },
    mentions: {
        title: "Legal Notice (Mentions Légales — France)",
        body: `
            <p><strong>Atelier:</strong> Neverland by Malva — Anna Mospan</p>
            <p><strong>Activity:</strong> Creation and sale of handcrafted collectible art dolls (Pièces uniques d'artisanat d'art).</p>
            <p><strong>Location:</strong> France · Contact: info@neverland-bymalva.com</p>
            <p>All photographs, character designs, and texts on this website are the exclusive intellectual property of Anna Mospan.</p>
        `
    }
};

document.addEventListener("DOMContentLoaded", () => {
    let showAllAvailable = false;

    // 1. Header scroll effect & mobile menu
    const header = document.getElementById("site-header");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.getElementById("main-nav");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 30);
    });

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");
            mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Language switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            applyTranslations(lang);
            const toggleBtn = document.getElementById("toggle-all-dolls-btn");
            if (toggleBtn && TRANSLATIONS[lang]) {
                toggleBtn.textContent = showAllAvailable
                    ? TRANSLATIONS[lang].shop_show_featured
                    : TRANSLATIONS[lang].shop_view_all;
            }
        });
    });

    // 3. Render Available Dolls
    const availableGrid = document.getElementById("available-dolls-grid");
    const toggleAllBtn = document.getElementById("toggle-all-dolls-btn");

    function renderAvailableDolls() {
        const list = showAllAvailable ? AVAILABLE_DOLLS : AVAILABLE_DOLLS.slice(0, 2);
        availableGrid.innerHTML = list.map((doll) => `
            <article class="doll-card" data-doll-id="${doll.id}" tabindex="0">
                <div class="doll-card-media">
                    <img src="${doll.images[0]}" alt="${doll.name}">
                    <span class="doll-badge ${doll.sold ? "is-sold" : ""}">
                        ${doll.sold ? "Sold · Private Collection" : "1 of 1 · Available"}
                    </span>
                </div>
                <div class="doll-card-body">
                    <p class="doll-collection-label">${doll.collectionTag}</p>
                    <h3 class="doll-card-title">${doll.name}</h3>
                    <div class="doll-card-footer">
                        <span class="doll-price">${doll.sold ? "Private Collection" : doll.price}</span>
                        <span class="doll-inspect-hint">View story &rarr;</span>
                    </div>
                </div>
            </article>
        `).join("");

        availableGrid.querySelectorAll(".doll-card").forEach((card) => {
            card.addEventListener("click", () => {
                openDollModal(card.getAttribute("data-doll-id"));
            });
        });
    }

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
            showAllAvailable = !showAllAvailable;
            renderAvailableDolls();
            const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
            toggleAllBtn.textContent = showAllAvailable ? dict.shop_show_featured : dict.shop_view_all;
        });
    }

    // 4. Render Collections
    const collectionsGrid = document.getElementById("collections-grid");
    function renderCollections() {
        collectionsGrid.innerHTML = COLLECTIONS_DATA.map((col) => `
            <article class="collection-card" data-collection-id="${col.id}" tabindex="0">
                <img class="collection-card-bg" src="${col.cover}" alt="${col.name}">
                <div class="collection-card-overlay">
                    <p class="collection-card-tag">${col.tag}</p>
                    <h3 class="collection-card-title">${col.name}</h3>
                    <p class="collection-card-story">${col.story}</p>
                    <span class="collection-explore-link">Explore collection &rarr;</span>
                </div>
            </article>
        `).join("");

        collectionsGrid.querySelectorAll(".collection-card").forEach((card) => {
            card.addEventListener("click", () => {
                openCollectionModal(card.getAttribute("data-collection-id"));
            });
        });
    }

    // 5. Render Archive with Year & Collection Filters
    const archiveGrid = document.getElementById("archive-grid");
    const colFilter = document.getElementById("archive-collection-filter");
    const yearFilter = document.getElementById("archive-year-filter");

    function renderArchive() {
        const selectedCol = colFilter ? colFilter.value : "all";
        const selectedYear = yearFilter ? yearFilter.value : "all";

        const filtered = ARCHIVE_DOLLS.filter((item) => {
            const matchCol = selectedCol === "all" || item.collection === selectedCol;
            const matchYear = selectedYear === "all" || item.year === selectedYear;
            return matchCol && matchYear;
        });

        if (filtered.length === 0) {
            archiveGrid.innerHTML = `<p class="light-muted" style="grid-column: 1/-1; text-align:center;">No archived works match this filter yet.</p>`;
            return;
        }

        archiveGrid.innerHTML = filtered.map((item) => `
            <article class="archive-card archive-doll-item" data-archive-id="${item.id}" tabindex="0">
                <div class="archive-card-media">
                    <img src="${item.image}" alt="${item.name}">
                    <span class="archive-number">${item.archiveNo}</span>
                </div>
                <p class="archive-card-meta">${item.collection} · ${item.year}</p>
                <h3>${item.name}</h3>
                <p class="archive-status">Sold — Private Collection</p>
            </article>
        `).join("");

        archiveGrid.querySelectorAll(".archive-card").forEach((card) => {
            card.addEventListener("click", () => {
                openArchiveModal(card.getAttribute("data-archive-id"));
            });
        });
    }

    if (colFilter) colFilter.addEventListener("change", renderArchive);
    if (yearFilter) yearFilter.addEventListener("change", renderArchive);

    // 6. Modal System
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");

    function openModal(html) {
        modalBody.innerHTML = html;
        modalBackdrop.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modalBackdrop.hidden = true;
        modalBody.innerHTML = "";
        document.body.style.overflow = "";
    }

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
    });

    function openDollModal(dollId) {
        const doll = AVAILABLE_DOLLS.find((d) => d.id === dollId);
        if (!doll) return;

        const thumbsHtml = doll.images.map((src, idx) => `
            <button type="button" class="${idx === 0 ? "active" : ""}" data-src="${src}">
                <img src="${src}" alt="${doll.name} detail ${idx + 1}">
            </button>
        `).join("");

        openModal(`
            <div class="modal-doll-layout">
                <div class="modal-doll-gallery">
                    <img id="modal-main-img" src="${doll.images[0]}" alt="${doll.name}">
                    <div class="modal-thumbs">${thumbsHtml}</div>
                </div>
                <div>
                    <p class="section-kicker">${doll.collectionTag}</p>
                    <h2 id="modal-title" class="section-title">${doll.name}</h2>
                    <p class="doll-price" style="margin-bottom:1rem;">${doll.sold ? "Sold — Private Collection" : doll.price}</p>
                    <p style="color: var(--text-muted);">${doll.story}</p>
                    <ul class="modal-meta-list">
                        <li><strong>Materials &amp; Size:</strong> ${doll.dimensions}</li>
                        <li><strong>Edition:</strong> ${doll.sold ? "0 of 1 remaining (Archived)" : "1 of 1 — Unique Work"}</li>
                        <li><strong>Certificate:</strong> ${doll.certificate}</li>
                    </ul>
                    ${doll.sold
                        ? `<p class="form-feedback">This unique piece has found its collector and now resides in a private collection.</p>`
                        : `<button type="button" class="btn btn-primary" id="acquire-doll-btn">Acquire This Work (${doll.price})</button>
                           <p id="acquire-feedback" class="form-feedback" style="margin-top:0.75rem;"></p>`
                    }
                </div>
            </div>
        `);

        modalBody.querySelectorAll(".modal-thumbs button").forEach((thumb) => {
            thumb.addEventListener("click", () => {
                document.getElementById("modal-main-img").src = thumb.getAttribute("data-src");
                modalBody.querySelectorAll(".modal-thumbs button").forEach((b) => b.classList.remove("active"));
                thumb.classList.add("active");
            });
        });

        const acquireBtn = document.getElementById("acquire-doll-btn");
        if (acquireBtn) {
            acquireBtn.addEventListener("click", () => {
                doll.sold = true;
                doll.stock = 0;
                renderAvailableDolls();
                acquireBtn.disabled = true;
                acquireBtn.textContent = "Reserved — Private Collection";
                document.getElementById("acquire-feedback").textContent =
                    "Thank you! Because each work is 1 of 1, this doll is now marked as Sold in the gallery. Anna will contact you with payment and insured shipping details from France.";
            });
        }
    }

    function openCollectionModal(colId) {
        const col = COLLECTIONS_DATA.find((c) => c.id === colId);
        if (!col) return;

        const matchingAvailable = AVAILABLE_DOLLS.filter((d) => d.collection === col.name);
        const matchingArchived = ARCHIVE_DOLLS.filter((a) => a.collection === col.name);

        const cardsHtml = [
            ...matchingAvailable.map((d) => `
                <div class="modal-mini-card" data-open-doll="${d.id}">
                    <img src="${d.images[0]}" alt="${d.name}">
                    <p class="doll-collection-label">${d.sold ? "Private Collection" : d.price}</p>
                    <h4>${d.name}</h4>
                </div>
            `),
            ...matchingArchived.map((a) => `
                <div class="modal-mini-card" data-open-archive="${a.id}">
                    <img src="${a.image}" alt="${a.name}">
                    <p class="doll-collection-label">${a.year} · Sold</p>
                    <h4>${a.name}</h4>
                </div>
            `)
        ].join("");

        openModal(`
            <p class="section-kicker">${col.tag}</p>
            <h2 id="modal-title" class="section-title">${col.name}</h2>
            <p style="color:var(--text-muted); max-width:680px; margin-bottom:1.5rem;">${col.story}</p>
            <div class="gold-rule"><span></span></div>
            <h3 style="margin-bottom:0.5rem;">Characters in This World</h3>
            <p style="font-size:0.88rem; color:var(--text-muted);">Collections grow over time and remain open for viewing even after works find their homes.</p>
            <div class="modal-collection-grid">${cardsHtml}</div>
        `);

        modalBody.querySelectorAll("[data-open-doll]").forEach((el) => {
            el.addEventListener("click", () => openDollModal(el.getAttribute("data-open-doll")));
        });
        modalBody.querySelectorAll("[data-open-archive]").forEach((el) => {
            el.addEventListener("click", () => openArchiveModal(el.getAttribute("data-open-archive")));
        });
    }

    function openArchiveModal(archId) {
        const item = ARCHIVE_DOLLS.find((a) => a.id === archId);
        if (!item) return;

        openModal(`
            <div class="modal-doll-layout">
                <div class="modal-doll-gallery">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div>
                    <p class="section-kicker">Neverland Archive · ${item.archiveNo}</p>
                    <h2 id="modal-title" class="section-title">${item.name}</h2>
                    <p style="font-style:italic; color:var(--burgundy); margin-bottom:1rem;">Status: Sold — Private Collection</p>
                    <p style="color:var(--text-muted);">${item.story}</p>
                    <ul class="modal-meta-list">
                        <li><strong>Collection:</strong> ${item.collection}</li>
                        <li><strong>Year of Creation:</strong> ${item.year}</li>
                        <li><strong>Materials &amp; Size:</strong> ${item.materials}</li>
                        <li><strong>Archive Number:</strong> ${item.archiveNo}</li>
                    </ul>
                </div>
            </div>
        `);
    }

    function openArtistStoryModal() {
        openModal(`
            <p class="section-kicker">The Artist &amp; Her World</p>
            <h2 id="modal-title" class="section-title">Anna Mospan — Neverland by Malva</h2>
            <p style="color:var(--text-muted); margin-bottom:1rem;">
                Every doll in Neverland by Malva is born in a quiet atelier in France, where Ukrainian artistic roots meet European theatrical tradition.
            </p>
            <ul class="modal-meta-list">
                <li><strong>What Malva Means:</strong> In Ukrainian, <em>Malva</em> is the mallow flower—a symbol of home, tenderness, memory, and quiet strength.</li>
                <li><strong>How a Doll is Born:</strong> From pencil sketch and hand-sculpted features to hand-painted expressions and costumes sewn from natural silk, flax linen, and vintage lace.</li>
                <li><strong>Why People Keep Them:</strong> These are not mass-produced objects, but small vessels of memory meant to be passed down across generations.</li>
            </ul>
            <p style="font-style:italic; color:var(--burgundy);">
                "When a collector holds one of my figures, I want them to feel the warmth of the hands that shaped it—and a quiet spark of their own story."
            </p>
        `);
    }

    const openArtistBtn = document.getElementById("open-artist-story-btn");
    const readFullStoryBtn = document.getElementById("read-full-story-btn");
    if (openArtistBtn) openArtistBtn.addEventListener("click", openArtistStoryModal);
    if (readFullStoryBtn) readFullStoryBtn.addEventListener("click", openArtistStoryModal);

    // Legal Modals
    document.querySelectorAll(".footer-modal-link").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-legal");
            const data = LEGAL_CONTENT[key];
            if (!data) return;
            openModal(`
                <p class="section-kicker">Atelier Information · France</p>
                <h2 id="modal-title" class="section-title">${data.title}</h2>
                <div style="color:var(--text-muted);">${data.body}</div>
            `);
        });
    });

    // 7. Custom Order Examples & Photo Upload Preview
    const commissionSelect = document.getElementById("commission-type");
    document.querySelectorAll(".commission-example-card, .select-commission-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const type = btn.getAttribute("data-type");
            if (commissionSelect && type) {
                commissionSelect.value = type;
            }
            document.querySelectorAll(".commission-example-card").forEach((c) => c.classList.remove("selected"));
            if (btn.classList.contains("commission-example-card")) {
                btn.classList.add("selected");
            }
            document.getElementById("request-form").scrollIntoView({ behavior: "smooth" });
        });
    });

    const photoInput = document.getElementById("photo-upload");
    const previewContainer = document.getElementById("photo-preview-container");
    const previewImg = document.getElementById("photo-preview-img");
    const removePhotoBtn = document.getElementById("remove-photo-btn");

    if (photoInput) {
        photoInput.addEventListener("change", () => {
            const file = photoInput.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImg.src = e.target.result;
                previewContainer.hidden = false;
            };
            reader.readAsDataURL(file);
        });
    }

    if (removePhotoBtn) {
        removePhotoBtn.addEventListener("click", () => {
            photoInput.value = "";
            previewImg.src = "";
            previewContainer.hidden = true;
        });
    }

    const customForm = document.getElementById("custom-order-form");
    const customFeedback = document.getElementById("custom-form-feedback");
    if (customForm) {
        customForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("client-name").value.trim();
            customFeedback.textContent = `Thank you, ${name}. Your custom doll request has been received—Anna will reply personally within 48 hours to discuss your story and pricing.`;
            customForm.reset();
            if (previewContainer) previewContainer.hidden = true;
        });
    }

    // 8. Collectors' Circle Newsletter
    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterFeedback = document.getElementById("newsletter-feedback");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            newsletterFeedback.textContent = "Welcome to The Collectors' Circle. You will receive 24-hour early access before new collections open.";
            newsletterForm.reset();
        });
    }

    // 9. Scroll Reveal Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.02, rootMargin: "0px 0px -20px 0px" });

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Initial Renders
    renderAvailableDolls();
    renderCollections();
    renderArchive();
    // Set dynamic copyright year
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    // Setup work completion notification
    setupWorkCompletionNotification();
});

// Automation: notify when work is complete
function setupWorkCompletionNotification() {
    const notificationTimeout = setTimeout(() => {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background: var(--burgundy);
            color: var(--text-light);
            padding: 1.5rem 2rem;
            border-radius: var(--radius-sm);
            box-shadow: 0 6px 20px rgba(45, 0, 75, 0.15);
            z-index: 9999;
            font-family: var(--font-caps);
            font-size: 0.85rem;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = 'Work session complete — time to take a break! 🎨';
        document.body.appendChild(notification);

        // Remove after 5 seconds
        setTimeout(() => notification.remove(), 5000);
    }, 1000);

    return notificationTimeout;
}

// Add CSS animation for the notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// ================================================================
// WORK SESSION AUTOMATION - Idle Detector & Reminder
// Gently reminds the user to get back to work after periods of
// inactivity. No git dependencies required.
// ================================================================

// ----- Configuration -------------------------------------------------
const IDLE_TIMEOUT_MIN = 10;      // how long no activity --> show reminder (decreased from 55 for practical use)
const CHECK_INTERVAL_MS = 60_000; // check every minute

// ----- State ---------------------------------------------------------
let lastActivity = Date.now();
let reminderTimeout = null;
let shownReminderTime = null; // debounce: dont show multiple times quickly

// ----- Listen for mouse / keyboard activity -------------------------
const activityEvents = [
    "mousemove", "keydown", "keypress", "scroll", "click",
    "touchmove", "touchstart"
];

function resetIdleCounter() {
    lastActivity = Date.now();
    clearTimeout(reminderTimeout);
    reminderTimeout = null;
}

// Reset idle timer on any tracked event
activityEvents.forEach(ev => window.addEventListener(ev, resetIdleCounter));

// ----- Detect idle --------------------------------------------------
function idleTimer() {
    const now = Date.now();
    const elapsedMin = (now - lastActivity) / 60_000;

    // If enough time has passed since last activity AND since last shown reminder
    if (elapsedMin >= IDLE_TIMEOUT_MIN) {
        const timeSinceLastReminder = shownReminderTime
            ? (now - shownReminderTime) / 60_000
            : 0;

        // Only show reminder if either:
        // - Its been >5min since last reminder (prevents spamming), OR
        // - This is a fresh session start (elapsedMin >= IDLE_TIMEOUT_MIN)
        if (timeSinceLastReminder >= 5 || shownReminderTime === null) {
            showReminder("Back to work! \u{1F33B}");
            shownReminderTime = now;
        }

        // Schedule next check but avoid re-triggering immediately
        reminderTimeout = setTimeout(() => { /* continue checking */ }, CHECK_INTERVAL_MS);
    } else {
        // Schedule next check
        reminderTimeout = setTimeout(idleTimer, CHECK_INTERVAL_MS);
    }
}

// Start the idle timer
setTimeout(idleTimer, CHECK_INTERVAL_MS);

// ----- Show the toast/notification ---------------------------------
function showReminder(message) {
    // Avoid duplicate toasts
    if (document.getElementById("work-reminder-toast")) return;

    const toast = document.createElement("div");
    toast.id = "work-reminder-toast";
    toast.style.cssText = "
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--burgundy);
        color: var(--text-light);
        padding: 1.5rem 2rem;
        border-radius: var(--radius-sm);
        box-shadow: 0 6px 20px rgba(45,0,75,0.15);
        z-index: 9999;
        font-family: var(--font-caps);
        font-size: 0.85rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        animation: slideIn 0.3s ease;
        border: 2px solid var(--gold);
    ";

    toast.textContent = message;
    document.body.appendChild(toast);

    // Auto-remove after 8s, or on click
    const cleanup = () => {
        toast.remove();
    };
    setTimeout(cleanup, 8000);
    toast.addEventListener("click", cleanup);

    // Add keyframes if not already present
    if (!document.getElementById("slide-in-style")) {
        const style = document.createElement("style");
        style.id = "slide-in-style";
        style.textContent = "
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to   { transform: translateX(0); opacity: 1; }
            }
        ";
        document.head.appendChild(style);
    }
}

// ----- Initial check on load ----------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    // Initial check after 30 seconds to let activity events settle
    setTimeout(() => {
        // Dont show immediately - let the idle timer handle it
    }, 30_000);
});

// ----- Archive filter persistence & no results -----
function initArchiveFilters() {
    const colFilter = document.getElementById('archive-collection-filter');
    const yearFilter = document.getElementById('archive-year-filter');
    const grid = document.getElementById('archive-grid');
    const noResults = document.getElementById('archive-no-results');

    // Restore saved filters from localStorage
    const savedCol = localStorage.getItem('archiveCollection');
    const savedYear = localStorage.getItem('archiveYear');
    if (savedCol) colFilter.value = savedCol;
    if (savedYear) yearFilter.value = savedYear;

    // Apply filters on change
    function applyFilters() {
        const selectedCol = colFilter.value;
        const selectedYear = yearFilter.value;
        
        // Save to localStorage
        localStorage.setItem('archiveCollection', selectedCol);
        localStorage.setItem('archiveYear', selectedYear);

        // Show/hide doll items based on filters
        let visibleCount = 0;
        grid.querySelectorAll('.archive-doll-item').forEach(item => {
            const itemCol = item.getAttribute('data-collection');
            const itemYear = item.getAttribute('data-year');
            
            const colMatch = selectedCol === 'all' || itemCol === selectedCol;
            const yearMatch = selectedYear === 'all' || itemYear === selectedYear;
            
            if (colMatch && yearMatch) {
                item.classList.remove('hidden');
                item.style.display = '';
                visibleCount++;
            } else {
                item.classList.add('hidden');
                item.style.display = 'none';
            }
        });

        // Show/hide no results message
        if (noResults) {
            noResults.hidden = visibleCount > 0;
        }
    }

    // Add event listeners
    colFilter.addEventListener('change', applyFilters);
    yearFilter.addEventListener('change', applyFilters);

    // Initial application
    applyFilters();
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    // ... existing code ...
    initArchiveFilters();
});

// ----- Newsletter Popup -----
// Cookie helpers
function setCookie(name, value, days) {
    const date = new Date(Date.now() + 86400000 * days).toUTCString();
    document.cookie = name + '=' + value + '; expires=' + date + '; path=/';
}

function getCookie(name) {
    const match = document.cookie.match('(^|; )' + name + '=([^;]*)');
    return match ? match.trim().split('=')[1] : null;
}

// Show popup on 40% scroll threshold
window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    if (scrollPercent >= 40 && !getCookie('newsletter_shown')) {
        document.getElementById('newsletter-popup').hidden = false;
    }
});

// Close popup on overlay click or close button
document.getElementById('newsletter-popup').addEventListener('click', e => {
    if (e.target === e.currentTarget || e.target.classList.contains('popup-close')) {
        document.getElementById('newsletter-popup').hidden = true;
        setCookie('newsletter_shown', '1', 30);
    }
});

// Form submit
document.getElementById('popup-newsletter').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('popup-email').value;
    const feedback = document.getElementById('popup-feedback');
    feedback.textContent = 'Thank you! You\'ll hear from us soon.';
    setCookie('newsletter_shown', '1', 30);
    document.getElementById('newsletter-popup').hidden = true;
});
