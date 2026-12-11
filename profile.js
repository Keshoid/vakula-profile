const profile = typeof oksanaProfile === 'undefined' ? null : oksanaProfile;
const likesKey = profile?.likesKey ?? 'vakula-wall-likes';

const photos = profile?.photos ?? [
  { image: 'church', title: 'Расписываю храм', description: 'В кузне молот звенит, а под церковным сводом у меня кисть в руке.' },
  { image: 'flight', title: 'Лечу с чёртом', description: 'Оседлал я нечистого, и помчались мы в Петербург над снегами.' },
  { image: 'forge', title: 'Тружусь в кузне', description: 'Покуда железо горячо, молоту моему отдыха нет.' },
  { image: 'slippers', title: 'Достал черевички', description: 'Вот они, царицыны черевички. Сам привезу их Оксане.' },
  { image: 'oksana-scene', title: 'Повидал Оксану', description: 'А Оксана уж и без черевичек согласна была за меня пойти.' }
];

const friends = profile?.friends ?? [
  { image: 'oksana', title: 'Оксана', description: 'Дочка Чуба. Ради неё я и за черевичками к царице отправился.' },
  { image: 'solokha', title: 'Солоха', description: 'Моя матушка. Говорят, по ночам на метле летает.' },
  { image: 'devil', title: 'Чёрт', description: 'Доставил меня в Петербург. Всю дорогу ворчал.' },
  { image: 'patsyuk', title: 'Пузатый Пацюк', description: 'Бывший запорожец. У него даже вареники сами в рот прыгают.' },
  { image: 'chub', title: 'Чуб', description: 'Оксанин отец, зажиточный казак из Диканьки.' },
  { image: 'panas', title: 'Кум Панас', description: 'Чубов кум. Вместе они отправились в гости в самый разгар метели.' }
];

const portrait = profile?.portrait ?? { image: 'vakula', title: 'Вакула', description: 'Кузнец из Диканьки.' };
const art = (name) => 'art/' + name + '.webp';

document.querySelector('#photo-grid').innerHTML = photos.map((photo, index) =>
  '<button class="photo" type="button" data-photo="' + index + '"><figure><img src="' + art(photo.image) + '" alt=""><figcaption>' + photo.title + '</figcaption></figure></button>'
).join('');

document.querySelector('#friend-grid').innerHTML = friends.map((friend, index) =>
  '<button class="friend" type="button" data-friend="' + index + '"><img src="' + art(friend.image) + '" alt=""><span>' + friend.title + '</span></button>'
).join('');

const posts = profile?.posts ?? [
  { author: friends[0], date: 'Рождественское утро', text: 'С Рождеством, Вакула! Приходи к нам, как отзвонят. А черевички можешь и дома оставить. Я и так тебе рада.', likes: 12 },
  { author: portrait, date: 'Рождественское утро · поделился записью', text: 'Вот бы и у меня в кузне клещи сами в руки прыгали!', quote: { author: friends[3], date: 'В сочельник', text: 'Коли вареник никак не летит тебе в рот, проверь сперва сметану. Без доброй сметаны и варенику лететь неохота.' }, likes: 9 },
  { author: friends[1], date: 'В сочельник', text: 'С Рождеством, сынку! Вернёшься с мороза, заходи в хату. Кутья на столе, да и узвар ещё тёплый.', likes: 6 },
  { author: portrait, date: 'В сочельник', text: 'Молот нынче отложил. Вышел за порог, а над Диканькой ни зги не видать. И куда это месяц запропастился?', likes: 7 }
];

const byline = (post) => '<header class="byline"><img src="' + art(post.author.image) + '" alt=""><div><div class="author">' + post.author.title + '</div><div class="date">' + post.date + '</div></div></header>';
const wall = document.querySelector('#posts');
const likes = new Set();
try {
  for (const index of JSON.parse(localStorage.getItem(likesKey) || '[]')) likes.add(index);
} catch {}

wall.innerHTML = posts.map((post, index) => {
  const repost = post.quote ? '<blockquote class="repost">' + byline(post.quote) + '<p>' + post.quote.text + '</p></blockquote>' : '';
  return '<article class="post" data-mine="' + (post.author === portrait) + '">' + byline(post) + '<p>' + post.text + '</p>' + repost
    + '<button class="react" type="button" data-like="' + index + '" aria-pressed="false"></button></article>';
}).join('');

function showLike(button) {
  const index = Number(button.dataset.like);
  const pressed = likes.has(index);
  const total = posts[index].likes + Number(pressed);
  button.setAttribute('aria-pressed', String(pressed));
  button.setAttribute('aria-label', 'Отметка «Нравится», всего ' + total);
  button.innerHTML = '<span aria-hidden="true">' + (pressed ? '♥' : '♡') + '</span>' + total;
}

for (const button of wall.querySelectorAll('.react')) {
  showLike(button);
  button.addEventListener('click', () => {
    const index = Number(button.dataset.like);
    if (likes.has(index)) likes.delete(index);
    else likes.add(index);
    showLike(button);
    try { localStorage.setItem(likesKey, JSON.stringify([...likes])); } catch {}
  });
}

const filters = document.querySelectorAll('[data-filter]');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    for (const post of wall.querySelectorAll('.post')) post.hidden = filter.dataset.filter === 'mine' && post.dataset.mine === 'false';
  });
}

const viewer = document.querySelector('#viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerTitle = document.querySelector('#viewer-title');
const viewerDescription = document.querySelector('#viewer-description');
const viewerNav = document.querySelector('.viewer-nav');
let activePhoto = null;

function showViewer(item, index = null) {
  activePhoto = index;
  viewerImage.src = art(item.image);
  viewerImage.alt = item.title;
  viewerTitle.textContent = item.title;
  viewerDescription.textContent = item.description;
  viewerNav.hidden = index === null;
  if (!viewer.open) viewer.showModal();
}

for (const button of document.querySelectorAll('[data-photo]')) {
  button.addEventListener('click', () => {
    if (button.dataset.photo === 'portrait') showViewer(portrait);
    else {
      const index = Number(button.dataset.photo);
      showViewer(photos[index], index);
    }
  });
}

for (const button of document.querySelectorAll('[data-friend]')) {
  button.addEventListener('click', () => showViewer(friends[Number(button.dataset.friend)]));
}

function switchPhoto(direction) {
  if (activePhoto === null) return;
  const index = (activePhoto + direction + photos.length) % photos.length;
  showViewer(photos[index], index);
}

document.querySelector('#prev').addEventListener('click', () => switchPhoto(-1));
document.querySelector('#next').addEventListener('click', () => switchPhoto(1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') switchPhoto(-1);
  if (event.key === 'ArrowRight') switchPhoto(1);
});
