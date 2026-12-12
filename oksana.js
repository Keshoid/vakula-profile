const oksanaProfile = (() => {
  const portrait = { image: 'oksana', title: 'Оксана', description: 'Дочь казака Чуба из Диканьки.' };
  const vakula = { image: 'vakula', title: 'Вакула', description: 'Наш кузнец. Я-то в шутку попросила черевички, а он и впрямь за ними отправился.' };
  const chub = { image: 'chub', title: 'Чуб', description: 'Мой отец. В сочельник отправился в гости с кумом Панасом.' };

  return {
    portrait,
    likesKey: 'oksana-wall-likes',
    friends: [
      vakula,
      chub,
      { image: 'solokha', title: 'Солоха', description: 'Вакулина мать.' },
      { image: 'panas', title: 'Кум Панас', description: 'Батюшкин кум. Вместе они вышли из хаты как раз перед метелью.' }
    ],
    photos: [
      { image: 'oksana-ribbons', title: 'Лента к сочельнику', description: 'Вплетаю алую ленту в косу. При свечах она кажется ещё ярче.' },
      { image: 'oksana-beads', title: 'Мои коралловые бусы', description: 'К красной ленте подбираю бусы. Эти берегу для праздника.' },
      { image: 'oksana-carols', title: 'Колядуем с подругами', description: 'Взяли звезду и отправились по хатам петь колядки.' },
      { image: 'oksana-window', title: 'У окна в сочельник', description: 'На улице уже стихло. Смотрю, не покажется ли Вакула на дороге.' }
    ],
    posts: [
      { author: portrait, date: 'Рождественское утро', text: 'Вакула вернулся! Увидела его и обрадовалась так, что про черевички и думать забыла.', likes: 14 },
      { author: vakula, date: 'Рождественское утро', text: 'С Рождеством, Оксана! Зайду к вам и с Чубом поговорю, коли он дома.', likes: 10 },
      { author: portrait, date: 'Поздно вечером', text: 'Подруги разошлись, а мне всё не спится. Напрасно я Вакулу дразнила. Где он теперь?', likes: 8 },
      { author: portrait, date: 'В сочельник · поделилась записью', text: 'А мы с подругами всё равно пойдём колядовать, коли снег уляжется.', quote: { author: chub, date: 'В сочельник', text: 'С кумом вышли за порог, а метёт так, что и собственной хаты не видать.' }, likes: 6 }
    ]
  };
})();
