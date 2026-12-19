
// ================================
// STAR BACKGROUND
// ================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 160; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.3,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.003
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.alpha += star.speed;

        if (star.alpha >= 1 || star.alpha <= 0.1) {
            star.speed *= -1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,240,220,${star.alpha})`;
        ctx.fill();
    });

    requestAnimationFrame(animateStars);
}

resizeCanvas();
animateStars();

window.addEventListener("resize", resizeCanvas);


// ================================
// SCROLL REVEAL
// ================================

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// ================================
// LETTER
// ================================

const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const letterPaper = document.getElementById("letterPaper");

openLetter.addEventListener("click", () => {
    letterPaper.classList.add("show");
    openLetter.textContent = "The letter is open ♡";
});

closeLetter.addEventListener("click", () => {
    letterPaper.classList.remove("show");
    openLetter.textContent = "Open this little letter ♡";
});


// ================================
// MINI GAME
// ================================

const questions = [
    {
        question: "Which one makes an ordinary day memorable?",
        answers: [
            "A little unexpected conversation",
            "A place that feels familiar",
            "Someone who makes you laugh"
        ],
        feedback: "Sometimes the smallest things become the ones we remember."
    },
    {
        question: "If you could keep one thing forever, what would it be?",
        answers: [
            "A moment that made me happy",
            "A conversation I never wanted to end",
            "The feeling of being understood"
        ],
        feedback: "Interesting. Maybe what matters most is how something made us feel."
    },
    {
        question: "What makes a person unforgettable?",
        answers: [
            "The way they see the world",
            "The little details they don't notice",
            "The way ordinary moments feel around them"
        ],
        feedback: "Maybe people stay with us because of the way they make ordinary things feel."
    }
];

let currentQuestion = 0;
let selectedAnswer = null;

const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const answerButtons = document.getElementById("answerButtons");
const gameFeedback = document.getElementById("gameFeedback");
const nextQuestion = document.getElementById("nextQuestion");
const progressFill = document.getElementById("progressFill");

const gameBox = document.getElementById("gameBox");
const gameResult = document.getElementById("gameResult");

function loadQuestion() {
    const question = questions[currentQuestion];

    selectedAnswer = null;
    questionText.textContent = question.question;

    questionNumber.textContent =
        `QUESTION 0${currentQuestion + 1} / 03`;

    progressFill.style.width =
        `${((currentQuestion + 1) / 3) * 100}%`;

    gameFeedback.textContent =
        "Pick whichever answer feels closest to you.";

    nextQuestion.disabled = true;

    answerButtons.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectedAnswer = index;

            document.querySelectorAll(".answer-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            gameFeedback.textContent = question.feedback;
            nextQuestion.disabled = false;
        });

        answerButtons.appendChild(button);
    });
}

nextQuestion.addEventListener("click", () => {
    if (selectedAnswer === null) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        gameBox.classList.add("hidden");
        gameResult.classList.add("show");
    }
});

document.getElementById("restartGame").addEventListener("click", () => {
    currentQuestion = 0;
    gameResult.classList.remove("show");
    gameBox.classList.remove("hidden");
    loadQuestion();
});

document.getElementById("secretUnlock").addEventListener("click", () => {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {
        letterPaper.classList.add("show");
        openLetter.textContent = "The letter is open ♡";
    }, 700);
});

loadQuestion();


// ================================
// YOUTUBE MUSIC PLAYER
// ================================

let player;
let playerReady = false;
let isPlaying = false;

const musicBtn = document.getElementById("musicBtn");

function onYouTubeIframeAPIReady() {
    player = new YT.Player("youtubePlayer", {
        width: "560",
        height: "315",

        videoId: "JBZnymzTdjE",

        playerVars: {
            playsinline: 1,
            rel: 0
        },

        events: {
            onReady: function() {
                playerReady = true;
                musicBtn.disabled = false;
                musicBtn.textContent = "Play ♡";
            },

            onStateChange: function(event) {
                if (event.data === YT.PlayerState.PLAYING) {
                    isPlaying = true;
                    musicBtn.textContent = "Pause ♡";
                }

                if (
                    event.data === YT.PlayerState.PAUSED ||
                    event.data === YT.PlayerState.ENDED
                ) {
                    isPlaying = false;
                    musicBtn.textContent = "Play ♡";
                }
            }
        }
    });
}

musicBtn.addEventListener("click", () => {
    if (!playerReady) return;

    if (isPlaying) {
        player.pauseVideo();
    } else {
        player.playVideo();
    }
});

// ================================
// LITTLE ENVELOPES
// ================================

const letters = {
    first: {
        title: "To my first crush.",
        text: "Thank you for being my first crush. You were my first experience of having that little excitement over someone, of remembering tiny details, and of wondering why one person could make an ordinary day feel different. Maybe you never knew. Maybe you never had to. I'm just glad that this little chapter happened."
    },

    friend: {
        title: "To my favorite annoying friend.",
        text: "Even when I get mad at you, even when I complain, and even when you get on my nerves, thank you for staying my friend. I hope you know that behind all my teasing and dramatic reactions, I genuinely appreciate having you around. Please never underestimate how much a good friendship can mean."
    },

    future: {
        title: "For the person you'll become.",
        text: "I hope you grow into someone you're proud of. I hope you get to do the things you've always wanted to do. I hope you meet people who bring out the best in you, and I hope you never feel like you have to become someone else just to be appreciated."
    },

    memory: {
        title: "For the memories.",
        text: "Maybe one day we'll forget the little details. The exact conversations, the random jokes, the ordinary school days. But I hope we remember that we were once young, surrounded by possibilities, and lucky enough to share a few moments of it together."
    },

    mad: {
        title: "Yes, I'm still sometimes mad at you.",
        text: "Let's be honest. You can be annoying. Sometimes I genuinely wonder how you manage to do certain things. But somehow, I still want to say thank you. Thank you for the laughs, the patience, and for remaining my friend despite my occasional dramatic behavior. You're lucky I'm this nice."
    },

    last: {
        title: "If you remember only one thing...",
        text: "I hope you remember that you were appreciated. Not because you had to do something extraordinary, not because you had to be perfect, but simply because you were you. Thank you for being part of this little chapter of my life. I hope the world is kind to you."
    }
};

const envelopeButtons = document.querySelectorAll(".envelope");
const envelopeMessage = document.getElementById("envelopeMessage");
const envelopeTitle = document.getElementById("envelopeTitle");
const envelopeText = document.getElementById("envelopeText");

envelopeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const key = button.dataset.letter;
        const letter = letters[key];

        envelopeTitle.textContent = letter.title;
        envelopeText.textContent = letter.text;

        envelopeMessage.classList.add("show");

        envelopeMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});

document.getElementById("closeEnvelope").addEventListener("click", () => {
    envelopeMessage.classList.remove("show");
});
