const images = [
  {
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
    alt: "Mountain lake at sunrise",
    title: "Golden Ridge",
    category: "Nature",
    description: "A calm alpine dawn reflected across a crystal lake.",
  },
  {
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
    alt: "Modern city skyline at dusk",
    title: "Midnight Skyline",
    category: "City",
    description: "Neon lights and glass towers paint the evening horizon.",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    alt: "Portrait of a smiling person",
    title: "Soft Focus",
    category: "Portrait",
    description: "A warm portrait framed by gentle shadows and light.",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    alt: "Forest path in autumn",
    title: "Forest Drift",
    category: "Nature",
    description: "Autumn leaves guide the path into a quiet woodland.",
  },
  {
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80",
    alt: "Urban street scene",
    title: "Street Pulse",
    category: "City",
    description: "Everyday motion captured in a vivid downtown lane.",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    alt: "Person in a bright fashion setting",
    title: "Studio Glow",
    category: "Portrait",
    description: "Bold color and mood elevate this striking portrait.",
  },
];

const galleryGrid = document.getElementById("galleryGrid");
const filterBar = document.getElementById("filterBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");
const closeBtn = document.getElementById("closeBtn");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let activeCategory = "All";
let filteredImages = [...images];
let currentIndex = 0;

function getCategories() {
  return ["All", ...new Set(images.map((image) => image.category))];
}

function renderFilters() {
  filterBar.innerHTML = "";
  getCategories().forEach((category) => {
    const button = document.createElement("button");
    button.className = `filter-btn${activeCategory === category ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      applyFilter();
    });
    filterBar.appendChild(button);
  });
}

function applyFilter() {
  filteredImages =
    activeCategory === "All"
      ? [...images]
      : images.filter((image) => image.category === activeCategory);
  currentIndex = 0;
  renderGallery();
  closeLightbox();
}

function renderGallery() {
  galleryGrid.innerHTML = "";
  filteredImages.forEach((image, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${image.src}" alt="${image.alt}" />
      <div class="card-info">
        <h3>${image.title}</h3>
        <p>${image.category}</p>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(card);
  });
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function updateLightbox() {
  const image = filteredImages[currentIndex];
  if (!image) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCategory.textContent = image.category;
  lightboxTitle.textContent = image.title;
  lightboxDescription.textContent = image.description;
}

function showPrev() {
  currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightbox();
}

function showNext() {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  updateLightbox();
}

prevBtn.addEventListener("click", () => {
  if (filteredImages.length) {
    showPrev();
    lightbox.classList.add("open");
  }
});

nextBtn.addEventListener("click", () => {
  if (filteredImages.length) {
    showNext();
    lightbox.classList.add("open");
  }
});

lightboxPrev.addEventListener("click", showPrev);
lightboxNext.addEventListener("click", showNext);
closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPrev();
  if (event.key === "ArrowRight") showNext();
});

renderFilters();
applyFilter();
