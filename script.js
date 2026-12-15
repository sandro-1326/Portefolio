const projects = [
    {
        id: "paa",
        title: "FUGAZI (PAA)",
        category: "paa",
        year: "2023",
        hasVideo: true,
        videoTitle: "FUGAZI",
        videoUrl: "", // Coloca aqui o link do YouTube ou Vimeo
        synopsis: "FUGAZI é uma curta-metragem experimental que explora a génese do espaço a partir da presença do som. Inspirado na teoria relacional de Leibniz, o filme propõe que o espaço só existe quando habitado — neste caso, pelo som. Através de uma montagem sensorial e progressiva, o som revela, transforma e colapsa o espaço, conduzindo o espectador por ciclos de criação e dissolução. Uma experiência audiovisual sobre o invisível que se torna visível quando ouvido.",
        research: "Partindo do tema Movimento, o projeto centrou-se no som como elemento estruturante (sonoplastia original inspirada no Japanoise, ritmo, cortes secos, room tones e sons de formigueiros, com ecos de fragmentação dadaísta, descontinuidade surrealista e atmosfera impressionista). Após descartar abordagens documentais e o conceito da sombra, a teoria relacional de Leibniz e a liberdade/textura da Handycam definiram a relação entre som, espaço e imagem.",
        result: "Curta-metragem experimental de 5 minutos que articula sonoplastia autoral e captação orgânica em Handycam para traduzir ciclos de criação e dissolução do espaço através do som."
    },
    {
        id: "cam",
        title: "Trabalhos em CAM",
        category: "cam",
        year: "2024",
        hasVideo: false,
        videoTitle: "",
        videoUrl: "",
        synopsis: "Exploração visual de luz, movimento e ritmo ao longo do percurso em CAM.",
        research: "Estética de moodboard e referências de movimento e contraste.",
        result: "Registo visual em imagem do percurso desenvolvido em CAM."
    },
    {
        id: "video",
        title: "Textura e Retrato",
        category: "video",
        year: "2024",
        hasVideo: true,
        onlyResultVideo: true,
        videoTitle: "O espaço não observado",
        videoUrl: "", // Coloca aqui o link de "O espaço não observado"
        result: ""
    },
    {
        id: "foto",
        title: "Perspetiva Projetada",
        subtitle: "Rastos de Prata",
        category: "foto",
        year: "2025",
        hasVideo: false,
        videoTitle: "",
        videoUrl: "",
        synopsis: "O projeto parte da ideia de perspetiva e do que existe do outro lado do olhar, aquilo que não se materializa de forma direta e escapa à compreensão imediata. Através do abstrato, de sombras e de silhuetas sobre o papel, a série procura tornar sensível um espaço invisível que não se vê, mas se sente.",
        research: "O conceito nasceu de uma reflexão original sobre a relação entre quem observa e o que é observado, sendo depois aprofundado através da Alegoria da Caverna de Platão. Tal como na caverna, o afunilar da atenção e dos sentidos conduz o olhar para um espaço estranho onde as projeções e as sombras assumem o lugar do próprio real.",
        result: "Rastos de Prata — Série de 10 imagens",
        images: [
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (4).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (5).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (6).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (7).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (8).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (9).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (10).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (11).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (12).jpeg",
            "img/WhatsApp Image 2026-12-14 at 13.33.59 (13).jpeg"
        ]
    },
    {
        id: "web",
        title: "Exploração Multimédia / Web",
        category: "web",
        year: "2026",
        hasVideo: false,
        videoTitle: "",
        videoUrl: "",
        synopsis: "Aplicação web interativa com conceitos originais e direção de mixmédia.",
        research: "Referências de interface, grelha e tipografia expressiva.",
        result: "Estrutura navegável com vista em fila horizontal e páginas dedicadas."
    }
];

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
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        modalPlayer.classList.remove("is-image-mode");
        modalPlayer.innerHTML = "";
    }

    if (detailSections) {
        detailSections.classList.remove("single-col", "with-gallery-layout");

        if (selected.onlyResultVideo) {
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
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMediaModal();
    });
}