document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {

  // ===== Мобильное меню =====
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('nav--open');
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => nav.classList.remove('nav--open'));
    });
  }

  // ===== Полоса прогресса прокрутки в шапке =====
  const progress = document.querySelector('.header__progress span');
  if (progress) {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // ===== Плавное появление блоков =====
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ===== Демо-чат =====
  const chatBody = document.getElementById('chatBody');
  const suggestions = document.getElementById('chatSuggestions');

  if (chatBody && suggestions) {
    const answers = {
      status: 'Уточните, пожалуйста, номер заказа — я сразу сообщу его статус. Обычно заказ доставляется в течение 2–5 дней после оформления.',
      return: 'Оформить возврат можно в личном кабинете маркетплейса в разделе «Мои заказы» → «Вернуть товар». Если заказ ещё не доставлен — просто отмените его. Если уже получен — приложите товар в оригинальной упаковке.',
      size: 'Размерная сетка указана в карточке товара. Если сомневаетесь — сообщите ваши параметры (рост, объём груди/талии), и я помогу подобрать.',
      operator: 'Передаю диалог оператору. Среднее время ожидания — 2–3 минуты. Пожалуйста, оставайтесь на связи.'
    };

    suggestions.querySelectorAll('.suggestion').forEach(btn => {
      btn.addEventListener('click', function () {
        const key = this.dataset.q;
        if (!key) return;

        // Сообщение пользователя
        const userMsg = document.createElement('div');
        userMsg.className = 'msg msg--user';
        userMsg.textContent = this.textContent.trim();
        chatBody.appendChild(userMsg);
        chatBody.scrollTop = chatBody.scrollHeight;

        // Скрыть подсказки
        suggestions.style.display = 'none';

        // Ответ бота с задержкой
        setTimeout(() => {
          const botMsg = document.createElement('div');
          botMsg.className = 'msg msg--bot';
          botMsg.textContent = answers[key] || 'Спасибо за вопрос! Передаю его оператору.';
          chatBody.appendChild(botMsg);
          chatBody.scrollTop = chatBody.scrollHeight;

          setTimeout(() => {
            suggestions.style.display = 'flex';
          }, 2000);
        }, 700);
      });
    });
  }

  // ===== Форма заявки =====
  const form = document.getElementById('leadForm');
  const notice = document.getElementById('formNotice');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const marketplace = form.marketplace.value;

      if (!name || name.length < 2) {
        showNotice('Пожалуйста, укажите имя (минимум 2 символа).', 'err');
        return;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        showNotice('Проверьте корректность email.', 'err');
        return;
      }
      if (!marketplace) {
        showNotice('Выберите маркетплейс.', 'err');
        return;
      }

      showNotice('Демонстрационная форма — данные не отправляются. Спасибо, ' + name + '!', 'ok');
      form.reset();
    });
  }

  function showNotice(text, type) {
    if (!notice) return;
    notice.hidden = false;
    notice.textContent = text;
    notice.className = 'form__notice form__notice--' + type;
    clearTimeout(showNotice.timer);
    showNotice.timer = setTimeout(() => { notice.hidden = true; }, 6000);
  }
});
