const questions = [
  {
    argument: "Nina says the new bus lane would cut our commute by ten minutes. Why listen to her about traffic? She can’t even keep a houseplant alive.",
    answer: "Ad hominem",
    easyDistractors: ["Post hoc", "Slippery slope", "Bandwagon"],
    hardDistractors: ["Red herring", "Straw man", "Appeal to authority"],
    explanation: "The speaker attacks Nina’s competence by bringing up her dead plants. Her gardening skills have no bearing on whether the bus lane would save time."
  },
  {
    argument: "Sam suggested keeping our phones in our bags during dinner. How am I supposed to stay in touch with my family if he wants me to give up my phone for good?",
    answer: "Straw man",
    easyDistractors: ["Post hoc", "Bandwagon", "Circular reasoning"],
    hardDistractors: ["Red herring", "False dilemma", "Slippery slope"],
    explanation: "The speaker turns a dinner-time request into a permanent ban on phones. That exaggerated version is easier to argue against."
  },
  {
    argument: "If we let one neighbor borrow our grill, pretty soon the whole block will be borrowing our stuff. Before we know it, there’ll be nothing left in our garage.",
    answer: "Slippery slope",
    easyDistractors: ["Ad hominem", "Bandwagon", "Appeal to authority"],
    hardDistractors: ["Post hoc", "Hasty generalization", "False dilemma"],
    explanation: "The speaker assumes that one small favor will lead to a series of increasingly extreme consequences without showing why each step would follow."
  },
  {
    argument: "Either you help me move this Saturday or you don’t care about our friendship. So which is it?",
    answer: "False dilemma",
    easyDistractors: ["Post hoc", "Bandwagon", "Appeal to authority"],
    hardDistractors: ["Straw man", "Slippery slope", "Ad hominem"],
    explanation: "The speaker leaves out other possibilities. A friend could care deeply and still have to work on Saturday."
  },
  {
    argument: "My favorite tennis player says this app is the fastest way to learn Spanish. She’s won six major titles, so I trust her judgment on this.",
    answer: "Appeal to authority",
    easyDistractors: ["Post hoc", "Slippery slope", "False dilemma"],
    hardDistractors: ["Bandwagon", "Ad hominem", "Circular reasoning"],
    explanation: "The speaker relies on the player’s sporting achievements as proof of the app’s effectiveness. Winning tennis titles gives her no special expertise in language learning."
  },
  {
    argument: "I asked two people at the gym what they thought of the new lockers. They both hated them, so everyone who works out here must want the old ones back.",
    answer: "Hasty generalization",
    easyDistractors: ["Ad hominem", "False dilemma", "Straw man"],
    hardDistractors: ["Post hoc", "Bandwagon", "Slippery slope"],
    explanation: "Two people are too small a sample to support a conclusion about every gym member’s opinion."
  },
  {
    argument: "You can trust the restaurant reviews on this blog. How do I know? Because everything this blogger writes about restaurants is reliable.",
    answer: "Circular reasoning",
    easyDistractors: ["Slippery slope", "Post hoc", "Straw man"],
    hardDistractors: ["Appeal to authority", "Red herring", "Hasty generalization"],
    explanation: "Calling the reviews reliable just repeats the claim that they can be trusted. The speaker gives no independent reason to believe it."
  },
  {
    argument: "You’re asking why I spent our grocery money on concert tickets. But have you seen what our landlord is charging us for parking now? It’s outrageous.",
    answer: "Red herring",
    easyDistractors: ["Post hoc", "Slippery slope", "Bandwagon"],
    hardDistractors: ["Straw man", "Ad hominem", "False dilemma"],
    explanation: "The complaint about parking fees distracts from the original question of why the speaker spent the grocery money on tickets."
  },
  {
    argument: "I wore my green socks to the game last night, and we finally broke our losing streak. Those socks must be why we won.",
    answer: "Post hoc",
    easyDistractors: ["Ad hominem", "Straw man", "Bandwagon"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Circular reasoning"],
    explanation: "The speaker assumes the socks caused the win just because putting them on came first. The order of events alone cannot establish cause and effect."
  },
  {
    argument: "Everyone in my building has switched to the same internet provider. With that many people signing up, it has to be the fastest one in town.",
    answer: "Bandwagon",
    easyDistractors: ["Straw man", "Slippery slope", "False dilemma"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Circular reasoning"],
    explanation: "The speaker treats popularity as proof of speed. Those neighbors might have signed up because of a discount or a lack of other options."
  },
  {
    argument: "Luis says the total on the class trip budget is off by $80. This is the guy who wore his shirt inside out on picture day. I’m not wasting time checking his math.",
    answer: "Ad hominem",
    easyDistractors: ["Bandwagon", "False dilemma", "Circular reasoning"],
    hardDistractors: ["Red herring", "Hasty generalization", "Straw man"],
    explanation: "The speaker uses an embarrassing story about Luis to dismiss his calculation. Adding up the expenses would settle the question."
  },
  {
    argument: "Priya found a way to cut the time we spend packing orders. Have you seen the mess on her desk? There’s no way her idea is worth trying.",
    answer: "Ad hominem",
    easyDistractors: ["False dilemma", "Post hoc", "Slippery slope"],
    hardDistractors: ["Red herring", "Appeal to authority", "Hasty generalization"],
    explanation: "The criticism targets Priya’s tidiness. A messy desk tells us little about how fast her packing method would be."
  },
  {
    argument: "The library wants one quiet room for people who need to study. If the staff expect absolute silence everywhere, where are we supposed to hold story time?",
    answer: "Straw man",
    easyDistractors: ["Appeal to authority", "Circular reasoning", "Bandwagon"],
    hardDistractors: ["Red herring", "Slippery slope", "False dilemma"],
    explanation: "The speaker turns a proposal for one quiet room into a demand for silence throughout the library. Story time could continue in another room."
  },
  {
    argument: "Our editor asked us to label the photos we create with AI. I think banning digital tools from the school paper would take us back to the Stone Age.",
    answer: "Straw man",
    easyDistractors: ["Circular reasoning", "Hasty generalization", "Post hoc"],
    hardDistractors: ["Red herring", "Ad hominem", "Slippery slope"],
    explanation: "The editor asked for labels. The speaker argues against a sweeping ban the editor never proposed."
  },
  {
    argument: "If we let the team skip one Monday meeting, soon people will start skipping client calls. Then we’ll lose every account and have to close the company.",
    answer: "Slippery slope",
    easyDistractors: ["Bandwagon", "Red herring", "Circular reasoning"],
    hardDistractors: ["False dilemma", "Hasty generalization", "Post hoc"],
    explanation: "The speaker predicts a chain of increasingly serious consequences without explaining why canceling one internal meeting would make people neglect clients."
  },
  {
    argument: "If we let Maya stay up late for the meteor shower, she’ll want a later bedtime every night. Then she’ll sleep through school and end up repeating the year.",
    answer: "Slippery slope",
    easyDistractors: ["Appeal to authority", "Ad hominem", "Circular reasoning"],
    hardDistractors: ["Hasty generalization", "False dilemma", "Post hoc"],
    explanation: "The speaker treats a series of uncertain steps as inevitable. A special occasion could easily stay a one-time exception."
  },
  {
    argument: "We have two choices for the old train station. We can tear it down now or leave it empty forever.",
    answer: "False dilemma",
    easyDistractors: ["Bandwagon", "Appeal to authority", "Post hoc"],
    hardDistractors: ["Slippery slope", "Straw man", "Circular reasoning"],
    explanation: "The speaker rules out other possibilities without considering them. The town could renovate the station or find a new use for it."
  },
  {
    argument: "The salesperson told me I could buy the premium camera or settle for blurry vacation photos. I guess I’ll have to pay for the upgrade.",
    answer: "False dilemma",
    easyDistractors: ["Ad hominem", "Post hoc", "Red herring"],
    hardDistractors: ["Straw man", "Slippery slope", "Hasty generalization"],
    explanation: "The sales pitch ignores cameras at other prices that could also take sharp photos."
  },
  {
    argument: "That award-winning chef says the bright streak in our night sky photo is a comet. With three cooking shows and all those awards, she must know what she’s talking about.",
    answer: "Appeal to authority",
    easyDistractors: ["Straw man", "Slippery slope", "Post hoc"],
    hardDistractors: ["Bandwagon", "Hasty generalization", "Ad hominem"],
    explanation: "The speaker relies on the chef’s culinary reputation to identify an object in the sky. Her cooking awards give no reason to trust her judgment about astronomy."
  },
  {
    argument: "A famous architect says listening to piano music helps you memorize vocabulary twice as fast. He designed our entire campus, so I’ll take his word for it.",
    answer: "Appeal to authority",
    easyDistractors: ["False dilemma", "Straw man", "Red herring"],
    hardDistractors: ["Bandwagon", "Circular reasoning", "Hasty generalization"],
    explanation: "The architect’s accomplishments concern building design. The claim about memory needs evidence from people studying how we learn."
  },
  {
    argument: "The first three strawberries I picked from our garden were sour. We might as well skip the harvest because the whole crop is going to taste awful.",
    answer: "Hasty generalization",
    easyDistractors: ["Appeal to authority", "Red herring", "Circular reasoning"],
    hardDistractors: ["Post hoc", "Slippery slope", "False dilemma"],
    explanation: "The speaker judges an entire crop from three early berries. Fruit picked later or from different plants might be sweeter."
  },
  {
    argument: "I read the first two reviews under that laptop ad, and both buyers said the hinges broke. Clearly every laptop in this model line has faulty hinges.",
    answer: "Hasty generalization",
    easyDistractors: ["Straw man", "Ad hominem", "Circular reasoning"],
    hardDistractors: ["Post hoc", "Bandwagon", "Appeal to authority"],
    explanation: "Two customer reports can flag a possible problem, but they cannot establish how common it is across the entire model line."
  },
  {
    argument: "Our office has a promotion system that’s completely fair. You can tell because everyone who gets promoted is chosen fairly.",
    answer: "Circular reasoning",
    easyDistractors: ["Ad hominem", "Post hoc", "False dilemma"],
    hardDistractors: ["Red herring", "Appeal to authority", "Hasty generalization"],
    explanation: "Saying that people are chosen fairly restates the claim about the system. The speaker offers no evidence about how candidates are evaluated."
  },
  {
    argument: "Why does the ad call this backpack the most durable one on the market? Because it lasts longer than every other backpack you can buy.",
    answer: "Circular reasoning",
    easyDistractors: ["Straw man", "Slippery slope", "Post hoc"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Bandwagon"],
    explanation: "Lasting longer is exactly what the ad means by being more durable. A comparison of wear tests would give shoppers an independent reason to believe it."
  },
  {
    argument: "You asked whether the new playground will have wheelchair access. What I’d really like to highlight is the beautiful mural our local artists are painting there.",
    answer: "Red herring",
    easyDistractors: ["Bandwagon", "Hasty generalization", "Post hoc"],
    hardDistractors: ["Straw man", "Ad hominem", "Appeal to authority"],
    explanation: "The mural draws attention away from the question of whether children who use wheelchairs can enter the playground."
  },
  {
    argument: "You want to know why I left three measurements out of my lab report. Can we talk about how much time I spent making those charts look good?",
    answer: "Red herring",
    easyDistractors: ["Slippery slope", "Bandwagon", "False dilemma"],
    hardDistractors: ["Straw man", "Ad hominem", "Circular reasoning"],
    explanation: "The speaker shifts attention to the work that went into the charts, leaving the missing measurements unexplained."
  },
  {
    argument: "We put up a plastic owl in the orchard on Friday. On Saturday we saw fewer birds, so the owl must have scared them away.",
    answer: "Post hoc",
    easyDistractors: ["Appeal to authority", "False dilemma", "Bandwagon"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Red herring"],
    explanation: "The timing alone cannot tell us what caused the drop in bird visits. Weather or changes in food supply could also explain it."
  },
  {
    argument: "We changed the color of our online store’s checkout button on Monday. Sales went up on Tuesday, so the new color clearly did the trick.",
    answer: "Post hoc",
    easyDistractors: ["Ad hominem", "Straw man", "False dilemma"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Bandwagon"],
    explanation: "The speaker credits the color change solely because it happened first. A rise in visitors that day could also account for the extra sales."
  },
  {
    argument: "Almost everyone in my history class picked 1912 on the practice quiz. That many people can’t be wrong, so I’m changing my answer to 1912 too.",
    answer: "Bandwagon",
    easyDistractors: ["Slippery slope", "Post hoc", "Ad hominem"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Circular reasoning"],
    explanation: "The student treats a popular answer as proof of a historical date. The whole class could share the same mistaken recollection."
  },
  {
    argument: "The billboard says nine out of ten drivers in town use this brand of motor oil. That settles it for me. It must protect engines better than any other brand.",
    answer: "Bandwagon",
    easyDistractors: ["Red herring", "False dilemma", "Straw man"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Post hoc"],
    explanation: "The driver uses the brand’s popularity to judge its performance. Sales figures alone tell us nothing about how well the oil protects engines."
  }
];

const cover = document.querySelector("#cover");
const intro = document.querySelector("#intro");
const quiz = document.querySelector("#quiz");
const results = document.querySelector("#results");
const roundReview = document.querySelector("#round-review");
const mistakes = document.querySelector("#mistakes");
const reviewList = document.querySelector("#review-list");
const progress = document.querySelector("#progress");
const track = document.querySelector("#track");
const scoreLabel = document.querySelector("#score");
const argument = document.querySelector("#argument");
const options = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const instructions = document.querySelector("#instructions");
const sound = document.querySelector("#sound");
const timed = document.querySelector("#timed");
const timer = document.querySelector("#timer");
const seconds = document.querySelector("#seconds");
const timeFill = document.querySelector("#time-fill");

const roundSize = 10;
const timeLimit = 20000;
const timedOut = -1;
let timerId;
let deadline;
let timeLeft;
let round = [];
let difficulty = "Easy";
let current = 0;
let score = 0;
let selectedAnswer = null;
let audio;

const scoresKey = "fallacy-detective:best-scores";
const scoreNote = document.querySelector("#score-note");
const temporaryScores = "High scores are temporary while browser storage is unavailable.";
let bestScores = {};
let storageAvailable = true;

function scoreMode(level) {
  return level + (timed.checked ? "-timed" : "-untimed");
}

function getBestScore(mode) {
  if (storageAvailable) {
    try {
      const saved = JSON.parse(localStorage.getItem(scoresKey));
      bestScores = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
      if (error instanceof SyntaxError) bestScores = {};
      else storageAvailable = false;
    }
  }
  const best = bestScores[mode];
  return Number.isInteger(best) && best >= 0 && best <= roundSize ? best : 0;
}

function showStartBest() {
  const level = document.querySelector('input[name="difficulty"]:checked').value;
  const best = getBestScore(scoreMode(level));
  document.querySelector("#start-best").textContent = best + " / " + roundSize;
  scoreNote.textContent = storageAvailable ? "" : temporaryScores;
}

function recordScore(savedGame) {
  const mode = scoreMode(difficulty);
  const previous = getBestScore(mode);
  const improved = score > previous;
  if (improved && !savedGame) {
    bestScores[mode] = score;
    if (storageAvailable) {
      try {
        localStorage.setItem(scoresKey, JSON.stringify(bestScores));
      } catch {
        storageAvailable = false;
      }
    }
  }
  document.querySelector("#final-best").textContent = Math.max(previous, score) + " / " + roundSize;
  document.querySelector("#new-record").hidden = !(savedGame?.newRecord ?? improved);
  document.querySelector("#result-note").textContent = storageAvailable ? "" : temporaryScores;
}

intro.addEventListener("change", showStartBest);
document.querySelector("#reset-scores").addEventListener("click", () => {
  document.querySelector("#reset-dialog").showModal();
});
document.querySelector("#confirm-reset").addEventListener("click", () => {
  bestScores = {};
  try {
    localStorage.removeItem(scoresKey);
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  showStartBest();
  scoreNote.textContent = storageAvailable ? "High scores reset." : "Only scores on this page could be reset.";
});

window.addEventListener("storage", event => {
  if (event.key === scoresKey || event.key === null) showStartBest();
});
showStartBest();

document.querySelector("#count").textContent = roundSize + " questions";
document.querySelector("#round-size").textContent = roundSize;
document.querySelector("#bank-size").textContent = questions.length;
for (let i = 0; i < roundSize; i++) {
  track.append(document.createElement("span"));
}

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame() {
  roundReview.hidden = true;
  difficulty = document.querySelector('input[name="difficulty"]:checked').value;
  round = shuffled(questions).slice(0, roundSize).map(question => {
    const distractors = difficulty === "Hard" ? question.hardDistractors : question.easyDistractors;
    return {
      argument: question.argument,
      answer: question.answer,
      explanation: question.explanation,
      options: shuffled([question.answer, ...distractors])
    };
  });
  current = 0;
  score = 0;
  showQuestion();
}

function updateScore() {
  scoreLabel.textContent = "Score " + score + " / " + round.length;
}

function drawTimer() {
  const label = Math.ceil(timeLeft / 1000) + "s";
  if (seconds.textContent !== label) seconds.textContent = label;
  timeFill.style.transform = "scaleX(" + timeLeft / timeLimit + ")";
  timer.classList.toggle("urgent", timeLeft <= 5000);
}

function tick() {
  timeLeft = Math.max(0, deadline - Date.now());
  if (timeLeft === 0) {
    checkAnswer(timedOut);
    return;
  }
  drawTimer();
  timerId = setTimeout(tick, Math.min(50, timeLeft));
}

function showQuestion(savedGame) {
  clearTimeout(timerId);
  cover.hidden = true;
  quiz.hidden = false;
  const question = round[current];
  selectedAnswer = null;
  progress.textContent = "Question " + (current + 1) + " of " + round.length;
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
  timer.hidden = !timed.checked;
  if (savedGame?.selectedAnswer != null) {
    timeLeft = savedGame.timeLeft;
    checkAnswer(savedGame.selectedAnswer, true);
  } else if (timed.checked) {
    deadline = savedGame?.deadline ?? Date.now() + timeLimit;
    tick();
  }
}

function checkAnswer(selected, restoring = false) {
  if (selectedAnswer !== null) return;
  clearTimeout(timerId);
  if (timed.checked) {
    if (!restoring) timeLeft = Math.max(0, deadline - Date.now());
    if (timeLeft === 0) selected = timedOut;
    drawTimer();
  }
  selectedAnswer = selected;
  const question = round[current];
  question.choice = selected === timedOut ? null : question.options[selected];
  const correct = question.options.indexOf(question.answer);
  const isRight = selected === correct;
  if (isRight && !restoring) score++;
  updateScore();

  for (const button of options.children) button.disabled = true;
  if (!restoring && selected !== timedOut) options.children[selected].classList.add("chosen");
  options.children[correct].classList.add("right");
  options.children[correct].firstChild.textContent = "✓";
  if (!isRight && selected !== timedOut) {
    options.children[selected].classList.add("wrong");
    options.children[selected].firstChild.textContent = "✕";
  }

  const verdict = document.createElement("strong");
  const result = selected === timedOut ? "Time’s up!" : isRight ? "Correct!" : "Not quite.";
  verdict.textContent = result + " The answer is " + question.answer.toLowerCase() + ".";
  feedback.className = isRight ? "right" : "wrong";
  feedback.append(verdict, question.explanation);
  next.hidden = false;
  next.focus({ preventScroll: true });
  if (next.getBoundingClientRect().bottom > window.innerHeight - 18) {
    next.scrollIntoView({ block: "end" });
  }
  if (!restoring) playSound(isRight ? [523, 659, 784] : [330, 247]);
}

const confusionKey = "fallacy-detective:confusions";
const fallacies = [...new Set(questions.map(question => question.answer))];
let confusions = {};
let canSaveConfusions = true;

function loadConfusions() {
  if (!canSaveConfusions) return;
  try {
    const saved = JSON.parse(localStorage.getItem(confusionKey));
    confusions = {};
    for (const answer of fallacies) {
      for (const choice of fallacies) {
        const count = saved?.[answer]?.[choice];
        if (answer !== choice && Number.isSafeInteger(count) && count > 0) {
          confusions[answer] ??= {};
          confusions[answer][choice] = count;
        }
      }
    }
  } catch (error) {
    if (error instanceof SyntaxError) confusions = {};
    else canSaveConfusions = false;
  }
}

function recordConfusions(missed) {
  const guesses = missed.filter(question => question.choice);
  if (!guesses.length) return;
  for (const { answer, choice } of guesses) {
    confusions[answer] ??= {};
    confusions[answer][choice] = (confusions[answer][choice] || 0) + 1;
  }
  if (!canSaveConfusions) return;
  try {
    localStorage.setItem(confusionKey, JSON.stringify(confusions));
  } catch {
    canSaveConfusions = false;
  }
}

function textElement(tag, text, className = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function showMistakes(missed) {
  mistakes.replaceChildren();
  document.querySelector("#round-summary").textContent = missed.length
    ? missed.length + (missed.length === 1 ? " question to revisit" : " questions to revisit") + " this round."
    : "You got every question right this round.";

  for (const question of missed) {
    const card = document.createElement("article");
    const answers = document.createElement("dl");
    answers.append(
      textElement("dt", "Your answer"),
      textElement("dd", question.choice ?? "No answer — time ran out", "wrong"),
      textElement("dt", "Correct answer"),
      textElement("dd", question.answer, "right")
    );
    card.append(
      textElement("h3", "Question " + (round.indexOf(question) + 1)),
      textElement("p", question.argument, "missed-argument"),
      answers,
      textElement("p", question.explanation)
    );
    mistakes.append(card);
  }
}

function showReviewList() {
  const ranked = Object.entries(confusions).map(([answer, counts]) => ({
    answer,
    total: Object.values(counts).reduce((sum, count) => sum + count, 0),
    choices: Object.entries(counts).sort((a, b) => b[1] - a[1])
  }));
  ranked.sort((a, b) => b.total - a.total || a.answer.localeCompare(b.answer));

  reviewList.replaceChildren();
  document.querySelector("#review-summary").textContent = ranked.length
    ? "Ranked by wrong answers across all games. Select a fallacy to open its Guide entry."
    : "No mix-ups recorded yet. Timeouts don’t count toward this list.";
  document.querySelector("#review-note").textContent = canSaveConfusions
    ? "" : "Review history is temporary while browser storage is unavailable.";
  for (const { answer, total, choices } of ranked) {
    const item = document.createElement("li");
    const link = textElement("a", answer);
    link.href = "guide.html#" + answer.toLowerCase().replaceAll(" ", "-");
    const choicesText = choices.map(([choice, count]) => choice + " ×" + count).join(", ");
    item.append(
      link,
      textElement("span", total + (total === 1 ? " miss" : " misses")),
      textElement("p", "You chose " + choicesText)
    );
    reviewList.append(item);
  }
}

function finishGame(savedGame) {
  quiz.hidden = true;
  intro.hidden = true;
  cover.hidden = false;
  results.hidden = false;
  document.querySelector("#final-difficulty").textContent = difficulty + (timed.checked ? " · Timed" : " mode");
  document.querySelector("#final-score").textContent = score + " / " + round.length;
  recordScore(savedGame);
  const missed = round.filter(question => question.choice !== undefined && question.choice !== question.answer);
  loadConfusions();
  if (!savedGame) recordConfusions(missed);
  showMistakes(missed);
  showReviewList();
  roundReview.hidden = false;

  let message;
  if (score === round.length) {
    message = "Perfect detective work! You caught every fallacy.";
  } else if (score >= round.length * 0.7) {
    message = "Sharp eye! You spotted most of the faulty arguments.";
  } else if (score >= round.length * 0.4) {
    message = "You’re picking up the clues. Try another round to catch the ones you missed.";
  } else {
    message = "Keep practicing, detective. Try asking what evidence supports each claim.";
  }

  document.querySelector("#message").textContent = message;
  window.scrollTo(0, 0);
  document.querySelector("#result-title").focus({ preventScroll: true });
  if (!savedGame) playSound([392, 523, 659, 784]);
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
document.querySelector("#change-difficulty").addEventListener("click", () => {
  results.hidden = true;
  roundReview.hidden = true;
  intro.hidden = false;
  showStartBest();
  document.querySelector('input[name="difficulty"]:checked').focus();
});
document.querySelector("#help").addEventListener("click", () => instructions.showModal());

function setSound(enabled) {
  sound.ariaPressed = String(enabled);
  sound.title = enabled ? "Mute sound" : "Enable sound";
}

sound.addEventListener("click", () => {
  const enabled = sound.ariaPressed === "false";
  setSound(enabled);
  if (enabled) playSound([523, 659]);
});

next.addEventListener("click", () => {
  current++;
  if (current === round.length) finishGame();
  else showQuestion();
});

document.addEventListener("keydown", event => {
  if (instructions.open || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter" && event.repeat) event.preventDefault();
  if (quiz.hidden || selectedAnswer !== null || event.repeat) return;
  const index = ["a", "b", "c", "d"].indexOf(event.key.toLowerCase());
  if (index !== -1) options.children[index].click();
});

const savedGameKey = "fallacy-detective:guide";

function saveForGuide(event) {
  if (quiz.hidden && roundReview.hidden) return;
  if (!event.target.closest('a[href^="guide.html"]') || event.ctrlKey || event.metaKey) return;
  const game = {
    round, current, score, difficulty, selectedAnswer, soundOn: sound.ariaPressed === "true",
    timed: timed.checked, deadline, timeLeft, newRecord: !document.querySelector("#new-record").hidden
  };
  try {
    sessionStorage.setItem(savedGameKey, JSON.stringify(game));
  } catch {
    // The guide is still available if the browser blocks storage.
  }
}

document.querySelector(".page-nav").addEventListener("click", saveForGuide);
reviewList.addEventListener("click", saveForGuide);

window.addEventListener("pageshow", () => {
  showStartBest();
  let game;
  try {
    game = JSON.parse(sessionStorage.getItem(savedGameKey));
    sessionStorage.removeItem(savedGameKey);
  } catch {
    return;
  }
  if (!game?.round?.length || (!game.round[game.current] && game.current !== game.round.length)) return;
  difficulty = game.difficulty === "Hard" ? "Hard" : "Easy";
  document.querySelector('input[name="difficulty"][value="' + difficulty + '"]').checked = true;
  round = game.round;
  current = game.current;
  score = game.score;
  timed.checked = Boolean(game.timed);
  setSound(game.soundOn);
  if (current === round.length) finishGame(game);
  else showQuestion(game);
});
