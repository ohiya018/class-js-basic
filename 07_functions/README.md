# 07_関数の定義と活用

このフォルダには「07_関数の定義と活用」の授業用練習コードおよび課題データを保存します。
## 1.関数宣言の書き方
function showWelcome() {
    console.log('いらっしゃいませ');
}
showWelcome();

//関数式
const greet = function () {
    console.log('こんにちは');
}
greet();

// アロー関数(現在の主流)
const showGreet = () => {
    console.log('こんばんは');
}
showGreet();

アロー関数が使われる理由
1. 上書きミスを防げる
- const（定数）に入れて管理するため、誤って同じ名前の関数を後から作って上書きしてしまうバグを防げます。
2. 実行順序が明確になる
- function 宣言には「定義より上の行でも呼び出せてしまう（巻き上げ／ホイスティング）」という特殊な性質がありますが、アロー関数は変数と同じく 「定義した行より下でしか呼び出せない」 ため、上から下へ順番に読む自然なコードになります。
3. イベントリスナーと形が同じ
- btn.addEventListener('click', () => { ... }) の () => { ... } は、実はアロー関数そのものです。書き方を統一できるため迷いません。

clearCartBtn.addEventListener('click', () => {
    clearCart();
});

clearCartBtn.addEventListener('click', clearCart);
