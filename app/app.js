const key = 'prompt-library-v1';
const library = document.querySelector('#library');
const search = document.querySelector('#search');
const editor = document.querySelector('#editor');
const form = document.querySelector('#form');
const titleInput = document.querySelector('#title');
const descriptionInput = document.querySelector('#description');
const bodyInput = document.querySelector('#body');
const editorFields = [titleInput, descriptionInput, bodyInput];
const reminderSection = document.querySelector('#test-reminder');
const reminderCards = document.querySelector('#reminder-cards');
const notice = document.querySelector('#notice');
const githubSetup = {
  id: 'github-setup',
  title: 'Создать репозитории GitHub и включить Pages',
  description: 'Даёт ссылки для создания приватного и публичного репозиториев, а также для включения GitHub Actions в настройках Pages.',
  body: `Подготовь ссылки для создания двух отдельных репозиториев GitHub для проекта [НАЗВАНИЕ ПРОЕКТА]. Мой аккаунт GitHub — nicolenkoe.

Предложи короткое имя проекта латиницей и сразу дай три кликабельные ссылки:

1. Создать публичный репозиторий <имя-проекта>-downloads для сайта GitHub Pages, установщиков, инструкций и релизов.
   Ссылка: https://github.com/new?name=<имя-проекта>-downloads&visibility=public
   В форме я должен проверить, что выбран Public.

2. Создать приватный репозиторий <имя-проекта> для исходников, тестов и инструкций по сборке.
   Ссылка: https://github.com/new?name=<имя-проекта>&visibility=private
   В форме я должен проверить, что выбран Private.

3. Открыть настройки GitHub Pages публичного репозитория.
   Ссылка: https://github.com/nicolenkoe/<имя-проекта>-downloads/settings/pages
   После создания репозитория я открою эту ссылку и выберу Build and deployment → Source → GitHub Actions. Также дай прямую ссылку на вкладку Actions, где можно посмотреть ход публикации.

Во всех ссылках подставь реальные имена без угловых скобок. Рядом укажи будущий публичный адрес сайта: https://nicolenkoe.github.io/<имя-проекта>-downloads/

Когда я сообщу, что создал репозитории и выбрал GitHub Actions, проверь оба репозитория. Перед загрузкой исходников подтверди, что репозиторий приватный. Веди разработку в отдельной ветке development. Подготовь workflow публикации сайта в публичном репозитории и проверь общедоступный адрес после успешного запуска.`
};
const projectTemplates = [
  {
    "id": "silero-video",
    "title": "Видеоинструкция с голосом Silero Ксения",
    "description": "Задаёт сценарий, озвучку, оформление, субтитры и проверки видеоинструкции.",
    "body": "Сделай видеоинструкцию для приложения [НАЗВАНИЕ ПРИЛОЖЕНИЯ]. Повтори голос и оформление инструкции программы «Запись экрана Windows 3.0.2».\n## Голос\nИспользуй Silero TTS, модель `v4_ru.pt`, голос `kseniya`, язык русский, частота дискретизации 48 000 Гц. Включи `put_accent=True`, `put_yo=True` и `return_ts=True`, чтобы получить временные метки слов.\n[Скачать модель](https://models.silero.ai/models/tts/ru/v4_ru.pt)\n```python\nmodel = torch.package.PackageImporter(\"v4_ru.pt\").load_pickle(\n    \"tts_models\", \"model\"\n)\naudio, timestamps = model.apply_tts(\n    text=текст,\n    speaker=\"kseniya\",\n    sample_rate=48000,\n    put_accent=True,\n    put_yo=True,\n    return_ts=True\n)\n```\nСохрани естественный тембр, скорость и высоту голоса. Без музыки и звуковых эффектов. Замену голоса предварительно согласуй со мной.\nОзвучка должна звучать спокойно и понятно, без заиканий, повторов и обрывов. Сложные сокращения и числа записывай так, как их нужно произносить. Проблемные фразы перезаписывай отдельно.\n## Сценарий и демонстрация\nСначала изучи приложение и составь пошаговый сценарий только по работающим функциям. Записывай настоящий интерфейс и используй безопасные учебные данные.\n- Называешь кнопку — покажи её.\n- Говоришь «нажмите» — курсор нажимает.\n- Меняешь настройку — покажи новое значение.\n- Говоришь о результате — покажи результат.\nПривязывай действия и подсветку к временным меткам слов. Действие должно происходить во время соответствующей фразы с расхождением не больше секунды. Выделяй кнопку красной рамкой толщиной около 4 пикселей. Переноси рамку вслед за объяснением и убирай при смене окна.\n## Оформление\n- Видео 1920×1080, 25 кадров/с.\n- Слева — настоящий интерфейс с видимым курсором.\n- Справа — тёмная панель `#111b23`. Акцентный цвет `#70edbb`.\n- На панели — название инструкции, номер шага и короткая крупная подпись.\n- Шрифт DejaVu Sans или хорошо читаемый аналог с кириллицей.\n- Добавь русские субтитры VTT. Оставляй небольшие паузы между шагами.\n## Экспорт\n- MP4, H.264, `yuv420p`.\n- Звук AAC, 48 кГц, около 96 кбит/с.\n- Нормализация `loudnorm=I=-16:TP=-1.5:LRA=11`.\n- Включи `faststart` для быстрого запуска на сайте.\n## Проверка перед публикацией\n1. Полностью декодируй MP4 и проверь отсутствие ошибок.\n2. Проверь весь ролик на чёрные кадры и перекрытия интерфейса.\n3. Визуально проверь каждый шаг и переход между окнами.\n4. Сверь озвучку, курсор, нажатия, подсветку и показанный результат.\n5. Проверь речь распознаванием на пропуски, повторы и обрывы. Отдельно проверь произношение сложных фраз.\n6. Проверь громкость и отсутствие перегруза звука.\n7. Проверь воспроизведение, перемотку, субтитры и запуск со звуком в браузере.\nПубликуй после исправления найденных проблем.\n## Размещение на сайте\nЕсли размещаешь видео на сайте, сделай заметную кнопку ▶ на заставке. Кнопка «Видеоинструкция» должна прокручивать страницу к плееру и запускать видео. Во время загрузки оставляй заставку. Добавь отдельную ссылку на MP4. При замене ролика используй новый адрес файла, чтобы не показывался старый вариант из кеша.\nВ конце пришли ссылку на видео и краткий список фактически выполненных проверок."
  },
  {
    "id": "github-release",
    "title": "Разработка и обновление приложения через GitHub",
    "description": "Задаёт правила для исходников, GitHub Pages, сборок, релизов и доставки обновлений.",
    "body": "Разрабатывай приложение [НАЗВАНИЕ И ОПИСАНИЕ ПРИЛОЖЕНИЯ] и сразу организуй исходники, сайт, публикацию версий и доставку обновлений по следующим правилам.\n## Два отдельных репозитория GitHub\nИспользуй мой аккаунт GitHub. Создай два репозитория для каждого приложения, не размещая его внутри другого моего проекта.\n- `<название-проекта>` — приватный репозиторий с исходниками, тестами и инструкциями по сборке.\n- `<название-проекта>-downloads` — публичный репозиторий для сайта, файлов установки, инструкций и списка версий.\nПеред загрузкой исходников проверь, что первый репозиторий действительно приватный. Ключи подписи, пароли, токены и другие секреты храни вне обоих репозиториев. Если создать репозитории самостоятельно невозможно, дай [прямую ссылку на создание](https://github.com/new) и точные названия. После моего создания проверь репозитории и продолжай.\n## Сайт приложения\nСразу создай и опубликуй отдельный сайт на GitHub Pages публичного репозитория. Сделай полноценную приветственную и рекламную страницу.\n- Назначение приложения, конкретные проблемы, которые оно решает, и основные возможности.\n- Реальные скриншоты и понятные иллюстрации. Обозначай иллюстрации как иллюстрации. Все варианты картинок для моего выбора нумеруй прямо на изображениях.\n- Заметная кнопка скачивания или запуска.\n- Системные требования, установка и первый запуск.\n- Короткая наглядная видеоинструкция с женской русской озвучкой по шаблону «Видеоинструкция с голосом Silero Ксения» из библиотеки «Промпты удачные».\n- Список версий с датами, изменениями и статусом каждой сборки — тестовая, экспериментальная или стабильная.\nПроверь, что сайт удобен на телефоне и компьютере, и открой его по общедоступному адресу после публикации.\n## Платформы и файлы\nВ начале работы согласуй со мной платформы — Android, Windows, браузер или несколько платформ. Подготовь для каждой согласованной платформы готовый результат.\n- Android — APK.\n- Windows — установщик или готовая переносимая сборка.\n- Браузер — опубликованная работающая версия по ссылке.\nУказывай исходники как исходники. Если сборка не получилась, сообщи об этом и объясни причину. Большие установочные файлы размещай в GitHub Releases и добавляй на сайт прямые ссылки. При необходимости используй Google Диск как дополнительное место доставки.\n## Каждый новый релиз\n- Увеличивай номер версии и сохраняй совместимость с пользовательскими данными.\n- Используй прежний ключ подписи для обновлений.\n- Обновляй сайт, список изменений, ссылки скачивания и инструкцию.\n- Проверяй версию, размер, SHA-256 и доступность опубликованного файла.\n- Проверяй установку или запуск в доступной тестовой среде.\n- Указывай, что проверено автоматически и что нужно проверить на моём устройстве.\nОбъявляй релиз опубликованным после проверки доступности файла и сайта. Отмечай сборку стабильной только при наличии результатов проверки.\n## Доставка в чат и на почту\nПосле каждого релиза присылай в чат и дублируй письмом на `[ВАШ EMAIL]` следующие сведения.\n- Номер версии.\n- Прямая ссылка на установочный файл или работающую браузерную версию.\n- Ссылка на сайт.\n- Краткий список изменений.\n- Пронумерованные действия для проверки.\n- Ссылка на наглядную инструкцию с озвучкой.\nЭто постоянное разрешение отправлять на указанный адрес мои сборки, ссылки и инструкции по этим приложениям. Повторное подтверждение для каждого релиза не требуется.\nЕсли файл укладывается в почтовые ограничения и инструмент поддерживает вложения, приложи его. В остальных случаях отправь прямую ссылку. Заранее проверь доступность отправки. Если нужно подключить Gmail или Google Диск, сообщи, какое подключение требуется. Сообщай об отправке письма или загрузке файла после подтверждения инструментом.\n## Обновления приложения\nДля устанавливаемых приложений по возможности сразу добавь проверку обновлений из публичного репозитория проекта.\n- Автоматически проверяй обновления при запуске.\n- Предлагай «Обновить» или «Позже».\n- Проверяй целостность скачанного файла.\n- По умолчанию показывай все новые типы сборок.\n- Добавь выключенную по умолчанию настройку «Только стабильные версии».\nУстанавливай обновление штатным способом с требуемым подтверждением операционной системы. Браузерные обновления публикуй по постоянному адресу.\n## Самостоятельная работа\nВыполняй доступные настройки, сборку, проверки и публикацию самостоятельно. Обращайся ко мне, когда нужен мой доступ, подключение аккаунта или решение, которое нельзя определить из контекста.\nКаждый релиз доводи до публикации и отправки письма в рамках текущей задачи. Не обещай фоновые действия после завершения работы."
  }
];
const androidTestTemplates = [
  {
    "id": "android-rotation",
    "title": "Android — проверка альбомного и портретного режима",
    "description": "Проверяет запуск, поворот экрана и сохранение незавершённой работы на телефоне и планшете.",
    "body": "Включай этот сценарий в обязательный чек-лист каждого Android-теста.\n\n1. На обычном телефоне и планшете начни реальное действие. Например, открой проект, внеси несохранённую правку и выбери объект. Для игры начни заезд, для приложения наблюдения запусти тестовый сеанс. Зафиксируй состояние до перехода.\n2. Поверни экран из портретного режима в альбомный и обратно. Отдельно проверь запуск приложения в обеих ориентациях.\n3. После каждого перехода проверь, что открыт тот же документ, проект или сеанс. Проверь несохранённые правки, выбранный объект, введённые данные и текущий шаг. Убедись, что поворот сам по себе не открывает и не создаёт документ, не дублирует сохранение, не запускает действие повторно и не вызывает вибрацию.\n4. Продолжи начатую работу. Проверь доступность основного действия и убедись, что кнопки и панели не перекрывают важную часть экрана.\n5. Укажи в отчёте версию приложения, устройство и результат каждого запуска и перехода. При проблеме приложи снимки до и после или короткое видео. Отдельно перечисли проверки, недоступные на эмуляторе.\n\nЕсли потребовались исправления, выпусти новую версию и пришли номер версии и прямую ссылку на свежий APK в GitHub для повторной проверки."
  },
  {
    "id": "android-foldable",
    "title": "Android — проверка складных устройств",
    "description": "Проверяет переходы между внешним и внутренним экранами, поворот и работу рядом со сгибом.",
    "body": "Включай этот сценарий в обязательный чек-лист каждого Android-теста.\n\n1. На внешнем экране складного телефона начни реальное действие. Например, открой проект, внеси несохранённую правку, выбери объект и зафиксируй состояние. Для игры начни заезд, для приложения наблюдения запусти тестовый сеанс.\n2. Разложи устройство, продолжи работу на внутреннем экране, затем сложи его и проверь возврат на внешний. Повтори, начав работу на внутреннем экране. Проверяй поворот в каждом положении, где устройство его поддерживает.\n3. После каждого перехода проверь, что открыт тот же документ, проект или сеанс. Проверь несохранённые правки, выбранный объект, введённые данные и текущий шаг. Убедись, что складывание, раскладывание или поворот сами по себе не открывают и не создают документ, не дублируют сохранение, не запускают действие повторно и не вызывают вибрацию.\n4. Продолжи начатую работу. Основное действие должно быть доступно, а кнопки, панели и область сгиба не должны перекрывать важную часть экрана.\n5. Укажи в отчёте версию приложения, устройство и результат каждого перехода. При проблеме приложи снимки до и после или короткое видео. Отдельно укажи, если эмулятор не позволяет проверить складывание, внешний экран или вибрацию. Поворот и изменение размера окна не засчитывай как проверку складывания.\n\nЕсли потребовались исправления, выпусти новую версию и пришли номер версии и прямую ссылку на свежий APK в GitHub для повторной проверки."
  }
];
const releaseTemplate = projectTemplates.find(card => card.id === 'github-release');
const previousReleaseBody = releaseTemplate.body;
releaseTemplate.body += '\n\n' + "Любое порученное изменение доводи до новой версии в рамках текущей задачи. Самостоятельно увеличь номер версии, собери и проверь затронутые платформы, опубликуй релиз на GitHub, обнови сайт и проверь публичные ссылки. После публикации сообщи номер версии и ссылки в чате и отправь письмо. Отдельной команды «жду новую версию» и повторного подтверждения не требуется. Если публикация заблокирована, сообщи причину и что уже готово.";
const releaseBodyBeforeVersionCheck = releaseTemplate.body;
const releaseBodyWithOldCheck = releaseTemplate.body + '\n\n' + "На главном экране показывай текущий номер версии. По нажатию на номер сразу проверяй обновления вручную и показывай результат. При наличии новой версии предложи обновиться. На Android используй тот же механизм проверки и установки, что при автоматической проверке. В браузере проверяй опубликованную версию и предложи перезагрузить страницу.";
releaseTemplate.body += '\n\n' + "На главном экране показывай текущий номер версии. По нажатию на номер сразу проверяй обновления вручную. Если установлена последняя версия, покажи «У вас самая новая версия приложения». Если доступна более новая версия, покажи её номер и предложи скачать её. На Android используй тот же механизм проверки и установки, что при автоматической проверке. Для веб-приложения предложи обновить страницу, чтобы открыть новую версию.";
const previousScrollbarsBody = "Во всём проекте показывай полосы прокрутки («лифты») только при реальной необходимости. Подбирай размеры окон, панелей и полей под содержимое. Переноси длинный текст и увеличивай высоту редактора по мере ввода. Подписи и кнопки должны читаться целиком. Когда окно уменьшено или содержимое не помещается на экране, включай прокрутку только в нужной области и по нужной оси. Как только места снова хватает, полоса должна исчезать автоматически. Сохраняй весь текст, удобный размер шрифта и доступ ко всем элементам. Проверяй обычное и уменьшенное окно, длинные тексты и увеличенный системный масштаб. Применяй правило ко всем новым экранам.";
const scrollbarsTemplate = {
  "id": "scrollbars",
  "title": "Лифты",
  "description": "Подгоняет размеры интерфейса под содержимое и включает прокрутку только при переполнении.",
  "body": "По умолчанию показывай всё содержимое без полос прокрутки. Подбирай размеры окон, панелей и полей под содержимое. При добавлении элементов увеличивай окно, если платформа позволяет, и подстраивай компоновку. В браузере сохраняй размер окна, заданный пользователем, и подстраивай содержимое внутри него. Переноси длинный текст и увеличивай высоту редактора по мере ввода.\n\nВключай прокрутку только там, где содержимое перестало помещаться после ручного уменьшения окна, и только по нужной оси. Сохраняй размер, выбранный пользователем, и не растягивай окно автоматически после ручного уменьшения. Как только всё снова помещается, убирай полосы без пустого места под них. Если места на экране изначально недостаточно, разбей содержимое на вкладки или страницы и сохрани доступ ко всем элементам. Показывай подписи и кнопки целиком, сохраняй читаемый размер шрифта и весь текст.\n\nПроверяй обычное и уменьшенное окно, длинные тексты и увеличенный системный масштаб. Применяй это правило на всех новых экранах."
};
const previousMouseControlBody = "Не управляй моей мышью и курсором без моего явного разрешения на конкретное действие. Не перехватывай управление рабочим столом. Используй командную строку, API и инструменты, которые работают независимо от моей мыши и активного окна. Если действие возможно только через управление моим экраном, сначала объясни, что нужно сделать, и дождись моего разрешения либо оставь это действие мне.";
const mouseControlTemplate = {
  "id": "mouse-control",
  "title": "Не забирать мышь",
  "description": "Оставляет мышь и рабочий стол под управлением пользователя.",
  "body": "Если задачу можно выполнить в фоне без моей мыши и без помех моей работе за компьютером, выполняй её в фоне. Используй любой доступный способ без управления моим курсором, например API, командную строку или отдельную рабочую среду. Бери управление моей мышью только при острой необходимости, когда выполнить действие без неё невозможно. Сначала объясни, зачем это нужно, и дождись моего явного разрешения."
};
const templateMigrations = [
  { key: 'prompt-library-github-setup-added', cards: [githubSetup] },
  { key: 'prompt-library-project-templates-added', cards: projectTemplates },
  { key: 'prompt-library-android-test-templates-added', cards: androidTestTemplates },
  { key: 'prompt-library-scrollbars-added', cards: [scrollbarsTemplate] },
  { key: 'prompt-library-mouse-control-added', cards: [mouseControlTemplate] }
];
const starter = [
  githubSetup,
  ...projectTemplates,
  ...androidTestTemplates,
  mouseControlTemplate,
  scrollbarsTemplate,
  { id: 'text', title: 'Написать текст', description: 'Готовит письмо, пост или объявление под вашу аудиторию.', body: 'Напиши [письмо / пост / объявление] для [аудитория]. Цель — [желаемый результат]. Используй факты: [факты]. Тон — [тон]. Объём — до [число] слов.' },
  { id: 'compare', title: 'Сравнить варианты', description: 'Сравнивает два варианта по вашим критериям.', body: 'Сравни [вариант А] и [вариант Б] для задачи [цель]. Критерии по приоритету: [критерии]. Сделай короткую таблицу и объясни, когда лучше выбрать каждый вариант.' },
  { id: 'learn', title: 'Изучить тему', description: 'Объясняет тему на примере и предлагает упражнение.', body: 'Объясни [тему] человеку, который уже знает [что я знаю]. Начни с простого примера. Покажи, как применить это к [задача]. В конце дай одно упражнение и дождись моего ответа.' }
];
let prompts = starter;
let editedId;
try {
  const saved = localStorage.getItem(key);
  if (saved !== null) prompts = JSON.parse(saved);
  for (const migration of templateMigrations) {
    if (localStorage.getItem(migration.key) !== null) continue;
    const missing = migration.cards.filter(card => !prompts.some(prompt => prompt.id === card.id));
    if (saved !== null && missing.length) {
      const updated = [...missing, ...prompts];
      localStorage.setItem(key, JSON.stringify(updated));
      prompts = updated;
    }
    localStorage.setItem(migration.key, '1');
  }
  const releaseIndex = prompts.findIndex(prompt =>
    prompt.id === releaseTemplate.id && [previousReleaseBody, releaseBodyBeforeVersionCheck, releaseBodyWithOldCheck].includes(prompt.body));
  if (saved !== null && releaseIndex !== -1) {
    const updated = [...prompts];
    const previous = updated[releaseIndex];
    const title = previous.title === 'Разработка и выпуск приложений через GitHub'
      ? releaseTemplate.title : previous.title;
    updated[releaseIndex] = { ...previous, title, body: releaseTemplate.body };
    localStorage.setItem(key, JSON.stringify(updated));
    prompts = updated;
  }
  const scrollbarsIndex = prompts.findIndex(prompt =>
    prompt.id === scrollbarsTemplate.id && prompt.body === previousScrollbarsBody);
  if (saved !== null && scrollbarsIndex !== -1) {
    const updated = [...prompts];
    updated[scrollbarsIndex] = { ...updated[scrollbarsIndex], body: scrollbarsTemplate.body };
    localStorage.setItem(key, JSON.stringify(updated));
    prompts = updated;
  }
  const mouseControlIndex = prompts.findIndex(prompt =>
    prompt.id === mouseControlTemplate.id && prompt.body === previousMouseControlBody);
  if (saved !== null && mouseControlIndex !== -1) {
    const updated = [...prompts];
    updated[mouseControlIndex] = { ...updated[mouseControlIndex], body: mouseControlTemplate.body };
    localStorage.setItem(key, JSON.stringify(updated));
    prompts = updated;
  }
} catch {
  notice.textContent = 'Не удалось открыть сохранённую библиотеку.';
}

function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    notice.textContent = 'Не удалось сохранить изменения на устройстве.';
    return false;
  }
  prompts = next;
  render();
  return true;
}

function resizeField(field) {
  field.style.height = 'auto';
  const borderHeight = field.offsetHeight - field.clientHeight;
  field.style.height = (field.scrollHeight + borderHeight) + 'px';
}

function resizeEditor() {
  if (editor.open) editorFields.forEach(resizeField);
}

for (const field of editorFields) {
  field.addEventListener('input', () => resizeField(field));
}
window.addEventListener('resize', resizeEditor);

function openEditor(prompt) {
  editedId = prompt?.id;
  titleInput.value = prompt?.title ?? '';
  descriptionInput.value = prompt?.description ?? '';
  bodyInput.value = prompt?.body ?? '';
  document.querySelector('#editor-title').textContent = prompt ? 'Редактировать промпт' : 'Новый промпт';
  editor.showModal();
  resizeEditor();
  titleInput.focus();
}

async function copy(body) {
  try {
    if (window.PromptAndroid) window.PromptAndroid.copy(body);
    else await navigator.clipboard.writeText(body);
    notice.textContent = 'Промпт скопирован.';
  } catch {
    notice.textContent = 'Копирование недоступно. Выделите текст вручную.';
  }
}

function button(label, action) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = label;
  element.addEventListener('click', action);
  return element;
}

function render() {
  library.replaceChildren();
  reminderCards.replaceChildren();
  reminderSection.hidden = true;
  const query = search.value.trim().toLocaleLowerCase('ru');
  const matches = prompts.filter(prompt => ([prompt.title, prompt.description ?? '', prompt.body].join('\n')).toLocaleLowerCase('ru').includes(query));
  for (const prompt of matches) {
    const card = document.createElement('article');
    card.id = 'prompt-' + prompt.id;
    const title = document.createElement('h2');
    const description = document.createElement('p');
    const preview = document.createElement('details');
    const summary = document.createElement('summary');
    const body = document.createElement('p');
    const actions = document.createElement('div');
    title.textContent = prompt.title;
    description.textContent = prompt.description || prompt.body.trim().slice(0, 110) + (prompt.body.trim().length > 110 ? '…' : '');
    summary.textContent = 'Показать текст';
    body.textContent = prompt.body;
    preview.append(summary, body);
    actions.className = 'actions';
    actions.append(
      button('Копировать промпт', () => copy(prompt.body)),
      button('Изменить', () => openEditor(prompt)),
      button('Удалить', () => {
        if (confirm('Удалить промпт «' + prompt.title + '»?') && save(prompts.filter(item => item.id !== prompt.id))) {
          notice.textContent = 'Промпт удалён.';
        }
      })
    );
    card.append(title, description, actions, preview);
    if (prompt.id === scrollbarsTemplate.id || prompt.id === mouseControlTemplate.id) {
      reminderSection.hidden = false;
      reminderCards.append(card);
    } else {
      library.append(card);
    }
  }
  if (!matches.length) library.textContent = query ? 'Ничего не найдено.' : 'Добавьте первый промпт.';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();
  if (!title || !body) {
    (title ? bodyInput : titleInput).focus();
    return;
  }
  const prompt = { id: editedId ?? crypto.randomUUID(), title, description: descriptionInput.value.trim(), body };
  const next = editedId ? prompts.map(item => item.id === editedId ? prompt : item) : [prompt, ...prompts];
  if (save(next)) {
    editor.close();
    notice.textContent = 'Промпт сохранён.';
  } else {
    editor.close();
  }
});
search.addEventListener('input', render);
document.querySelector('#add').addEventListener('click', () => openEditor());
document.querySelector('#close').addEventListener('click', () => editor.close());
if (window.PromptAndroid) {
  const updateSettings = document.querySelector('#update-settings');
  updateSettings.hidden = false;
  updateSettings.addEventListener('click', () => window.PromptAndroid.updateSettings());
}
render();

const versionButton = document.querySelector('#check-version');
versionButton.addEventListener('click', async () => {
  if (window.PromptAndroid) {
    window.PromptAndroid.checkUpdates();
    return;
  }
  versionButton.disabled = true;
  notice.textContent = 'Проверяем обновления…';
  try {
    const response = await fetch('../web-version.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Version lookup failed');
    const published = await response.json();
    if (!Number.isSafeInteger(published.build)) throw new Error('Invalid version');
    if (published.build > Number(versionButton.dataset.build)) {
      notice.textContent = 'Доступна версия ' + published.version + '.';
      if (confirm(notice.textContent + ' Обновить страницу?')) {
        const url = new URL(location.href);
        url.searchParams.set('version', published.version);
        location.assign(url);
      }
    } else {
      notice.textContent = 'У вас последняя версия.';
    }
  } catch {
    notice.textContent = 'Не удалось проверить обновления.';
  } finally {
    versionButton.disabled = false;
  }
});

document.querySelector('#open-reminder').addEventListener('click', () => {
  search.value = '';
  render();
});
