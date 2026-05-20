const allBooks = {
    bestsellers: [
        { title: "Я бачу, вас цікавить пітьма", author: "Ілларіон Павлюк", price: 600, cover: "cover/pic5.png", status: "" },
        { title: "Колапс", author: "Макс Кідрук", price: 699, cover: "cover/pic6.png", status: "" },
        { title: "Моя війна", author: "Валерій Залужний", price: 550, cover: "cover/pic7.png", status: "new" },
        { title: "Гемінґвей нічого не знає", author: "Артур Дронь", price: 210, cover: "cover/pic8.png", status: "" },
        { title: "Стіни в моїй голові", author: "Володимир Станчишин", price: 272, oldPrice: 320, cover: "cover/pic9.png", status: "sale" },
        { title: "Служниця", author: "Фріда Мак-Фадден", price: 390, cover: "cover/pic10.png", status: "" },
        { title: "Тією горою є ви", author: "Бріанна Вест", price: 360, cover: "cover/pic11.png", status: "" }
    ],
    detectives: [
        { title: "Посібник з убивства для хорошої дівчинки", author: "Голлі Джексон", price: 471, oldPrice: 550, cover: "cover/pic4.png", status: "sale" },
        { title: "Виживуть п'ятеро", author: "Голлі Джексон", price: 471, cover: "cover/pic3.png", status: "" },
        { title: "Вбивство у Східному експресі", author: "Агата Крісті", price: 285, cover: "cover/pic1.png", status: "" },
        { title: "І не лишилось жодного", author: "Агата Крісті", price: 290, cover: "cover/pic2.png", status: "" },
        { title: "Я бачу, вас цікавить пітьма", author: "Ілларіон Павлюк", price: 600, cover: "cover/pic5.png", status: "" }
    ],
    horrors: [
        { title: "Інститут", author: "Стівен Кінг", price: 489, cover: "cover/pic12.png", status: "" },
        { title: "Пацієнт", author: "Джаспер Девітт", price: 100, cover: "cover/pic13.png", status: "new" },
        { title: "Дівчина з потягу", author: "Пола Гоукінз", price: 240, cover: "cover/pic14.png", status: "" } 
    ],
    drama: [
        { title: "Гамлет", author: "Вільям Шекспір", price: 410, cover: "cover/pic15.png", status: "" },
        { title: "Мина Мазайло", author: "Микола Куліш", price: 150, oldPrice: 189, cover: "cover/pic16.png", status: "sale" }
    ],
    action: [
        { title: "Перша кров", author: "Девід Моррелл", price: 349, cover: "cover/pic17.png", status: "" },
        { title: "Червоний", author: "Андрій Кокотюха", price: 350, cover: "cover/pic18.png", status: "" }
    ],
    advantures: [
        { title: "Граф Монте-Крісто", author: "Александр Дюма", price: 838, cover: "cover/pic19.png", status: "" },
        { title: "Дюна", author: "Френк Герберт", price:  660, cover: "cover/pic20.png", status: "" },
        { title: "Острів скарбів", author: "Роберт Луїс Стівенсон", price: 350, cover: "cover/pic21.png", status: "" }
    ],
    fiction: [
        { title: "Голодні ігри", author: "Сюзанна Коллінз", price: 315, cover: "cover/pic22.png", status: "" },
        { title: "Полум'я займається", author: "Сюзанна Коллінз", price:  315, cover: "cover/pic23.png", status: "" },
        { title: "Переспівниця", author: "Сюзанна Коллінз", price: 315, cover: "cover/pic24.png", status: "" },
        { title: "Балада про співочих пташок і змій", author: "Сюзанна Коллінз", price: 410, cover: "cover/pic25.png", status: "" },
        { title: "Світанок перед жнивами", author: "Сюзанна Коллінз", price: 415, cover: "cover/pic26.png", status: "" }
    ],
    fantasy: [
        { title: "Гаррі Поттер і філософський камінь. Велике ілюстроване видання", author: "Джоан Ролінґ", price: 1150, cover: "cover/pic27.png", status: "" },
        { title: "Різдво у Гоґвортсі", author: "Джоан Ролінґ", price: 720, cover: "cover/pic28.png", status: "new" },
        { title: "Шість багряних журавлів", author: "Елізабет Лім", price: 750, cover: "cover/pic29.png", status: "" },
        { title: "Обіцянка дракона", author: "Елізабет Лім", price: 750, cover: "cover/pic30.png", status: "" },
        { title: "Шістка воронів", author: "Лі Бардуго", price: 490, cover: "cover/pic31.png", status: "" },
        { title: "Королівство шахраїв", author: "Лі Бардуго", price: 490, cover: "cover/pic32.png", status: "" }
    ],
    novels: [
        { title: "Ми проти вас", author: "Фредрік Бакман", price: 600, cover: "cover/pic33.png", status: "" },
        { title: "Покоївка", author: "Ніта Проуз", price:  420, cover: "cover/pic34.png", status: "" },
        { title: "Ілюзія безпеки", author: "Руман Алам", price: 350, cover: "cover/pic35.png", status: "new" }
    ],
    poetry: [
        { title: "Триста поезій", author: "Ліна Костенко", price: 350, cover: "cover/pic36.png", status: "" },
        { title: "Танцюй, моє серце", author: "Нікола Юн", price: 380, cover: "cover/pic37.png", status: "" }
    ],
    comics: [
        { title: "Бетмен: Убивчий жарт", author: "Алан Мур", price: 319, cover: "cover/pic38.png", status: "" },
        { title: "Блексед. Книга 1: Десь серед тіней. Арктична нація", author: "Хуан Діас Каналес, Хуанхо Гуарнідо", price: 403, oldPrice: 559, cover: "cover/pic39.png", status: "sale" },
        { title: "Коли завмирає серце 1", author: "Еліс Осман", price: 350, cover: "cover/pic40.png", status: "" }
    ],
    logic: [
        { title: "Логіка: теорія та практика", author: "Ірина Хоменко", price: 380, cover: "cover/pic41.png", status: "" },
        { title: "Мистецтво мислити системно", author: "Донелла Медовз", price: 340, cover: "cover/pic42.png", status: "" }
    ],
    biography: [
        { title: "Моя війна", author: "Валерій Залужний", price: 550, cover: "cover/pic7.png", status: "new" },
        { title: "Зелене світло", author: "Метью Макконагі", price: 475, oldPrice: 650, cover: "cover/pic43.png", status: "" }
    ],
    culture: [
        { title: "Історія Мистецтва. Від найдавніших часів до сьогодення", author: "Стівен Фартінг", price: 1100, cover: "cover/pic44.png", status: "" },
        { title: "Оповідь про мистецтво", author: "Сьюзен Вудфорд", price: 475, oldPrice: 650, cover: "cover/pic45.png", status: "sale" },
        { title: "Як розглядати картини", author: "Ернст Ґомбріх", price: 1108, oldPrice: 1497, cover: "cover/pic46.png", status: "sale" }
    ],
    health: [
        { title: "Життєвий план. Чому ми старіємо і як цього уникнути", author: "Девід Сінклер", price: 399, oldPrice: 540, cover: "cover/pic47.png", status: "sale" }
    ],
    selfdevelopment: [
        { title: "Есенціалізм. Мистецтво визначати пріоритети", author: "Ґреґ Маккеон", price: 390, cover: "cover/pic48.png", status: "" }
    ],
    fairytales: [
        { title: "100 казок. Том 1", author: "Видавництво «А-ба-ба-га-ла-ма-га»", price: 490, cover: "cover/pic49.png", status: "" },
        { title: "Маленький принц", author: "Антуан де Сент-Екзюпері", price: 208, cover: "cover/pic50.png", status: "" },
        { title: "Казки Андерсена", author: "Ганс Крістіан Андерсен", price: 420, cover: "cover/pic51.png", status: "" }
    ],
    teenLiterature:  [
        { title: "Поліанна", author: "Елеонор Портер", price: 310, cover: "cover/pic52.png", status: "" },
        { title: "Привіт, це я", author: "Ніна Е. Грьонтведт", price: 280, cover: "cover/pic53.png", status: "" },
        { title: "Абсолютно НЕцілована", author: "Ніна Е. Грьонтведт", price: 280, cover: "cover/pic54.png", status: "" },
        { title: "Суперліто", author: "Ніна Е. Грьонтведт", price: 280, cover: "cover/pic55.png", status: "" },
        { title: "Happy end, попри все?", author: "Ніна Е. Грьонтведт", price: 280, cover: "cover/pic56.png", status: "" }
    ],
    booksToys:  [
        { title: "Сторінки-цікавинки. Зоопарк", author: "Василь Федієнко", price: 400, cover: "cover/pic57.png", status: "" },
        { title: "Книжка з віконцями. Що це? Міський транспорт", author: "Володимир Верховень, Вікторія Кулик", price: 144, cover: "cover/pic58.png", status: "" }
    ],
    colorings:  [
        { title: "Магічна розмальовка. Принцеси", author: "Магічна розмальовка. Принцеси", price: 49, cover: "cover/pic59.png", status: "" },
        { title: "Велика книга розмальовок для малюків", author: "Видавництво «Перо» (Для дітей 3-5 років)", price: 180, cover: "cover/pic60.png", status: "new" }
    ],
    presents:   [
        { title: "Гаррі Поттер і філософський камінь. Велике ілюстроване видання", author: "Джоан Ролінґ", price: 1150, cover: "cover/pic27.png", status: "" },
        { title: "Різдво у Гоґвортсі", author: "Джоан Ролінґ", price: 720, cover: "cover/pic28.png", status: "new" }
    ],
    accessories:    [
        { title: "Закладка для книжки «Дике кохання. Тиха прерія»", author: "", price: 20, cover: "cover/pic61.png", status: "" }
    ]
};

const genreTitles = {
    bestsellers: "Бестселери цього тижня!",
    detectives: "Детективи",
    horrors: "Жахи та трилери",
    drama: "Драматургія",
    action: "Бойовики",
    advantures: "Пригоди",
    fiction: "Фантастика",
    fantasy: "Фентезі",
    novels: "Романи",
    poetry: "Поезія",
    comics: "Комікси",
    logic: "Логіка",
    biography: "Біографії",
    culture: "Культура та мистецтво",
    health: "Здоров'я та краса",
    selfdevelopment: "Саморозвиток",
    fairytales: "Казки",
    teenLiterature: "Підліткова література",
    booksToys: "Книги-іграшки",
    colorings: "Розмальовки",
    presents: "Подарункові видання",
    accessories: "Аксесуари"
};

function showBooks(genre) {
    const container = document.getElementById('books-container');
    const mainTitle = document.querySelector('.section-title');
    if (!container) return;

    const books = allBooks[genre] || [];
    if (mainTitle && genreTitles[genre]) {
        mainTitle.innerText = genreTitles[genre];
    }

    container.innerHTML = "";

    if (books.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; padding: 40px;">У цьому розділі книг поки немає.</p>`;
        return;
    }

    books.forEach(book => {
        let badgeHtml = "";
        if (book.status === "new") badgeHtml = `<div class="badge new">Новинка</div>`;
        else if (book.status === "sale") badgeHtml = `<div class="badge discount">Акція</div>`;

        let oldPriceHtml = book.oldPrice ? `<span class="old-price">${book.oldPrice} ₴</span>` : "";

        container.innerHTML += `
            <div class="book-card">
                ${badgeHtml}
                <img src="${book.cover}" alt="${book.title}" class="book-cover">
                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                    <div class="price-tag">
                        ${oldPriceHtml}
                        <span class="current-price">${book.price} ₴</span>
                    </div>
                    <button class="buy-btn">Детальніше</button>
                </div>
            </div>`;
    });
}

let currentSlideIndex = 0;
let carouselItems = [];

function initSalePage() {
    const gridContainer = document.getElementById('books-container');
    const carouselContainer = document.getElementById('promo-carousel');
    
    if (!gridContainer || !carouselContainer) return;

    let filteredBooks = [];
    Object.keys(allBooks).forEach(category => {
        allBooks[category].forEach(book => {
            if (book.status === 'sale' || book.status === 'new') {
                filteredBooks.push(book);
            }
        });
    });

    carouselItems = [...new Map(filteredBooks.map(item => [item.title, item])).values()];

    renderOnlyPromoGrid(carouselItems, gridContainer);

    if (carouselItems.length > 0) {
        renderSlide(currentSlideIndex);
        if (window.promoTimer) clearInterval(window.promoTimer);
        window.promoTimer = setInterval(nextSlide, 5000);
    }
}

function renderOnlyPromoGrid(books, container) {
    if (books.length === 0) {
        container.innerHTML = "<p style='text-align:center; grid-column: 1/-1;'>Наразі немає активних акцій.</p>";
        return;
    }
    container.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="badge ${book.status === 'new' ? 'new' : 'discount'}">
                ${book.status === 'new' ? 'Новинка' : 'Акція'}
            </div>
            <img src="${book.cover}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p class="author">${book.author}</p>
                <div class="price-tag">
                    ${book.oldPrice ? `<span class="old-price">${book.oldPrice} ₴</span>` : ''}
                    <span class="current-price">${book.price} ₴</span>
                </div>
                <button class="buy-btn">Детальніше</button>
            </div>
        </div>`).join('');
}

function renderSlide(index) {
    const container = document.getElementById('promo-carousel');
    const book = carouselItems[index];
    if (!book || !container) return;

    const oldPriceTag = book.oldPrice ? `<span class="old-price-style">${book.oldPrice} ₴</span>` : '';

    container.innerHTML = `
        <div class="carousel-slide active">
            <div class="slide-content">
                <img src="${book.cover}" alt="${book.title}" class="slide-img">
                <div class="slide-text-block">
                    <span class="slide-tag">${book.status === 'new' ? 'Новинка' : 'Акція'}</span>
                    <h2 class="slide-title">${book.title}</h2>
                    <p class="slide-description">Дізнайтеся більше про цю книгу від ${book.author}</p>
                    <div class="slide-price-container">
                        ${oldPriceTag}
                        <span class="new-price-style">${book.price} ₴</span>
                    </div>
                    <button class="buy-btn-carousel">Купити зараз</button>
                </div>
            </div>
        </div>`;
}

function nextSlide() {
    const activeSlide = document.querySelector('.carousel-slide');
    if (activeSlide) {
        activeSlide.classList.add('exit-right');
        currentSlideIndex = (currentSlideIndex + 1) % carouselItems.length;
        setTimeout(() => renderSlide(currentSlideIndex), 800);
    }
}

function initHomePage() {
    const recSection = document.querySelector('.recommendations');
    if (!recSection) return;

    let recGrid = recSection.querySelector('.book-grid');
    if (recGrid && recGrid.children.length > 0) return; 

    if (!recGrid) {
        recGrid = document.createElement('div');
        recGrid.className = 'book-grid';
        recSection.appendChild(recGrid);
    }

    let homeBooks = [];
    if (allBooks.bestsellers) homeBooks = homeBooks.concat(allBooks.bestsellers);
    
    Object.keys(allBooks).forEach(cat => {
        const promo = allBooks[cat].filter(b => b.status === 'sale' || b.status === 'new');
        homeBooks = homeBooks.concat(promo);
    });

    const unique = [...new Map(homeBooks.map(item => [item.title, item])).values()];

    recGrid.innerHTML = unique.slice(0, 12).map(book => {
        const badge = book.status === 'sale' ? '<div class="badge discount">Акція</div>' : 
                     (book.status === 'new' ? '<div class="badge new">Новинка</div>' : '');
        
        return `
            <div class="book-card">
                ${badge}
                <img src="${book.cover || 'book2.jpg'}" class="book-cover" onerror="this.src='book2.jpg'">
                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                    <div class="price-tag">
                        ${book.oldPrice ? `<span class="old-price">${book.oldPrice} ₴</span>` : ""}
                        <span class="current-price">${book.price} ₴</span>
                    </div>
                    <button class="buy-btn">Детальніше</button>
                </div>
            </div>
        `;
    }).join('');
}

window.onload = function() {
    const isSalePage = document.getElementById('promo-carousel');
    const isHomePage = document.querySelector('.recommendations');
    const catalogGrid = document.getElementById('books-container');

    if (isSalePage) {
        initSalePage();
    } else if (isHomePage) {
        initHomePage();
    } else if (catalogGrid) {
        showBooks('bestsellers');
    }
};