const menu1 = document.querySelector('#season');

const lists1 = [
    {
        name: 'チョコロールケーキ',
        img: 'season1.jpg',
        price: 1500,
    },
    {
        name: 'ベリータルト',
        img: 'season2.jpg',
        price: 2000,
    },
    {
        name: 'ベリーソースのチーズケーキ',
        img: 'season3.jpg',
        price: 450,
    },
    {
        name: 'イチゴとオレンジソースのチーズタルト',
        img: 'season4.jpg',
        price: 500,
    },
];

if (menu1) {
    for (let i = 0; i < lists1.length; i++) {
        const { name, img, price } = lists1[i];
        const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}円</p></div>`;
        menu1.insertAdjacentHTML('beforeend', content);
    }
}
const menu2 = document.querySelector('#recommend');

const lists2 = [
    {
        name: 'ショートケーキ',
        img: 'menu1.jpg',
        price: 400,
    },
    {
        name: 'ティラミス',
        img: 'menu2.jpg',
        price: 450,
    },
    {
        name: 'モンブラン',
        img: 'menu4.jpg',
        price: 470,
    },
]

if (menu2) {
    for (let i = 0; i < lists2.length; i++) {
        const { name, img, price } = lists2[i];
        const content2 = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}円</p></div>`;
        menu2.insertAdjacentHTML('beforeend', content2);
    }
}

const button = document.querySelector('.button');
if (button) {
    button.addEventListener('mouseover', () => {
        button.style.backgroundColor = 'lightpink';
        console.log("マウスがボタンにホバーされました");
    });

    button.addEventListener('mouseout', () => {
        button.style.backgroundColor = 'hotpink';
        console.log("マウスがボタンから外されました")
    });
}

const btn = document.querySelector('#btn');
const isAgreed = document.querySelector('#check');

if (isAgreed && btn) {
    isAgreed.addEventListener('change', () => {
        console.log('チェックされました');

        if (isAgreed.checked) {
            btn.disabled = false;
        } else {
            btn.disabled = true;
        }

        btn.disabled = !isAgreed.checked;
    });
}