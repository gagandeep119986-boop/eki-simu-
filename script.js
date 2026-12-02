
/* BREATHE, MY BACHE 🌙 */

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const next = document.getElementById(screenId);

  if (next) {
    next.classList.add("active");
    const panel = next.querySelector(".panel");
    if (panel) panel.scrollTop = 0;
  }

  if (screenId !== "breathing") {
    stopBreathing();
  }
}


/* BREATHING EXERCISE */

let breathingTimer = null;
let breathStep = 0;

const breathPhases = [
  { text: "Breathe in gently...", duration: 4000 },
  { text: "Hold softly...", duration: 2000 },
  { text: "Breathe out slowly...", duration: 6000 }
];

function startBreathing() {
  stopBreathing();

  const orb = document.getElementById("breathingOrb");
  const instruction = document.getElementById("breathInstruction");
  const button = document.getElementById("breathButton");

  orb.classList.add("breathing");
  button.textContent = "RESTART BREATHING";
  breathStep = 0;

  function nextPhase() {
    const phase = breathPhases[breathStep];
    instruction.textContent = phase.text;

    breathStep = (breathStep + 1) % breathPhases.length;
    breathingTimer = setTimeout(nextPhase, phase.duration);
  }

  nextPhase();
}

function stopBreathing() {
  if (breathingTimer) {
    clearTimeout(breathingTimer);
    breathingTimer = null;
  }

  const orb = document.getElementById("breathingOrb");
  const instruction = document.getElementById("breathInstruction");

  if (orb) orb.classList.remove("breathing");
  if (instruction) instruction.textContent = "Ready?";
}


/* THE FOUR DOORS */

function openDoor(choice) {
  showScreen(choice);
}


/* SILLY LITTLE QUESTIONS */

const sillyQuestions = [
  "If we were two clouds, which one would be you?",
  "Who would steal the blanket first?",
  "If I became a potato, would you still love me?",
  "Who is more dramatic: you or your Ekash?",
  "If we had a pet penguin, what would we name it?",
  "Who would win a pillow fight?",
  "If we could teleport anywhere for snacks, where would we go?",
  "What's one silly thing I do that makes you smile?",
  "If we opened a tiny cafe, what would we call it?",
  "Who would fall asleep first during a movie?"
];

let lastQuestion = -1;

function nextQuestion() {
  let next;

  do {
    next = Math.floor(Math.random() * sillyQuestions.length);
  } while (next === lastQuestion);

  lastQuestion = next;

  document.getElementById("sillyQuestion").textContent =
    sillyQuestions[next];
}


/* OPTIONAL RAIN SOUND */

let rainPlaying = false;

async function toggleRain() {
  const audio = document.getElementById("rainAudio");
  const button = document.getElementById("soundButton");

  if (!rainPlaying) {
    try {
      await audio.play();
      rainPlaying = true;
      button.textContent = "♫ RAIN ON";
    } catch (error) {
      alert("Please upload rain.mp3 to the main GitHub folder first.");
    }
  } else {
    audio.pause();
    rainPlaying = false;
    button.textContent = "♫ TURN ON RAIN";
  }
}
