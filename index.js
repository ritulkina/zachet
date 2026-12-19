const oborudovania = [
    {
        title: 'Мишка',
        code: '13',
        categor: 'Плюшевые игрушки',
        statuc: 'Выдано',
        opisanie: 'Мягкий плюшевый мишка станет лучшим другом для твоего малыша'
    },
    {
        title: 'Пазл',
        code: '32',
        categor: 'Развивающие игры',
        statuc: 'В Наличии',
        opisanie: 'Интересный пазл поможет в развитии твоего малыша'
    },
    {
        title: 'Погремушка',
        code: '42',
        categor: 'Для малышей',
        statuc: 'В Наличии',
        opisanie: 'Погремушка поможет успокоить дитя'
    },
    {
        title: 'Зайка',
        code: '52',
        categor: 'Плюшевые игрушки',
        statuc: 'Выдано',
        opisanie: 'Мягкий плюшевый зайка станет лучшим другом для твоего малыша'
    },
    {
        title: 'Пирамидка',
        code: '25',
        categor: 'Развивающие игры',
        statuc: 'В Наличии',
        opisanie: 'Пирамидка заставит задуматься твоего малыша'
    }
]
const categorySelect = document.getElementById("categorySelect")
const stockcheckbox = document.getElementById("stockcheckbox")
const cataloglist = document.getElementById("cataloglist")
const shownamesbtn = document.getElementById("shownamesbtn")
const namesoutput = document.getElementById("namesoutput")
const codeinput = document.getElementById("codeinput")
const searchbtn = document.getElementById("searchbtn")
const searchresult = document.getElementById("searchresult")

let currentList = oborudovania

function cardIgr(list) {
    cataloglist.innerHTML = '';

    list.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'cardgrid';

        const info = document.createElement('div');
        info.className = 'cardnfo';

        const title = document.createElement('div');
        title.className = 'cardtitle';
        title.textContent = item.title;

        const category = document.createElement('div');
        category.className = 'cardcategory';
        category.textContent = 'Категория: ' + item.categor;

        const status = document.createElement('div');
        status.className = 'cardstatus';
        status.textContent = 'Статус: ' + item.statuc;

        const code = document.createElement('div');
        code.className = 'cardcode';
        code.textContent = 'Код: ' + item.code;

        info.append(title, category, status, code);
        card.append(info);
        cataloglist.append(card);
    });
}

function filterCatalog() {
    const selectedCategory = categorySelect.value;
    const onlyInStock = stockcheckbox.checked;

    currentList = oborudovania.filter((item) => {
        const mCategory = selectedCategory === 'all' || selectedCategory === 'Все категории' || selectedCategory === '' || item.categor === selectedCategory;
        const mStock = !onlyInStock || item.statuc === 'В Наличии';
        return mCategory && mStock;
    });

    cardIgr(currentList);
}
shownamesbtn.addEventListener('click', () => {
    if (currentList.length === 0) {
        namesoutput.textContent = 'Оборудование не найдено';
        return;
    }

    const names = currentList.map((item) => item.title);
    namesoutput.textContent = names.join(', ');
});

searchbtn.addEventListener('click', () => {
    const query = codeinput.value.trim();
    const foundItem = oborudovania.find((item) => item.code === query);

    searchresult.textContent = '';

    if (foundItem) {
        const titleEl = document.createElement('strong');
        titleEl.textContent = foundItem.title;

        const brEl = document.createElement('br');
        const descText = document.createTextNode(foundItem.opisanie);

        searchresult.append(titleEl, brEl, descText);
    } else {
        searchresult.textContent = 'Предмет с таким кодом не найден';
    }
});

categorySelect.addEventListener('change', filterCatalog);
stockcheckbox.addEventListener('change', filterCatalog);

cardIgr(oborudovania);