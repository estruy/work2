/* ==========================================================
   order.js — страница «Заказ».
   Подставляет напитки из data/menu.json в выпадающий список.
   Если файл не загрузился, остаются напитки, записанные в HTML.
   ========================================================== */

var select = document.getElementById('drink');

loadJSON('data/menu.json')
  .then(function (items) {
    select.innerHTML = items.map(function (item) {
      return '<option value="' + item.name + '">' + item.name + ' — ' + item.price + ' ₽</option>';
    }).join('');
  })
  .catch(function () {
    /* ничего не делаем: запасные варианты уже есть в HTML */
  });
