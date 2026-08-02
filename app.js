let currentDJName = '';
let areThumbnailsSetup = false;

const djData = [
    {
        id: 'neon',
        name: 'DJ NEON',
        genre: 'TECHNO / INDUSTRIAL EBM',
        desc: 'Twórca naszych "Electric Dreams". Porywa w deep-techno podróż do cyfrowego podziemia. Czysta, syntetyczna energia i wirtuozerskie przejścia.<br><br><strong>⚡️ Sound:</strong> Brutalizm Beats. Surowe bity prosto z Berlina.<br><strong>🗓️ Gra:</strong> Każda Sobota (22:00 – 4:00).<br><strong>🏆 Wyróżnienie:</strong> "Najlepszy Underground Act 2024".',
        photo: 'images/dj_neon.jpg',
        thumb: 'images/dj_neon.jpg',
    },
    {
        id: 'annad',
        name: 'ANNA D.',
        genre: 'DISCO / FUNK / R&B',
        desc: 'Królowa "Retro Groove". Łączy złote lata Disco z nowoczesnym, funkowym R&B. Gwarantuje najlepszą zabawę i powrót do lat 80.<br><br><strong>✨ Sound:</strong> Groove is the Move. Funk, Soul i kobiecy power.<br><strong>🗓️ Gra:</strong> Każdy Piątek (21:30 – 3:30).<br><strong>🎶 Hit:</strong> Jej remiks "Night Fever" osiągnął 50K odtworzeń.',
        photo: 'images/dj_annad.jpg',
        thumb: 'images/dj_annad.jpg',
    },
    {
        id: 'subzero',
        name: 'SUBZERO',
        genre: 'HARDSTYLE / TRAP',
        desc: 'Gdy atmosfera sięga zenitu. Specjalista od ciężkich dropów i przełamywania barier gatunkowych. Nie dla osób o słabym sercu! Przygotuj się na najcięższe bity.<br><br><strong>💣 Sound:</strong> Moc ponad Miasto. Najcieższy Hardstyle i Trap.<br><strong>🗓️ Gra:</strong> Wydarzenia Specjalne (Sprawdź harmonogram).<br><strong>🔥 Wizytówka:</strong> Sety oparte na 160+ BPM.',
        photo: 'images/dj_subzero.jpg',
        thumb: 'images/dj_subzero.jpg',
    },
];

const djsGrid = document.getElementById('djs-grid-cards');
const djsExtendedView = document.getElementById('djs-extended-view');
const closeDjButton = document.getElementById('close-dj-view');
const mainPhoto = document.getElementById('extended-dj-photo');
const mainName = document.getElementById('extended-dj-name');
const mainGenre = document.getElementById('extended-dj-genre');
const mainBio = document.getElementById('extended-dj-bio');
const thumbnailStrip = document.querySelector('.djs__thumbnail-strip');
const detailsPanel = document.querySelector('.djs__details-panel');

let musicBtn = null;

function setupMusicButton() {
    if (musicBtn) return;

    musicBtn = document.createElement('button');
    musicBtn.className = 'btn-neon djs__music-btn';
    musicBtn.innerHTML = '▶ Posłuchaj setu';

    // Wstawiamy przycisk zaraz po opisie (bio), przed paskiem miniaturek
    detailsPanel.insertBefore(musicBtn, thumbnailStrip);
}

function playDjMusic(djId) {
    const djInfo = djData.find((d) => d.id === djId);
    if (!djInfo) return;

    const config = djs.find((d) => d.name === djInfo.name);
    if (!config) return;

    currentDJName = config.name;
    heading.innerHTML = 'Odsłuchaj innych <span class="arrow">➜</span>';
    onlineBtn.textContent = 'NEXT TRACK';

    djNameSpan.textContent = config.name;
    audio.src = config.src;
    audio.currentTime = 0;
    audio.play();

    visualizerDiv.classList.remove('hidden');
    visualizerDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    isPlaying = true;

    // Ustawiamy index tak, żeby "NEXT TRACK" w sekcji online kontynuował od kolejnego DJ-a
    currentDJIndex = (djs.findIndex((d) => d.name === config.name) + 1) % djs.length;

    startVisualizer(config);
}

function updateExtendedView(dj) {
    mainPhoto.src = dj.photo;
    mainPhoto.alt = `Główne zdjęcie DJ-a ${dj.name}`;
    mainName.textContent = dj.name;
    mainGenre.textContent = dj.genre;
    mainBio.innerHTML = dj.desc;

    document.querySelectorAll('.djs__thumb').forEach((thumb) => {
        thumb.classList.remove('active');
        if (thumb.dataset.djId === dj.id) {
            thumb.classList.add('active');
        }
    });

    setupMusicButton();
    musicBtn.onclick = () => playDjMusic(dj.id);
}

function setupExtendedView() {
    if (areThumbnailsSetup) return;

    thumbnailStrip.innerHTML = '';

    djData.forEach((dj) => {
        const thumb = document.createElement('img');
        thumb.src = dj.thumb;
        thumb.alt = `Miniatura DJ-a ${dj.name}`;
        thumb.className = 'djs__thumb';
        thumb.dataset.djId = dj.id;

        thumb.addEventListener('click', () => {
            const selectedDj = djData.find((d) => d.id === dj.id);
            updateExtendedView(selectedDj);
        });

        thumbnailStrip.appendChild(thumb);
    });

    areThumbnailsSetup = true;
}

function showExtendedView(djId) {
    const selectedDj = djData.find((dj) => dj.id === djId);

    if (selectedDj) {
        setupExtendedView();
        updateExtendedView(selectedDj);
        djsGrid.classList.add('hidden');
        djsExtendedView.classList.remove('hidden');
    }
}

function closeExtendedView() {
    djsExtendedView.classList.add('hidden');
    djsGrid.classList.remove('hidden');
}

document.querySelectorAll('.djs__card').forEach((card) => {
    card.addEventListener('click', () => {
        showExtendedView(card.dataset.djId);
    });
});

closeDjButton.addEventListener('click', closeExtendedView);

closeExtendedView();

const mainImage = document.getElementById('gallery__main-image');
const thumbs = document.querySelectorAll('.gallery__thumb');

thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
        mainImage.src = thumb.dataset.fullSrc;

        thumbs.forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
    });
});

if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal().reveal('.section__title', {
        delay: 200,
        duration: 1000,
        distance: '50px',
        origin: 'bottom',
        easing: 'ease-in-out',
        reset: false,
    });

    ScrollReveal().reveal(
        '.about__content, .djs__grid, .cta__content, .events__list, .reservations__details, .gallery__container, .contact__details',
        {
            delay: 300,
            duration: 1200,
            distance: '50px',
            origin: 'bottom',
            easing: 'ease-in-out',
            reset: false,
        }
    );
}

const onlineBtn = document.querySelector('#online .btn__element');
const visualizerDiv = document.getElementById('dj-visualizer');
const audio = document.getElementById('onlineAudio');
audio.loop = true;
const canvas = document.getElementById('audioCanvas');
const ctx = canvas.getContext('2d');
const closeBtn = document.getElementById('closeVisualizer');
const djNameSpan = document.getElementById('current-dj');
const heading = document.querySelector('#online .cta__heading');

let isPlaying = false;
let currentDJIndex = 0;
let audioCtx;
let analyser;
let animationId;
let circles = [];

const djs = [
    {
        name: 'DJ NEON',
        src: 'music/dj_neon.mp3',
        barColor: '#4F03A7',
        barColorAlternate: '#6A1BAA',
        pulseColor: '#14FFE9',
        pulseColorAlternate: '#5EF7FF',
        scaleFactor: 1.2,
        maxRadius: 15,
        maxSpeed: 2.0,
        vTendency: 1.0,
    },
    {
        name: 'ANNA D.',
        src: 'music/dj_annad.mp3',
        barColor: '#008080',
        barColorAlternate: '#00A0A0',
        pulseColor: '#00FFCC',
        pulseColorAlternate: '#5FFFFF',
        scaleFactor: 1.6,
        maxRadius: 15,
        maxSpeed: 0.5,
        vTendency: 1.0,
    },
    {
        name: 'SUBZERO',
        src: 'music/dj_subzero.mp3',
        barColor: '#FF6600',
        barColorAlternate: '#FF9933',
        pulseColor: '#FFC13B',
        pulseColorAlternate: '#FFFF66',
        scaleFactor: 1.4,
        maxRadius: 15,
        maxSpeed: 1.2,
        vTendency: 0.3,
    },
];

// --- Obsługa przycisku online ---
onlineBtn.addEventListener('click', () => {
    const dj = djs[currentDJIndex];

    currentDJName = dj.name;
    heading.innerHTML = 'Odsłuchaj innych <span class="arrow">➜</span>';
    onlineBtn.textContent = 'NEXT TRACK';

    djNameSpan.textContent = dj.name;
    audio.src = dj.src;
    audio.currentTime = 0;
    audio.play();

    visualizerDiv.classList.remove('hidden');
    isPlaying = true;

    currentDJIndex = (currentDJIndex + 1) % djs.length;

    startVisualizer(dj);
});

closeBtn.addEventListener('click', () => {
    audio.pause();
    visualizerDiv.classList.add('hidden');
    heading.textContent = 'Poczuj online Wibracje Nocy!';
    onlineBtn.textContent = 'START PLAY';
    isPlaying = false;
    currentDJName = '';

    if (animationId) cancelAnimationFrame(animationId);
    animationId = null;
});

// --- Wizualizer audio ---
function startVisualizer(dj) {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        const source = audioCtx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 128;
    }

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const tipHeight = 8;
    const splitRatio = 0.3;

    function draw() {
        animationId = requestAnimationFrame(draw);
        analyser.getByteFrequencyData(dataArray);

        const bassValue = (dataArray[0] + dataArray[1] + dataArray[2]) / 3;
        const maxAlpha = 0.7;
        const minAlpha = 0.4;
        const bassAlpha = minAlpha + (bassValue / 255) * (maxAlpha - minAlpha);

        ctx.fillStyle = `rgba(0,0,0,${bassAlpha.toFixed(2)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const maxCanvasRadius = Math.min(canvas.width, canvas.height) * 0.4;
        const minRadius = maxCanvasRadius * 0.5;
        const pulseRadius = minRadius + (bassValue / 255) * minRadius;

        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, pulseRadius);
        gradient.addColorStop(0, `rgba(20, 255, 233, ${bassValue / 350})`);
        gradient.addColorStop(0.7, `rgba(20, 255, 233, ${bassValue / 700})`);
        gradient.addColorStop(1, `rgba(20, 255, 233, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
        ctx.fill();

        const offset = canvas.height / 4;
        const baseY = canvas.height + offset;
        const totalHalfBars = bufferLength;
        const gap = 4;
        const segmentWidth = canvas.width / totalHalfBars;
        const barWidth = Math.max(1, Math.floor(segmentWidth - gap));

        ctx.shadowBlur = 15;

        for (let i = 0; i < totalHalfBars; i++) {
            const barHeight = dataArray[i] * dj.scaleFactor;
            const xLeft = centerX - (i + 1) * segmentWidth;
            const xRight = centerX + i * segmentWidth;
            const isAlternate = i % 2 === 0;
            const currentBarColor = isAlternate ? dj.barColor : dj.barColorAlternate;
            const currentPulseColor = isAlternate ? dj.pulseColor : dj.pulseColorAlternate;

            ctx.shadowColor = currentPulseColor;
            const maxBarHeight = 255 * dj.scaleFactor;
            const maxAreaHeight = maxBarHeight + tipHeight + 2;

            ctx.shadowBlur = 0;
            ctx.fillStyle = 'black';
            ctx.fillRect(xLeft, baseY - maxAreaHeight, barWidth, maxAreaHeight);
            ctx.fillRect(xRight, baseY - maxAreaHeight, barWidth, maxAreaHeight);
            ctx.shadowBlur = 15;

            if (barHeight > 0) {
                const topSegmentHeight = barHeight * splitRatio;
                const bottomSegmentHeight = barHeight - topSegmentHeight;

                const bottomY = baseY - bottomSegmentHeight;
                const topY = baseY - barHeight;

                ctx.fillStyle = currentBarColor;
                ctx.fillRect(xLeft, bottomY, barWidth, bottomSegmentHeight);
                ctx.fillRect(xRight, bottomY, barWidth, bottomSegmentHeight);

                ctx.fillStyle = currentPulseColor;
                ctx.fillRect(xLeft, topY, barWidth, topSegmentHeight);
                ctx.fillRect(xRight, topY, barWidth, topSegmentHeight);

                ctx.fillStyle = currentPulseColor;
                ctx.fillRect(xLeft, topY - tipHeight, barWidth, tipHeight);
                ctx.fillRect(xRight, topY - tipHeight, barWidth, tipHeight);
            }
        }

        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
    }

    draw();
}

// --- Rezerwacje ---
const reserveBtn = document.querySelector('.reserve-btn');
const reservationForm = document.getElementById('reservation-form');
const cancelBtn = document.getElementById('cancel-reserve-btn');
const submitBtn = document.querySelector('.submit-btn');

if (reserveBtn && reservationForm && cancelBtn && submitBtn) {
    reserveBtn.addEventListener('click', () => {
        reservationForm.classList.remove('hidden');
        reservationForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        reservationForm.classList.add('hidden');
    });

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const date = document.getElementById('date').value;

        const form = document.getElementById('reservation-form');
        const allInputs = form.querySelectorAll('input[required]');
        let isFormValid = true;

        allInputs.forEach((input) => {
            if (!input.value) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            console.log(`Zgłoszenie rezerwacji: Imię: ${name}, Data: ${date}`);
            alert(`Dziękujemy ${name}! Twoja rezerwacja na ${date} została wstępnie przyjęta.`);
            form.reset();
            reservationForm.classList.add('hidden');
        } else {
            alert('Proszę wypełnić wszystkie wymagane pola formularza.');
        }
    });
}

// --- Karty wydarzeń ---
const eventCards = document.querySelectorAll('.events__item');

eventCards.forEach((card) => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

// --- Nawigacja ---
const navToggle = document.querySelector('.nav__toggle');
const navList = document.querySelector('.nav__list');

if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        navToggle.classList.toggle('open');
    });

    const navLinks = navList.querySelectorAll('.nav__link');
    navLinks.forEach((link) =>
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                navToggle.classList.remove('open');
            }
        })
    );
}

// --- Zipper slider ---
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.zipper-slider');
    const aboutSection = document.getElementById('about');

    const CZAS_PRZYTRZYMANIA = 100;
    const MOVE_THRESHOLD = 5;

    let pressTimer;
    let longPressTriggered = false;
    let clickPrevented = false;

    let initialX = 0;
    let initialY = 0;

    function toggleZipper() {
        aboutSection.classList.toggle('zipper-open');
        slider.classList.toggle('open');
    }

    function handleDragActivation() {
        if (!longPressTriggered) {
            clearTimeout(pressTimer);
            longPressTriggered = true;
            clickPrevented = true;
            toggleZipper();
            console.log("Zipper: Akcja DŁUŻSZE PRZYTRZYMANIE + RUCH aktywowana.");
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('touchmove', handleMove);
        }
    }

    function handleMove(e) {
        if (longPressTriggered) return;

        const currentX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : initialX);
        const currentY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : initialY);

        const dx = currentX - initialX;
        const dy = currentY - initialY;

        if (Math.sqrt(dx * dx + dy * dy) > MOVE_THRESHOLD) {
            handleDragActivation();
        }
    }

    function startPress(e) {
        if (e.touches && e.touches.length > 1) return;

        longPressTriggered = false;
        clickPrevented = false;

        initialX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
        initialY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

        document.addEventListener('mousemove', handleMove, false);
        document.addEventListener('touchmove', handleMove, false);

        pressTimer = setTimeout(() => {
            longPressTriggered = true;
            clickPrevented = true;
            toggleZipper();
            console.log("Zipper: Akcja DŁUŻSZE PRZYTRZYMANIE BEZ RUCHU aktywowana.");
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('touchmove', handleMove);
        }, CZAS_PRZYTRZYMANIA);
    }

    function endPress() {
        clearTimeout(pressTimer);
        document.removeEventListener('mousemove', handleMove);
        document.removeEventListener('touchmove', handleMove);
        longPressTriggered = false;
    }

    function handleClick(e) {
        if (clickPrevented) {
            e.preventDefault();
            e.stopImmediatePropagation();
            clickPrevented = false;
            return;
        }

        toggleZipper();
        console.log("Zipper: Akcja KRÓTKI CLICK.");
    }

    if (slider && aboutSection) {
        slider.addEventListener('mousedown', startPress, false);
        slider.addEventListener('touchstart', startPress, false);

        document.addEventListener('mouseup', endPress, false);
        document.addEventListener('touchend', endPress, false);
        document.addEventListener('touchcancel', endPress, false);

        slider.addEventListener('mouseleave', endPress, false);
        slider.addEventListener('click', handleClick, true);
    }
});

// --- Scrollowanie treści ---
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.btn-scroll-wide');
    const content = document.querySelector('.scrolling-content');
    const dataLines = document.querySelectorAll('.scrolling-content .data-line');

    const LINE_HEIGHT = 30;
    const totalLines = dataLines.length;
    let currentIndex = 0;

    if (button && content) {
        button.addEventListener('click', () => {
            currentIndex++;
            if (currentIndex >= totalLines) {
                currentIndex = 0;
            }
            content.style.transform = `translateY(-${currentIndex * LINE_HEIGHT}px)`;
        });
    }
});