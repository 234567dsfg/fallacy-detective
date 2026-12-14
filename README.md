# Fallacy Detective

[Play Fallacy Detective on GitHub Pages](https://234567dsfg.github.io/fallacy-detective/)

Fallacy Detective is a bilingual browser game for learning to spot logical fallacies in everyday arguments. Students can practice distinguishing similar fallacies, teachers can use the examples for class discussions, and anyone can check the reasoning behind a claim they’ve heard.

## Run locally

You can open `index.html` directly in a modern browser. For consistent scores, language preferences, and quiz progress across all three pages, use a local server. Browsers may handle storage differently for files opened directly.

If you already have the project, open a terminal in its root folder. Otherwise, clone it first.

```sh
git clone https://github.com/234567dsfg/fallacy-detective.git
cd fallacy-detective
```

With Python 3 installed, run this command from the project folder.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, you can use `py -3` in place of `python3`. Open [Fallacy Detective](http://127.0.0.1:8000/) and select **Start**. Press **Ctrl+C** in the terminal to stop the server. The site needs no package installation, build step, or API key.

## Features

- **Play** draws 10 distinct arguments from a bank of 30 and shuffles the four answers for each question. Pick an answer or press **A–D**. The game shows the correct answer, explains the reasoning, and updates your score. Each correct answer earns one point. Select **Next** or press **Enter** when it has focus to continue.
- **Easy and Hard** use the same question bank. Easy offers three clearly different alternatives. Hard includes fallacies that are easy to confuse with the correct answer.
- **Timed mode** works with either difficulty. Each question gets 20 seconds. The countdown bar turns red for the last five seconds and stops when you answer. A timeout earns zero points and still reveals the explanation. Leave the timer off to play at your own pace.
- **High scores** are saved separately for all four combinations of difficulty and timer setting. The start and end screens reflect high score changes from other tabs in the same browser. A new record triggers a message. **Reset high scores** asks for confirmation and clears all four records while keeping your review history.
- **Results review** shows your score, mode, and a performance message. For every missed question, compare your choice or timeout with the correct answer and explanation. **Fallacies to review** ranks recurring mistakes across completed games and links to the Guide. Timeouts don’t count toward that ranking.
- **Fallacy Guide** gives each fallacy a definition, an example, and a tip for spotting it. Use **Jump to** to find a specific entry.
- **Analyze** lets you type or paste an argument or choose one of three examples. Select **Check** to see matching passages, possible fallacies, short reasons, and Guide links. The browser checks English and Chinese keywords and patterns locally without AI or external analysis services. **Treat the results as rough hints.** A rule can miss context, and finding no match doesn’t prove the reasoning is sound.
- **English / 中文** switches the interface, questions, answers, explanations, Guide, and Analyze results between English and Simplified Chinese. Switching languages preserves your current question, answer order, score, and timer.
- **Mobile and keyboard support** includes a compact navigation bar, stacked answers on small screens, keyboard shortcuts, optional sound effects, and support for reduced motion.

### What the browser remembers

The game uses `localStorage` for high scores, confusion counts, and language preference. These stay in the current browser for the same site address. If storage is blocked, you can still play, but records and preferences may be temporary.

When you visit Guide or Analyze from a quiz in the same tab, `sessionStorage` lets you return to the round through **Play**. An active countdown keeps running while you’re away.

## Files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Start screen, quiz, results, help, and score reset dialogs. |
| [script.js](script.js) | Bilingual question bank, randomized rounds, timer, scoring, sound, and results review. |
| [guide.html](guide.html) | Guide layout, illustrated entries, and navigation targets. |
| [guide.js](guide.js) | Bilingual definitions, examples, spotting tips, and Guide navigation. |
| [analyze.html](analyze.html) | Argument input, example buttons, and space for analysis results. |
| [analyze.js](analyze.js) | Local matching rules, example arguments, reasons, and links to Guide entries. |
| [language.js](language.js) | Shared interface translations, fallacy names, language preference, and Guide link helpers. |
| [style.css](style.css) | Shared navy and gold theme, typography, responsive layouts, and animations. |
| [README.md](README.md) | Setup, features, and instructions for extending the quiz. |
| [.gitignore](.gitignore) | Excludes local editor settings, macOS metadata, and dependency folders from Git. |
| [.nojekyll](.nojekyll) | Tells GitHub Pages to serve the static files directly from the repository root. |

## Add a question

Open [script.js](script.js) and find `const questions = [` at the top. Paste a new object just after the opening bracket, keeping the trailing comma to separate it from the next question. This example adds a new argument about a bakery.

```js
{
  argument: {
    en: "I tried two cookies from the new bakery and both were dry. Everything they bake must be terrible.",
    zh: "我尝了新开那家面包店的两块饼干，两块都很干。他们家做的东西肯定都很难吃。"
  },
  answer: "Hasty generalization",
  easyDistractors: ["Ad hominem", "False dilemma", "Circular reasoning"],
  hardDistractors: ["Post hoc", "Bandwagon", "Slippery slope"],
  explanation: {
    en: "Two cookies are too small a sample to judge everything the bakery makes.",
    zh: "只尝了两块饼干，样本太小，无法据此评价这家店的所有食品。"
  }
},
```

1. Write a realistic argument in two to four sentences and a brief explanation in both languages. Keep the reasoning and correct answer consistent across translations.
2. Use the exact English names below for `answer`, `easyDistractors`, and `hardDistractors`. The interface translates these identifiers automatically.
3. Give each difficulty exactly three distinct wrong answers. Exclude the correct answer from both lists. Pick closer alternatives for Hard.
4. Save and reload **Play**. Open **How to play** to confirm the bank size increased. Try both difficulties and switch languages to check the wording. A round still draws only 10 questions, so the new one may take several rounds to appear.

### Supported fallacies

| English identifier | Simplified Chinese |
| --- | --- |
| Ad hominem | 人身攻击 |
| Appeal to authority | 诉诸权威 |
| Bandwagon | 从众谬误 |
| Circular reasoning | 循环论证 |
| False dilemma | 虚假两难 |
| Hasty generalization | 以偏概全 |
| Post hoc | 事后归因谬误 |
| Red herring | 红鲱鱼谬误 |
| Slippery slope | 滑坡谬误 |
| Straw man | 稻草人谬误 |

## Technologies

The site uses plain HTML, CSS, and JavaScript. CSS Grid, Flexbox, media queries, inline SVG, and Google Fonts provide the layout, illustrations, and typography. The site displays text in system fonts while the web fonts load. JavaScript uses the DOM for interaction, regular expressions for Analyze, the Web Storage API for browser data, and the Web Audio API for sound effects.

## Development

Fallacy Detective was built through iterative prompting with an AI coding assistant. The first version was a ten-question quiz. Later prompts expanded the question bank and added the Guide, difficulty settings, timer, responsive design, score tracking, results review, Simplified Chinese translations, and Analyze. The [commit history](https://github.com/234567dsfg/fallacy-detective/commits/main/) shows how the project evolved.
