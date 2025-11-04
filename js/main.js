AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: true,
  offset: 100,
});

lucide.createIcons();

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuOpenIcon = document.getElementById("menu-open-icon");
const menuCloseIcon = document.getElementById("menu-close-icon");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-link");
const header = document.getElementById("header");
const scrollToTopBtn = document.getElementById("scroll-to-top");
const container = document.getElementById("project-container");
const skillsContainer = document.getElementById("skills-container");

const projects = [
  {
      title: "Sistem Surat Elektronik (Serunai)",
      image: "image/project/serunai.jpg",
      alt: "Surat Elektronik",
      link: "https://serunai.umb.ac.id/",
      description: "Sistem surat elektronik yang dirancang untuk memudahkan pengiriman surat elektronik di lingkungan  UMB.",
      tags: ["Laravel", "Livewire", "MySQL"],
      delay: 100,
  },
  {
      title: "Sistem POS & Manajemen Stok (PosterKayu)",
      image: "image/project/posterkayu.jpg",
      alt: "POS & Manajemen Stok",
      link: "https://posterkayu.id/",
      description: "Sistem POS & Manajemen Stok yang dirancang untuk memudahkan Penjualan dan Manajemen Stok pada  PosterKayu.",
      tags: ["Laravel", "Livewire", "MySQL"],
      delay: 200,
  },
  {
      title: "Sistem Blud SMK DINAS KEBUDAYAAN DAN PENDIDIKAN PROVINSI BENGKULU (Silablud)",
      image: "image/project/silablud.jpg",
      alt: "Silablud",
      link: "https://silablud.id/",
      description:
          "Sistem Blud SMK DINAS KEBUDAYAAN DAN PENDIDIKAN PROVINSI BENGKULU (Silablud) adalah sistem yang dirancang untuk memudahkan pengolahan data Blud dan Keuangan di lingkungan SMK DINAS KEBUDAYAAN DAN PENDIDIKAN PROVINSI BENGKULU.",
      tags: ["Laravel", "jQuery", "MySQL"],
      delay: 300,
  },
  {
      title: "Sistem Manajemen Client Internet dan TV (bklvision)",
      image: "image/project/bklv.jpg",
      alt: "BKLV",
      link: "https://bklvisionsistem.id/",
      description: "Sistem Manajemen Client Internet dan TV (bklvision) adalah sistem yang dirancang manajemen pelanggan internet dan TV di lingkungan Bengkulu, terintegrasi dengan Sistem Mikrotik dan API WhatsApp.",
      tags: ["Laravel", "Livewire", "MySQL"],
      delay: 300,
  },
  {
      title: "Sistem Bot WhatsApp",
      image: "image/project/waposter.jpg",
      alt: "Waposter",
      link: "http://api.posterkayu.id/dashboard",
      description: "Sistem Bot WhatsApp adalah sistem yang dirancang untuk mengirimkan pesan otomatis ke WhatsApp.",
      tags: ["NodeJS", "ExpressJS", "Baileys"],
      delay: 300,
  },
  {
      title: "Sistem Blud dan Keuangan UPTD Rumah Sakit Khusus Jiwa Soeprapto Bengkulu (Sipeka)",
      image: "image/project/sipeka.jpg",
      alt: "Sipeka",
      link: "https://sipeka.cloud/",
      description: "Sistem Blud dan Keuangan UPTD Rumah Sakit Khusus Jiwa Soeprapto Bengkulu (Sipeka) adalah sistem yang dirancang untuk Blud dan Keuangan UPTD Rumah Sakit Khusus Jiwa Soeprapto Bengkulu.",
      tags: ["Laravel", "jQuery", "MySQL"],
      delay: 300,
  },
];

const skills = [
  { name: "Laravel", icon: "image/icon/laravel.svg", delay: 100 },
  {
      name: "Livewire",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24" width="128" height="128" viewBox="0 0 128 128"><path style="fill-rule:evenodd;fill:#fb70a9;fill-opacity:1" d="M108.566 83.547c-1.937 2.926-3.406 6.527-7.34 6.527-6.624 0-6.98-10.203-13.609-10.203-6.625 0-6.265 10.203-12.887 10.203-6.625 0-6.98-10.203-13.609-10.203-6.625 0-6.266 10.203-12.887 10.203-6.625 0-6.98-10.203-13.605-10.203-6.629 0-6.27 10.203-12.89 10.203-2.083 0-3.544-1.008-4.778-2.39-4.738-8.239-7.465-17.895-7.465-28.22 0-30.222 23.367-54.722 52.191-54.722 28.825 0 52.192 24.5 52.192 54.723 0 8.64-1.91 16.816-5.313 24.082Zm0 0"/></svg>`,
      delay: 150,
  },
  { name: "Next.js", icon: "image/icon/nextjs.svg", delay: 200 },
  { name: "Node.js", icon: "image/icon/node.svg", delay: 250 },
  { name: "Express.js", icon: "image/icon/express.svg", delay: 300 },
  { name: "Vue.js", icon: "image/icon/vue.svg", delay: 350 },
  { name: "React", icon: "image/icon/react.svg", delay: 350 },
  { name: "Code Igniter", icon: "image/icon/ci.svg", delay: 350 },
  { name: "JavaScript", icon: "image/icon/js.svg", delay: 350 },
  { name: "PHP", icon: "image/icon/php.svg", delay: 350 },
  { name: "Python", icon: "image/icon/py.svg", delay: 400 },
  { name: "MySQL", icon: "image/icon/mysql.svg", delay: 450 },
];


skillsContainer.innerHTML = skills
  .map(
      (s) => `
      <div data-aos="zoom-in" data-aos-delay="${s.delay}"
        class="skill-card group flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-md hover:shadow-2xl">
        <div class="w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          ${s.svg ? s.svg : `<img src="${s.icon}" alt="${s.name}" class="w-full h-full object-contain">`}
        </div>
        <span class="text-base font-bold text-slate-700">${s.name}</span>
      </div>
    `
  )
  .join("");

projects.forEach((p) => {
  const card = `
      <div class="project-card card-hover bg-white rounded-2xl shadow-lg overflow-hidden relative"
           data-aos="fade-up" data-aos-delay="${p.delay}">
        <div class="relative h-56 overflow-hidden">
          <img class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
               src="${p.image}" alt="${p.alt}">
          <div class="project-overlay">
            <a href="${p.link}" target="_blank"
               class="inline-flex items-center px-6 py-3 bg-white text-primary font-bold rounded-full hover:scale-110 transition-transform">
              View Details
              <i data-lucide="arrow-right" class="w-5 h-5 ml-2"></i>
            </a>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-black text-slate-800">${p.title}</h3>
          <p class="mt-2 text-slate-600">${p.description}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${p.tags
                .map(
                    (tag) => `
              <span class="px-3 py-1.5 text-xs font-bold bg-primary/10 text-primary-dark rounded-full">${tag}</span>
            `
                )
                .join("")}
          </div>
        </div>
      </div>
    `;
  container.insertAdjacentHTML("beforeend", card);
});

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  menuOpenIcon.classList.toggle("hidden");
  menuCloseIcon.classList.toggle("hidden");
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      menuOpenIcon.classList.remove("hidden");
      menuCloseIcon.classList.add("hidden");
  });
});

scrollToTopBtn.addEventListener("click", () => {
  console.log("triggered");
  window.scrollTo({
      top: 0,
      behavior: "smooth",
  });
});

