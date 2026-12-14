const guideEntries = [
  {
    name: "Ad hominem",
    definition: { en: "Someone dismisses a claim by attacking an unrelated personal trait of the speaker.", zh: "不回应对方的论点，却攻击对方的性格、身份或与论点无关的个人经历，借此否定其观点。" },
    example: { en: "“Ignore Ben’s plan to cut food waste. He still lives with his parents.”", zh: "“别听本杰明的，他那套减少食物浪费的办法肯定不行。他到现在还跟爸妈住呢。”" },
    tip: { en: "Would the objection still stand if someone else made the same point?", zh: "如果换个人提出同样的观点，这条反对理由还成立吗？" }
  },
  {
    name: "Appeal to authority",
    definition: { en: "A person’s fame or rank is used as proof of a claim outside their area of expertise.", zh: "把某人的名气或地位当作某个说法成立的证据，即使那件事超出了此人的专业领域。" },
    example: { en: "“A famous actor says this bridge is safe. That settles it for me.”", zh: "“有位著名演员说这座桥很安全，那肯定就没问题。”" },
    tip: { en: "What expertise and evidence does this person bring to this question?", zh: "这个人在相关领域有专业知识吗？说法有证据支持吗？" }
  },
  {
    name: "Bandwagon",
    definition: { en: "An idea is treated as true or a choice as right just because it’s popular.", zh: "也叫诉诸大众。仅凭相信某种说法或采取某种做法的人多，就断定它是正确的。" },
    example: { en: "“That rumor has thousands of shares. It has to be true.”", zh: "“这条消息都被转发几千次了，怎么可能是假的？”" },
    tip: { en: "Set the popularity aside. What evidence is left?", zh: "先不考虑有多少人相信这个说法，还剩下哪些证据？" }
  },
  {
    name: "Circular reasoning",
    definition: { en: "An argument assumes the very claim it sets out to prove. Sometimes the reason just repeats the claim in different words.", zh: "论证把有待证明的结论当成了前提。有时，给出的理由只是换个说法重复结论。" },
    example: { en: "“This rule is necessary because it’s a rule we can’t do without.”", zh: "“这条规定很有必要，因为我们离不开这条规定。”" },
    tip: { en: "Put the reason in your own words. Does it just repeat the conclusion?", zh: "把理由用自己的话再说一遍，看看它是否只是在重复结论。" }
  },
  {
    name: "False dilemma",
    definition: { en: "An argument limits you to two choices even though other options exist.", zh: "明明还有其他可能，却说只有两种选择。" },
    example: { en: "“Either we spend a fortune on the wedding or we don’t celebrate at all.”", zh: "“要么花一大笔钱办婚礼，要么就干脆别庆祝了。”" },
    tip: { en: "Try naming a third option, like a small celebration at home.", zh: "试着找出第三种选择，比如在家办个小型聚会。" }
  },
  {
    name: "Hasty generalization",
    definition: { en: "A broad claim rests on too few examples or a sample that poorly represents the group.", zh: "也叫草率概括。根据数量太少或缺乏代表性的例子，就对整个群体下结论。" },
    example: { en: "“The train was late the first two times I took it. This line never runs on time.”", zh: "“我头两次坐这趟火车都晚点了。这趟车从来不准时。”" },
    tip: { en: "Compare the number and variety of cases with the size of the claim.", zh: "例子够多吗？它们能代表整个群体吗？" }
  },
  {
    name: "Post hoc",
    definition: { en: "Someone assumes that one event caused another just because it happened first.", zh: "仅仅因为一件事先发生，就认定它是后来那件事的原因。" },
    example: { en: "“I washed my car this morning and it rained this afternoon. Washing my car brought on the rain.”", zh: "“我上午洗了车，下午就下雨了。准是我洗车把雨招来了。”" },
    tip: { en: "Look for evidence of a cause beyond the order of events.", zh: "除了时间上的先后，还有什么证据能说明两件事之间存在因果关系？" }
  },
  {
    name: "Red herring",
    definition: { en: "A distracting change of subject leaves the original issue unanswered.", zh: "引入无关的话题来转移注意力，使原来的问题得不到回答。" },
    example: { en: "“You asked when the city will fix the potholes. Let me tell you about our wonderful summer concert series.”", zh: "“你问市里什么时候修路上的坑？我先给你讲讲今年夏天那几场精彩的音乐会吧。”" },
    tip: { en: "Repeat the original question. Did the speaker actually answer it?", zh: "把最初的问题再问一遍，对方刚才真的回答了吗？" }
  },
  {
    name: "Slippery slope",
    definition: { en: "Someone claims that a small first step will lead to an extreme outcome without explaining why each step in the chain is likely.", zh: "断言一件小事会引发连锁反应，最终导致极端后果，却没有说明每一步为什么会发生。" },
    example: { en: "“Let one dog into the café and soon everyone will bring a pet. Then we’ll lose all our customers and go broke.”", zh: "“今天让一只狗进咖啡馆，明天人人都会带宠物来，到时候顾客全跑光了，咱们也得破产。”" },
    tip: { en: "Check each link in the chain. Where could things turn out differently?", zh: "逐步检查推理链条，看看从哪一步开始，事情也可能朝别的方向发展。" }
  },
  {
    name: "Straw man",
    definition: { en: "Someone twists another person’s position into a version that’s easier to attack.", zh: "歪曲他人的观点，把它改成一个更容易攻击的说法，再加以反驳。" },
    example: { en: "“Jo wants one meatless lunch a week. Why should we let Jo ban meat from the cafeteria?”", zh: "“乔想让大家每周有一顿午餐不吃肉。我们凭什么让乔禁止食堂供应肉类？”" },
    tip: { en: "Compare the original proposal with the one being criticized. What changed?", zh: "把原来的提议和受到批评的说法对照一下，哪些地方被改动了？" }
  }
];

const jump = document.querySelector(".jump select");

const cards = guideEntries.map(entry => {
  const id = guideId(entry.name);
  const article = document.getElementById(id);
  const heading = article.querySelector("h2 span");
  const definition = textElement("p", "", "definition");
  const example = textElement("p", "", "example");
  const tip = textElement("p", "", "tip");
  article.append(definition, example, tip);
  const option = new Option("", id);
  jump.add(option);
  return { entry, heading, definition, example, tip, option };
});

function renderGuide() {
  for (const { entry, heading, definition, example, tip, option } of cards) {
    const name = fallacyName(entry.name);
    heading.textContent = name;
    option.textContent = name;
    definition.textContent = entry.definition[language];
    example.textContent = entry.example[language];
    tip.replaceChildren(textElement("strong", t("spot")), " " + entry.tip[language]);
  }
}

jump.addEventListener("change", () => {
  if (!jump.value) return;
  const entry = document.getElementById(jump.value);
  entry.focus({ preventScroll: true });
  entry.scrollIntoView();
  jump.selectedIndex = 0;
});

window.addEventListener("localechange", renderGuide);
renderGuide();
