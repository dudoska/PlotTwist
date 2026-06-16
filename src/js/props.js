const propNames = {
  "1": "Попкорн-ведро \"Клифф\"",
  "2": "Худи \"Red Button\"",
  "3": "Футболка \"Испорченный сценарий\"",
  "4": "Стикерпак \"Спойлер\"",
  "5": "Носки \"Случайный кадр\"",
  "6": "Набор карточек \"Спасатель вечеринок\"",
  "7": "Брелок \"Кнопка саботажа\"",
  "8": "Расширение для браузера \"PlotTwist\"",
  "9": "Настольная игра \"PlotTwist\"",
  "10": "Брелок \"Cаботажник\""
};

const propDescriptions = {
  "1": "Вкуснейший карамельный попкорн в фирменном ведерке с изображением Клиффа. Каждое зерно заряжено спонтанностью.",
  "2": "Удобное худи с капюшоном и принтом легендарной красной кнопки. Защищает от холода и скучных сценариев.",
  "3": "Стильная оверсайз футболка с надписью 'Испорченный сценарий'. Для тех, кто предпочитает импровизацию правилам.",
  "4": "Набор наклеек с цитатами Клиффа и кадрами из ваших будущих жизненных твистов. Водостойкие и яркие.",
  "5": "Носки со светящимся неоновым принтом случайного кадра. Придают +10 к скорости передвижения к вашим целям.",
  "6": "Карточная игра для вечеринок, которая растопит любой лед и добавит щепотку кинематографичного безумия в любой вечер.",
  "7": "Металлический брелок в форме кнопки саботажа. Помогает напомнить себе, что правила созданы для того, чтобы их нарушать.",
  "8": "Расширение, которое превращает скучные веб-страницы в интерактивные сцены с неожиданными сюжетными поворотами.",
  "9": "Захватывающая настольная игра для 2-6 игроков. Станьте режиссером собственной судьбы и обыграйте Клиффа.",
  "10": "Небольшой, но прочный брелок, обозначающий ваше членство в секретном клубе саботажников обыденности."
};

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('props-grid');
  if (!grid) return;

  const modalOverlay = document.createElement('div');
  modalOverlay.id = 'prop-modal';
  modalOverlay.className = 'prop-modal-overlay';
  modalOverlay.innerHTML = `
    <div class="prop-modal-content">
      <button class="prop-modal-close" id="modal-close-btn">&times;</button>
      <h2 id="modal-title" class="modal-title"></h2>
      <p id="modal-description" class="modal-description"></p>
    </div>
  `;
  document.body.appendChild(modalOverlay);

  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const closeBtn = document.getElementById('modal-close-btn');

  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal(nameText, descText) {
    modalTitle.textContent = nameText;
    modalDescription.textContent = descText;
    modalOverlay.classList.add('active');
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
  }

  for (let i = 1; i <= 10; i++) {
    const card = document.createElement('div');
    card.className = 'prop-card';

    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'prop-img-wrapper';

    const img = document.createElement('img');
    img.className = 'prop-img';
    img.src = `../img/props/${i}.webp`;
    img.alt = propNames[i.toString()] || `TEST Prop #${i}`;
    imgWrapper.appendChild(img);

    const info = document.createElement('div');
    info.className = 'prop-info';

    const name = document.createElement('h3');
    name.className = 'prop-name';
    name.textContent = propNames[i.toString()] || `TEST Prop #${i}`;

    const price = document.createElement('span');
    price.className = 'prop-price';
    price.textContent = `${(i * 350) + 150} ₽`;

    info.appendChild(name);
    info.appendChild(price);

    card.appendChild(imgWrapper);
    card.appendChild(info);

    card.addEventListener('click', () => {
      const description = propDescriptions[i.toString()] || "Описание временно отсутствует.";
      openModal(name.textContent, description);
    });

    grid.appendChild(card);
  }
});
