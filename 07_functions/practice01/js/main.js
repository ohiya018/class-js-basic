// 07_関数の定義と活用
function showWelcome() {
    console.log('いらっしゃいませ');
}
showWelcome();

const greet = function () {
    console.log('こんにちは');
}
greet();

const showGreet = () => {
    console.log('こんばんは');
}
showGreet();

/* 練習01-1 */
const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。');
}
printLog();
printLog();
