const messages = {
  title: { en: "Fallacy Detective", zh: "谬误侦探" },
  first: { en: "Fallacy", zh: "谬误" },
  second: { en: "Detective", zh: "侦探" },
  navigation: { en: "Main", zh: "主导航" },
  play: { en: "Play", zh: "答题" },
  guide: { en: "Guide", zh: "指南" },
  analyze: { en: "Analyze", zh: "分析" },
  analyzePrefix: { en: "Analyze an", zh: "分析" },
  analyzeSubject: { en: "argument", zh: "论证" },
  hintNote: { en: "Keyword matches offer rough hints. They can’t tell you whether the reasoning is sound.", zh: "本工具只在浏览器中匹配关键词和句式。结果仅供参考，可能漏判或误判，不能作为定论。" },
  yourArgument: { en: "Your argument", zh: "你的论证" },
  inputPrompt: { en: "Type or paste an argument in English or Chinese…", zh: "在这里输入或粘贴一段中文或英文论证……" },
  check: { en: "Check", zh: "检查" },
  clear: { en: "Clear", zh: "清空" },
  tryExample: { en: "Try an example", zh: "试试这些例子" },
  emptyArgument: { en: "Enter an argument or choose an example first.", zh: "请先输入一段论证，或选择一个例子。" },
  possibleMatches: { en: "Possible fallacies", zh: "可能存在的谬误" },
  noMatch: { en: "No familiar patterns found", zh: "未找到匹配的句式" },
  noMatchTip: { en: "The wording didn’t trigger a rule. Check whether the reasons actually support the conclusion.", zh: "这段话没有触发匹配规则。请再想想，给出的理由真的能支持结论吗？" },
  readGuide: { en: "View in Guide", zh: "查看指南" },
  language: { en: "Language", zh: "语言" },
  help: { en: "How to play", zh: "玩法说明" },
  sound: { en: "Sound", zh: "音效" },
  mute: { en: "Mute sound", zh: "关闭音效" },
  enable: { en: "Enable sound", zh: "开启音效" },
  intro: { en: "Can you spot the logical fallacy hidden in each everyday argument?", zh: "你能找出这些日常说法里隐藏的逻辑谬误吗？" },
  difficulty: { en: "Difficulty", zh: "难度" },
  Easy: { en: "Easy", zh: "简单" },
  Hard: { en: "Hard", zh: "困难" },
  timed: { en: "Timed mode", zh: "计时模式" },
  limit: { en: "20s per question", zh: "每题 20 秒" },
  start: { en: "Start", zh: "开始答题" },
  count: { en: "{n} questions", zh: "共 {n} 题" },
  best: { en: "Best score", zh: "最高分" },
  reset: { en: "Reset high scores", zh: "重置最高分" },
  caseClosed: { en: "Case closed!", zh: "成功结案！" },
  final: { en: "Final score", zh: "最终得分" },
  record: { en: "New high score!", zh: "刷新最高分！" },
  replay: { en: "Play again", zh: "再玩一次" },
  change: { en: "Change difficulty", zh: "更改难度" },
  quiz: { en: "Quiz", zh: "答题" },
  timeLeft: { en: "Time remaining", zh: "剩余时间" },
  prompt: { en: "Which fallacy is this?", zh: "这段话犯了哪种逻辑谬误？" },
  next: { en: "Next", zh: "下一步" },
  results: { en: "Your results", zh: "本轮答题回顾" },
  review: { en: "Fallacies to review", zh: "易混淆的谬误" },
  resetTitle: { en: "Reset high scores?", zh: "要重置最高分吗？" },
  resetDescription: { en: "This clears the best scores for all four modes in this browser. Your review history stays intact.", zh: "这会清除本浏览器中四种模式的最高分。错题统计会保留。" },
  cancel: { en: "Cancel", zh: "取消" },
  confirmReset: { en: "Reset high scores", zh: "确认重置" },
  close: { en: "Close", zh: "关闭" },
  helpIntro: { en: "A logical fallacy is a mistake in reasoning. Each round draws {size} random arguments from a set of {total}.", zh: "逻辑谬误是推理过程中出现的错误。每轮从 {total} 道题中随机抽取 {size} 道。" },
  helpLevel: { en: "Choose Easy for distinct choices or Hard for fallacies that are easy to mix up.", zh: "简单模式下，选项之间的区别较明显。困难模式下，选项中会出现容易混淆的谬误。" },
  helpChoose: { en: "Read the argument and pick one of the four fallacies.", zh: "读完题目，从四个选项中选出对应的谬误。" },
  helpPoints: { en: "Check the explanation. You earn one point for each correct answer.", zh: "每答对一题得一分。作答后可以查看解析。" },
  helpTimer: { en: "In Timed mode, you have 20 seconds per question. If time runs out, you earn no points but can still read the explanation.", zh: "开启计时模式后，每题限时 20 秒。超时不得分，仍可查看解析。" },
  helpNext: { en: "Select Next when you’re ready to continue.", zh: "准备好后，点击“下一步”继续。" },
  shortcutBefore: { en: "Use", zh: "按" },
  shortcutBetween: { en: "to answer and", zh: "作答，按" },
  shortcutAfter: { en: "to continue.", zh: "继续。" },
  enter: { en: "Enter", zh: "回车键" },
  guideTitle: { en: "Fallacy Guide", zh: "谬误指南" },
  jump: { en: "Jump to", zh: "跳转" },
  jumpLabel: { en: "Jump to a fallacy", zh: "跳转到指定谬误" },
  spot: { en: "Spot it", zh: "识别技巧" },
  back: { en: "Back to top", zh: "返回顶部" },
  tempScores: { en: "High scores are temporary while browser storage is unavailable.", zh: "浏览器存储不可用，最高分仅临时保留。" },
  cleared: { en: "High scores reset.", zh: "最高分已重置。" },
  tempCleared: { en: "Only scores on this page could be reset.", zh: "只能重置当前页面的分数。" },
  score: { en: "Score {score} / {size}", zh: "得分 {score} / {size}" },
  seconds: { en: "{n}s", zh: "{n} 秒" },
  progress: { en: "Question {n} of {size}", zh: "第 {n} 题，共 {size} 题" },
  timeout: { en: "Time’s up!", zh: "时间到！" },
  correct: { en: "Correct!", zh: "答对了！" },
  incorrect: { en: "Not quite.", zh: "答错了。" },
  verdict: { en: "{result} The correct answer is {answer}.", zh: "{result}正确答案是“{answer}”。" },
  oneMissed: { en: "1 question to revisit this round.", zh: "本轮有 1 道错题。" },
  missed: { en: "{n} questions to revisit this round.", zh: "本轮有 {n} 道错题。" },
  allRight: { en: "You got every question right this round.", zh: "本轮全部答对了！" },
  yourAnswer: { en: "Your answer", zh: "你的答案" },
  noAnswer: { en: "No answer — time ran out", zh: "超时未作答" },
  correctAnswer: { en: "Correct answer", zh: "正确答案" },
  question: { en: "Question {n}", zh: "第 {n} 题" },
  history: { en: "Ranked by wrong answers across all games. Select a fallacy to open its Guide entry.", zh: "按历次游戏中的答错次数排序。点击谬误名称，查看指南中的对应条目。" },
  emptyHistory: { en: "No mix-ups recorded yet. Timeouts don’t count toward this list.", zh: "还没有混淆记录。超时未作答的题目不计入此列表。" },
  tempHistory: { en: "Review history is temporary while browser storage is unavailable.", zh: "浏览器存储不可用，错题统计仅临时保留。" },
  separator: { en: ", ", zh: "、" },
  oneMiss: { en: "1 miss", zh: "答错 1 次" },
  misses: { en: "{n} misses", zh: "答错 {n} 次" },
  chosen: { en: "You chose {choices}", zh: "你曾误选 {choices}" },
  timedLevel: { en: "{level} · Timed", zh: "{level} · 计时" },
  level: { en: "{level} mode", zh: "{level}模式" },
  perfect: { en: "Perfect detective work! You caught every fallacy.", zh: "满分！每个谬误都没逃过你的眼睛。" },
  great: { en: "Sharp eye! You spotted most of the faulty arguments.", zh: "眼力真好！大多数推理错误都被你识破了。" },
  good: { en: "You’re picking up the clues. Try another round to catch the ones you missed.", zh: "你已经掌握了一些窍门。再来一轮，找出那些漏掉的谬误吧。" },
  practice: { en: "Keep practicing, detective. Try asking what evidence supports each claim.", zh: "侦探，继续练习吧！试着问问自己，每个说法都有哪些证据支持？" }
};

const chineseNames = {
  "Ad hominem": "人身攻击",
  "Appeal to authority": "诉诸权威",
  "Bandwagon": "从众谬误",
  "Circular reasoning": "循环论证",
  "False dilemma": "虚假两难",
  "Hasty generalization": "以偏概全",
  "Post hoc": "事后归因谬误",
  "Red herring": "红鲱鱼谬误",
  "Slippery slope": "滑坡谬误",
  "Straw man": "稻草人谬误"
};

const languageKey = "fallacy-detective:language";
const languageButtons = document.querySelectorAll("[data-lang]");
let language = "en";

function t(key, values = {}) {
  return messages[key][language].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

function fallacyName(name) {
  return language === "zh" ? chineseNames[name] : name;
}

function guideId(name) {
  return name.toLowerCase().replaceAll(" ", "-");
}

function textElement(tag, text, className = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function guideLink(name, label = fallacyName(name)) {
  const link = textElement("a", label);
  link.href = "guide.html#" + guideId(name);
  return link;
}

function applyLanguage(value) {
  language = value === "zh" ? "zh" : "en";
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-text]").forEach(element => {
    element.textContent = t(element.dataset.text);
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.label));
  });
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  const page = document.querySelector("main")?.dataset?.title;
  document.title = page ? t(page) + " | " + t("title") : t("title");
  window.dispatchEvent(new Event("localechange"));
}

function savedLanguage() {
  try {
    return localStorage.getItem(languageKey) === "zh" ? "zh" : "en";
  } catch {
    return language;
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    if (language === button.dataset.lang) return;
    applyLanguage(button.dataset.lang);
    if (button.offsetWidth === 0) {
      document.querySelector('[data-lang][aria-pressed="false"]').focus();
    }
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // Keep the selection on this page when browser storage is blocked.
    }
  });
}

window.addEventListener("pageshow", event => {
  if (!event.persisted) return;
  const saved = savedLanguage();
  if (saved !== language) applyLanguage(saved);
});
window.addEventListener("storage", event => {
  if (event.key === languageKey || event.key === null) applyLanguage(event.newValue);
});
applyLanguage(savedLanguage());
