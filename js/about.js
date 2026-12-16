/* ==========================================================
   about.js — страница «О студенте и программе».
   Читает data/student.json и заполняет разделы страницы.
   ========================================================== */

/* HTML карточки человека (студент, руководитель, менеджер) */
function personHTML(photo, fullName, role, email, linksHTML) {
  return '<div class="person">' +
    '<img src="img/' + photo + '" alt="' + fullName + '">' +
    '<div>' +
      '<h3>' + fullName + '</h3>' +
      '<p>' + role + '</p>' +
      '<p>Эл. почта: <a href="mailto:' + email + '">' + email + '</a></p>' +
      linksHTML +
    '</div>' +
  '</div>';
}

loadJSON('data/student.json')
  .then(function (data) {
    /* Образовательная программа */
    document.getElementById('program-box').innerHTML =
      '<div class="program">' +
        '<h3>' + data.program.name + '</h3>' +
        '<p>' + data.program.description + '</p>' +
        '<p><a href="' + data.program.url + '" target="_blank" rel="noopener">' +
          data.program.urlText + ' ↗</a></p>' +
      '</div>';

    /* Студент: ссылки на контрольные работы */
    var works =
      '<p><a href="' + data.student.work1.url + '" target="_blank" rel="noopener">' +
        data.student.work1.title + ' ↗</a></p>' +
      '<p><a href="' + data.student.work2.url + '" target="_blank" rel="noopener">' +
        data.student.work2.title + ' ↗</a></p>';

    document.getElementById('student-box').innerHTML = personHTML(
      data.student.photo, data.student.fullName, data.student.role, data.student.email, works);

    /* Руководитель и менеджер: ссылка на личную страницу */
    function pageLink(person) {
      return '<p><a href="' + person.pageUrl + '" target="_blank" rel="noopener">Страница на сайте ↗</a></p>';
    }

    document.getElementById('head-box').innerHTML = personHTML(
      data.head.photo, data.head.fullName, data.head.role, data.head.email, pageLink(data.head));

    document.getElementById('manager-box').innerHTML = personHTML(
      data.manager.photo, data.manager.fullName, data.manager.role, data.manager.email, pageLink(data.manager));
  })
  .catch(function (error) {
    showError(document.getElementById('program-box'), error);
  });
