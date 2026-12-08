// 13_中間総合演習（チャレンジ問題）
console.log('practice03 ready');

// ==================================================
// 【チャレンジ1】パスワード登録チェック（早期リターン）
// ==================================================

const pwMain = document.getElementById('pw-main');
const pwConfirm = document.getElementById('pw-confirm');
const pwMessage = document.getElementById('pw-message');

const pwCheckBtn = document.getElementById('pw-check-btn');
const pwSubmitBtn = document.getElementById('pw-submit-btn');

const showPwMessage = (text, isError) => {
    pwMessage.classList.remove('is-error', 'is-ok');
    pwMessage.textContent = text;

    if (isError) {
        pwMessage.classList.add('is-error');
        pwSubmitBtn.setAttribute('disabled', 'true');
    } else {
        pwMessage.classList.add('is-ok');
        pwSubmitBtn.removeAttribute('disabled');
    }
};

const validatePassword = () => {
    const val1 = pwMain.value;
    const val2 = pwConfirm.value;

    if (val1 === '' || val2 === '') {
        showPwMessage('両方のパスワードを入力してください', true);
        return;
    }

    if (val1.length < 8) {
        showPwMessage('8文字以上で入力してください', true);
        return;
    }

    if (val1 !== val2) {
        showPwMessage('確認用パスワードが一致しません', true);
        return;
    }

    showPwMessage('登録可能な安全なパスワードです', false);
};

pwCheckBtn.addEventListener('click', () => {
    validatePassword();
});

pwSubmitBtn.addEventListener('click', () => {
    pwMessage.textContent = '登録が完了しました';
});

// ==================================================
// 【チャレンジ2】ループ循環スライドショー
// ==================================================


// ==================================================
// 【チャレンジ3】ビンゴ番号抽選機（1〜15・履歴＆リセット付き）
// ==================================================


// ==================================================
// 【チャレンジ4】3連おみくじガチャ（連続重複防止＆特賞判定）
// ==================================================


// ==================================================
// 【チャレンジ5】カスタムツアー見積もり＆予約確認モーダル（発展総合）
// ==================================================
