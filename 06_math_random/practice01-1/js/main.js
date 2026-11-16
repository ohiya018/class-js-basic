// 06_ループの応用とMathオブジェクト
// 練習：サイコロを振ってみよう（1〜6のランダム整数生成）
const diceResult = document.getElementById('dice-result');
const rolldiceBtn = document.getElementById('roll-dice-btn');

rolldiceBtn.addEventListener('click', () => {
    const diceNumber = Math.floor(Math.random() * 6) + 1;
    console.log(diceNumber);

    diceResult.textContent = diceNumber;
});
