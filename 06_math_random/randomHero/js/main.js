const heroHeader = document.getElementById('hero-header');
const heroTitle = document.getElementById('hero-title');
const heroLocation = document.getElementById('hero-location');
const changebgBtn = document.getElementById('change-bg-btn');

// データの準備（4つの絶景スポット）
const imageUrls = [
    'https://picsum.photos/id/1015/1200/600',
    'https://picsum.photos/id/1018/1200/600',
    'https://picsum.photos/id/1036/1200/600',
    'https://picsum.photos/id/1043/1200/600'
];

const titles = [
    '静寂に包まれる北欧のフィヨルド',
    '霧が流れるスコットランドの大自然',
    'どこまでも広がる白銀の雪原',
    '夕陽に染まる険しいアルプスの稜線'
];

const locations = [
    'ノルウェー / ガイランゲルフィヨルド',
    'イギリス / ハイランド地方',
    'アイスランド / ヴァトナヨークトル氷河',
    'スイス / ベルナー・オーバーラント'
];

let lastIndex = -1;

function changeHero() {
    const candidates = [0, 1, 2, 3];

    if (lastIndex !== -1) {
        candidates.splice(candidates.indexOf(lastIndex), 1);
    }

    const randomPosition = Math.floor(Math.random() * candidates.length);
    const randomIndex = candidates[randomPosition];

    heroHeader.style.backgroundImage = `url("${imageUrls[randomIndex]}")`;
    heroTitle.textContent = titles[randomIndex];
    heroLocation.textContent = locations[randomIndex];

    lastIndex = randomIndex;
}

changebgBtn.addEventListener('click', changeHero);
changeHero();
