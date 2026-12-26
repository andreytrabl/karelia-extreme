'use strict';
const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const nav = $('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const images = {
  dawn:'Иллюстрация утреннего озера с лодкой у причала',
  cottage:'Двухэтажный коттедж', hall:'Гостиная коттеджа', kitchen:'Кухня коттеджа',
  bedroom:'Спальня на втором этаже', economy:'Дом «Эконом»', summer:'Летняя кухня',
  sauna:'Баня на дровах', steam:'Парная', lounge:'Комната отдыха',
  bbq:'Зона барбекю', hut:'Изба на острове', shore:'Берег Энгозера'
};
const slides = ['dawn','cottage','economy','sauna','bbq'];
let slide = 0;
const scene = $('.scene');
function showSlide(offset) {
  slide = (slide + offset + slides.length) % slides.length;
  const key = slides[slide];
  const photo = scene.querySelector('img');
  photo.src = key + '.webp';
  photo.alt = images[key];
  scene.classList.toggle('fade', false);
  void photo.offsetWidth;
  scene.classList.add('fade');
  $('#current').textContent = String(slide + 1).padStart(2, '0');
  $('progress').value = slide + 1;
}
$('.bar .prev').onclick = () => showSlide(-1);
$('.bar .next').onclick = () => showSlide(1);

const info = $('#info');
const booking = $('#booking');
const request = $('#request');
const f = request.elements;
const properties = {
  cottage: {limit:8, photos:['cottage','hall','kitchen','bedroom'], text:[
    '150 м² · до 8 гостей · от 14 000 ₽ за сутки',
    'На первом этаже — гостиная с большим столом, кухня с посудой и микроволновой печью, душ, туалет и стиральная машина. Запас воды — 1 200 л в сутки.',
    'Наверху три спальни на двоих, троих и троих. Две выходят на балкон. Во дворе можно готовить на мангале, в казане и коптильне.'
  ]},
  economy: {limit:5, photos:['economy','summer'], text:[
    '60 м² · до 5 гостей по тарифу · от 6 000 ₽ за сутки',
    'Дом с печью, открытой и закрытой верандами. Внутри есть газовая плита, холодильник, телевизор и умывальник. Мангал у крыльца, туалет на улице в 5 м от дома.',
    'Раз в два дня можно бесплатно помыться в бане без парной. Если вас шестеро, уточните размещение по телефону.'
  ]},
  sauna: {limit:4, rate:10000, photos:['sauna','steam','lounge'], text:[
    'Баня в 20 метрах от коттеджа. Внутри финская сауна на дровах, помывочная, раздевалка и комната отдыха с диванами и большим столом.',
    'С 10:00 до 17:00 первые два часа стоят 5 000 ₽ для компании до пяти человек. Дополнительный час — 1 500 ₽. На другое время цену согласуем отдельно.',
    'Здесь также можно остановиться на ночь. Проживание в доме-бане для четырёх гостей стоит 10 000 ₽ за сутки. Для почасового заказа парной позвоните Николаю по номеру +7 910 941-79-48.'
  ],action:'Запросить проживание'},
  hut: {limit:5, rate:5500, photos:['hut','shore'], text:[
    'До 5 гостей · 5 500 ₽ за сутки за всю избу',
    'Рыбацкая изба на берегу острова подойдёт для выезда на несколько дней. Заброску по озеру оплачивают отдельно. Стоимость и время встречи на пристани уточните у проводника.'
  ]},
  bbq: {photos:['bbq','summer'], text:[
    'Рядом с летней кухней есть площадка для барбекю. Вечером можно собраться у огня и приготовить ужин на свежем воздухе.',
    'Если понадобится казан или коптильня, сообщите об этом в комментарии к бронированию.'
  ], action:'Выбрать дом'},
  about: {title:'База «Оружейник»', photos:['shore','cottage','economy','sauna','bbq'], text:[
    'Мы в посёлке Энгозеро на севере Карелии. От домов до озера всего 50 метров. На берегу — наша пристань и два лодочных гаража.',
    'На базе есть навес для машин и 12-метровый гараж для сборки байдарок. Гостям поможем проложить маршрут по воде, встретить группу и отвезти её к началу сплава.',
    'Адрес базы — Лоухский район, посёлок Энгозеро, ул. Пионерская, 11. Координаты — 65.784156, 33.922308.'
  ]},
  photos: {title:'Фотографии базы',photos:['cottage','economy','sauna','bbq','hall','kitchen','bedroom','summer','steam','lounge','hut','shore'],text:[]},
  privacy: {title:'Политика обработки персональных данных', text:[
    'Бронирование','Администрация базы «Оружейник» в посёлке Энгозеро принимает запросы на адрес nikolai-tula@mail.ru. По вопросам персональных данных можно обратиться по тому же адресу или по телефону +7 910 941-79-48.',
    'Какие данные нужны','Имя и телефон нужны для ответа и согласования бронирования. Почта и комментарий в форме необязательны. В письме также будут указаны дом, даты и количество гостей. Не указывайте паспортные данные, номера карт и сведения о других людях.',
    'Как передаётся заявка','Расчёт и подготовка текста происходят в браузере. Сайт не записывает заявку на сервер и не сохраняет её в локальной базе. При выборе почты текст передаётся в почтовое приложение, при копировании — в буфер обмена устройства. Письмо попадает к администрации после отправки вами и содержит адрес отправителя.',
    'Хранение и отзыв согласия','Обработка обращения ограничена целью согласования поездки. Для уточнения, удаления сведений или отзыва согласия напишите администрации с адреса, с которого обращались. Сроки хранения переписки уточняйте у администрации. Почтовые сервисы обрабатывают сообщения по своим правилам.',
    'Технические данные','На странице нет рекламных счётчиков. Хостинг GitHub Pages регистрирует IP-адреса посетителей в целях безопасности. Карты, соцсети и другие внешние сайты открываются только при переходе по ссылкам и применяют свои правила обработки данных.'
  ]},
  consent: {title:'Согласие на обработку данных', text:[
    'Отправляя письмо, я даю согласие администрации базы отдыха «Оружейник» по адресу Республика Карелия, посёлок Энгозеро, ул. Пионерская, 11 на получение, хранение и использование указанных мною имени, телефона, электронной почты, параметров поездки и комментария для ответа и согласования бронирования.',
    'Согласие действует до завершения рассмотрения заявки и согласования брони или до моего отзыва. Отозвать согласие можно письмом на nikolai-tula@mail.ru. Согласие не распространяется на рекламные рассылки.'
  ]}
};
let active, index;
const gallery = $('.gallery');
function changePhoto(delta) {
  const arr = properties[active].photos;
  index = (index + delta + arr.length) % arr.length;
  const key = arr[index];
  $('#photo').src = key + '.webp';
  $('#photo').alt = images[key];
  $('#number').textContent = (index + 1) + ' / ' + arr.length;
  if (active === 'photos') $('#info-title').textContent = images[key];
}
$('.gallery .prev').onclick = () => changePhoto(-1);
$('.gallery .next').onclick = () => changePhoto(1);
info.addEventListener('keydown', e => {
  if (gallery.hidden) return;
  if (e.key === 'ArrowLeft') changePhoto(-1);
  if (e.key === 'ArrowRight') changePhoto(1);
});
function swipe(element, action) {
  let start;
  element.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null}, {passive:true});
  element.addEventListener('touchend', e => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(start.clientY - e.changedTouches[0].clientY)) action(Math.sign(dx));
    start = null;
  }, {passive:true});
}
swipe(gallery, changePhoto);
swipe($('.hero'), showSlide);
function openInfo(key) {
  active = key;
  index = 0;
  const item = properties[key];
  $('#info-title').textContent = item.title || images[key];
  gallery.hidden = !item.photos;
  if (item.photos) changePhoto(0);
  $('#copy').replaceChildren(...item.text.map(line => {
    const tag = document.createElement(key === 'privacy' && line.length < 50 ? 'h3' : 'p');
    tag.textContent = line;
    return tag;
  }));
  const reserve = $('#reserve');
  reserve.hidden = !item.photos;
  reserve.textContent = item.action || 'Уточнить даты';
  reserve.dataset.book = item.limit ? key : 'cottage';
  info.showModal();
  info.scrollTop = 0;
}
document.addEventListener('click', e => {
  const control = e.target.closest('button');
  if (control !== menu) toggleMenu(false);
  if (control?.dataset.info) openInfo(control.dataset.info);
  if (control?.dataset.book) {
    if (info.open) info.close();
    f.house.value = control.dataset.book;
    updateCapacity();
    showEditor();
    booking.showModal();
    booking.scrollTop = 0;
  }
});
for (const modal of [info, booking]) {
  modal.querySelector('.close').onclick = () => modal.close();
  modal.onclick = e => {
    const box = modal.getBoundingClientRect();
    if (e.target === modal && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) modal.close();
  };
}

const rates = [
  ['Июнь',6,6,14000,6000], ['Июль',7,7,15000,7000],
  ['Август',8,8,16000,8000], ['Сентябрь–октябрь',9,10,15000,7000]
];
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
for (const [label,,,cottage,economy] of rates) {
  const row = $('#seasons').insertRow();
  for (const cell of [label,money(cottage),money(economy)]) row.insertCell().textContent = cell;
}
const day = 86400000;
function cost(key, from, until) {
  const total = (until - from) / day;
  if (properties[key].rate) return total * properties[key].rate;
  if (total > 153) return null;
  let amount = 0;
  for (let time = from; time < until; time += day) {
    const month = new Date(time).getUTCMonth() + 1;
    const tariff = rates.find(([,first,last]) => first <= month && month <= last);
    if (!tariff) return null;
    amount += tariff[key === 'cottage' ? 3 : 4];
  }
  return amount;
}
const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
function updateEstimate() {
  const start = f.arrival.valueAsNumber, end = f.leave.valueAsNumber;
  const key = f.house.value;
  f.arrival.min = today();
  f.leave.min = new Date((start || Date.parse(today())) + day).toISOString().slice(0,10);
  const output = request.querySelector('output');
  if (!start || !end) output.textContent = 'Укажите даты для расчёта проживания';
  else if (f.arrival.value < f.arrival.min) output.textContent = 'Заезд возможен с сегодняшнего дня';
  else if (end <= start) output.textContent = 'Выезд должен быть позже заезда';
  else {
    const sum = cost(key,start,end);
    output.textContent = 'Ночей: ' + (end-start)/day + ' · ' + (sum ? 'Ориентировочно ' + money(sum) : 'Цена по запросу') + (key === 'hut' ? ' + доставка' : '');
  }
}
function updateCapacity() {
  const max = properties[f.house.value].limit;
  const selected = Math.min(max,Number(f.guests.value) || 2);
  f.guests.replaceChildren(...Array.from({length:max},(_,i) => new Option(String(i+1),String(i+1))));
  f.guests.value = String(selected);
  updateEstimate();
}
f.house.onchange = updateCapacity;
f.arrival.oninput = f.leave.oninput = updateEstimate;
for (const field of [f.guest, f.phone, f.email, f.note]) field.oninput = () => field.setCustomValidity('');
const statusLine = $('#ready [role=status]');
function clearDraft() {
  $('#mail').removeAttribute('href');
  $('#ready textarea').value = '';
  statusLine.textContent = '';
}
function showEditor() {
  clearDraft();
  $('#ready').hidden = true;
  request.hidden = false;
  booking.scrollTop = 0;
}
$('#edit').onclick = showEditor;
booking.addEventListener('close', () => {
  clearDraft();
  request.reset();
});
const dateLabel = d => d.value.split('-').reverse().join('.');
request.onsubmit = e => {
  e.preventDefault();
  updateEstimate();
  const phone = f.phone.value.trim();
  if (!/\p{L}/u.test(f.guest.value)) f.guest.setCustomValidity('Введите ваше имя');
  if (!/^\+?[\d\s()\-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,''))) f.phone.setCustomValidity('Проверьте телефон. Нужны от 7 до 15 цифр.');
  if (!request.reportValidity()) return;
  const body = [
    'Здравствуйте! Прошу уточнить наличие и стоимость размещения.',
    f.house.selectedOptions[0].textContent + ', гостей: ' + f.guests.value,
    'Заезд: ' + dateLabel(f.arrival) + ', выезд: ' + dateLabel(f.leave),
    request.querySelector('output').textContent,
    'Имя: ' + f.guest.value.trim(), 'Телефон: ' + phone,
    f.email.value && 'Почта: ' + f.email.value,
    f.note.value.trim(), 'Согласие на обработку данных для ответа на заявку даю.'
  ].filter(Boolean).join('\r\n');
  $('#ready textarea').value = body;
  $('#mail').href = 'mailto:nikolai-tula@mail.ru?subject=' + encodeURIComponent('Заявка на бронь — Энгозеро') + '&body=' + encodeURIComponent(body);
  request.hidden = true;
  $('#ready').hidden = false;
  booking.scrollTop = 0;
  $('#mail').focus();
};
$('#clip').onclick = async () => {
  const text = $('#ready textarea');
  try {
    await navigator.clipboard.writeText(text.value);
    statusLine.textContent = 'Текст скопирован. Вставьте его в письмо и отправьте.';
  } catch {
    text.focus();
    text.select();
    statusLine.textContent = 'Скопируйте выделенный текст вручную.';
  }
};
