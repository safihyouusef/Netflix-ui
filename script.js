// Navbar background transition on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mock Data for Rows
const categories = [
  {
    title: "Trending Now",
    items: [
      { title: "Shadow Protocol", match: "98% Match", img: "https://unsplash.com" },
      { title: "Beyond the Horizon", match: "95% Match", img: "https://unsplash.com" },
      { title: "Crimson Tide", match: "91% Match", img: "https://unsplash.com" },
      { title: "Neon Nights", match: "99% Match", img: "https://unsplash.com" },
      { title: "The Last Signal", match: "88% Match", img: "https://unsplash.com" },
      { title: "Silent Echo", match: "94% Match", img: "https://unsplash.com" }
    ]
  },
  {
    title: "Top 10 Sci-Fi & Action",
    items: [
      { title: "Orbital", match: "97% Match", img: "https://unsplash.com" },
      { title: "Apex Predator", match: "93% Match", img: "https://unsplash.com" },
      { title: "Zero Hour", match: "90% Match", img: "https://unsplash.com" },
      { title: "Code Red", match: "89% Match", img: "https://unsplash.com" },
      { title: "Starfall", match: "96% Match", img: "https://unsplash.com" },
      { title: "Dark Matter", match: "92% Match", img: "https://unsplash.com" }
    ]
  }
];

// Render Rows Dynamically
const rowsContainer = document.getElementById('rows-container');

categories.forEach(category => {
  const rowDiv = document.createElement('div');
  rowDiv.className = 'row';

  const title = document.createElement('h2');
  title.className = 'row-title';
  title.textContent = category.title;

  const postersDiv = document.createElement('div');
  postersDiv.className = 'row-posters';

  category.items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'poster-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="poster-overlay">
        <div class="poster-title">${item.title}</div>
        <div class="poster-meta">${item.match}</div>
      </div>
    `;
    postersDiv.appendChild(card);
  });

  rowDiv.appendChild(title);
  rowDiv.appendChild(postersDiv);
  rowsContainer.appendChild(rowDiv);
});
