const questions = [
  {
    argument: "Nina says the new bus lane would cut our commute by ten minutes. Why listen to her about traffic? She can’t even keep a houseplant alive.",
    options: ["Straw man", "Ad hominem", "False dilemma", "Red herring"],
    answer: "Ad hominem",
    explanation: "The speaker attacks Nina’s competence by bringing up her dead plants. Her gardening skills have no bearing on whether the bus lane would save time."
  },
  {
    argument: "Sam suggested keeping our phones in our bags during dinner. How am I supposed to stay in touch with my family if he wants me to give up my phone for good?",
    options: ["False dilemma", "Bandwagon", "Circular reasoning", "Straw man"],
    answer: "Straw man",
    explanation: "The speaker turns a dinner-time request into a permanent ban on phones. That exaggerated version is easier to argue against."
  },
  {
    argument: "If we let one neighbor borrow our grill, pretty soon the whole block will be borrowing our stuff. Before we know it, there’ll be nothing left in our garage.",
    options: ["Slippery slope", "Post hoc", "Appeal to authority", "Ad hominem"],
    answer: "Slippery slope",
    explanation: "The speaker assumes that one small favor will lead to a series of increasingly extreme consequences without showing why each step would follow."
  },
  {
    argument: "Either you help me move this Saturday or you don’t care about our friendship. So which is it?",
    options: ["Red herring", "Hasty generalization", "False dilemma", "Bandwagon"],
    answer: "False dilemma",
    explanation: "The speaker leaves out other possibilities. A friend could care deeply and still have to work on Saturday."
  },
  {
    argument: "My favorite tennis player says this app is the fastest way to learn Spanish. She’s won six major titles, so I trust her judgment on this.",
    options: ["Circular reasoning", "Appeal to authority", "Post hoc", "Slippery slope"],
    answer: "Appeal to authority",
    explanation: "The speaker relies on the player’s sporting achievements as proof of the app’s effectiveness. Winning tennis titles gives her no special expertise in language learning."
  },
  {
    argument: "I asked two people at the gym what they thought of the new lockers. They both hated them, so everyone who works out here must want the old ones back.",
    options: ["Bandwagon", "Straw man", "Red herring", "Hasty generalization"],
    answer: "Hasty generalization",
    explanation: "Two people are too small a sample to support a conclusion about every gym member’s opinion."
  },
  {
    argument: "You can trust the restaurant reviews on this blog. How do I know? Because everything this blogger writes about restaurants is reliable.",
    options: ["Ad hominem", "Appeal to authority", "Circular reasoning", "False dilemma"],
    answer: "Circular reasoning",
    explanation: "Calling the reviews reliable just repeats the claim that they can be trusted. The speaker gives no independent reason to believe it."
  },
  {
    argument: "You’re asking why I spent our grocery money on concert tickets. But have you seen what our landlord is charging us for parking now? It’s outrageous.",
    options: ["Red herring", "Straw man", "Post hoc", "Slippery slope"],
    answer: "Red herring",
    explanation: "The complaint about parking fees distracts from the original question of why the speaker spent the grocery money on tickets."
  },
  {
    argument: "I wore my green socks to the game last night, and we finally broke our losing streak. Those socks must be why we won.",
    options: ["False dilemma", "Circular reasoning", "Hasty generalization", "Post hoc"],
    answer: "Post hoc",
    explanation: "The speaker assumes the socks caused the win just because putting them on came first. The order of events alone cannot establish cause and effect."
  },
  {
    argument: "Everyone in my building has switched to the same internet provider. With that many people signing up, it has to be the fastest one in town.",
    options: ["Appeal to authority", "Bandwagon", "Ad hominem", "Straw man"],
    answer: "Bandwagon",
    explanation: "The speaker treats popularity as proof of speed. Those neighbors might have signed up because of a discount or a lack of other options."
  }
];

const cover = document.querySelector("#cover");
const intro = document.querySelector("#intro");
const quiz = document.querySelector("#quiz");
const results = document.querySelector("#results");
const progress = document.querySelector("#progress");
const track = document.querySelector("#track");
const scoreLabel = document.querySelector("#score");
const argument = document.querySelector("#argument");
const options = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const instructions = document.querySelector("#instructions");
const sound = document.querySelector("#sound");

let current = 0;
let score = 0;
let answered = false;
let audio;

document.querySelector("#count").textContent = questions.length + " questions";
for (const question of questions) {
  track.append(document.createElement("span"));
}

function startGame() {
  current = 0;
  score = 0;
  cover.hidden = true;
  quiz.hidden = false;
  showQuestion();
}

function updateScore() {
  scoreLabel.textContent = "Score " + score + " / " + questions.length;
}

function showQuestion() {
  const question = questions[current];
  answered = false;
  progress.textContent = "Question " + (current + 1) + " of " + questions.length;
  updateScore();
  for (let i = 0; i < track.children.length; i++) {
    track.children[i].classList.toggle("filled", i <= current);
  }
  argument.textContent = question.argument;
  options.replaceChildren();
  feedback.replaceChildren();
  next.hidden = true;

  question.options.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = "ABCD"[index];
    button.append(letter, choice);
    button.addEventListener("click", () => checkAnswer(index));
    options.append(button);
  });

  window.scrollTo(0, 0);
  progress.focus({ preventScroll: true });
}

function checkAnswer(selected) {
  if (answered) return;
  answered = true;
  const question = questions[current];
  const correct = question.options.indexOf(question.answer);
  const isRight = selected === correct;
  if (isRight) score++;
  updateScore();

  for (const button of options.children) button.disabled = true;
  options.children[correct].classList.add("right");
  options.children[correct].firstChild.textContent = "✓";
  if (!isRight) {
    options.children[selected].classList.add("wrong");
    options.children[selected].firstChild.textContent = "✕";
  }

  const verdict = document.createElement("strong");
  verdict.textContent = (isRight ? "Correct! " : "Not quite. ") + "The answer is " + question.answer.toLowerCase() + ".";
  feedback.className = isRight ? "right" : "wrong";
  feedback.append(verdict, question.explanation);
  next.hidden = false;
  next.focus({ preventScroll: true });
  if (next.getBoundingClientRect().bottom > window.innerHeight - 18) {
    next.scrollIntoView({ block: "end" });
  }
  playSound(isRight ? [523, 659, 784] : [330, 247]);
}

function finishGame() {
  quiz.hidden = true;
  intro.hidden = true;
  cover.hidden = false;
  results.hidden = false;
  document.querySelector("#final-score").textContent = score + " / " + questions.length;

  let message;
  if (score === questions.length) {
    message = "Perfect detective work! You caught every fallacy.";
  } else if (score >= questions.length * 0.7) {
    message = "Sharp eye! You spotted most of the faulty arguments.";
  } else if (score >= questions.length * 0.4) {
    message = "You’re picking up the clues. Try another round to catch the ones you missed.";
  } else {
    message = "Keep practicing, detective. Try asking what evidence supports each claim.";
  }

  document.querySelector("#message").textContent = message;
  window.scrollTo(0, 0);
  document.querySelector("#result-title").focus({ preventScroll: true });
  playSound([392, 523, 659, 784]);
}

function playSound(notes) {
  if (sound.ariaPressed === "false" || !window.AudioContext) return;
  audio ??= new AudioContext();
  notes.forEach((frequency, i) => {
    const start = audio.currentTime + i * 0.09;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.06, start + 0.01);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
    tone.connect(volume).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 0.26);
  });
}

document.querySelector("#start").addEventListener("click", startGame);
document.querySelector("#replay").addEventListener("click", startGame);
document.querySelector("#help").addEventListener("click", () => instructions.showModal());

sound.addEventListener("click", () => {
  const enabled = sound.ariaPressed === "false";
  sound.ariaPressed = String(enabled);
  sound.title = enabled ? "Mute sound" : "Enable sound";
  if (enabled) playSound([523, 659]);
});

next.addEventListener("click", () => {
  current++;
  if (current === questions.length) finishGame();
  else showQuestion();
});

document.addEventListener("keydown", event => {
  if (instructions.open || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter" && event.repeat) event.preventDefault();
  if (quiz.hidden || answered || event.repeat) return;
  const index = ["a", "b", "c", "d"].indexOf(event.key.toLowerCase());
  if (index !== -1) options.children[index].click();
});
