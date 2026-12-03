// Адаптация первого сезона «След ведёт домой».
// Сюжетные места, для которых пока нет точного канона, оставлены нейтральными.
// Выборы меняют реплики/путь чтения, но не переписывают ключевые события сезона.
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready(); tg.expand();
  try { tg.setHeaderColor("#111713"); tg.setBackgroundColor("#101512"); } catch (_) {}
}

const scenes = {
  wake: {
    chapter:"ГЛАВА 1 · ДОМ", time:"УТРО · ЛЕТО", bg:"early", caption:"Комната Макса",
    speaker:"РАССКАЗЧИК",
    text:"Макс приходит в себя на полу. Над ним — Лиза. Она разбудила его и пытается понять, как он оказался здесь.\n\nЗа окном обычное летнее утро. Но сам Макс не может толком объяснить, что произошло ночью.",
    choices:[["Подняться и ответить матери","mother"],["Сначала попытаться вспомнить ночь","memory"]]
  },
  mother: {
    chapter:"ГЛАВА 1 · ДОМ", time:"УТРО · ЛЕТО", bg:"early", caption:"Комната Макса",
    speaker:"ЛИЗА",
    text:"— Макс, ты опять спал на полу. Ты что-нибудь помнишь?\n\nМакс пытается подобрать слова. Проще всего объяснить это тем, что он снова ходил во сне.",
    choices:[["Сказать, что, наверное, опять ходил во сне","sleepwalk"],["Признаться, что ничего не помнишь","memory"]]
  },
  memory: {
    chapter:"ГЛАВА 1 · ДОМ", time:"УТРО · ЛЕТО", bg:"early", caption:"Комната Макса",
    speaker:"МАКС",
    text:"— Не знаю. Ничего не помню.\n\nЛиза внимательно смотрит на сына. Она явно обеспокоена, но не продолжает расспросы.",
    choices:[["Продолжить разговор с Лизой","sleepwalk"]]
  },
  sleepwalk: {
    chapter:"ГЛАВА 1 · ДОМ", time:"УТРО · ЛЕТО", bg:"early", caption:"Комната Макса",
    speaker:"ЛИЗА",
    text:"— Тебе нужно немного сменить обстановку. Съезди к Вере. Арина и Женя поедут с тобой.\n\nМакс не сразу отвечает. Поездка в Заречье означает возвращение туда, где прошло немало его летних каникул.",
    choices:[["Согласиться поехать","departure"],["Спросить, почему именно сейчас","departureQuestion"]]
  },
  departureQuestion: {
    chapter:"ГЛАВА 1 · ДОМ", time:"ПОЗЖЕ", bg:"early", caption:"Разговор с Лизой",
    speaker:"ЛИЗА",
    text:"— Думаю, вам всем будет полезно побыть у Веры. Не спорь хотя бы сегодня, Макс.\n\nРазговор заканчивается. Решение о поездке принято.",
    choices:[["Собраться в дорогу","departure"]]
  },
  departure: {
    chapter:"ГЛАВА 1 · ДОРОГА", time:"ДЕНЬ · ЛЕТО", bg:"zarechye", caption:"Дорога в Заречье",
    speaker:"РАССКАЗЧИК",
    text:"Макс отправляется в Заречье вместе с Ариной и Женей. Дорога постепенно уводит их от города.\n\nДля Макса это не просто деревня. Это место, которое он с детства считал вторым домом.",
    choices:[["Посмотреть на знакомые места","arrival"],["Поговорить с Ариной","sister"]]
  },
  sister: {
    chapter:"ГЛАВА 1 · ДОРОГА", time:"ДЕНЬ · ЛЕТО", bg:"zarechye", caption:"По дороге",
    speaker:"АРИНА",
    text:"Арина пытается поддержать разговор. Впереди поездка к Вере и несколько дней вдали от привычной городской жизни.\n\nМакс переводит взгляд на дорогу. Некоторые места кажутся ему удивительно знакомыми.",
    choices:[["Продолжить путь","arrival"]]
  },
  arrival: {
    chapter:"ГЛАВА 1 · ЗАРЕЧЬЕ", time:"ДЕНЬ · ЛЕТО", bg:"zarechye", caption:"Заречье",
    speaker:"РАССКАЗЧИК",
    text:"Заречье встречает их летней тишиной. Здесь живёт Вера, здесь остались друзья детства Макса.\n\nНа какое-то время городские проблемы кажутся далёкими.",
    choices:[["Отправиться к Вере","vera"],["Осмотреть знакомую деревню","villageWalk"]]
  },
  villageWalk: {
    chapter:"ГЛАВА 1 · ЗАРЕЧЬЕ", time:"ДЕНЬ · ЛЕТО", bg:"zarechye", caption:"Улица деревни",
    speaker:"РАССКАЗЧИК",
    text:"Улицы почти не изменились. Летний воздух, старые дома и знакомые дороги возвращают Макса в детство.\n\nВпереди — встреча с теми, кого он давно не видел.",
    choices:[["Пойти к дому Веры","vera"]]
  },
  vera: {
    chapter:"ГЛАВА 1 · ДОМ ВЕРЫ", time:"ДЕНЬ · ЛЕТО", bg:"house", caption:"Дом Веры",
    speaker:"ВЕРА",
    text:"Вера встречает внуков. Дом снова наполняется голосами и привычной суетой.\n\nМакс оказывается в месте, которое всегда воспринимал как второй дом.",
    choices:[["Остаться с семьёй","friends"],["Выйти во двор","friends"]]
  },
  friends: {
    chapter:"ГЛАВА 1 · ЛЕТО В ЗАРЕЧЬЕ", time:"ВЕЧЕР · ЛЕТО", bg:"zarechye", caption:"Встреча с друзьями",
    speaker:"РАССКАЗЧИК",
    text:"Постепенно Макс возвращается к привычному ритму деревенской жизни. Встречи, разговоры и летние дни на время отодвигают тревогу.\n\nСреди тех, с кем он проводит время, — Антон.",
    choices:[["Провести время с Антоном и остальными","anton"],["Немного побыть одному","anton"]]
  },
  anton: {
    chapter:"ГЛАВА 1 · ЛЕТО В ЗАРЕЧЬЕ", time:"ВЕЧЕР · ЛЕТО", bg:"evening", caption:"Заречье",
    speaker:"РАССКАЗЧИК",
    text:"День проходит в компании друзей. Антон — часть этой привычной летней жизни. Пока ничто не выглядит предвестником того, что произойдёт дальше.\n\nДля Макса это просто ещё один день в Заречье.",
    choices:[["Завершить день","night"]]
  },
  night: {
    chapter:"ГЛАВА 1 · НОЧЬ", time:"НОЧЬ · ЛЕТО", bg:"evening", caption:"Заречье ночью",
    speaker:"РАССКАЗЧИК",
    text:"Ночь сменяет летний вечер. Время идёт, а события начинают складываться в цепочку, смысл которой Макс пока не понимает.\n\nНа следующий день всё изменится.",
    choices:[["Продолжить","antonDeath"]]
  },
  antonDeath: {
    chapter:"ГЛАВА 1 · ПОСЛЕ СОБЫТИЙ", time:"ПОЗЖЕ", bg:"evening", caption:"Заречье",
    speaker:"РАССКАЗЧИК",
    text:"Антон погиб.\n\nПосле его смерти привычная жизнь в Заречье уже не может продолжаться как прежде. Полиция начинает разбираться в произошедшем, и Максу предстоит ответить на вопросы.",
    choices:[["Перейти к допросу","interrogation"]]
  },
  interrogation: {
    chapter:"ГЛАВА 1 · ДОПРОС", time:"ВЕЧЕР", bg:"police", caption:"Помещение для допросов",
    speaker:"ПОЛИЦЕЙСКИЙ",
    text:"— Максим, давай ещё раз. Расскажи, что тебе известно о смерти Антона.\n\nНапротив Макса сидит сотрудник полиции. Вопрос звучит спокойно, но разговор явно не будет простым.",
    choices:[["«Я уже всё рассказал»","interrogation2"],["«Я не понимаю, почему вы спрашиваете меня»","interrogation2"]]
  },
  interrogation2: {
    chapter:"КОНЕЦ ГЛАВЫ 1", time:"ВЕЧЕР", bg:"police", caption:"Допрос Макса",
    speaker:"ПОЛИЦЕЙСКИЙ",
    text:"Полицейский делает пометку и снова смотрит на Макса.\n\n— Хорошо. Тогда начнём с самого начала.\n\nМакс молчит. Он ещё не знает, насколько далеко заведёт его эта история.",
    choices:[["Завершить главу","chapterEnd"]]
  },
  chapterEnd: {
    chapter:"КОНЕЦ ГЛАВЫ 1", time:"", bg:"police", caption:"След ведёт домой",
    speaker:"РАССКАЗЧИК",
    text:"ГЛАВА 1 ЗАВЕРШЕНА.\n\nМакса допрашивают в связи со смертью Антона.\n\nПродолжение — в следующей главе.",
    choices:[["Вернуться в начало главы","wake"]]
  }
};

let current = "wake";
let history = [];
const $ = id => document.getElementById(id);

function render() {
  const s = scenes[current];
  $("chapter").textContent = s.chapter;
  $("time").textContent = s.time;
  $("sceneCaption").textContent = s.caption;
  $("speaker").textContent = s.speaker;
  $("dialogue").textContent = s.text;
  $("scene").className = "scene " + s.bg;
  const list = $("choices");
  list.innerHTML = "";
  s.choices.forEach(([label,target]) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = label;
    button.addEventListener("click", () => {
      history.push(current);
      current = target;
      render();
      window.scrollTo({top:0,behavior:"smooth"});
      tg?.HapticFeedback?.selectionChanged();
    });
    list.appendChild(button);
  });
  $("backBtn").disabled = history.length === 0;
  $("status").textContent = current === "chapterEnd" ? "Глава 1 завершена" : "Глава 1 · Первый сезон";
}
function save() {
  try {
    localStorage.setItem("sled-vedet-domoy-save",JSON.stringify({current,history}));
    $("status").textContent = "Сохранение записано на этом устройстве.";
    tg?.HapticFeedback?.notificationOccurred("success");
  } catch { $("status").textContent = "Не удалось сохранить игру."; }
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem("sled-vedet-domoy-save") || "null");
    if (!data || !scenes[data.current]) throw new Error();
    current = data.current;
    history = Array.isArray(data.history) ? data.history.filter(x => scenes[x]) : [];
    render();
    $("status").textContent = "Сохранение загружено.";
  } catch { $("status").textContent = "Сохранение не найдено."; }
}
$("backBtn").addEventListener("click",()=>{if(history.length){current=history.pop();render();}});
$("saveBtn").addEventListener("click",save);
$("loadBtn").addEventListener("click",load);
$("menuBtn").addEventListener("click",()=>{$("status").textContent="След ведёт домой · Демо первой главы";});
if(tg?.BackButton){tg.BackButton.show();tg.BackButton.onClick(()=>{if(history.length){current=history.pop();render();}else{tg.close();}});}
render();
