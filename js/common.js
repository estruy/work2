/* ==========================================================
   common.js — код, общий для всех страниц:
   1) единая шапка, навигация и подвал (строятся из одного списка);
   2) выделение текущей страницы;
   3) кнопка-бургер для мобильных;
   4) функции загрузки данных из JSON-файлов.
   ========================================================== */

/* Список страниц сайта. Чтобы добавить страницу — добавьте строку сюда */
var PAGES = [
  { file: 'index.html', title: 'Главная' },
  { file: 'menu.html',  title: 'Меню' },
  { file: 'about.html', title: 'О студенте и программе' },
  { file: 'order.html', title: 'Заказ' }
];

/* Имя текущего файла из адреса (для пустого пути считаем главной) */
function currentFile() {
  var name = location.pathname.split('/').pop();
  return name === '' ? 'index.html' : name;
}

/* Строим шапку и навигацию */
function buildHeader() {
  var header = document.getElementById('top');
  var current = currentFile();

  var links = PAGES.map(function (page) {
    var cls = (page.file === current) ? ' class="active"' : '';
    return '<a href="' + page.file + '"' + cls + '>' + page.title + '</a>';
  }).join('');

  header.className = 'site-header';
  header.innerHTML =
    '<div class="header-top">' +
      '<a class="brand" href="index.html">' +
        '<img src="img/logo.png" alt="Логотип">' +
        '<span>Кофейня «Зерно»</span>' +
      '</a>' +
      '<button class="burger" type="button" aria-label="Меню">☰</button>' +
    '</div>' +
    '<nav class="site-nav" id="site-nav">' + links + '</nav>';

  /* Бургер раскрывает и скрывает меню на телефоне */
  header.querySelector('.burger').addEventListener('click', function () {
    document.getElementById('site-nav').classList.toggle('open');
  });
}

/* Строим подвал */
function buildFooter() {
  var footer = document.getElementById('footer');
  footer.className = 'site-footer';
  footer.textContent = 'Учебный сайт · HTML, CSS, JS · ' + new Date().getFullYear();
}

/* Загрузка JSON-файла. Возвращает Promise с данными */
function loadJSON(url) {
  return fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error('Не удалось загрузить ' + url + ' (код ' + response.status + ')');
    }
    return response.json();
  });
}

/* Показать сообщение об ошибке внутри элемента */
function showError(element, error) {
  element.innerHTML =
    '<div class="error"><b>Ошибка загрузки данных.</b> ' + error.message +
    '<br>Если вы открыли файл двойным щелчком, запустите сайт через сервер ' +
    '(Live Server в VS Code или GitHub Pages) — браузер не читает JSON с диска.</div>';
}

buildHeader();
buildFooter();
