
const DATA = {
  html: {
    title: "HTML",
    head: "Тег",
    cats: {
      "Документтин түзүлүшү": `
<!DOCTYPE html>~Документтин HTML5 экенин билдирет~Файлдын башында
<html>~Бүтүндөй HTML документ~Бардык элементтерди камтыйт
<head>~Кызматтык маалыматтар~Мета жана CSS туташтыруу
<title>~Барактын аталышы~Браузердин өтмөгүндө
<meta>~Метамаалымат~Коддоо жана экран өлчөмү
<link>~Тышкы файл~CSS туташтыруу
<style>~Ички CSS~Стиль жазуу
<script>~JavaScript коду~Скрипт кошуу
<body>~Көрүнүүчү бөлүк~Барактын мазмуну`,
      "Текст жана аталыштар": `
<h1>~Эң чоң аталыш~Негизги тема
<h2>~Экинчи деңгээлдеги аталыш~Бөлүмдүн аты
<h3>~Үчүнчү деңгээлдеги аталыш~Бөлүмчө
<p>~Абзац~Кадимки текст
<br>~Жаңы сап~Сапты бөлүү
<hr>~Тематикалык бөлгүч~Бөлүмдөрдү ажыратуу
<pre>~Форматы сакталган текст~Код көрсөтүү
<blockquote>~Узун цитата~Цитата берүү`,
      "Форматтоо": `
<strong>~Маанилүү текст~Маанисин баса белгилөө
<em>~Басым берилген текст~Сөзгө басым жасоо
<b>~Калың текст~Ачкыч сөз
<i>~Курсив текст~Термин
<u>~Асты сызылган текст~Белгилөө
<mark>~Белгиленген текст~Маанилүү бөлүк
<small>~Кичине текст~Кошумча маалымат
<del>~Өчүрүлгөн текст~Эски маалымат
<ins>~Кошулган текст~Жаңы маалымат
<code>~Код тексти~Команда көрсөтүү`,
      "Шилтемелер": `
<a>~Шилтеме~Башка баракка өтүү
<nav>~Навигация бөлүгү~Меню түзүү`,
      "Сүрөттөр жана мультимедиа": `
<img>~Сүрөт~Сүрөт көрсөтүү
<picture>~Ыңгайлашуучу сүрөт~Экранга жараша сүрөт
<video>~Видео~Видео көрсөтүү
<audio>~Аудио~Үн чыгаруу
<source>~Медиа булагы~Видео же аудио булагы
<iframe>~Башка барак~Сырткы баракты көрсөтүү
<canvas>~Графика аянты~JavaScript менен тартуу`,
      "Тизмелер": `
<ul>~Белгиленген тизме~Тартипсиз тизме
<ol>~Номерленген тизме~Кадамдар
<li>~Тизме элементи~Тизменин бир пункту
<dl>~Сүрөттөмө тизмеси~Терминдер
<dt>~Термин~Аталышы
<dd>~Түшүндүрмө~Терминдин мааниси`,
      "Таблицалар": `
<table>~Таблица~Маалыматтарды жайгаштыруу
<tr>~Таблица катары~Катар түзүү
<th>~Башкы уяча~Мамычанын аталышы
<td>~Маалымат уячасы~Маалымат жазуу
<thead>~Таблицанын башы~Аталыштар
<tbody>~Таблицанын негизги бөлүгү~Маалыматтар
<tfoot>~Таблицанын аягы~Жыйынтык`,
      "Формалар": `
<form>~Форма~Маалымат жөнөтүү
<input>~Киргизүү талаасы~Маалымат алуу
<textarea>~Көп саптуу талаа~Узун текст
<button>~Баскыч~Аракет аткаруу
<select>~Тандоо тизмеси~Вариант тандоо
<option>~Тандоо варианты~Тизменин пункту
<label>~Талаанын аталышы~Input менен байланыш
<fieldset>~Талаалар тобу~Форманы бөлүү`,
      "Семантикалык тегдер": `
<header>~Баш бөлүк~Логотип жана башкы меню
<main>~Негизги мазмун~Барактын башкы бөлүгү
<section>~Тематикалык бөлүм~Мазмунду бөлүү
<article>~Өз алдынча мазмун~Макала же пост
<aside>~Кошумча мазмун~Каптал бөлүк
<footer>~Төмөнкү бөлүк~Байланыш маалыматы
<figure>~Иллюстрация блогу~Сүрөт жана мазмун
<figcaption>~Иллюстрациянын жазуусу~Сүрөткө түшүндүрмө`
    }
  },

  css: {
    title: "CSS",
    head: "Касиет",
    cats: {
      "Текст жана шрифт": `
color~Тексттин түсү~color: white
font-size~Шрифт өлчөмү~font-size: 18px
font-family~Шрифт түрү~font-family: Arial
font-weight~Шрифт калыңдыгы~font-weight: bold
font-style~Шрифт стили~font-style: italic
text-align~Текстти тегиздөө~text-align: center
text-decoration~Тексттин сызыгы~text-decoration: underline
text-transform~Тамгалардын форматы~text-transform: uppercase
line-height~Саптар аралыгы~line-height: 1.5
letter-spacing~Тамгалар аралыгы~letter-spacing: 2px`,
      "Фон жана түстөр": `
background~Фонду орнотот~background: black
background-color~Фон түсү~background-color: white
background-image~Фон сүрөтү~background-image: url(image.jpg)
background-size~Фон өлчөмү~background-size: cover
background-position~Фон орду~background-position: center
background-repeat~Фондун кайталанышы~background-repeat: no-repeat
opacity~Тунуктук~opacity: 0.5
box-shadow~Блоктун көлөкөсү~box-shadow: 0 4px 10px black`,
      "Өлчөмдөр": `
width~Туурасы~width: 300px
height~Бийиктиги~height: 200px
min-width~Минималдуу туурасы~min-width: 100px
max-width~Максималдуу туурасы~max-width: 1200px
min-height~Минималдуу бийиктик~min-height: 100px
max-height~Максималдуу бийиктик~max-height: 500px
box-sizing~Өлчөм эсептөө ыкмасы~box-sizing: border-box
aspect-ratio~Тараптар катышы~aspect-ratio: 16 / 9`,
      "Margin жана Padding": `
margin~Сырткы аралык~margin: 20px
margin-top~Үстүнкү сырткы аралык~margin-top: 10px
margin-bottom~Астыңкы сырткы аралык~margin-bottom: 10px
margin-left~Сол сырткы аралык~margin-left: 10px
margin-right~Оң сырткы аралык~margin-right: 10px
padding~Ички аралык~padding: 20px
padding-top~Үстүнкү ички аралык~padding-top: 10px
padding-bottom~Астыңкы ички аралык~padding-bottom: 10px
padding-left~Сол ички аралык~padding-left: 10px
padding-right~Оң ички аралык~padding-right: 10px`,
      "Border": `
border~Чек сызык~border: 1px solid black
border-width~Чек калыңдыгы~border-width: 2px
border-style~Чек стили~border-style: dashed
border-color~Чек түсү~border-color: red
border-radius~Бурчтарды жумурулайт~border-radius: 10px
outline~Сырткы контур~outline: 2px solid blue`,
      "Flexbox": `
display~Элементтин көрсөтүлүшү~display: flex
flex-direction~Элементтердин багыты~flex-direction: column
justify-content~Негизги ок боюнча тегиздөө~justify-content: center
align-items~Кесилиш ок боюнча тегиздөө~align-items: center
flex-wrap~Кийинки сапка өткөрүү~flex-wrap: wrap
flex-grow~Чоңоюу мүмкүнчүлүгү~flex-grow: 1
flex-shrink~Кичирейүү мүмкүнчүлүгү~flex-shrink: 0
flex-basis~Баштапкы өлчөм~flex-basis: 200px
gap~Элементтер аралыгы~gap: 20px`,
      "Grid": `
display~Grid режимин иштетет~display: grid
grid-template-columns~Мамычаларды түзөт~repeat(3, 1fr)
grid-template-rows~Катарларды түзөт~100px auto
grid-column~Мамычаларды ээлейт~grid-column: 1 / 3
grid-row~Катарларды ээлейт~grid-row: 1 / 3
grid-area~Аймакты аныктайт~grid-area: header`,
      "Position": `
position~Жайгашуу режимин аныктайт~position: absolute
top~Үстүнкү аралыгы~top: 0
right~Оң аралыгы~right: 0
bottom~Астыңкы аралыгы~bottom: 0
left~Сол аралыгы~left: 0
z-index~Катмар тартиби~z-index: 10`,
      "Animation жана Transition": `
transition~Өзгөрүүнү жылмакай кылат~transition: 0.3s
transition-duration~Өзгөрүү убактысы~transition-duration: 1s
animation~Анимация иштетет~animation: move 2s
animation-duration~Анимация узактыгы~animation-duration: 2s
animation-delay~Анимациянын кечигүүсү~animation-delay: 1s
animation-iteration-count~Кайталоо саны~animation-iteration-count: infinite`,
      "Башка касиеттер": `
cursor~Курсордун көрүнүшү~cursor: pointer
overflow~Ашкан мазмун~overflow: hidden
visibility~Көрүнүү абалы~visibility: hidden
float~Элементти капталга жайгаштырат~float: left
clear~Float таасирин токтотот~clear: both
filter~Визуалдык эффект~filter: blur(3px)
transform~Элементти өзгөртөт~transform: rotate(20deg)
scroll-behavior~Жылдыруу жүрүшү~scroll-behavior: smooth`
    }
  },

  js: {
    title: "JavaScript",
    head: "Команда / Метод",
    cats: {
      "Өзгөрмөлөр": `
let~Өзгөрмө жарыялайт~let age = 18
const~Туруктуу өзгөрмө~const name = "Ali"
var~Эски өзгөрмө жарыялоо~var x = 10`,
      "Маалымат түрлөрү": `
String~Тексттик маалымат~"Hello"
Number~Сандык маалымат~25
Boolean~Чын же жалган~true
Undefined~Мааниси берилбеген~let x
Null~Бош маани~let x = null
Object~Объект~{name: "Ali"}
Array~Массив~[1, 2, 3]
typeof~Маалымат түрүн аныктайт~typeof 25`,
      "Операторлор": `
+~Кошуу~5 + 3
-~Кемитүү~5 - 3
*~Көбөйтүү~5 * 3
/~Бөлүү~10 / 2
%~Калдык табуу~10 % 3
===~Катуу салыштыруу~5 === 5
!==~Тең эмес~5 !== 3
&&~Жана~true && false
||~Же~true || false
!~Тескери логика~!true`,
      "Шарттар": `
if~Шартты текшерет~if (age > 18)
else~Башка учурда~else {}
else if~Кошумча шарт~else if (age > 10)
switch~Бир нече вариантты текшерет~switch(day)
case~Вариантты аныктайт~case 1:
break~Аткарууну токтотот~break
? :~Кыска шарт оператору~age > 18 ? "Ооба" : "Жок"`,
      "Циклдер": `
for~Кайталоо цикли~for(let i=0;i<5;i++)
while~Шарт аткарылганча кайталайт~while(x < 5)
do while~Жок дегенде бир жолу аткарат~do {} while(x)
for...of~Массив маанилерин айланат~for (const x of arr)
for...in~Объект ачкычтарын айланат~for (const x in obj)
continue~Кийинки айлампага өтөт~continue`,
      "Функциялар": `
function~Функция түзөт~function hello() {}
return~Маани кайтарат~return 10
=>~Жебе функция~x => x * 2
setTimeout()~Кечигип аткарат~setTimeout(fn, 1000)
setInterval()~Кайталап аткарат~setInterval(fn, 1000)`,
      "Массивдер": `
push()~Аягына элемент кошот~arr.push(4)
pop()~Акыркы элементти өчүрөт~arr.pop()
shift()~Биринчи элементти өчүрөт~arr.shift()
unshift()~Башына элемент кошот~arr.unshift(0)
map()~Жаңы массив түзөт~arr.map(x => x * 2)
filter()~Шартка туура келгендерди тандайт~arr.filter(x => x > 5)
find()~Биринчи ылайыктуу элементти табат~arr.find(x => x > 5)
forEach()~Ар бир элементке аракет аткарат~arr.forEach(fn)
includes()~Маани барбы текшерет~arr.includes(5)
join()~Элементтерди сапка бириктирет~arr.join(", ")`,
      "DOM": `
querySelector()~Элементти табат~document.querySelector(".box")
querySelectorAll()~Бардык элементтерди табат~document.querySelectorAll("p")
getElementById()~ID боюнча табат~document.getElementById("title")
createElement()~Жаңы элемент түзөт~document.createElement("div")
append()~Элемент кошот~parent.append(child)
remove()~Элементти өчүрөт~element.remove()
textContent~Текстти өзгөртөт~element.textContent = "Hello"
innerHTML~HTML мазмунун өзгөртөт~element.innerHTML = "<b>Hello</b>"
classList.add()~Класс кошот~element.classList.add("active")
classList.remove()~Классты өчүрөт~element.classList.remove("active")
classList.toggle()~Классты алмаштырат~element.classList.toggle("active")`,
      "Events": `
addEventListener()~Окуяны угат~button.addEventListener("click", fn)
click~Басуу окуясы~"click"
input~Талаага маалымат киргизүү~"input"
change~Маани өзгөрүү окуясы~"change"
submit~Форма жөнөтүү~"submit"
keydown~Клавиша басуу~"keydown"
preventDefault()~Демейки аракетти токтотот~event.preventDefault()`,
      "LocalStorage": `
localStorage.setItem()~Маалымат сактайт~localStorage.setItem("name", "Ali")
localStorage.getItem()~Маалымат окуйт~localStorage.getItem("name")
localStorage.removeItem()~Бир маалыматты өчүрөт~localStorage.removeItem("name")
localStorage.clear()~Бардык маалыматты өчүрөт~localStorage.clear()
JSON.stringify()~Объектти сапка айлантат~JSON.stringify(obj)
JSON.parse()~Сапты объектке айлантат~JSON.parse(data)`,
      "Асинхрондук JavaScript": `
Promise~Келечектеги жыйынтыкты билдирет~new Promise()
then()~Ийгиликтүү жыйынтыкты иштетет~promise.then(fn)
catch()~Катаны кармайт~promise.catch(fn)
finally()~Ар дайым аткарылат~promise.finally(fn)
async~Асинхрондук функция түзөт~async function load()
await~Promise жыйынтыгын күтөт~await fetch(url)
fetch()~Серверден маалымат алат~fetch(url)`
    }
  }
};

const main = document.querySelector("#main");
const menu = document.querySelector("#menu");
const q = document.querySelector("#q");
const cards = document.querySelector("#cards");
const homeBtn = document.querySelector("#homeBtn");

const escapeHTML = value =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

function getRows(text) {
  return text.trim().split("\n").map(line => {
    const parts = line.split("~");
    return [parts[0] || "", parts[1] || "", parts[2] || ""];
  });
}

function createTable(head, data) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>${escapeHTML(head)}</th>
            <th>Түшүндүрмөсү</th>
            <th>Колдонулушу</th>
          </tr>
        </thead>
        <tbody>
          ${data.map(row => `
            <tr>
              <td>${escapeHTML(row[0])}</td>
              <td>${escapeHTML(row[1])}</td>
              <td>${escapeHTML(row[2])}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderSearch(term) {
  let result = "";
  let total = 0;

  for (const section of Object.values(DATA)) {
    for (const [category, content] of Object.entries(section.cats)) {
      const found = getRows(content).filter(row =>
        row.join(" ").toLowerCase().includes(term)
      );

      if (found.length) {
        total += found.length;
        result += `
          <div class="result-group">
            <h2>${escapeHTML(section.title)} / ${escapeHTML(category)}</h2>
            ${createTable(section.head, found)}
          </div>
        `;
      }
    }
  }

  main.innerHTML = `
    <h1>Издөө жыйынтыгы</h1>
    <p class="result-count">Табылган жазуулар: ${total}</p>
    ${result || '<p>Эч нерсе табылган жок. Башка сөз жазып көр.</p>'}
  `;

  menu.innerHTML = "";
}

function render() {
  const term = q.value.trim().toLowerCase();

  if (term) {
    renderSearch(term);
    return;
  }

  const [key, index = "0"] = location.hash.slice(1).split("-");
  const section = DATA[key];

  if (!section) {
    menu.innerHTML = "";
    main.innerHTML = `
      <div class="empty-state">
        <span>⌘</span>
        <h2>Бөлүмдү танда</h2>
        <p>HTML, CSS же JavaScript карточкасын бас.</p>
      </div>
    `;
    return;
  }

  const categories = Object.keys(section.cats);
  const categoryIndex = Number(index);
  const category = categories[categoryIndex] || categories[0];

  menu.innerHTML = categories.map((name, i) => `
    <a href="#${key}-${i}" class="${i === categoryIndex ? "on" : ""}">
      ${escapeHTML(name)}
    </a>
  `).join("");

  main.innerHTML = `
    <h1>${escapeHTML(category)}</h1>
    ${createTable(section.head, getRows(section.cats[category]))}
  `;
}

function goHome() {
  q.value = "";
  location.hash = "";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

q.addEventListener("input", render);

window.addEventListener("hashchange", () => {
  q.value = "";
  render();

  document.querySelector(".content-section")
    .scrollIntoView({ behavior: "smooth", block: "start" });
});

homeBtn.addEventListener("click", goHome);

document.querySelector(".logo").addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

menu.addEventListener("click", event => {
  if (event.target.closest("a")) {
    q.value = "";
  }
});

cards.addEventListener("click", () => {
  q.value = "";
});

render();
