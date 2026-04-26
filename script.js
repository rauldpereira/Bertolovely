// Configuração da data de início
const startDate = new Date('2025-04-27T00:00:00');

const photos = [
    'Photos/AnoNovo.jpeg',
    'Photos/Brumadinhojpeg.jpeg',
    'Photos/Espelho.jpeg',
    'Photos/Igreja.jpeg',
    'Photos/Mina.jpeg',
    'Photos/Praia.jpeg',
    'Photos/SaoLuis.jpeg',
    'Photos/Solzinho.jpeg',
    'Photos/Ballet.jpeg',
    'Photos/DiaDoPedido.jpeg'
];

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');

    if (dEl) dEl.innerText = days.toString().padStart(2, '0');
    if (hEl) hEl.innerText = hours.toString().padStart(2, '0');
    if (mEl) mEl.innerText = minutes.toString().padStart(2, '0');
    if (sEl) sEl.innerText = seconds.toString().padStart(2, '0');
}

setInterval(updateCounter, 1000);
updateCounter();

// Gerador de Polaroids no Background
function generatePolaroids() {
    const container = document.getElementById('polaroid-background');
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    
    // Posições base do celular
    const mobilePositions = [
        { l: 5, r: -15 }, { l: 65, r: 10 },
        { l: 15, r: 5 }, { l: 75, r: -10 },
        { l: 5, r: 12 }, { l: 60, r: -8 }
    ];

    const desktopPositions = [
        { l: 5, r: -15 }, { l: 15, r: 10 }, { l: 25, r: -5 }, { l: 35, r: 12 }, { l: 45, r: -8 },
        { l: 55, r: 5 }, { l: 65, r: -12 }, { l: 75, r: 8 }, { l: 85, r: -10 }, { l: 90, r: 15 }
    ];

    const totalPhotos = 10; 
    
    for (let i = 0; i < totalPhotos; i++) {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid-bg';
        
        const img = document.createElement('img');
        img.src = photos[i % photos.length];
        
        polaroid.appendChild(img);
        
        if (isMobile) {
            // Lógica de Celular
            const mobilePositions = [
                { l: 5, r: -15 }, { l: 65, r: 10 },
                { l: 15, r: 5 }, { l: 75, r: -10 },
                { l: 5, r: 12 }, { l: 60, r: -8 }
            ];
            const pos = mobilePositions[i % mobilePositions.length];
            polaroid.style.top = `${(i / totalPhotos) * 90 + 5}%`;
            polaroid.style.left = `${pos.l}%`;
            polaroid.dataset.rotation = pos.r;
        } else {
            // Lógica de PC
            polaroid.style.top = `${Math.random() * 85 + 5}%`;
            polaroid.style.left = `${Math.random() * 80 + 5}%`;
            polaroid.dataset.rotation = (Math.random() * 40) - 20;
        }
        
        if (photos[i % photos.length].includes('Brumadinhojpeg.jpeg')) {
            const currentTop = parseFloat(polaroid.style.top);
            polaroid.style.top = `${currentTop - 8}%`;
        }
        if (photos[i % photos.length].includes('Igreja.jpeg')) {
            const currentTop = parseFloat(polaroid.style.top);
            const currentLeft = parseFloat(polaroid.style.left);
            polaroid.style.top = `${currentTop - 5}%`;
            polaroid.style.left = `${currentLeft - 5}%`;
        }

        polaroid.style.zIndex = -10;
        
        container.appendChild(polaroid);
        polaroidObserver.observe(polaroid);
    }
}

const polaroidObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const rot = el.dataset.rotation || 0;
            el.style.opacity = '1';
            el.style.transform = `translateY(0) rotate(${rot}deg)`;
        }
    });
}, { threshold: 0.1 });

window.addEventListener('load', generatePolaroids);

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, header > *, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
    observer.observe(el);
});