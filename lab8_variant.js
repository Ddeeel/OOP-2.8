console.log("--------------- Part 1 ---------------");

function Book(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
}

Book.prototype.getSummary = function() {
    return `Книга "${this.title}" написана автором ${this.author} у ${this.year} році.`;
};

const myFavoriteBook = new Book("Гаррі Поттер", "Дж. К. Роулінг", 1997);
const schoolBook = new Book("Хіба ревуть воли...", "Панас Мирний", 1880);

console.log(myFavoriteBook.getSummary());
console.log(schoolBook.getSummary());

const isProtoCorrect = myFavoriteBook.__proto__ === Book.prototype;
console.log(`Чи вказує __proto__ на Book.prototype? -> ${isProtoCorrect}`);

Array.prototype.getLastElement = function() {
    return this[this.length - 1];
};

const testArray = [10, 20, 50, 100, 999];
console.log(`Останній елемент масиву [${testArray}]:`, testArray.getLastElement());

console.log("\n--------------- Part 2 ---------------");

class Publication {
    constructor(title, year) {
        this.title = title;
        this.year = year;
    }

    static type = 'General Publication';

    static isRecent(publicationYear) {
        return publicationYear > 2020;
    }
}

console.log(`Тип публікації: ${Publication.type}`);
console.log(`Чи є 2022 рік "свіжим"? -> ${Publication.isRecent(2022)}`);

class Magazine extends Publication {
    #isDigital;

    constructor(title, year, issue) {
        super(title, year);
        this.issue = issue;
        this.#isDigital = false;
    }

    get digitalStatus() {
        return this.#isDigital;
    }

    set setDigital(value) {
        this.#isDigital = value;
    }

    getYearInfo() {
        return `Рік: ${this.year}`;
    }
}

class Newspaper extends Magazine {
    getYearInfo() {
        return super.getYearInfo() + " (видається щоденно).";
    }
}

const morningPaper = new Newspaper("Kyiv Post", 2024, 365);
console.log(morningPaper.getYearInfo());

console.log("\n--------------- Part 3 ---------------");

const genericPub = new Publication("Science Journal", 2019);
const vogueMag = new Magazine("Vogue", 2023, 12);

console.log("genericPub є Publication?", genericPub instanceof Publication);
console.log("vogueMag є Magazine?", vogueMag instanceof Magazine);
console.log("vogueMag є Publication?", vogueMag instanceof Publication);