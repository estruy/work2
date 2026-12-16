/* ==========================================================
   menu.js — страница «Меню».
   Читает data/menu.json и выводит карточки (повторяющиеся блоки).
   ========================================================== */

var list = document.getElementById('menu-list');

/* Создаёт HTML одной карточки по данным из JSON */
function cardHTML(item) {
  return '<article class="card">' +
    '<img src="img/' + item.image + '" alt="' + item.name + '">' +
    '<div class="card-body">' +
      '<h3>' + item.name + '</h3>' +
      '<p>' + item.description + '</p>' +
      '<div class="price">' + item.price + ' ₽</div>' +
    '</div>' +
  '</article>';
}

loadJSON('data/menu.json')
  .then(function (items) {
    list.innerHTML = items.map(cardHTML).join('');
  })
  .catch(function (error) {
    showError(list, error);
  });
