const examples = [
  {
    en: "Everyone in my class uses these headphones, so they must be the best.",
    zh: "我们班人人都用这款耳机，所以它肯定是最好的。"
  },
  {
    en: "Either you support longer library hours or you don’t care about students.",
    zh: "你要么支持图书馆延长开放时间，要么就是不关心学生。"
  },
  {
    en: "We won right after I changed my shoes. The new shoes must have caused the win.",
    zh: "我换了双鞋之后，我们就赢了。肯定是新鞋让我们赢的。"
  }
];

const rules = [
  {
    name: "Ad hominem",
    patterns: [
      /\b(?:idiot|moron|fool|loser|hypocrite|liar|stupid|dumb|clueless|ignorant|incompetent|pathetic)\b/i,
      /\b(?:ignore|don't listen to|why listen to|don't trust) (?:him|her|them|that guy|\w+'s (?:plan|idea|proposal|argument))\b/i,
      /蠢货|笨蛋|傻子|傻瓜|白痴|骗子|废物|伪君子|没脑子|别听[他她]|别听.{1,5}?的|[他她你]懂什么/
    ],
    en: "An insult or dismissal may be taking the place of a response to the person’s claim.",
    zh: "说话人可能在贬低对方，借此避开对方提出的论点。"
  },
  {
    name: "Straw man",
    patterns: [
      /\bso,? (?:what )?(?:you|they|he|she)(?:'re|'s| are| is)? (?:really )?(?:saying|want|wants|think|thinks|mean|means)\b/i,
      /\b(?:want|wants|trying) to (?:ban|abolish|eliminate|get rid of) (?:all|every|the entire)\b/i,
      /\b(?:suggested|proposed|wants? one|asked us to)\b.{1,95}?\b(?:ban|banning|for good|never again|everywhere)\b/i,
      /(?:提议|建议|每周|要求).{1,40}?(?:禁止|永远不|一律不|彻底取消)/,
      /照你这么说|按你的逻辑|你的意思是|也就是说你|所以你(?:是想|想|认为|要)|你就是想|那你是要/
    ],
    en: "Compare this restatement with the original claim. Does it turn a modest proposal into an extreme one?",
    zh: "把这段转述与原话对照一下。它有没有把温和的提议夸大成极端的主张？"
  },
  {
    name: "Slippery slope",
    patterns: [
      /\b(?:next thing you know|before (?:we|you) know it|where (?:will|does) it (?:end|stop)|inevitably lead|open the floodgates|slippery slope)\b/i,
      /\b(?:if we|once we|if you|first|let one|allow one)\b.{1,145}?\b(?:soon|eventually|then .{1,55}?then|end up|inevitably|next)\b/i,
      /迟早会|一发不可收拾|一旦.{1,40}?(?:最终|接着|迟早|早晚|到时候)|(?:如果|要是|今天|只要).{1,55}?(?:最后|明天|很快就|到时候|最终)/
    ],
    en: "A first step may be treated as the start of an inevitable chain. What makes each later step likely?",
    zh: "说话人可能把一连串后果说成必然发生。每一步都有证据支持吗？"
  },
  {
    name: "False dilemma",
    patterns: [
      /\beither\b.{1,120}?\bor\b|\b(?:(?:only|have|has) two (?:choices|options|possibilities|ways)|no other (?:choice|option)|with us or (?:you're )?against us)\b/i,
      /要么.{1,60}?要么|不是.{1,35}?就是|非.{1,20}?即|只有两种(?:选择|办法|可能|选项)|别无选择|二选一/
    ],
    en: "The wording narrows the choices. Is there a reasonable alternative or middle ground?",
    zh: "这段话可能限制了可选的范围。还有其他合理的选择或折中方案吗？"
  },
  {
    name: "Appeal to authority",
    patterns: [
      /\b(?:experts?|scientists?|professors?|doctors?|celebrit(?:y|ies)|actors?|athletes?|players?|chefs?|influencers?|authorities|(?:famous|award-winning) \w+)\b.{0,40}?\b(?:says?|said|agrees?|recommends?|endorses?|claims?|believes?|told me)\b/i,
      /\b(?:according to (?:a |the )?(?:expert|professor|doctor|dr\.|famous|celebrity)|because .{1,28}? (?:is |'s )?(?:an expert|famous))\b/i,
      /(?:专家|教授|博士|医生|明星|名人|权威|科学家|网红|演员|冠军).{0,12}?(?:说|推荐|认为|代言|都同意|表示|断言)/
    ],
    en: "The argument may rely on someone’s reputation. Check their expertise on this topic and the evidence they give.",
    zh: "这段话可能凭某人的名望来支持结论。看看对方是否精通这个领域，又提供了哪些证据。"
  },
  {
    name: "Hasty generalization",
    patterns: [
      /\b(?:(?:met|saw|tried|asked|know|just|only|found|had|this) one|two|three|a few|a couple of|[123])\b.{1,110}?\b(?:all|every|everyone|always|never|the whole|they're all)\b/i,
      /\b(?:all|every)\b.{1,65}?\bbecause i (?:met|saw|tried|know|knew)\b/i,
      /(?:一个|一次|两个|两次|几个|几次|三次|三个|[123][次个]).{1,48}?(?:所有|全都|全是|每个|每次|从来|都这样|都一样|都是)/
    ],
    en: "The conclusion may rest on too few examples. Do they represent the whole group?",
    zh: "说话人可能根据少数经历就得出了普遍结论。这些例子能代表整个群体吗？"
  },
  {
    name: "Circular reasoning",
    patterns: [
      /\b(true|right|wrong|good|bad|fair|correct|legal|necessary|reliable|valid|best|trustworthy|works|real|exists)\b.{0,20}?\bbecause\b.{1,50}?\b\1\b/i,
      /\b(?:necessary|essential)\b.{0,15}?\bbecause\b.{1,40}?\bcan't do without\b/i,
      /必要.{0,10}?因为.{0,20}?离不开/,
      /\b(?:because (?:it|i|he|she) says? so|because it just is|proves itself|by its own definition)\b/i,
      /(正确|公平|可靠|真实|必要|合理|有效|合法|是真的|是对的|存在).{0,15}?因为.{0,30}?\1|因为它就是|自己证明自己/
    ],
    en: "The reason may repeat the conclusion. Look for independent evidence that would persuade someone who doubts it.",
    zh: "理由可能只是换个说法重复结论。有没有独立的证据能说服持怀疑态度的人？"
  },
  {
    name: "Red herring",
    patterns: [
      /\b(?:what about|never mind that|forget about that|that's beside the point|let's (?:instead )?talk about|the real (?:issue|question|problem) is|why aren't we talking about)\b/i,
      /\b(?:you asked|you're asking|you want to know)\b.{1,110}?\b(?:let me tell you about|can we talk about|but have you seen|i'd really like to)\b/i,
      /你问.{1,36}?(?:先给你讲讲|能不能先聊聊|我更想|你看见)/,
      /先别(?:管|提|说|谈)|撇开.{0,12}?不谈|还是(?:来)?谈谈|不如聊聊|真正的(?:问题|重点)是|那又怎样|那.{1,12}?怎么办呢/
    ],
    en: "A change of subject may draw attention away from the original question. Was it answered?",
    zh: "转移话题可能让人忽略了原来的问题。最初的问题得到回答了吗？"
  },
  {
    name: "Post hoc",
    patterns: [
      /\b(?:after|ever since|right after|as soon as|the next day|then|this morning|last night)\b.{1,125}?\b(?:caused|made|must have|because of|so|brought on|must be why|therefore|thanks to|responsible for)\b/i,
      /\b(?:caused|because of)\b.{1,55}?\b(?:right after|happened after|came first)\b/i,
      /(?:之后|以后|自从|第二天|后来|刚一|上午|昨晚).{1,55}?(?:肯定是|一定是|准是|导致|造成|所以|因此|多亏|都是因为)/
    ],
    en: "The argument may infer a cause from the order of events. What else could explain the later event?",
    zh: "这段话可能仅凭时间先后就认定了因果关系。还有什么能解释后来发生的事？"
  },
  {
    name: "Bandwagon",
    patterns: [
      /\b(?:everyone|everybody|all my friends|most people|millions of people|so many people)\b.{0,38}?\b(?:is|are|does|do|uses?|buys?|has|have|knows?|believes?|thinks?|says?|agrees?|likes?|loves?|supports?|doing)\b/i,
      /\b(?:can't (?:all )?be wrong|the most popular|everyone else|all the rage|everyone's doing it)\b/i,
      /\b(?:(?:thousands|millions) of (?:shares|likes|views|downloads)|\w+ out of ten|[5-9] out of 10)\b/i,
      /转发.{1,6}?次|每十.{1,10}?就有|几百万.{0,4}?人/,
      /(?:大家|人人|所有人|每个人|大多数人|同学们|别人|全世界)(?:也|不)?都(?!会)|这么多人|最受欢迎|最流行|人气最高/
    ],
    en: "Popularity may be offered as proof. What evidence would remain if fewer people agreed?",
    zh: "这段话可能把受欢迎程度当成了证据。如果支持的人少一些，结论还有什么依据？"
  }
];

function findHints(value) {
  const original = value.replace(/\s+/g, " ").trim();
  const text = original.replace(/[’‘]/g, "'");
  const matches = [];
  for (const rule of rules) {
    for (const pattern of rule.patterns) {
      const match = pattern.exec(text);
      if (match) {
        const end = match.index + match[0].length;
        const before = original.slice(Math.max(0, match.index - 45), match.index);
        const after = original.slice(end, end + 65);
        const prefix = before.split(/[.!?。！？]/).pop().trimStart();
        const suffix = after.match(/^[^.!?。！？]*[.!?。！？]?/)[0];
        const phrase = prefix + original.slice(match.index, end) + suffix;
        matches.push({ rule, phrase, index: match.index });
        break;
      }
    }
  }
  return matches.sort((a, b) => a.index - b.index);
}

const checker = document.querySelector("#checker");
const input = document.querySelector("#argument-input");
const error = document.querySelector("#input-error");
const hints = document.querySelector("#hints");
const samples = document.querySelectorAll(".samples button");
let selectedExample = null;
let checked = false;

function resetHints() {
  checked = false;
  error.textContent = "";
  input.removeAttribute("aria-invalid");
  hints.replaceChildren();
}

function renderHints() {
  resetHints();
  checked = true;
  if (!input.value.trim()) {
    input.setAttribute("aria-invalid", "true");
    error.textContent = t("emptyArgument");
    return;
  }
  const matches = findHints(input.value);
  const heading = document.createElement("h2");
  heading.textContent = t(matches.length ? "possibleMatches" : "noMatch");
  hints.append(heading);
  if (!matches.length) {
    const tip = document.createElement("p");
    tip.textContent = t("noMatchTip");
    hints.append(tip);
  }
  for (const { rule, phrase } of matches) {
    const item = document.createElement("article");
    const title = document.createElement("h3");
    const cue = document.createElement("q");
    const reason = document.createElement("p");
    const link = document.createElement("a");
    title.textContent = fallacyName(rule.name);
    cue.textContent = phrase;
    reason.textContent = rule[language];
    link.href = "guide.html#" + guideId(rule.name);
    link.textContent = t("readGuide") + " →";
    link.setAttribute("aria-label", t("readGuide") + " · " + title.textContent);
    item.append(title, cue, reason, link);
    hints.append(item);
  }
}

function translateAnalyzer() {
  input.placeholder = t("inputPrompt");
  samples.forEach((button, i) => {
    button.querySelector("span").textContent = examples[i][language];
  });
  if (selectedExample) input.value = selectedExample[language];
  if (checked) renderHints();
}

samples.forEach((button, i) => {
  button.addEventListener("click", () => {
    resetHints();
    selectedExample = examples[i];
    input.value = selectedExample[language];
    input.focus();
  });
});
input.addEventListener("input", () => {
  selectedExample = null;
  resetHints();
});
checker.addEventListener("reset", () => {
  selectedExample = null;
  resetHints();
  input.focus();
});
checker.addEventListener("submit", event => {
  event.preventDefault();
  renderHints();
  if (error.textContent) input.focus();
  else if (hints.getBoundingClientRect().top > window.innerHeight - 160) {
    hints.scrollIntoView({ block: "start" });
  }
});
window.addEventListener("localechange", translateAnalyzer);
translateAnalyzer();
