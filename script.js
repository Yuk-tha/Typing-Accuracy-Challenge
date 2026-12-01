
const textDisplay = document.getElementById("text-display");
const typingInput = document.getElementById("typing-input");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");
const statusDisplay = document.getElementById("status");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const playAgainBtn = document.getElementById("play-again-btn");

const resultPanel = document.getElementById("result-panel");

const finalWpm = document.getElementById("final-wpm");
const finalAccuracy = document.getElementById("final-accuracy");
const finalErrors = document.getElementById("final-errors");

const sentences = [
    "Success is not final and failure is not fatal. It is the courage to continue that counts.",
    "Great things are done by a series of small things brought together.",
    "Learning never exhausts the mind. Practice makes progress every single day.",
    "Believe in yourself and all that you are. You are capable of amazing things.",
    "Technology is best when it brings people together and makes life easier.",
    "Every expert was once a beginner who refused to give up on learning.",
    "Your future depends on what you do today, not tomorrow.",
    "Consistency is the key to turning small actions into remarkable achievements."
];

let currentSentence = "";
let timeLeft = 30;
let timerInterval = null;
let isRunning = false;
let totalErrors = 0;

function generateSentence() {
    const randomIndex = Math.floor(Math.random() * sentences.length);
    currentSentence = sentences[randomIndex];

    textDisplay.innerHTML = "";

    currentSentence.split("").forEach((character, index) => {
        const span = document.createElement("span");
        span.innerText = character;

        if (index === 0) {
            span.classList.add("active");
        }

        textDisplay.appendChild(span);
    });
}

function startChallenge() {
    clearInterval(timerInterval);

    timeLeft = 30;
    totalErrors = 0;
    isRunning = true;

    typingInput.value = "";
    typingInput.disabled = false;

    resultPanel.classList.add("hidden");

    timerDisplay.innerText = "30s";
    wpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = "0";

    statusDisplay.innerText = "Challenge in progress";

    generateSentence();

    startBtn.disabled = true;
    startBtn.style.opacity = "0.5";

    typingInput.focus();

    timerInterval = setInterval(() => {
        timeLeft--;

        timerDisplay.innerText = timeLeft + "s";

        updateStats();

        if (timeLeft <= 0) {
            endChallenge();
        }
    }, 1000);
}

function updateTyping() {
    if (!isRunning) return;

    const typedText = typingInput.value;
    const characters = textDisplay.querySelectorAll("span");

    totalErrors = 0;

    characters.forEach((character, index) => {
        const typedCharacter = typedText[index];

        character.classList.remove("correct", "incorrect", "active");

        if (typedCharacter == null) {
            if (index === typedText.length) {
                character.classList.add("active");
            }
        } else if (typedCharacter === currentSentence[index]) {
            character.classList.add("correct");
        } else {
            character.classList.add("incorrect");
            totalErrors++;
        }
    });

    updateStats();

    if (typedText.length >= currentSentence.length) {
        endChallenge();
    }
}

function updateStats() {
    const typedText = typingInput.value;

    const correctCharacters = [...typedText].filter(
        (character, index) => character === currentSentence[index]
    ).length;

    const elapsedTime = 30 - timeLeft;
    const minutes = Math.max(elapsedTime / 60, 1 / 60);

    const wpm = Math.round((correctCharacters / 5) / minutes);

    const accuracy = typedText.length > 0
        ? Math.round((correctCharacters / typedText.length) * 100)
        : 100;

    wpmDisplay.innerText = wpm;
    accuracyDisplay.innerText = accuracy + "%";
    errorsDisplay.innerText = totalErrors;
}

function endChallenge() {
    clearInterval(timerInterval);

    isRunning = false;
    typingInput.disabled = true;

    statusDisplay.innerText = "Challenge completed";

    startBtn.disabled = false;
    startBtn.style.opacity = "1";

    finalWpm.innerText = wpmDisplay.innerText;
    finalAccuracy.innerText = accuracyDisplay.innerText;
    finalErrors.innerText = errorsDisplay.innerText;

    resultPanel.classList.remove("hidden");
}

function restartChallenge() {
    clearInterval(timerInterval);

    isRunning = false;

    timeLeft = 30;
    totalErrors = 0;

    typingInput.value = "";
    typingInput.disabled = true;

    timerDisplay.innerText = "30s";
    wpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = "0";

    statusDisplay.innerText = "Ready to start";

    startBtn.disabled = false;
    startBtn.style.opacity = "1";

    resultPanel.classList.add("hidden");

    textDisplay.innerText = "Press the Start button to begin your typing challenge.";
}

startBtn.addEventListener("click", startChallenge);

restartBtn.addEventListener("click", restartChallenge);

playAgainBtn.addEventListener("click", startChallenge);

typingInput.addEventListener("input", updateTyping);
