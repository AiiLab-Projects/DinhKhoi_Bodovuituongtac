const questions = [
  {q: "Quốc gia nào vô địch World Cup 2022?", o: ["Pháp", "Argentina", "Brazil"], a: 1},
  {q: "Một đội bóng đá thi đấu có bao nhiêu cầu thủ trên sân (mỗi đội)?", o: ["9", "10", "11"], a: 2},
  {q: "Ai là cầu thủ giành nhiều Quả bóng vàng nhất lịch sử?", o: ["Lionel Messi", "Cristiano Ronaldo", "Pelé"], a: 0},
  {q: "World Cup 2018 được tổ chức tại nước nào?", o: ["Nga", "Brazil", "Đức"], a: 0},
  {q: "Một trận bóng đá chính thức kéo dài bao nhiêu phút (không tính bù giờ)?", o: ["80", "90", "100"], a: 1},
  {q: "CLB nào có biệt danh \"Quỷ đỏ\" ở Anh?", o: ["Liverpool", "Arsenal", "Manchester United"], a: 2},
  {q: "Quốc gia nào có nhiều chức vô địch World Cup nhất?", o: ["Brazil", "Đức", "Ý"], a: 0},
  {q: "Thẻ nào có nghĩa là cầu thủ bị truất quyền thi đấu?", o: ["Thẻ vàng", "Thẻ đỏ", "Thẻ xanh"], a: 1},
  {q: "Đội tuyển Việt Nam vô địch AFF Cup lần đầu vào năm nào?", o: ["2004", "2008", "2018"], a: 1},
  {q: "Sân Old Trafford là sân nhà của CLB nào?", o: ["Chelsea", "Manchester City", "Manchester United"], a: 2}
];

const $ = id => document.getElementById(id);
let idx = 0, score = 0, answered = false;

function show() {
  const cur = questions[idx];
  answered = false;
  $("progress").textContent = `Câu ${idx + 1}/${questions.length}`;
  $("score").textContent = `Điểm: ${score}`;
  $("barFill").style.width = `${(idx / questions.length) * 100}%`;
  $("question").textContent = cur.q;
  $("feedback").textContent = "";
  $("feedback").className = "";
  $("next").hidden = true;
  $("next").textContent = idx === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo";
  const box = $("options");
  box.innerHTML = "";
  cur.o.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = `${"ABC"[i]}. ${text}`;
    b.onclick = () => choose(i);
    box.appendChild(b);
  });
}

function choose(i) {
  if (answered) return;
  answered = true;
  const right = questions[idx].a;
  const btns = document.querySelectorAll(".opt");
  btns.forEach(b => b.disabled = true);
  btns[right].classList.add("correct");
  const fb = $("feedback");
  if (i === right) {
    score++;
    fb.textContent = "✅ Chính xác! +1 điểm";
    fb.className = "ok";
  } else {
    btns[i].classList.add("wrong");
    fb.textContent = `❌ Sai rồi! Đáp án đúng: ${questions[idx].o[right]}`;
    fb.className = "no";
  }
  $("score").textContent = `Điểm: ${score}`;
  $("next").hidden = false;
}

function finish() {
  $("quiz").hidden = true;
  $("result").hidden = false;
  $("finalScore").textContent = `${score}/${questions.length}`;
  const c = score === 10 ? "Tuyệt đỉnh! Bạn là fan bóng đá thực thụ! 🌟"
    : score >= 7 ? "Rất tốt! Kiến thức bóng đá ấn tượng! 👏"
    : score >= 4 ? "Khá ổn, cố gắng thêm nhé! 💪"
    : "Cần luyện thêm, thử lại nào! ⚽";
  $("comment").textContent = c;
}

$("next").onclick = () => {
  idx++;
  idx < questions.length ? show() : finish();
};
$("restart").onclick = () => {
  idx = 0; score = 0;
  $("result").hidden = true;
  $("quiz").hidden = false;
  show();
};

$("startBtn").onclick = () => {
  $("start").hidden = true;
  $("quiz").hidden = false;
  show();
};
