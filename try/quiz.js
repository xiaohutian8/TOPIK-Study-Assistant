"use strict";

// 公开版第 19 组。答案、对话和翻译保留在本页，成绩仅存在当前标签页的内存中。
const items = [
  {
    material: "ticket", type: "읽기", label: "阅读",
    question: "지금 친구와 둘이 같이 가려고 해요.\n몇 시 기차를 탈 수 있어요?",
    options: ["아침 일곱 시", "오전 열 시", "오후 두 시", "저녁 여섯 시"],
    answer: 2,
    explain: [
      "现在想和朋友两人一起出发，可以坐几点的火车？",
      "周六火车票\n早上七点，售罄。上午十点，剩一张。\n下午两点，剩三张。晚上六点，原有两张。\n注意，民洙已经买走了晚上六点的两张票。",
      "两个人至少需要两张票。十点只剩一张，六点的票已被买走，所以只能坐下午两点的车。",
      "① 早上七点　② 上午十点\n③ 下午两点　④ 晚上六点"
    ]
  },
  {
    material: "sound", type: "듣기", label: "听力",
    question: "여자는 어디에 가요?",
    options: ["사진관", "극장", "학교", "미용실"],
    answer: 1,
    explain: [
      "女生要去哪儿？",
      "男　你要去照相馆吗？\n女　不是，我打算去电影院。民洙，你呢？\n男　我打算去学校。",
      "女生先用 아니요 否定了照相馆，接着说 극장에 갈 거예요。最后提到的学校是男生要去的地方。",
      "① 照相馆　② 电影院　③ 学校　④ 理发店"
    ]
  },
  {
    material: "paper", type: "어휘", label: "双空",
    question: "㉠를 하려고 친구에게 책을 ㉡.",
    options: ["운동 / 샀어요", "숙제 / 샀어요", "운동 / 빌렸어요", "숙제 / 빌렸어요"],
    answer: 3,
    explain: [
      "这是老师让我们最晚明天做完的题。我没买那本书。明天我要把它还给朋友。",
      "숙제를 하려고 친구에게 책을 빌렸어요.",
      "为了做作业，我向朋友借了这本书。",
      "老师布置的题目是 숙제。没买书，还要还给朋友，说明书是借来的。빌렸어요 是 빌리다 的过去时。",
      "① 运动／买了　② 作业／买了\n③ 运动／借了　④ 作业／借了"
    ]
  }
];

const byId = id => document.getElementById(id);
const steps = [...byId("steps").children];
const answers = items.map(() => null);
const audio = byId("audio");
const quizURL = document.querySelector('link[rel="canonical"]').href;
let current = 0;
let reviewing = false;

function focusAt(element) {
  element.focus({preventScroll:true});
  const box = element.getBoundingClientRect();
  if (box.top < 0 || box.bottom > innerHeight - 12) element.scrollIntoView({block:"start"});
}

function renderProgress() {
  steps.forEach((step, i) => {
    const checked = answers[i] !== null;
    const correct = answers[i] === items[i].answer;
    step.className = checked ? (correct ? "done" : "missed") : "";
    step.textContent = items[i].label + (checked ? (correct ? " ✓" : " ×") : "");
    if (i === current) step.setAttribute("aria-current","step");
    else step.removeAttribute("aria-current");
  });
}

function showTranscript(visible) {
  byId("lines").hidden = !visible;
  byId("transcript").setAttribute("aria-expanded",String(visible));
  byId("transcript").textContent = visible ? "收起原文" : "查看原文";
}

function stopAudio() {
  audio.pause();
  if (audio.readyState) audio.currentTime = 0;
  byId("audioStatus").textContent = "";
}

function render(i, review=false, first=false) {
  stopAudio();
  current = i;
  reviewing = review;
  renderProgress();
  byId("board").hidden = false;
  byId("result").hidden = true;
  const item = items[i];
  for (const q of items) byId(q.material).hidden = q !== item;
  byId("number").textContent = "0"+(i+1)+"　/　03　·　"+item.type;
  byId("question").textContent = item.question;
  byId("tip").textContent = [
    "选一项，答完看中文翻译和解析。",
    "听对话，选出正确答案。可以重复播放。",
    "选择一组词，依次填入 ㉠ 和 ㉡。"
  ][i];
  byId("tip").hidden = false;
  byId("feedback").hidden = true;
  byId("explanation").hidden = true;
  byId("next").hidden = true;
  showTranscript(false);
  const options = byId("options");
  options.classList.toggle("long", i===2);
  options.replaceChildren();
  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    const number = document.createElement("i");
    number.textContent = String(index+1);
    const text = document.createElement("span");
    text.lang = "ko";
    text.textContent = option;
    button.append(number,text);
    button.addEventListener("click", () => {
      if (answers[i] !== null || i !== current) return;
      answers[i] = index;
      audio.pause();
      reveal();
      renderProgress();
      focusAt(byId("feedback"));
      if (byId("next").getBoundingClientRect().bottom > innerHeight) {
        byId("feedback").scrollIntoView({block:"start"});
      }
    });
    options.append(button);
  });
  if (review) reveal();
  if (!first) {
    window.scrollTo(0,0);
    const target = i===1 && !review ? byId("play") : byId("question");
    target.focus({preventScroll:true});
  }
}

function reveal() {
  const q = items[current];
  const chosen = answers[current];
  const correct = chosen === q.answer;
  const feedback = byId("feedback");
  byId("tip").hidden = true;
  if (current === 1) showTranscript(true);
  [...byId("options").children].forEach((b,i) => {
    b.disabled = true;
    if (i===q.answer) b.className = "right";
    else if (i===chosen) b.className = "wrong";
    if (i===q.answer || i===chosen) {
      b.firstElementChild.textContent = i===q.answer ? "✓" : "×";
      b.setAttribute("aria-label", (i===chosen ? "你的选择，" : "")+(i===q.answer ? "正确答案，" : "回答错误，")+q.options[i]);
    }
  });
  feedback.classList.toggle("incorrect", !correct);
  feedback.textContent = (correct ? "答对了" : "正确答案") + "　" + "①②③④"[q.answer] + " " + q.options[q.answer];
  feedback.hidden = false;
  const why = byId("explanation");
  why.replaceChildren();
  for (const s of q.explain) {
    const p = document.createElement("p");
    if (s.startsWith("숙제를")) p.lang = "ko";
    p.textContent = s;
    why.append(p);
  }
  why.hidden = false;
  byId("next").textContent = reviewing ? "返回成绩" : current===items.length-1 ? "查看成绩 →" : "下一题 →";
  byId("next").hidden = false;
}

function finish() {
  stopAudio();
  byId("board").hidden = true;
  byId("result").hidden = false;
  current = -1;
  renderProgress();
  const score = items.filter((item,i) => item.answer === answers[i]).length;
  byId("total").textContent = "答对 " + score + " / " + items.length + " 题";
  byId("review").replaceChildren();
  items.forEach((item,i) => {
    const b = document.createElement("button");
    const right = answers[i] === item.answer;
    b.type = "button";
    b.textContent = item.label + (right ? " ✓" : " ×");
    b.setAttribute("aria-label", "回看"+item.label+"题，"+(right ? "答对" : "答错"));
    b.classList.toggle("missed", !right);
    b.addEventListener("click", () => render(i,true));
    byId("review").append(b);
  });
  window.scrollTo(0,0);
  focusAt(byId("total"));
}

byId("next").addEventListener("click", () => {
  if (reviewing || current === items.length-1) finish();
  else render(current+1);
});
byId("again").addEventListener("click", () => {
  answers.fill(null);
  render(0);
});
byId("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(quizURL);
    byId("status").textContent = "已复制小测链接，不含答题记录。";
    byId("manual").hidden = true;
  } catch {
    byId("status").textContent = "请长按或选中下方链接复制。";
    const input = byId("manual");
    input.value = quizURL;
    input.hidden = false;
    input.focus();
    input.select();
  }
});

function clock(t) {
  return "0:"+String(Math.min(59,Math.round(t))).padStart(2,"0");
}
function syncPlay() {
  byId("play").setAttribute("aria-label", audio.paused ? "播放对话" : "暂停对话");
  byId("symbol").setAttribute("d", audio.paused ? "M6 3v18l15-9z" : "M5 3h5v18H5zM14 3h5v18h-5z");
}
byId("play").addEventListener("click",async () => {
  if (!audio.paused) { audio.pause(); return; }
  try {
    byId("audioStatus").textContent = "";
    if (audio.ended) audio.currentTime = 0;
    await audio.play();
  } catch (err) {
    if (err.name === "AbortError" || current !== 1) return;
    byId("audioStatus").textContent = "音频暂时无法播放，请重试或查看韩语原文。";
    syncPlay();
  }
});
audio.addEventListener("loadedmetadata", () => {
  if (!Number.isFinite(audio.duration)) return;
  byId("seek").max = String(audio.duration);
  byId("duration").textContent = clock(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  byId("seek").value = String(audio.currentTime);
  byId("elapsed").textContent = clock(audio.currentTime);
});
for (const type of ["play","pause","ended"]) audio.addEventListener(type,syncPlay);
byId("seek").addEventListener("input",e => {
  if (!audio.readyState) audio.load();
  audio.currentTime = Number(e.target.value);
});
byId("speed").addEventListener("click", () => {
  const slow = audio.playbackRate === 1;
  audio.playbackRate = slow ? 0.8 : 1;
  byId("speed").setAttribute("aria-pressed", String(slow));
});
byId("transcript").addEventListener("click", () => showTranscript(byId("lines").hidden));
render(0,false,true);
