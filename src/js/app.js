gsap.registerPlugin(TextPlugin);

// ИНИЦИАЛИЗАЦИЯ АУДИОДВИЖКА (Howler.js)
const audioEngine = {
    ambient: new Howl({
        src: ['/audio/project_loop.mp3'],
        loop: true,
        volume: 0.15,
        preload: true
    }),
    buttonClick: new Howl({
        src: ['/audio/mechanical_click.mp3'],
        volume: 1.0
    }),
    drumroll: new Howl({
        src: ['/audio/drumroll.mp3'],
        volume: 0.8
    }),
    revealGong: new Howl({
        src: ['/audio/success_chime.mp3'],
        volume: 0.6
    })
};

let isAudioUnlocked = false;
document.addEventListener('click', () => {
    if (!isAudioUnlocked) {
        audioEngine.ambient.play();
        isAudioUnlocked = true;
    }
}, { once: true });

// ЭФФЕКТЫ ПРИВЕТСТВИЯ (Onboarding)
function triggerIntroSequence() {
    const introString = "Твоя жизнь скучна... Это сценарий, который никто не будет смотреть. Хочешь режиссера получше? Нажми на кнопку.";

    gsap.to("#typewriter-output", {
        duration: 5,
        text: introString,
        ease: "none",
        delay: 1
    });
}

// ЯДРО СИСТЕМЫ: ОБРАБОТКА НАЖАТИЯ "КРАСНОЙ КНОПКИ"
const btnTrigger = document.getElementById('plot-twist-trigger');
const missionContainer = document.getElementById('mission-container');
const scenarioOutput = document.getElementById('scenario-output');

try {
    btnTrigger.addEventListener('click', handlePlotTwistGeneration);
} catch (err) {
    console.error("Not found #plot-twist-trigger");
}

async function handlePlotTwistGeneration() {
    audioEngine.buttonClick.play();
    audioEngine.drumroll.play();

    btnTrigger.disabled = true;

    gsap.to(".crt-overlay", {
        backgroundColor: "rgba(211, 16, 16, 0.15)",
        duration: 0.08,
        yoyo: true,
        repeat: 7,
        onComplete: () => {
            gsap.set(".crt-overlay", { clearProps: "backgroundColor" });
        }
    });

    let assignedScenario = "Произошел сбой. Пожалуйста, попробуйте еще раз.";
    try {
        const response = await fetch('/api/scenarios/random');
        if (response.ok) {
            const data = await response.json();
            assignedScenario = data.scenario;
        }
    } catch (error) {
        console.error("Ошибка при получении сценария с сервера:", error);
    }

    setTimeout(() => {
        executeRevealChoreography(assignedScenario);
    }, 2500);
}

function executeRevealChoreography(scenarioText) {
    missionContainer.classList.remove('hidden');

    const tl = gsap.timeline();

    audioEngine.revealGong.play();

    tl.fromTo(missionContainer,
        { y: -300, opacity: 0, rotationX: 15 },
        { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "bounce.out" }
    )
        .to(scenarioOutput, {
            duration: 4,
            text: scenarioText,
            ease: "none",
            onComplete: initializeCountdownTimer
        });
}

// ЛОГИКА ТАЙМЕРА ОБРАТНОГО ОТСЧЕТА (24 Часа)
function initializeCountdownTimer() {
    let timeLeftInSeconds = 24 * 60 * 60; // 86400 секунд = 24 часа
    const timerDisplay = document.getElementById('countdown-clock');

    const countdownInterval = setInterval(() => {
        timeLeftInSeconds--;

        if (timeLeftInSeconds < 0) {
            clearInterval(countdownInterval);
            timerDisplay.textContent = "МИССИЯ ПРОВАЛЕНА";
            timerDisplay.style.color = "#444";
            return;
        }

        const hours = Math.floor(timeLeftInSeconds / 3600);
        const minutes = Math.floor((timeLeftInSeconds % 3600) / 60);
        const seconds = Math.floor(timeLeftInSeconds % 60);

        const formatTime = (time) => time < 10? `0${time}` : time;

        timerDisplay.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
    }, 1000);
}

// СИМУЛЯЦИЯ LIVE-ЛЕНТЫ (Бегущая строка)
function startLiveTickerSimulation() {
    const tickerTextNode = document.getElementById('live-ticker-text');
    const viewportWidth = window.innerWidth;

    async function animateNextEvent() {
        try {
            const response = await fetch('/api/events/random');
            if (response.ok) {
                const data = await response.json();
                tickerTextNode.textContent = data.event;
            } else {
                tickerTextNode.textContent = "Ожидание подключения к спутникам и анализа камер...";
            }
        } catch (error) {
            console.error("Ошибка при получении бегущей строки:", error);
            tickerTextNode.textContent = "Ожидание подключения к спутникам и анализа камер...";
        }

        gsap.set(tickerTextNode, { x: viewportWidth });

        const textWidth = tickerTextNode.offsetWidth;

        gsap.to(tickerTextNode, {
            x: -(textWidth + 50),
            duration: 25,
            ease: "none",
            onComplete: animateNextEvent
        });
    }

    animateNextEvent();
}

// СТАРТ ПРИЛОЖЕНИЯ
window.addEventListener('DOMContentLoaded', () => {
    try {
        triggerIntroSequence();
    } catch (err) {
        console.error("Not found #typewriter-output");
    }

    startLiveTickerSimulation();
});