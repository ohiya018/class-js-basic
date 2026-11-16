// 06_ループの応用とMathオブジェクト
const num = 4.6;

console.log(Math.floor(num)); // 4
console.log(Math.ceil(num)); // 5
console.log(Math.round(num)); // 5
console.log(Math.round(4.4)); // 4

console.log(Math.random() * 5);
const randomNum = Math.floor(Math.random() * 5);
console.log(randomNum);

//練習01
const diceResult = document.getElementById('dice-result');
const rolldiceBtn = document.getElementById('roll-dice-btn');

rolldiceBtn.addEventListener('click', () => {
    const diceNumber = Math.floor(Math.random() * 6) + 1;
    diceResult.textContent = diceNumber;
});


//練習02
const omikujiResult = document.getElementById('omikuji-result');
const omikujiMessages = document.getElementById('omikuji-message');
const omikujiBtn = document.getElementById('omikuji-btn');

const omikujiList = ['大吉', '中吉', '小吉', '吉', '凶'];
// 各運勢に対応するメッセージの配列
const messages = [
    '最高の1日になります。新しいことに挑戦してみましょう。',
    '思いがけない嬉しい出来事があるかもしれません。',
    '焦らずマイペースに進むと良い結果につながります。',
    '普段通りの日常に小さな幸せが見つかりそうです。',
    '無理は禁物です。今日はゆっくり休んで体調を整えましょう。'
];

omikujiBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * omikujiList.length);
    omikujiResult.textContent = omikujiList[randomIndex];
    omikujiMessages.textContent = messages[randomIndex];
});

//練習03
const cards = document.querySelectorAll('.card');
const drawcardBtn = document.getElementById('draw-card-btn');

drawcardBtn.addEventListener('click', () => {
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.remove('is-active');
    }
    const randomIndex = Math.floor(Math.random() * cards.length);
    cards[randomIndex].classList.add('is-active');
});
