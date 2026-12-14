const questions = [
  {
    argument: {
      en: "Nina says the new bus lane would cut our commute by ten minutes. Why listen to her about traffic? She can’t even keep a houseplant alive.",
      zh: "妮娜说，新增的公交专用道能让我们上班少花十分钟。她连一盆绿植都养不活，凭什么听她分析交通问题？"
    },
    answer: "Ad hominem",
    easyDistractors: ["Post hoc", "Slippery slope", "Bandwagon"],
    hardDistractors: ["Red herring", "Straw man", "Appeal to authority"],
    explanation: {
      en: "The speaker dismisses Nina’s estimate by mocking her gardening skills. Her gardening skills have no bearing on commute times.",
      zh: "说话人拿妮娜养不活绿植这件事来否定她的判断。她会不会养花，跟公交专用道能否节省时间毫无关系。"
    }
  },
  {
    argument: {
      en: "Sam suggested keeping our phones in our bags during dinner. How am I supposed to stay in touch with my family if he wants me to give up my phone for good?",
      zh: "萨姆建议吃晚饭时把手机放在包里。他要我以后都别用手机，那我还怎么跟家人联系？"
    },
    answer: "Straw man",
    easyDistractors: ["Post hoc", "Bandwagon", "Circular reasoning"],
    hardDistractors: ["Red herring", "False dilemma", "Slippery slope"],
    explanation: {
      en: "The speaker turns a request about dinner into a permanent ban on phones. That exaggerated version is easier to argue against.",
      zh: "萨姆只建议吃饭时收起手机。说话人把它夸大成永远不许用手机，再去反驳这个更容易攻击的主张。"
    }
  },
  {
    argument: {
      en: "If we let one neighbor borrow our grill, pretty soon the whole block will be borrowing our stuff. Before we know it, there’ll be nothing left in our garage.",
      zh: "今天要是把烤炉借给一个邻居，过不了几天，整条街的人都会来借东西。到时候，咱们车库里的东西就要被借光了。"
    },
    answer: "Slippery slope",
    easyDistractors: ["Ad hominem", "Bandwagon", "Appeal to authority"],
    hardDistractors: ["Post hoc", "Hasty generalization", "False dilemma"],
    explanation: {
      en: "The speaker assumes that one small favor will lead to a series of increasingly extreme consequences without showing why each step would follow.",
      zh: "说话人认定帮一次小忙就会引发一连串越来越严重的后果，却没说明每一步为什么必然发生。"
    }
  },
  {
    argument: {
      en: "Either you help me move this Saturday or you don’t care about our friendship. So which is it?",
      zh: "这个星期六，你要么来帮我搬家，要么就是根本不在乎咱俩的交情。你选哪个？"
    },
    answer: "False dilemma",
    easyDistractors: ["Post hoc", "Bandwagon", "Appeal to authority"],
    hardDistractors: ["Straw man", "Slippery slope", "Ad hominem"],
    explanation: {
      en: "The speaker leaves out other possibilities. A friend could care deeply and still have to work on Saturday.",
      zh: "说话人忽略了其他可能。朋友也许很珍惜这段友谊，只是周六还得上班。"
    }
  },
  {
    argument: {
      en: "My favorite tennis player says this app is the fastest way to learn Spanish. She’s won six major titles, so I trust her judgment on this.",
      zh: "我最喜欢的网球选手说，用这款应用学西班牙语最快。她拿过六次大满贯冠军，这事我听她的。"
    },
    answer: "Appeal to authority",
    easyDistractors: ["Post hoc", "Slippery slope", "False dilemma"],
    hardDistractors: ["Bandwagon", "Ad hominem", "Circular reasoning"],
    explanation: {
      en: "The speaker relies on the player’s sporting achievements as proof of the app’s effectiveness. Winning tennis titles gives her no special expertise in language learning.",
      zh: "说话人把运动员的网球成绩当成了这款应用有效的证据。赢得网球冠军并不能证明她精通语言学习方法。"
    }
  },
  {
    argument: {
      en: "I asked two people at the gym whether they wanted the old lockers back. Both said yes, so every member must want them back.",
      zh: "我问了健身房里的两个人，想不想换回原来的储物柜。他俩都说想，看来所有会员都想换回去。"
    },
    answer: "Hasty generalization",
    easyDistractors: ["Ad hominem", "False dilemma", "Straw man"],
    hardDistractors: ["Post hoc", "Bandwagon", "Slippery slope"],
    explanation: {
      en: "Two people are too small a sample to support a conclusion about every gym member’s opinion.",
      zh: "只问两个人，样本太小，无法据此判断健身房全体会员的意见。"
    }
  },
  {
    argument: {
      en: "You can trust the restaurant reviews on this blog. How do I know? Because the restaurant reviews here are trustworthy.",
      zh: "这个博客上的餐厅点评，你尽管信。你问我怎么知道的？因为这位博主写的餐厅点评都很可靠。"
    },
    answer: "Circular reasoning",
    easyDistractors: ["Slippery slope", "Post hoc", "Straw man"],
    hardDistractors: ["Appeal to authority", "Red herring", "Hasty generalization"],
    explanation: {
      en: "Calling the reviews reliable just repeats the claim that they can be trusted. The speaker gives no independent reason to believe it.",
      zh: "说点评“很可靠”，只是换个说法重复“可以相信”。说话人没有给出独立的理由。"
    }
  },
  {
    argument: {
      en: "You’re asking why I spent our grocery money on concert tickets. But have you seen what our landlord is charging us for parking now? It’s outrageous.",
      zh: "你问我为什么拿买菜的钱去买演唱会门票？你看见房东现在收咱们多少停车费了吗？简直太离谱了。"
    },
    answer: "Red herring",
    easyDistractors: ["Post hoc", "Slippery slope", "Bandwagon"],
    hardDistractors: ["Straw man", "Ad hominem", "False dilemma"],
    explanation: {
      en: "The complaint about parking fees distracts from the original question of why the speaker spent the grocery money on tickets.",
      zh: "抱怨停车费把话题岔开了，仍然没有解释为什么要拿买菜的钱买门票。"
    }
  },
  {
    argument: {
      en: "I wore my green socks to the game last night, and we finally broke our losing streak. Those socks must be why we won.",
      zh: "昨晚比赛我穿了那双绿袜子，咱们队总算结束了连败。肯定是那双袜子让我们赢了。"
    },
    answer: "Post hoc",
    easyDistractors: ["Ad hominem", "Straw man", "Bandwagon"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Circular reasoning"],
    explanation: {
      en: "The speaker assumes the socks caused the win just because putting them on came first. The order of events alone cannot establish cause and effect.",
      zh: "说话人仅凭先穿袜子、后赢球，就断定袜子带来了胜利。事情发生的先后顺序本身无法证明因果关系。"
    }
  },
  {
    argument: {
      en: "Everyone in my building has switched to the same internet provider. With that many people signing up, it has to be the fastest one in town.",
      zh: "我们这栋楼的人都换成了同一家宽带运营商。这么多人办它家的宽带，它的网速肯定是全市最快的。"
    },
    answer: "Bandwagon",
    easyDistractors: ["Straw man", "Slippery slope", "False dilemma"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Circular reasoning"],
    explanation: {
      en: "The speaker treats popularity as proof of speed. Those neighbors might have signed up because of a discount or a lack of other options.",
      zh: "说话人把用户多当成了网速快的证据。邻居们也可能是冲着优惠办的，或者根本没有别的选择。"
    }
  },
  {
    argument: {
      en: "Luis says the total on the class trip budget is off by $80. This is the guy who wore his shirt inside out on picture day. I’m not wasting time checking his math.",
      zh: "路易斯说班级出游预算的总数差了八十美元。拍集体照那天，他连衬衫都穿反了。我才不浪费时间去核对他的计算呢。"
    },
    answer: "Ad hominem",
    easyDistractors: ["Bandwagon", "False dilemma", "Circular reasoning"],
    hardDistractors: ["Red herring", "Hasty generalization", "Straw man"],
    explanation: {
      en: "The speaker uses an embarrassing story about Luis to dismiss his calculation. Adding up the expenses would settle the question.",
      zh: "说话人用路易斯出过的糗来否定他的计算。把各项开支重新加一遍就能知道总数对不对。"
    }
  },
  {
    argument: {
      en: "Priya says a different box size would cut our shipping costs. She has terrible taste in music, so I’m ignoring her estimate.",
      zh: "普里娅说换个尺寸的纸箱能省运费。她听歌的品味那么差，我才不信她算出来的数。"
    },
    answer: "Ad hominem",
    easyDistractors: ["False dilemma", "Post hoc", "Slippery slope"],
    hardDistractors: ["Red herring", "Appeal to authority", "Hasty generalization"],
    explanation: {
      en: "The speaker dismisses Priya’s estimate because of her music taste. Comparing shipping rates for the two box sizes would test her claim.",
      zh: "说话人因为不喜欢普里娅的音乐品味就否定了她的估算。比较两种尺寸纸箱的运费，才能验证她的说法。"
    }
  },
  {
    argument: {
      en: "The library wants one quiet room for people who need to study. I oppose the plan. The staff want absolute silence everywhere. Where would we hold story time?",
      zh: "图书馆想给需要学习的人留一间安静的自习室。我反对，馆员这是要让整个图书馆都鸦雀无声。那我们上哪儿给孩子们讲故事去？"
    },
    answer: "Straw man",
    easyDistractors: ["Appeal to authority", "Circular reasoning", "Bandwagon"],
    hardDistractors: ["Red herring", "Slippery slope", "False dilemma"],
    explanation: {
      en: "The speaker turns a proposal for one quiet room into a demand for silence throughout the library. Story time could continue in another room.",
      zh: "说话人把设置一间安静自习室的提议歪曲成了全馆禁声的要求。讲故事的活动完全可以在别的房间举行。"
    }
  },
  {
    argument: {
      en: "Our editor asked us to label photos created with AI. I oppose her plan to ban all digital tools from the school paper. How would we even lay out the pages?",
      zh: "校报编辑让我们给人工智能生成的照片加上标注。我反对她禁止使用一切数字工具的提议。那样我们连版都没法排了。"
    },
    answer: "Straw man",
    easyDistractors: ["Circular reasoning", "Hasty generalization", "Post hoc"],
    hardDistractors: ["Red herring", "Ad hominem", "Slippery slope"],
    explanation: {
      en: "The editor asked for labels. The speaker argues against a sweeping ban the editor never proposed.",
      zh: "编辑只要求给照片加上标注。说话人反驳的却是编辑从未提过的全面禁令。"
    }
  },
  {
    argument: {
      en: "If we let the team skip one Monday meeting, soon people will start skipping client calls. Then we’ll lose every account and have to close the company.",
      zh: "这次要是允许团队不开周一例会，很快就会有人连客户电话会议都不参加。接下来我们会失去所有客户，最后公司只能关门。"
    },
    answer: "Slippery slope",
    easyDistractors: ["Bandwagon", "Red herring", "Circular reasoning"],
    hardDistractors: ["False dilemma", "Hasty generalization", "Post hoc"],
    explanation: {
      en: "The speaker predicts a chain of increasingly serious consequences without explaining why canceling one internal meeting would make people neglect clients.",
      zh: "说话人预言了接连不断的严重后果，却没解释少开一次内部例会为什么就会让员工怠慢客户。"
    }
  },
  {
    argument: {
      en: "If we let Maya stay up late for the meteor shower, she’ll want a later bedtime every night. Then she’ll sleep through school and end up repeating the year.",
      zh: "今晚要是让玛雅熬夜看流星雨，她以后每天都会要求晚睡。接着她就会在课堂上睡觉，最后还得留级。"
    },
    answer: "Slippery slope",
    easyDistractors: ["Appeal to authority", "Ad hominem", "Circular reasoning"],
    hardDistractors: ["Hasty generalization", "False dilemma", "Post hoc"],
    explanation: {
      en: "The speaker treats a series of uncertain steps as inevitable. A special occasion could easily stay a one-time exception.",
      zh: "说话人把一连串不确定的推测当成了必然结果。偶尔为看流星雨晚睡一晚，并不意味着以后每天都要熬夜。"
    }
  },
  {
    argument: {
      en: "We have only two choices for the old train station. We can tear it down now or leave it empty forever.",
      zh: "这座老火车站只有两种处理办法。要么现在就拆掉，要么就让它永远空着。"
    },
    answer: "False dilemma",
    easyDistractors: ["Bandwagon", "Appeal to authority", "Post hoc"],
    hardDistractors: ["Slippery slope", "Straw man", "Circular reasoning"],
    explanation: {
      en: "The speaker rules out other possibilities without considering them. The town could renovate the station or find a new use for it.",
      zh: "说话人没考虑其他可行的方案。镇上还可以翻修车站，或者把它改作他用。"
    }
  },
  {
    argument: {
      en: "The salesperson said I could either buy the premium camera or settle for blurry vacation photos. I guess I’ll have to pay for the upgrade.",
      zh: "销售员说，我要么买这台高端相机，要么就只能接受旅行照片全都模糊不清。看来我只好加钱升级了。"
    },
    answer: "False dilemma",
    easyDistractors: ["Ad hominem", "Post hoc", "Red herring"],
    hardDistractors: ["Straw man", "Slippery slope", "Hasty generalization"],
    explanation: {
      en: "The sales pitch ignores cameras at other prices that could also take sharp photos.",
      zh: "这番推销忽略了其他价位的相机也能拍出清晰照片的可能。"
    }
  },
  {
    argument: {
      en: "That award-winning chef says the bright streak in our night sky photo is a comet. With three cooking shows and all those awards, she must know what she’s talking about.",
      zh: "那位得过奖的名厨说，我们拍的夜空照片里那道亮光是彗星。她主持过三档美食节目，还拿过那么多奖，肯定懂这个。"
    },
    answer: "Appeal to authority",
    easyDistractors: ["Straw man", "Slippery slope", "Post hoc"],
    hardDistractors: ["Bandwagon", "Hasty generalization", "Ad hominem"],
    explanation: {
      en: "The speaker relies on the chef’s culinary reputation to identify an object in the sky. Her cooking awards give no reason to trust her judgment about astronomy.",
      zh: "说话人依靠厨师在烹饪界的声望来辨认天体。厨艺奖项无法证明她具备天文学方面的专业知识。"
    }
  },
  {
    argument: {
      en: "A famous architect says listening to piano music helps you memorize vocabulary twice as fast. He designed our entire campus, so I’ll take his word for it.",
      zh: "一位著名建筑师说，听钢琴曲能让背单词的速度翻倍。我们整个校园都是他设计的，我相信他说的。"
    },
    answer: "Appeal to authority",
    easyDistractors: ["False dilemma", "Straw man", "Red herring"],
    hardDistractors: ["Bandwagon", "Circular reasoning", "Hasty generalization"],
    explanation: {
      en: "The architect’s accomplishments concern building design. The claim about memory needs evidence from people studying how we learn.",
      zh: "这位建筑师的专长是建筑设计。关于记忆效率的说法需要学习与记忆方面的研究证据。"
    }
  },
  {
    argument: {
      en: "The first three strawberries I picked from our garden were sour. We might as well skip the harvest because the whole crop is going to taste awful.",
      zh: "我从自家园子里摘的头三颗草莓都很酸。这一季的草莓肯定都很难吃，干脆别摘了。"
    },
    answer: "Hasty generalization",
    easyDistractors: ["Appeal to authority", "Red herring", "Circular reasoning"],
    hardDistractors: ["Post hoc", "Slippery slope", "False dilemma"],
    explanation: {
      en: "The speaker judges an entire crop from three early berries. Fruit picked later or from different plants might be sweeter.",
      zh: "说话人只尝了最早摘下的三颗草莓，就断定整季收成都不好吃。晚些时候摘的草莓或其他植株上的果实可能更甜。"
    }
  },
  {
    argument: {
      en: "I read the first two reviews under that laptop ad, and both buyers said the hinges broke. Clearly every laptop in this model line has faulty hinges.",
      zh: "我看了那条笔记本电脑广告下面的前两条评价，两位买家都说屏幕转轴坏了。看来这个系列的每台电脑都有转轴故障。"
    },
    answer: "Hasty generalization",
    easyDistractors: ["Straw man", "Ad hominem", "Circular reasoning"],
    hardDistractors: ["Post hoc", "Bandwagon", "Appeal to authority"],
    explanation: {
      en: "Two customer reports can flag a possible problem, but they cannot establish how common it is across the entire model line.",
      zh: "两位买家的经历可以提示潜在问题，却不足以说明整个系列的故障有多普遍。"
    }
  },
  {
    argument: {
      en: "Our office has a promotion system that’s completely fair. You can tell because everyone who gets promoted is chosen fairly.",
      zh: "我们公司的晋升制度绝对公平。你看，每个升职的人都是经过公平选拔才上去的。"
    },
    answer: "Circular reasoning",
    easyDistractors: ["Ad hominem", "Post hoc", "False dilemma"],
    hardDistractors: ["Red herring", "Appeal to authority", "Hasty generalization"],
    explanation: {
      en: "Saying that people are chosen fairly restates the claim about the system. The speaker offers no evidence about how candidates are evaluated.",
      zh: "声称选拔过程公平，只是重复了晋升制度公平这个结论。说话人没有提供任何有关候选人评估方式的证据。"
    }
  },
  {
    argument: {
      en: "The ad says this backpack is the most durable one on the market. How do we know? Because no other backpack is as durable.",
      zh: "广告说这款背包是市面上最耐用的。凭什么这么说？因为市面上没有别的背包比它更耐用。"
    },
    answer: "Circular reasoning",
    easyDistractors: ["Straw man", "Slippery slope", "Post hoc"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Bandwagon"],
    explanation: {
      en: "The ad repeats its claim about durability. Comparing how the bags performed in the same wear test would give shoppers independent evidence.",
      zh: "这条广告只是在重复背包最耐用的说法。比较几款背包在同一项磨损测试中的表现，才能提供独立证据。"
    }
  },
  {
    argument: {
      en: "You asked whether the new playground will have wheelchair access. What I’d really like to highlight is the beautiful mural our local artists are painting there.",
      zh: "你问新游乐场会不会有轮椅通道。我更想跟大家介绍一下本地艺术家正在那里创作的漂亮壁画。"
    },
    answer: "Red herring",
    easyDistractors: ["Bandwagon", "Hasty generalization", "Post hoc"],
    hardDistractors: ["Straw man", "Ad hominem", "Appeal to authority"],
    explanation: {
      en: "The mural draws attention away from the question of whether children who use wheelchairs can enter the playground.",
      zh: "谈论壁画转移了大家的注意力，仍然没有回答坐轮椅的孩子能否进入游乐场。"
    }
  },
  {
    argument: {
      en: "You want to know why I left three measurements out of my lab report. Can we talk about how much time I spent making those charts look good?",
      zh: "你问我为什么在实验报告里漏掉了三次测量的数据。能不能先聊聊我为了把那些图表做得好看花了多少时间？"
    },
    answer: "Red herring",
    easyDistractors: ["Slippery slope", "Bandwagon", "False dilemma"],
    hardDistractors: ["Straw man", "Ad hominem", "Circular reasoning"],
    explanation: {
      en: "The speaker shifts attention to the work that went into the charts, leaving the missing measurements unexplained.",
      zh: "说话人把话题转到制作图表花了多少功夫，避开了数据缺失的原因。"
    }
  },
  {
    argument: {
      en: "We put up a plastic owl in the orchard on Friday. On Saturday we saw fewer birds. The timing alone proves the owl scared them away.",
      zh: "周五我们在果园里放了一只塑料猫头鹰。周六看到的鸟少了。光看这两件事的先后顺序，我就能断定是那只猫头鹰把鸟吓跑了。"
    },
    answer: "Post hoc",
    easyDistractors: ["Appeal to authority", "False dilemma", "Bandwagon"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Red herring"],
    explanation: {
      en: "The timing alone cannot tell us what caused the drop in bird visits. Weather or changes in food supply could also explain it.",
      zh: "仅凭时间先后，无法判断鸟变少的原因。天气变化或食物供应的变化也可能影响鸟的数量。"
    }
  },
  {
    argument: {
      en: "We changed the color of our online store’s checkout button on Monday. Sales went up on Tuesday, so the new color clearly did the trick.",
      zh: "周一我们给网店的结账按钮换了个颜色。周二销售额就涨了，显然是新颜色起了作用。"
    },
    answer: "Post hoc",
    easyDistractors: ["Ad hominem", "Straw man", "False dilemma"],
    hardDistractors: ["Hasty generalization", "Slippery slope", "Bandwagon"],
    explanation: {
      en: "The speaker credits the color change solely because it happened first. A rise in visitors that day could also account for the extra sales.",
      zh: "说话人仅凭换颜色发生在前，就把销售额上涨归功于它。当天访客增多也可能带来更多销售。"
    }
  },
  {
    argument: {
      en: "Almost everyone in my history class picked 1912 on the practice quiz. That many people can’t be wrong, so I’m changing my answer to 1912 too.",
      zh: "历史课的练习测验里，几乎全班同学都选了1912年。这么多人不可能都答错，我也把答案改成1912年吧。"
    },
    answer: "Bandwagon",
    easyDistractors: ["Slippery slope", "Post hoc", "Ad hominem"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Circular reasoning"],
    explanation: {
      en: "The student treats a popular answer as proof of a historical date. The whole class could share the same mistaken recollection.",
      zh: "这名学生把多数人的选择当成了历史事件发生年份的证据。全班同学也可能都记错了。"
    }
  },
  {
    argument: {
      en: "The billboard says nine out of ten drivers in town use this brand of motor oil. That settles it for me. It must protect engines better than any other brand.",
      zh: "广告牌上说，镇上每十位司机就有九位用这个牌子的机油。这我就放心了。它保护发动机的效果肯定比其他牌子都好。"
    },
    answer: "Bandwagon",
    easyDistractors: ["Red herring", "False dilemma", "Straw man"],
    hardDistractors: ["Appeal to authority", "Hasty generalization", "Post hoc"],
    explanation: {
      en: "The driver treats popularity as proof of better engine protection. A survey of which oil people use doesn’t measure engine wear.",
      zh: "这位司机凭机油的受欢迎程度判断它的性能。使用人数无法说明发动机的磨损程度。"
    }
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
const newRecord = document.querySelector("#new-record");
const scoreLabel = document.querySelector("#score");
const argumentText = document.querySelector("#argument");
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
const timeLimit = 20_000;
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

const confusionKey = "fallacy-detective:confusions";
const scoresKey = "fallacy-detective:best-scores";
const scoreNote = document.querySelector("#score-note");
let resetNotice = "";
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
  resetNotice = "";
  const level = document.querySelector('input[name="difficulty"]:checked').value;
  const best = getBestScore(scoreMode(level));
  document.querySelector("#start-best").textContent = best + " / " + roundSize;
  scoreNote.textContent = storageAvailable ? "" : t("tempScores");
}

function displayRecord(best, isRecord) {
  document.querySelector("#final-best").textContent = best + " / " + roundSize;
  newRecord.hidden = !isRecord;
}

function refreshRecord(wasRecord = !newRecord.hidden) {
  const best = getBestScore(scoreMode(difficulty));
  displayRecord(best, wasRecord && score === best && best > 0);
}

function recordScore() {
  const mode = scoreMode(difficulty);
  const previous = getBestScore(mode);
  const improved = score > previous;
  if (improved) {
    bestScores[mode] = score;
    if (storageAvailable) {
      try {
        localStorage.setItem(scoresKey, JSON.stringify(bestScores));
      } catch {
        storageAvailable = false;
      }
    }
  }
  displayRecord(Math.max(previous, score), improved);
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
  resetNotice = storageAvailable ? "cleared" : "tempCleared";
  scoreNote.textContent = t(resetNotice);
});

window.addEventListener("storage", event => {
  if (event.key === scoresKey || event.key === null) {
    if (!results.hidden) refreshRecord();
    else if (!cover.hidden) showStartBest();
  }
  if (!roundReview.hidden && (event.key === confusionKey || event.key === null)) {
    loadConfusions();
    showReviewList();
  }
});

function renderGameText() {
  document.querySelector("#count").textContent = t("count", { n: roundSize });
  document.querySelector("#help-intro").textContent = t("helpIntro", { size: roundSize, total: questions.length });
  sound.title = t(sound.ariaPressed === "false" ? "enable" : "mute");
  scoreNote.textContent = resetNotice ? t(resetNotice) : storageAvailable ? "" : t("tempScores");

  if (!quiz.hidden && round.length) {
    const question = round[current];
    renderQuestionText(question);
    question.options.forEach((choice, index) => {
      options.children[index].lastChild.textContent = fallacyName(choice);
    });
    if (timed.checked) drawTimer();
    if (selectedAnswer !== null) renderFeedback(question);
  } else if (!results.hidden && round.length) {
    renderResults();
  }
}

window.addEventListener("localechange", renderGameText);
renderGameText();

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
  results.hidden = true;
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
  scoreLabel.textContent = t("score", { score, size: round.length });
}

function drawTimer() {
  const label = t("seconds", { n: Math.ceil(timeLeft / 1000) });
  if (seconds.textContent !== label) seconds.textContent = label;
  timeFill.style.transform = "scaleX(" + timeLeft / timeLimit + ")";
  timer.classList.toggle("urgent", timeLeft <= 5000);
}

function remainingTime() {
  return Math.max(0, Math.min(timeLimit, deadline - Date.now()));
}

function tick() {
  if (quiz.hidden || selectedAnswer !== null || !timed.checked) return;
  timeLeft = remainingTime();
  if (timeLeft === 0) {
    checkAnswer(timedOut);
    return;
  }
  drawTimer();
  timerId = setTimeout(tick, Math.min(50, timeLeft));
}

function renderQuestionText(question) {
  progress.textContent = t("progress", { n: current + 1, size: round.length });
  argumentText.textContent = question.argument[language];
  updateScore();
}

function renderOptions(choices) {
  options.replaceChildren();

  choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.ariaKeyShortcuts = "ABCD"[index];
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = "ABCD"[index];
    button.append(letter, fallacyName(choice));
    button.addEventListener("click", () => checkAnswer(index));
    options.append(button);
  });
}

function showQuestion(savedGame) {
  clearTimeout(timerId);
  cover.hidden = true;
  quiz.hidden = false;
  const question = round[current];
  selectedAnswer = null;
  renderQuestionText(question);
  for (let i = 0; i < track.children.length; i++) {
    track.children[i].classList.toggle("filled", i <= current);
  }
  renderOptions(question.options);
  feedback.replaceChildren();
  next.hidden = true;
  window.scrollTo(0, 0);
  progress.focus({ preventScroll: true });
  timer.hidden = !timed.checked;
  deadline = null;
  timeLeft = timeLimit;
  if (savedGame?.selectedAnswer != null) {
    timeLeft = savedGame.timeLeft;
    checkAnswer(savedGame.selectedAnswer, true);
  } else if (timed.checked) {
    deadline = savedGame?.deadline ?? Date.now() + timeLimit;
    tick();
  }
}

function checkAnswer(selected, restoring = false) {
  if (quiz.hidden || selectedAnswer !== null) return;
  clearTimeout(timerId);
  if (timed.checked) {
    if (!restoring) timeLeft = remainingTime();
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

  markAnswers(selected, correct, restoring);
  renderFeedback(question);
  next.hidden = false;
  if (!instructions.open) focusNext();
  if (!restoring) playSound(isRight ? [523, 659, 784] : [330, 247]);
}

function focusNext() {
  next.focus({ preventScroll: true });
  if (next.getBoundingClientRect().bottom > window.innerHeight - 18) {
    next.scrollIntoView({ block: "end" });
  }
}

function markAnswers(selected, correct, restoring) {
  for (const button of options.children) button.disabled = true;
  if (!restoring && selected !== timedOut) options.children[selected].classList.add("chosen");
  options.children[correct].classList.add("right");
  options.children[correct].firstChild.textContent = "✓";
  if (selected !== correct && selected !== timedOut) {
    options.children[selected].classList.add("wrong");
    options.children[selected].firstChild.textContent = "✕";
  }
}

function renderFeedback(question) {
  const isRight = question.choice === question.answer;
  const result = t(question.choice === null ? "timeout" : isRight ? "correct" : "incorrect");
  const answer = fallacyName(question.answer);
  const verdict = textElement("strong", t("verdict", { result, answer }));
  feedback.className = isRight ? "right" : "wrong";
  feedback.replaceChildren();
  feedback.append(verdict, question.explanation[language]);
}

const fallacies = Object.keys(chineseNames);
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

function showMistakes(missed) {
  mistakes.replaceChildren();
  document.querySelector("#round-summary").textContent = missed.length
    ? t(missed.length === 1 ? "oneMissed" : "missed", { n: missed.length })
    : t("allRight");

  for (const question of missed) {
    const card = document.createElement("article");
    const answers = document.createElement("dl");
    answers.append(
      textElement("dt", t("yourAnswer")),
      textElement("dd", question.choice ? fallacyName(question.choice) : t("noAnswer"), "wrong"),
      textElement("dt", t("correctAnswer")),
      textElement("dd", fallacyName(question.answer), "right")
    );
    card.append(
      textElement("h3", t("question", { n: round.indexOf(question) + 1 })),
      textElement("p", question.argument[language], "missed-argument"),
      answers,
      textElement("p", question.explanation[language])
    );
    mistakes.append(card);
  }
}

function rankedConfusions() {
  const ranked = Object.entries(confusions).map(([answer, counts]) => ({
    answer,
    total: Object.values(counts).reduce((sum, count) => sum + count, 0),
    choices: Object.entries(counts).sort((a, b) => b[1] - a[1])
  }));
  return ranked.sort((a, b) => b.total - a.total || a.answer.localeCompare(b.answer));
}

function showReviewList() {
  const ranked = rankedConfusions();
  reviewList.replaceChildren();
  document.querySelector("#review-summary").textContent = t(ranked.length ? "history" : "emptyHistory");
  document.querySelector("#review-note").textContent = canSaveConfusions
    ? "" : t("tempHistory");
  for (const { answer, total, choices } of ranked) {
    const item = document.createElement("li");
    const link = guideLink(answer);
    const choicesText = choices.map(([choice, count]) => fallacyName(choice) + " ×" + count).join(t("separator"));
    item.append(
      link,
      textElement("span", t(total === 1 ? "oneMiss" : "misses", { n: total })),
      textElement("p", t("chosen", { choices: choicesText }))
    );
    reviewList.append(item);
  }
}

function missedQuestions() {
  return round.filter(question => question.choice !== undefined && question.choice !== question.answer);
}

function renderResults() {
  document.querySelector("#final-difficulty").textContent = t(timed.checked ? "timedLevel" : "level", { level: t(difficulty) });
  document.querySelector("#result-note").textContent = storageAvailable ? "" : t("tempScores");
  let message = "practice";
  if (score === round.length) message = "perfect";
  else if (score >= round.length * 0.7) message = "great";
  else if (score >= round.length * 0.4) message = "good";
  document.querySelector("#message").textContent = t(message);
  showMistakes(missedQuestions());
  showReviewList();
}

function finishGame(savedGame) {
  quiz.hidden = true;
  intro.hidden = true;
  cover.hidden = false;
  results.hidden = false;
  document.querySelector("#final-score").textContent = score + " / " + round.length;
  if (savedGame) refreshRecord(savedGame.newRecord);
  else recordScore();
  loadConfusions();
  if (!savedGame) recordConfusions(missedQuestions());
  renderResults();
  roundReview.hidden = false;
  window.scrollTo(0, 0);
  document.querySelector("#result-title").focus({ preventScroll: true });
  if (!savedGame) playSound([392, 523, 659, 784]);
}

function playSound(notes) {
  if (sound.ariaPressed === "false" || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
  } catch {
    setSound(false);
    return;
  }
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
instructions.addEventListener("close", () => {
  if (!quiz.hidden && selectedAnswer !== null) focusNext();
});

function setSound(enabled) {
  sound.ariaPressed = String(enabled);
  sound.title = t(enabled ? "mute" : "enable");
}

sound.addEventListener("click", () => {
  const enabled = sound.ariaPressed === "false";
  setSound(enabled);
  if (enabled) playSound([523, 659]);
});

next.addEventListener("click", () => {
  if (quiz.hidden || selectedAnswer === null) return;
  current++;
  if (current === round.length) finishGame();
  else showQuestion();
});

document.addEventListener("keydown", event => {
  if (instructions.open || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter" && event.repeat) event.preventDefault();
  if (quiz.hidden || selectedAnswer !== null || event.repeat) return;
  const index = ["a", "b", "c", "d"].indexOf(event.key.toLowerCase());
  if (index !== -1) options.children[index].click();
});

const savedGameKey = "fallacy-detective:guide";

function saveForNavigation(event) {
  if (quiz.hidden && roundReview.hidden) return;
  if (!event.target.closest('a[href^="guide.html"], a[href="analyze.html"]') || event.ctrlKey || event.metaKey) return;
  const game = {
    round, current, score, difficulty, selectedAnswer, soundOn: sound.ariaPressed === "true",
    timed: timed.checked, deadline, timeLeft, newRecord: !newRecord.hidden
  };
  try {
    sessionStorage.setItem(savedGameKey, JSON.stringify(game));
  } catch {
    // Navigation still works when the browser blocks session storage.
  }
}

document.querySelector(".page-nav").addEventListener("click", saveForNavigation);
reviewList.addEventListener("click", saveForNavigation);

function readSavedRound() {
  let game;
  try {
    game = JSON.parse(sessionStorage.getItem(savedGameKey));
    sessionStorage.removeItem(savedGameKey);
  } catch {
    return;
  }
  if (!Array.isArray(game?.round) || game.round.length !== roundSize) return;
  if (!Number.isInteger(game.current) || game.current < 0 || game.current > roundSize) return;
  if (!Number.isInteger(game.score) || game.score < 0 || game.score > roundSize) return;
  if (!["Easy", "Hard"].includes(game.difficulty)) return;
  if (![null, timedOut, 0, 1, 2, 3].includes(game.selectedAnswer)) return;
  if (game.timed) {
    if (game.selectedAnswer === null && !Number.isFinite(game.deadline)) return;
    if (game.selectedAnswer !== null && !Number.isFinite(game.timeLeft)) return;
  }
  if (!game.round.every(validQuestion)) return;
  const earned = game.round.filter(question => question.choice === question.answer).length;
  if (earned !== game.score) return;
  return game;
}

function validQuestion(question) {
  if (!Array.isArray(question?.options) || question.options.length !== 4) return false;
  if (new Set(question.options).size !== 4) return false;
  if (question.choice != null && !question.options.includes(question.choice)) return false;
  if (!question.options.includes(question.answer) || !question.options.every(name => fallacies.includes(name))) return false;
  return ["en", "zh"].every(lang =>
    typeof question.argument?.[lang] === "string" && typeof question.explanation?.[lang] === "string"
  );
}

function restoreRound() {
  const game = readSavedRound();
  if (!game) {
    if (!results.hidden) refreshRecord();
    else showStartBest();
    return;
  }
  difficulty = game.difficulty;
  document.querySelector('input[name="difficulty"][value="' + difficulty + '"]').checked = true;
  round = game.round;
  current = game.current;
  score = game.score;
  timed.checked = Boolean(game.timed);
  setSound(game.soundOn);
  if (current === round.length) finishGame(game);
  else showQuestion(game);
}

restoreRound();
window.addEventListener("pageshow", event => {
  if (event.persisted) restoreRound();
});
