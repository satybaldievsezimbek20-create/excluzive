const allData = [
    { image: './img/тик1.jpg', btn: 'add to card', text: 'японский', som: '$ 500000 🤑', price: 500000 },
    { image: './img/тик2.jpg', btn: 'add to card', text: 'карейский', som: '$ 450000🤑', price: 450000 },
    { image: './img/тик3.jpg', btn: 'add to card', text: 'роосия', som: '$ 2000 🤑', price: 2000 },
    { image: './img/тик4.jpg', btn: 'add to card', text: 'инамарка', som: '$ 1500 🤑', price: 1500 },
    { image: './img/тик5.jpg', btn: 'add to card', text: 'германский', som: '$ 300000 🤑', price: 300000 },
    { image: './img/тик6.jpg', btn: 'add to card', text: 'роосия', som: '$ 2000 🤑', price: 2000 },
];

let all = document.querySelector('.section');

function createCourse(el) {
    return `
        <div class="parent">
            <div>
                <img src="${el.image}" onerror="this.onerror=null; this.src='https://placehold.co/240x220?text=Image+Not+Found';" alt="${el.text}">
                <button 
                    class="add-to-cart" 
                    data-name="${el.text}" 
                    data-price="${el.price}" 
                    data-price-text="${el.som}"
                    data-img="${el.image}">
                    ${el.btn}
                </button>
                <h1>${el.text}</h1>
                <h2>${el.som}</h2>
            </div>
        </div>
    `;
}


function renderCourse(pro){
    let items = [];
    pro.map((el) => {
        items.push(createCourse(el));
    });
    all.innerHTML = items.join('');
}

// Запуск отрисовки каталога при загрузке скрипта
renderCourse(allData);