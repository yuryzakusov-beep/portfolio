(() => {
 const answers = {
   order:'Опишите, что сейчас занимает время и какой результат вам нужен. Можно начать с одной небольшой задачи.',
   payment:'Сумму и способ оплаты согласуем после уточнения задачи. Если форма помечена как тестовая, деньги не списываются.',
   existing:'Укажите название проекта, что должно было произойти и что получилось. Не присылайте пароли, коды и реквизиты карт.'
 };
 const topics={order:'Новая задача', payment:'Оплата', existing:'Помощь по проекту'};
 for (const box of document.querySelectorAll('[data-aiaaa-support]')) {
  const picker=box.querySelector('select'), note=box.querySelector('textarea');
  const answer=box.querySelector('[data-support-answer]'), link=box.querySelector('[data-support-chat]');
  const make=()=> {
   const k=picker.value;
   answer.textContent=answers[k]||answers.order;
   const msg='Здравствуйте! AIAAA, '+(topics[k]||topics.order)+'.'+(note.value.trim()?' '+note.value.trim():'');
   link.href='https://t.me/yury_zakusov?text='+encodeURIComponent(msg);
  };
  picker.addEventListener('change',make); note.addEventListener('input',make);make();
 }
})();
