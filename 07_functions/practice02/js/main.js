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


/* 練習01-2 */
const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

let itemCount = 0;

const clearCart = () => {
    itemCount = 0;
    cartDisplay.textContent = ("カートに商品はありません(0点)");
    cartDisplay.classList.remove('has-item');
}
clearCart();

addCartBtn.addEventListener('click', () => {
    itemCount++;
    cartDisplay.textContent = (`現在カートの中身に${itemCount}の商品が入っています`);
    cartDisplay.classList.add('has-item');
    // cartDisplay.style.color = '#2b6cb0';
    // cartDisplay.style.backgroundColor = '#ebf8ff';
});

clearCartBtn.addEventListener('click', () => {
    clearCart();
});


const greetUser = (userName = 'ゲスト', count = 0) => {
    console.log(`こんにちは、${userName}さん。${count}回目の訪問です。`);
};
greetUser();


/* 練習01-3 */
// デフォルト値から変わる可能性が高い引数ほど、前に設定する
const orderDrink = (drink = 'カフェオレ', size = 'M') => {
    console.log(`注文: ${drink} (${size}サイズ)`);
};
orderDrink('アイスコーヒー', 'L');
orderDrink('オレンジジュース');


/* 練習01-4 */
const alertBanner = document.getElementById('alert-banner');
const successBtn = document.getElementById('success-btn');
const warningBtn = document.getElementById('warning-btn');
const errorBtn = document.getElementById('error-btn');

const updateBanner = (message, typeClass) => {
    alertBanner.textContent = message;
    alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
    alertBanner.classList.add(typeClass);
};

successBtn.addEventListener('click', () => {
    updateBanner('データの保存が完了しました。', 'is-success');
});

warningBtn.addEventListener('click', () => {
    updateBanner('ストレージの残り容量が少なくなっています。', 'is-warning');
});

errorBtn.addEventListener('click', () => {
    updateBanner('通信エラーが発生しました。', 'is-error');
});


const addNumbers = (a, b) => {
    const sum = a + b;
    return sum;
};
console.log(addNumbers(10, 20));

const buyTicket = (age) => {
    if (age < 18) {
        console.log('未成年お断り');
        return;
    }
    console.log('先に進んでください');
    let num = 100;
};
buyTicket(15);


/* 練習01-5 */
const calcTaxPrice = (price) => {
    const taxed = Math.floor(price * 1.1);
    return taxed;
};
const coffeeTotal = calcTaxPrice(500);
console.log(`500円の税込価格：${coffeeTotal}円`);

const calcBMI = (height, weight) => {
    const BMI = Math.floor(weight / (height / 100 * height / 100));
    return BMI;
};
console.log(calcBMI(175, 60));


/* 練習01-6 */
const updateMenu = (name, price) => {
    const total = calcTaxPrice(price);
    priceResult.textContent = `${name}:税込${total}円`;
};
const priceResult = document.getElementById('price-result');
const coffeeBtn = document.getElementById('coffee-btn');
const lunchBtn = document.getElementById('lunch-btn');

coffeeBtn.addEventListener('click', () => {
    updateMenu('ブレンドコーヒー', 500);
    // priceResult.textContent = (`ブレンドコーヒー：税込 total}円`);
});

lunchBtn.addEventListener('click', () => {
    updateMenu('ランチセット', 1200);
    // priceResult.textContent = (`ランチセット：税込 ${calcTaxPrice(1200)}円`);
});
