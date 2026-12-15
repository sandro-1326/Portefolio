const projects = [
    {
        id: "paa",
        title: "FUGAZI (PAA)",
        category: "paa",
        year: "2025",
        hasVideo: true,
        videoTitle: "FUGAZI",
        videoUrl: "https://youtu.be/pp71YZ0tVY4",
        synopsis: "FUGAZI é uma curta-metragem experimental que explora a génese do espaço a partir da presença do som. Inspirado na teoria relacional de Leibniz, o filme propõe que o espaço só existe quando habitado — neste caso, pelo som. Através de uma montagem sensorial e progressiva, o som revela, transforma e colapsa o espaço, conduzindo o espectador por ciclos de criação e dissolução. Uma experiência audiovisual sobre o invisível que se torna visível quando ouvido.",
        research: "Partindo do tema Movimento, o projeto centrou-se no som como elemento estruturante (sonoplastia original inspirada no Japanoise, ritmo, cortes secos, room tones e sons de formigueiros, com ecos de fragmentação dadaísta, descontinuidade surrealista e atmosfera impressionista). Após descartar abordagens documentais e o conceito da sombra, a teoria relacional de Leibniz e a liberdade/textura da Handycam definiram a relação entre som, espaço e imagem.",
        result: "Curta-metragem experimental de 5 minutos que articula sonoplastia autoral e captação orgânica em Handycam para traduzir ciclos de criação e dissolução do espaço através do som."
    },
    {
        id: "cam",
        title: "Trabalhos em CAM",
        category: "cam",
        year: "2026",
        straightLayout: true,
        camImages: [
            "./img/MarriageStory inserção.png",
            "./img/hibrido joaninha:tartaruga.png",
            "./img/retrato.png",
            "./img/Desafio 2.png",
            "./img/Desafio 6.png",
            "./img/desafio 4.png"
        ],
        camLoopVideos: [
            "./1º plano.mp4",
            "./Skate Sandro.mp4",
            "./goblin tropa a descalar moontanha.mp4",
            "./BACK FLIP TROPA.mp4"
        ]
    },
    {
        id: "video",
        title: "Textura e Retrato",
        category: "video",
        year: "2024",
        hasVideo: true,
        onlyResultVideo: true,
        videoTitle: "O espaço não observado",
        videoUrl: "https://youtu.be/UlyQrevRA6w",
        result: ""
    },
    {
        id: "foto",
        title: "Perspetiva Projetada",
        subtitle: "Rastos de Prata",
        category: "foto",
        year: "2026",
        hasVideo: false,
        videoTitle: "",
        videoUrl: "",
        synopsis: "O projeto parte da ideia de perspetiva e do que existe do outro lado do olhar — aquilo que não se materializa de forma direta e escapa à compreensão imediata. Através do abstrato, de sombras e de silhuetas sobre o papel, a série procura tornar sensível um espaço invisível que não se vê, mas se sente.",
        research: "O conceito nasceu de uma reflexão original sobre a relação entre quem observa e o que é observado, sendo depois aprofundado através da Alegoria da Caverna de Platão. Tal como na caverna, o afunilar da atenção e dos sentidos conduz o olhar para um espaço estranho onde as projeções e as sombras assumem o lugar do próprio real.",
        result: "Rastos de Prata — Série de 10 imagens (grelha 4×3) explorando luz, sombra, texturas e projeções.",
        images: [
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (4).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (5).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (6).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (7).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (8).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (9).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (10).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (11).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (12).jpeg",
            "./img/WhatsApp Image 2026-12-14 at 13.33.59 (13).jpeg"
        ]
    },
    {
        id: "web",
        title: "Aplicação Web",
        category: "web",
        year: "2026",
        webLayout: true,
        introText: "Trabalhos e exercícios desenvolvidos ao longo da disciplina de Aplicação Web, onde fui testando estrutura, grelha e linguagem visual que serviram de base para este portfólio.",
        webSites: [
            {
                name: "Filme - Ran",
                repoUrl: "https://sandro-1326.github.io/Filme/flexx.html",
                liveUrl: "",
                previewImage: "./img/Captura de ecrã 2026-12-15, às 07.18.32.png"
            },
            {
                name: "Galeria Fotográfica",
                repoUrl: " https://sandro-1326.github.io/Photo-Gallery/",
                liveUrl: "",
                previewImage: "./img/Captura de ecrã 2026-12-15, às 07.13.51.png"
            },
            {
                name: "Exercício",
                repoUrl: "https://sandro-1326.github.io/Exercise/",
                liveUrl: "",
                previewImage: "./img/Captura de ecrã 2026-12-15, às 07.19.44.png"
            }
        ]
    }
];

const aboutData = {
    heading: "Sobre mim / Percurso",
    paragraphs: [
        "O cinema está no centro do que faço, interessa-me particularmente a cinematografia e tudo o que envolve conceber, rodar e produzir filmes. Para além da prática técnica e visual, acompanho de perto obras, realizadores, correntes e movimentos cinematográficos, construindo uma base de referência contínua.",
        "O meu percurso formativo sempre esteve ligado às artes, tendo concluído o ensino secundário na Escola Artística Soares dos Reis. Atualmente situo-me no curso de Comunicação Audiovisual e Multimédia (CAM) na Universidade Lusófona, um percurso que surge em continuidade direta com aquilo que tenho estudado até hoje e onde o cinema continua a ser o meu objetivo até ao momento."
    ]
};

const contactsData = {
    heading: "Contactos",
    items: [
        {
            label: "Email",
            value: "sandroazevedo1326@gmail.com",
            href: "mailto:sandroazevedo1326@gmail.com"
        },
        {
            label: "Instagram",
            value: "_az_sandro_",
            href: "https://www.instagram.com/_az_sandro_/"
        },
        {
            label: "GitHub",
            value: "sandro-1326",
            href: "https://github.com/sandro-1326"
        }
    ]
};

function toEmbedUrl(url) {
    if (!url) return "";

    try {
        const parsed = new URL(url.trim());
        const host = parsed.hostname.replace(/^www\./, "");

        if (host === "youtube.com" || host === "m.youtube.com") {
            if (parsed.pathname.startsWith("/embed/")) return url;
            const videoId = parsed.searchParams.get("v");
            if (videoId) return `https://www.youtube.com/embed/${videoId}`;
        }

        if (host === "youtu.be") {
            const videoId = parsed.pathname.replace("/", "");
            if (videoId) return `https://www.youtube.com/embed/${videoId}`;
        }

        if (host === "player.vimeo.com" && parsed.pathname.startsWith("/video/")) {
            return url;
        }

        if (host === "vimeo.com") {
            const videoId = parsed.pathname.split("/").filter(Boolean).pop();
            if (videoId) return `https://player.vimeo.com/video/${videoId}`;
        }
    } catch (_) {
        return url;
    }

    return url;
}

const track = document.getElementById("track");

// Lógica da página projetos.html (Plano B)
if (track) {
    let currentIndex = 2;
    let filteredProjects = [...projects];

    const projTitle = document.getElementById("projTitle");
    const projMeta = document.getElementById("projMeta");
    const openProjectBtn = document.getElementById("openProjectBtn");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const filterBtns = document.querySelectorAll(".filter-btn");

    function renderCarousel() {
        track.innerHTML = "";

        if (filteredProjects.length === 0) {
            track.innerHTML = '<p class="section-sub">Nenhum projeto encontrado nesta categoria.</p>';
            projTitle.textContent = "---";
            projMeta.textContent = "---";
            openProjectBtn.style.display = "none";
            return;
        }

        openProjectBtn.style.display = "inline-block";

        filteredProjects.forEach((project, index) => {
            const card = document.createElement("div");
            card.classList.add("project-card");

            if (index === currentIndex) {
                card.classList.add("active-center");
                projTitle.textContent = project.title;
                projMeta.textContent = project.subtitle
                    ? `${project.subtitle} · ${project.category.toUpperCase()} · ${project.year}`
                    : `${project.category.toUpperCase()} · ${project.year}`;
                openProjectBtn.href = `projeto.html?id=${encodeURIComponent(project.id)}`;
            }

            const label = document.createElement("span");
            label.textContent = project.title;
            card.appendChild(label);

            card.addEventListener("click", () => {
                if (index === currentIndex) {
                    window.location.href = `projeto.html?id=${encodeURIComponent(project.id)}`;
                } else {
                    currentIndex = index;
                    renderCarousel();
                }
            });

            track.appendChild(card);
        });
    }

    nextBtn.addEventListener("click", () => {
        if (currentIndex < filteredProjects.length - 1) {
            currentIndex++;
            renderCarousel();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            renderCarousel();
        }
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            e.currentTarget.classList.add("active");

            const filter = e.currentTarget.getAttribute("data-filter");
            filteredProjects = filter === "all"
                ? [...projects]
                : projects.filter((p) => p.category === filter);

            currentIndex = 0;
            renderCarousel();
        });
    });

    renderCarousel();
}

// Lógica da página projeto.html (Detalhe + Modal de Vídeo/Imagem)
const detailTitle = document.getElementById("detailTitle");
if (detailTitle) {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");
    const selected = projects.find((p) => p.id === projectId) || projects[0];

    const detailSections = document.getElementById("detailSections");
    const modal = document.getElementById("videoModal");
    const modalBackdrop = document.getElementById("videoModalBackdrop");
    const closeModalBtn = document.getElementById("closeVideoModal");
    const modalTitle = document.getElementById("videoModalTitle");
    const modalPlayer = document.getElementById("videoModalPlayer");
    const embedUrl = toEmbedUrl(selected.videoUrl);
    const hasImages = Array.isArray(selected.images) && selected.images.length > 0;

    document.title = `Portfólio | ${selected.title}`;
    document.getElementById("detailMeta").textContent = selected.subtitle
        ? `${selected.subtitle} · ${selected.category.toUpperCase()} · ${selected.year}`
        : `${selected.category.toUpperCase()} · ${selected.year}`;
    detailTitle.textContent = selected.title;

    function openVideoModal() {
        if (!embedUrl || !modal || !modalPlayer) return;
        modalTitle.textContent = selected.videoTitle || selected.title;
        modalPlayer.classList.remove("is-image-mode");
        modalPlayer.innerHTML = `
            <iframe
                src="${embedUrl}"
                title="${selected.videoTitle || selected.title}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>
        `;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
    }

    function openImageModal(imgSrc, index) {
        if (!imgSrc || !modal || !modalPlayer) return;
        const prefix = selected.subtitle ? `${selected.title} (${selected.subtitle})` : selected.title;
        modalTitle.textContent = `${prefix} — ${String(index + 1).padStart(2, "0")}`;
        modalPlayer.classList.add("is-image-mode");
        modalPlayer.innerHTML = `<img src="${imgSrc}" alt="${prefix} ${index + 1}">`;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
    }

    function closeMediaModal() {
        if (!modal || !modalPlayer) return;
        if (document.activeElement && modal.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        modalPlayer.classList.remove("is-image-mode");
        modalPlayer.innerHTML = "";
    }

    if (detailSections) {
        detailSections.classList.remove("single-col", "with-gallery-layout", "cam-straight-layout", "web-straight-layout");

        if (selected.webLayout) {
            detailSections.classList.add("web-straight-layout");
            const sites = Array.isArray(selected.webSites) ? selected.webSites : [];

            detailSections.innerHTML = `
                <section class="web-intro-box">
                    <p>${selected.introText || ""}</p>
                </section>

                <section class="web-sites-grid" id="webSitesGrid"></section>
            `;

            const webSitesGrid = document.getElementById("webSitesGrid");
            if (webSitesGrid) {
                sites.forEach((site) => {
                    const card = document.createElement("article");
                    card.className = "web-site-card";

                    let previewContent = "";
                    if (site.liveUrl) {
                        previewContent = `
                            <iframe
                                src="${site.liveUrl}"
                                title="Pré-visualização de ${site.name}"
                                loading="lazy">
                            </iframe>
                        `;
                    } else if (site.previewImage) {
                        previewContent = `<img src="${site.previewImage}" alt="Pré-visualização de ${site.name}" loading="lazy">`;
                    } else {
                        previewContent = `
                            <div class="web-preview-fallback">
                                <span class="web-preview-badge">1.ª Página</span>
                                <span class="web-preview-name">${site.name}</span>
                                <span class="web-preview-hint">Adiciona liveUrl (GitHub Pages) ou previewImage no script.js</span>
                            </div>
                        `;
                    }

                    const targetLink = site.liveUrl || site.repoUrl;

                    card.innerHTML = `
                        <div>
                            <div class="web-preview-frame">${previewContent}</div>
                            <h2 class="web-site-title" style="margin-top: 14px;">${site.name}</h2>
                            <p class="web-site-url">${site.repoUrl}</p>
                        </div>
                        <div class="web-site-actions">
                            ${targetLink ? `<a href="${targetLink}" target="_blank" rel="noopener noreferrer" class="btn-secondary">Abrir →</a>` : ""}
                        </div>
                    `;

                    webSitesGrid.appendChild(card);
                });
            }
        } else if (selected.straightLayout) {
            detailSections.classList.add("cam-straight-layout");
            const camImgs = Array.isArray(selected.camImages) ? selected.camImages : [];
            const camVideos = Array.isArray(selected.camLoopVideos) ? selected.camLoopVideos : [];

            detailSections.innerHTML = `
                <section class="cam-block">
                    <h2>Trabalhos &amp; Exercícios</h2>
                    <div id="camMixGrid" class="cam-mix-grid"></div>
                </section>

                <section class="cam-block">
                    <h2>Vídeos em Loop</h2>
                    <div id="camLoopGrid" class="cam-loop-grid"></div>
                </section>
            `;

            const camMixGrid = document.getElementById("camMixGrid");
            if (camMixGrid) {
                camImgs.forEach((imgSrc, index) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = index === 0 ? "cam-photo-btn cam-hero-item" : "cam-photo-btn";
                    btn.innerHTML = `
                        <img src="${imgSrc}" alt="${selected.title} ${index + 1}" loading="lazy">
                        <span class="photo-thumb-index">${String(index + 1).padStart(2, "0")}</span>
                    `;
                    btn.addEventListener("click", () => openImageModal(imgSrc, index));
                    camMixGrid.appendChild(btn);
                });
            }

            const camLoopGrid = document.getElementById("camLoopGrid");
            if (camLoopGrid) {
                camVideos.forEach((videoSrc) => {
                    const card = document.createElement("div");
                    card.className = "cam-loop-card";
                    card.innerHTML = `<video src="${videoSrc}" autoplay loop muted playsinline controls></video>`;
                    camLoopGrid.appendChild(card);
                });
            }
        } else if (selected.onlyResultVideo) {
            detailSections.classList.add("single-col");
            detailSections.innerHTML = `
                <section class="detail-block">
                    <h2>Resultado</h2>
                    <div id="detailMedia" class="result-media"></div>
                </section>
            `;
        } else {
            if (hasImages) {
                detailSections.classList.add("with-gallery-layout");
            }

            detailSections.innerHTML = `
                <section class="detail-block">
                    <h2>1. Sinopse</h2>
                    <p>${selected.synopsis || ""}</p>
                </section>

                <section class="detail-block">
                    <h2>2. Research</h2>
                    <p>${selected.research || ""}</p>
                </section>

                <section class="detail-block ${hasImages ? "full-width-result" : ""}">
                    <h2>3. Resultado</h2>
                    <p>${selected.result || ""}</p>
                    ${selected.hasVideo ? '<div id="detailMedia" class="result-media"></div>' : ""}
                    ${hasImages ? '<div id="detailGallery" class="photo-gallery-grid"></div>' : ""}
                </section>
            `;
        }

        const mediaContainer = document.getElementById("detailMedia");
        if (selected.hasVideo && mediaContainer) {
            if (embedUrl) {
                mediaContainer.innerHTML = `
                    <button type="button" id="openVideoModalBtn" class="video-trigger-card">
                        <span class="video-trigger-icon">▶</span>
                        <span class="video-trigger-label">${selected.videoTitle || "Expandir Vídeo"}</span>
                        <span class="video-trigger-sub">Clica para expandir no centro do ecrã</span>
                    </button>
                `;
                const openBtn = document.getElementById("openVideoModalBtn");
                if (openBtn) openBtn.addEventListener("click", openVideoModal);
            } else {
                mediaContainer.innerHTML = `
                    <div class="video-missing-note">Adiciona o link em <code>videoUrl</code> no <code>script.js</code> para mostrar o vídeo aqui.</div>
                `;
            }
        }

        const galleryContainer = document.getElementById("detailGallery");
        if (hasImages && galleryContainer) {
            selected.images.forEach((imgSrc, index) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "photo-thumb-btn";
                btn.innerHTML = `
                    <img src="${imgSrc}" alt="${selected.title} ${index + 1}" loading="lazy">
                    <span class="photo-thumb-index">${String(index + 1).padStart(2, "0")}</span>
                `;
                btn.addEventListener("click", () => openImageModal(imgSrc, index));
                galleryContainer.appendChild(btn);
            });
        }
    }

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeMediaModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeMediaModal);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
            closeMediaModal();
        }
    });
}

// Lógica da página sobre.html
const aboutContent = document.getElementById("aboutContent");
if (aboutContent) {
    aboutContent.innerHTML = `
        <h1 class="detail-title">${aboutData.heading}</h1>
        <div class="detail-block">
            ${aboutData.paragraphs.map((text) => `<p style="margin-bottom: 14px;">${text}</p>`).join("")}
        </div>
    `;
}

// Lógica da página contacto.html
const contactContent = document.getElementById("contactContent");
if (contactContent) {
    contactContent.innerHTML = `
        <h1 class="detail-title">${contactsData.heading}</h1>
        <ul class="clean-list">
            ${contactsData.items.map((item) => `
                <li>
                    <strong>${item.label}:</strong>
                    <a href="${item.href}" ${item.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${item.value}</a>
                </li>
            `).join("")}
        </ul>
    `;
}