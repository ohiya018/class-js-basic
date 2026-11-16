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
