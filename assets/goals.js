/* Цели Яндекс.Метрики. Идентификаторы должны совпадать с целями типа
   «JavaScript-событие» в счётчике:
   whatsapp_click - клик по любой ссылке WhatsApp
   form_whatsapp  - верно заполненная форма на главной
   group_request  - обращение по группе (ссылка или форма) */
(() => {
  const COUNTER = 111997479
  const send = (goal, params) => { if (typeof window.ym === 'function') window.ym(COUNTER, 'reachGoal', goal, params) }
  const page = location.pathname

  // Слушаем window: счётчик загружается по первому клику там же и к этому моменту уже создаёт ym
  window.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href*="wa.me/"]')
    if (!link) return
    send('whatsapp_click', { page })
    if (link.dataset.goal === 'group' || page.startsWith('/gruppovaya-terapiya/')) send('group_request', { page })
  })

  // Вызывает форма на главной после проверки полей
  window.sendFormGoal = (format) => {
    send('form_whatsapp', { format })
    if (format.startsWith('Групповая')) send('group_request', { page })
  }
})()
