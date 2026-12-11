(function () {
  'use strict';

  var repoUrl = 'https://github.com/abrkosty08-dev/my-music-weve';
  var settingsKey = 'musicWaveServiceSettings';
  var defaults = {
    fullscreen: false,
    customHeader: false,
    headerStyle: 'auto',
    showDNA: true,
    waveParticles: false,
    language: localStorage.getItem('myMusicLang') || 'ru',
    saveHistory: true,
    autoNext: true,
    shuffle: false,
    repeat: false,
    volume: 0.85,
    shortcuts: true,
    theme: 'dark',
    miniStyle: 'full',
    miniPosition: 'bottom-right',
    miniBackground: 'theme',
    miniProgress: 'line',
    miniCover: 'square',
    miniShape: 'default'
  };

  function readSettings() {
    try {
      var stored = JSON.parse(localStorage.getItem(settingsKey) || '{}');
      return Object.assign({}, defaults, stored);
    } catch (error) {
      return Object.assign({}, defaults);
    }
  }

  var config = readSettings();
  var activePage = 'appearance';
  var shell;
  var content;
  var pageTitle;
  var statusNode;
  var logs = readLogs();

  var words = {
    ru: {
      brand:'НАСТРОЙКИ', settingsGroup:'Аккаунт', appGroup:'Приложение', interfaceGroup:'Интерфейс',
      statistics:'Статистика', notifications:'Уведомления', audio:'Аудио', proxy:'Прокси', about:'О приложении', view:'Вид', player:'Плеер', miniPlayer:'Мини плеер', overlay:'Оверлей', custom:'Кастом', workshop:'Мастерская',
      appearance:'Оформление', general:'Общие', history:'История', integrations:'Интеграции', playback:'Воспроизведение', plugins:'Плагины', updates:'Обновления',
      shortcuts:'Сочетания клавиш', themes:'Темы', logs:'Логи', whatsNew:'Что нового?', close:'Закрыть настройки',
      appearanceSection:'Оформление', borderless:'Окно без рамки', borderlessDesc:'Скрывает системную рамку окна. Недоступно в браузере; потребуется отдельное desktop-приложение.',
      fullscreen:'Полноэкранный режим', fullscreenDesc:'Разворачивает MASTERPIECE на весь экран. Нажми Esc, чтобы выйти.',
      customHeader:'Компактная верхняя панель', customHeaderDesc:'Сжимает верхнюю панель сайта, оставляя основные элементы управления. Не меняет рамку браузера.',
      titleStyle:'Стиль верхней панели', titleStyleDesc:'Выбери отображение верхней панели приложения.',
      styleAuto:'Auto', styleClassic:'Классический', styleMinimal:'Минимальный',
      dnaVisible:'Показывать ДНК-волну', dnaVisibleDesc:'Скрывает или показывает анимированную ДНК на главной странице.',
      waveParticles:'Частицы на странице «Моя волна»', waveParticlesDesc:'Включает летящие частицы по всей основной странице в направлении движения ДНК. В «Моей медиатеке» эффект не отображается.',
      generalSection:'Общие', language:'Язык', languageDesc:'Выбери предпочитаемый язык приложения.',
      historySection:'История', saveHistory:'Сохранять историю прослушивания', saveHistoryDesc:'Сохраняет локальный список прослушанных треков.',
      clearHistory:'Очистить историю', clearHistoryDesc:'Удаляет сохранённую историю прослушивания с этого устройства.', clear:'Очистить',
      integrationsSection:'Интеграции', nuclearJam:'Nuclear Jam', unavailable:'Недоступно в веб-версии',
      nuclearJamDesc:'Эта интеграция запускает локальный веб-сервер. GitHub Pages не может запускать фоновые локальные серверы; такая функция возможна только в отдельном desktop-приложении.',
      pluginSources:'Источники и расширения', pluginSourcesDesc:'Управляй доступными расширениями музыкального сервиса.',
      openPlugins:'Открыть менеджер плагинов',
      playbackSection:'Воспроизведение', autoNext:'Автоматически включать следующий трек', autoNextDesc:'После окончания текущего трека автоматически запускает следующий.',
      shuffle:'Случайное воспроизведение', shuffleDesc:'Включает перемешивание для кнопок предыдущего и следующего трека.',
      repeat:'Повторять текущий трек', repeatDesc:'После окончания текущий трек начинается заново.',
      volume:'Громкость по умолчанию', volumeDesc:'Уровень громкости музыкального плеера.',
      pluginsSection:'Плагины', pluginsDesc:'Устанавливай, включай и удаляй расширения MASTERPIECE.', updatesSection:'Обновления',
      updatesDesc:'MASTERPIECE размещён на GitHub Pages. Новые версии публикуются автоматически после обновления репозитория.',
      checkUpdates:'Проверить репозиторий', openRepo:'Открыть GitHub', checking:'Проверяю...', latest:'Последний коммит', updateError:'Не удалось проверить репозиторий. Попробуй позже.',
      shortcutsSection:'Сочетания клавиш', shortcutsEnabled:'Включить сочетания клавиш', shortcutsDesc:'Позволяет управлять плеером с клавиатуры.',
      shortcutPlay:'Воспроизведение / пауза', shortcutSeek:'Перемотка на 5 секунд', shortcutSearch:'Перейти к поиску',
      themesSection:'Темы', theme:'Тема приложения', themeDesc:'Настрой внешний вид основных областей MASTERPIECE.',
      themeDark:'Тёмная', themeLight:'Светлая', themeAmoled:'AMOLED', themeOcean:'Океан', themeForest:'Лес', themeSunset:'Закат',
      logsSection:'Логи приложения', logsDesc:'Здесь отображаются действия настроек и события приложения.', clearLogs:'Очистить логи', noLogs:'Пока нет записей.',
      whatsNewSection:'Что нового?', whatsNewText:'Добавлены менеджер плагинов, категории расширений, эквалайзер и отдельная страница настроек. Настройки сохраняются в браузере на этом устройстве.',
      saved:'Настройка сохранена.', clearedHistory:'История прослушивания очищена.', logsCleared:'Логи очищены.',
      browserFullscreenUnsupported:'Полноэкранный режим не поддерживается этим браузером.',
      fullscreenError:'Не удалось включить полноэкранный режим.',
      shortcutsHint:'Пробел — воспроизведение / пауза · ← / → — перемотка на 5 секунд · Ctrl + K — поиск',
      miniPlayerSection:'Мини плеер', miniStyle:'Стиль', miniStyleDesc:'Как выглядит компактный плеер у края окна, пока большой закрыт.',
      miniPosition:'Позиция', miniPositionDesc:'У какого края окна находится мини плеер.', miniBackground:'Фон', miniBackgroundDesc:'Чем заполнен мини плеер.', miniProgress:'Прогресс', miniProgressDesc:'Как отображается прогресс воспроизведения.', miniCover:'Обложка', miniCoverDesc:'Форма изображения обложки.', miniShape:'Форма', miniShapeDesc:'Форма самого мини плеера.',
      full:'Полный', rounded:'Закруглённый', hybrid:'Гибрид', bottomRight:'Снизу справа', bottomLeft:'Снизу слева', topRight:'Сверху справа', topLeft:'Сверху слева', themeBackground:'Тема', coverBackground:'Обложка', coverTint:'Цвет обложки', progressLine:'Линия', progressBackground:'Фоном', progressAround:'Вокруг обложки', square:'По умолчанию', round:'Круглая', capsule:'Капсула',
      placeholderTitle:'Раздел подготовлен', placeholderDesc:'Настройки этого раздела будут добавлены отдельно. Остальные параметры MASTERPIECE продолжают работать.',
      version:'Веб-версия · GitHub Pages', supportedInWeb:'Работает в браузере', noLocalServer:'Локальный сервер недоступен в GitHub Pages'
    },
    en: {
      brand:'SETTINGS', settingsGroup:'Account', appGroup:'Application', interfaceGroup:'Interface',
      statistics:'Statistics', notifications:'Notifications', audio:'Audio', proxy:'Proxy', about:'About', view:'View', player:'Player', miniPlayer:'Mini player', overlay:'Overlay', custom:'Custom', workshop:'Workshop',
      appearance:'Appearance', general:'General', history:'History', integrations:'Integrations', playback:'Playback', plugins:'Plugins', updates:'Updates',
      shortcuts:'Keyboard shortcuts', themes:'Themes', logs:'Logs', whatsNew:'What’s new?', close:'Close settings',
      appearanceSection:'Appearance', borderless:'Borderless window', borderlessDesc:'Hides the system window frame. Not available in a browser; a separate desktop app is required.',
      fullscreen:'Full-screen mode', fullscreenDesc:'Expands MASTERPIECE to fill the screen. Press Esc to exit.',
      customHeader:'Compact top bar', customHeaderDesc:'Compacts the website header while keeping the main controls. It does not change the browser frame.',
      titleStyle:'Top bar style', titleStyleDesc:'Choose how the application header is displayed.',
      styleAuto:'Auto', styleClassic:'Classic', styleMinimal:'Minimal',
      dnaVisible:'Show DNA wave', dnaVisibleDesc:'Show or hide the animated DNA on the home page.',
      waveParticles:'Particles on My Wave', waveParticlesDesc:'Show flowing particles across the main My Wave page, moving in the DNA direction. The Media Library is not affected.',
      generalSection:'General', language:'Language', languageDesc:'Choose your preferred application language.',
      historySection:'History', saveHistory:'Save listening history', saveHistoryDesc:'Stores a local list of tracks you have played.',
      clearHistory:'Clear history', clearHistoryDesc:'Removes the listening history saved on this device.', clear:'Clear',
      integrationsSection:'Integrations', nuclearJam:'Nuclear Jam', unavailable:'Unavailable in the web version',
      nuclearJamDesc:'This integration starts a local web server. GitHub Pages cannot run local background servers; this feature requires a separate desktop application.',
      pluginSources:'Sources and extensions', pluginSourcesDesc:'Manage the extensions available to the music service.',
      openPlugins:'Open plugin manager',
      playbackSection:'Playback', autoNext:'Automatically play the next track', autoNextDesc:'Starts the next track automatically when the current one ends.',
      shuffle:'Shuffle playback', shuffleDesc:'Enables shuffle for the previous and next track controls.',
      repeat:'Repeat current track', repeatDesc:'Restarts the current track when it ends.',
      volume:'Default volume', volumeDesc:'Playback volume level for the music player.',
      pluginsSection:'Plugins', pluginsDesc:'Install, enable and remove MASTERPIECE extensions.', updatesSection:'Updates',
      updatesDesc:'MASTERPIECE is hosted on GitHub Pages. New versions are published automatically when the repository is updated.',
      checkUpdates:'Check repository', openRepo:'Open GitHub', checking:'Checking...', latest:'Latest commit', updateError:'Could not check the repository. Please try again later.',
      shortcutsSection:'Keyboard shortcuts', shortcutsEnabled:'Enable keyboard shortcuts', shortcutsDesc:'Lets you control the player using your keyboard.',
      shortcutPlay:'Play / pause', shortcutSeek:'Seek by 5 seconds', shortcutSearch:'Focus search',
      themesSection:'Themes', theme:'Application theme', themeDesc:'Customize the appearance of the main MASTERPIECE areas.',
      themeDark:'Dark', themeLight:'Light', themeAmoled:'AMOLED', themeOcean:'Ocean', themeForest:'Forest', themeSunset:'Sunset',
      logsSection:'Application logs', logsDesc:'Settings actions and application events appear here.', clearLogs:'Clear logs', noLogs:'No entries yet.',
      whatsNewSection:'What’s new?', whatsNewText:'Added the plugin manager, extension categories, an equalizer and a dedicated settings page. Settings are saved in this browser on this device.',
      saved:'Setting saved.', clearedHistory:'Listening history cleared.', logsCleared:'Logs cleared.',
      browserFullscreenUnsupported:'Full-screen mode is not supported by this browser.',
      fullscreenError:'Could not enable full-screen mode.',
      shortcutsHint:'Space — play / pause · ← / → — seek by 5 seconds · Ctrl + K — search',
      miniPlayerSection:'Mini player', miniStyle:'Style', miniStyleDesc:'How the compact player looks at the edge of the window while the main player is closed.',
      miniPosition:'Position', miniPositionDesc:'Which edge of the window the mini player sits on.', miniBackground:'Background', miniBackgroundDesc:'What fills the mini player.', miniProgress:'Progress', miniProgressDesc:'How playback progress is displayed.', miniCover:'Cover', miniCoverDesc:'Shape of the cover artwork.', miniShape:'Shape', miniShapeDesc:'Shape of the mini player itself.',
      full:'Full', rounded:'Rounded', hybrid:'Hybrid', bottomRight:'Bottom right', bottomLeft:'Bottom left', topRight:'Top right', topLeft:'Top left', themeBackground:'Theme', coverBackground:'Cover', coverTint:'Cover tint', progressLine:'Line', progressBackground:'Background', progressAround:'Around cover', square:'Default', round:'Round', capsule:'Capsule',
      placeholderTitle:'Section prepared', placeholderDesc:'Settings for this section will be added separately. Other MASTERPIECE settings continue to work.',
      version:'Web version · GitHub Pages', supportedInWeb:'Works in browser', noLocalServer:'Local server is unavailable on GitHub Pages'
    },
    it: {
      brand:'IMPOSTAZIONI', settingsGroup:'Account', appGroup:'Applicazione', interfaceGroup:'Interfaccia',
      statistics:'Statistiche', notifications:'Notifiche', audio:'Audio', proxy:'Proxy', about:'Informazioni', view:'Aspetto', player:'Lettore', miniPlayer:'Mini player', overlay:'Overlay', custom:'Personalizzazione', workshop:'Laboratorio',
      appearance:'Aspetto', general:'Generali', history:'Cronologia', integrations:'Integrazioni', playback:'Riproduzione', plugins:'Plugin', updates:'Aggiornamenti',
      shortcuts:'Scorciatoie da tastiera', themes:'Temi', logs:'Log', whatsNew:'Novità?', close:'Chiudi impostazioni',
      appearanceSection:'Aspetto', borderless:'Finestra senza bordi', borderlessDesc:'Nasconde la cornice di sistema. Non disponibile nel browser; è necessaria un’app desktop separata.',
      fullscreen:'Modalità a schermo intero', fullscreenDesc:'Espande MASTERPIECE a schermo intero. Premi Esc per uscire.',
      customHeader:'Barra superiore compatta', customHeaderDesc:'Rende più compatta la barra superiore del sito mantenendo i controlli principali. Non modifica la cornice del browser.',
      titleStyle:'Stile della barra superiore', titleStyleDesc:'Scegli come visualizzare la barra superiore dell’applicazione.',
      styleAuto:'Auto', styleClassic:'Classico', styleMinimal:'Minimale',
      dnaVisible:'Mostra l’onda DNA', dnaVisibleDesc:'Mostra o nasconde l’animazione DNA nella pagina principale.',
      waveParticles:'Particelle nella pagina La mia onda', waveParticlesDesc:'Mostra particelle in movimento in tutta la pagina principale, nella direzione del DNA. La Libreria musicale non viene modificata.',
      generalSection:'Generali', language:'Lingua', languageDesc:'Scegli la lingua preferita dell’applicazione.',
      historySection:'Cronologia', saveHistory:'Salva la cronologia di ascolto', saveHistoryDesc:'Salva localmente l’elenco dei brani ascoltati.',
      clearHistory:'Cancella cronologia', clearHistoryDesc:'Rimuove la cronologia salvata su questo dispositivo.', clear:'Cancella',
      integrationsSection:'Integrazioni', nuclearJam:'Nuclear Jam', unavailable:'Non disponibile nella versione web',
      nuclearJamDesc:'Questa integrazione avvia un server web locale. GitHub Pages non può eseguire server locali in background; questa funzione richiede un’applicazione desktop separata.',
      pluginSources:'Fonti ed estensioni', pluginSourcesDesc:'Gestisci le estensioni disponibili per il servizio musicale.',
      openPlugins:'Apri il gestore dei plugin',
      playbackSection:'Riproduzione', autoNext:'Riproduci automaticamente il brano successivo', autoNextDesc:'Avvia il brano successivo quando termina quello corrente.',
      shuffle:'Riproduzione casuale', shuffleDesc:'Attiva la riproduzione casuale per i controlli del brano precedente e successivo.',
      repeat:'Ripeti il brano corrente', repeatDesc:'Riavvia il brano corrente al termine.',
      volume:'Volume predefinito', volumeDesc:'Livello del volume del lettore musicale.',
      pluginsSection:'Plugin', pluginsDesc:'Installa, attiva e rimuovi le estensioni di MASTERPIECE.', updatesSection:'Aggiornamenti',
      updatesDesc:'MASTERPIECE è ospitato su GitHub Pages. Le nuove versioni vengono pubblicate automaticamente quando il repository viene aggiornato.',
      checkUpdates:'Controlla repository', openRepo:'Apri GitHub', checking:'Controllo...', latest:'Ultimo commit', updateError:'Impossibile controllare il repository. Riprova più tardi.',
      shortcutsSection:'Scorciatoie da tastiera', shortcutsEnabled:'Attiva le scorciatoie da tastiera', shortcutsDesc:'Permette di controllare il lettore con la tastiera.',
      shortcutPlay:'Riproduci / pausa', shortcutSeek:'Avanzamento di 5 secondi', shortcutSearch:'Vai alla ricerca',
      themesSection:'Temi', theme:'Tema dell’applicazione', themeDesc:'Personalizza l’aspetto delle aree principali di MASTERPIECE.',
      themeDark:'Scuro', themeLight:'Chiaro', themeAmoled:'AMOLED', themeOcean:'Oceano', themeForest:'Foresta', themeSunset:'Tramonto',
      logsSection:'Log dell’applicazione', logsDesc:'Qui vengono mostrate le azioni delle impostazioni e gli eventi dell’applicazione.', clearLogs:'Cancella log', noLogs:'Nessuna registrazione.',
      whatsNewSection:'Novità?', whatsNewText:'Aggiunti il gestore dei plugin, le categorie delle estensioni, un equalizzatore e una pagina dedicata alle impostazioni. Le impostazioni vengono salvate in questo browser.',
      saved:'Impostazione salvata.', clearedHistory:'Cronologia di ascolto cancellata.', logsCleared:'Log cancellati.',
      browserFullscreenUnsupported:'La modalità a schermo intero non è supportata da questo browser.',
      fullscreenError:'Impossibile attivare la modalità a schermo intero.',
      shortcutsHint:'Spazio — riproduci / pausa · ← / → — avanzamento di 5 secondi · Ctrl + K — ricerca',
      miniPlayerSection:'Mini player', miniStyle:'Stile', miniStyleDesc:'Aspetto del mini player sul bordo della finestra quando il lettore principale è chiuso.',
      miniPosition:'Posizione', miniPositionDesc:'Su quale bordo della finestra si trova il mini player.', miniBackground:'Sfondo', miniBackgroundDesc:'Riempimento del mini player.', miniProgress:'Avanzamento', miniProgressDesc:'Come viene mostrato l’avanzamento della riproduzione.', miniCover:'Copertina', miniCoverDesc:'Forma dell’immagine di copertina.', miniShape:'Forma', miniShapeDesc:'Forma del mini player.',
      full:'Completo', rounded:'Arrotondato', hybrid:'Ibrido', bottomRight:'In basso a destra', bottomLeft:'In basso a sinistra', topRight:'In alto a destra', topLeft:'In alto a sinistra', themeBackground:'Tema', coverBackground:'Copertina', coverTint:'Colore copertina', progressLine:'Linea', progressBackground:'Sfondo', progressAround:'Intorno alla copertina', square:'Predefinita', round:'Rotonda', capsule:'Capsula',
      placeholderTitle:'Sezione preparata', placeholderDesc:'Le impostazioni di questa sezione saranno aggiunte separatamente. Le altre impostazioni di MASTERPIECE continuano a funzionare.',
      version:'Versione web · GitHub Pages', supportedInWeb:'Funziona nel browser', noLocalServer:'Server locale non disponibile su GitHub Pages'
    }
  };

  function lang() {
    var value = localStorage.getItem('myMusicLang') || config.language || 'ru';
    return words[value] ? value : 'ru';
  }
  function t(key) {
    var dictionary = words[lang()] || words.ru;
    return dictionary[key] || words.ru[key] || key;
  }
  function save() {
    localStorage.setItem(settingsKey, JSON.stringify(config));
    window.MusicWaveSettingsState = {
      historyEnabled: config.saveHistory,
      autoNext: config.autoNext
    };
  }
  function readLogs() {
    try { return JSON.parse(localStorage.getItem('musicWaveSettingsLogs') || '[]'); }
    catch (error) { return []; }
  }
  function log(message) {
    logs.unshift({ time: new Date().toLocaleTimeString(), message: message });
    logs = logs.slice(0, 60);
    localStorage.setItem('musicWaveSettingsLogs', JSON.stringify(logs));
  }
  function applyConfig() {
    document.body.classList.toggle('mw-compact-header', !!config.customHeader);
    document.body.classList.toggle('mw-custom-titlebar', !!config.customHeader);
    document.body.classList.toggle('mw-hide-dna', !config.showDNA);
    if (window.MusicWaveParticles) window.MusicWaveParticles.setEnabled(!!config.waveParticles);
    document.body.classList.toggle('mw-light-theme', config.theme === 'light');
    document.body.dataset.theme = config.theme || 'dark';
    document.body.dataset.headerStyle = config.headerStyle || 'auto';
    document.body.dataset.miniStyle = config.miniStyle || 'full';
    document.body.dataset.miniPosition = config.miniPosition || 'bottom-right';
    document.body.dataset.miniBackground = config.miniBackground || 'theme';
    document.body.dataset.miniProgress = config.miniProgress || 'line';
    document.body.dataset.miniCover = config.miniCover || 'square';
    document.body.dataset.miniShape = config.miniShape || 'default';
    window.MusicWaveSettingsState = {
      historyEnabled: config.saveHistory,
      autoNext: config.autoNext
    };
    if (typeof audio !== 'undefined' && audio) {
      audio.volume = Number(config.volume);
      var mainVolume = document.getElementById('volume-slider');
      if (mainVolume) mainVolume.value = String(config.volume);
    }
    if (typeof isShuffle !== 'undefined') {
      isShuffle = !!config.shuffle;
      var shuffleButton = document.getElementById('shuffle-btn');
      if (shuffleButton) shuffleButton.classList.toggle('active-mode', isShuffle);
    }
    if (typeof isRepeat !== 'undefined') {
      isRepeat = !!config.repeat;
      var repeatButton = document.getElementById('repeat-btn');
      if (repeatButton) repeatButton.classList.toggle('active-mode', isRepeat);
    }
  }
  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function section(title, intro) {
    var node = create('section', 'mw-settings-section');
    node.append(create('h2', '', title));
    if (intro) node.append(create('p', 'mw-settings-section-intro', intro));
    return node;
  }
  function row(parent, label, description, control) {
    var node = create('div', 'mw-settings-row');
    var copy = create('div', 'mw-settings-copy');
    copy.append(create('span', 'mw-settings-label', label));
    if (description) copy.append(create('p', 'mw-settings-description', description));
    var controls = create('div', 'mw-settings-control');
    controls.append(control);
    node.append(copy, controls);
    parent.append(node);
    return node;
  }
  function switchControl(key, value, callback) {
    var input = create('input', 'mw-settings-switch');
    input.type = 'checkbox';
    input.checked = !!value;
    input.addEventListener('change', function () {
      config[key] = input.checked;
      save();
      if (callback) callback(input.checked);
      log(t(key === 'saveHistory' ? 'saveHistory' : key === 'autoNext' ? 'autoNext' : key === 'shuffle' ? 'shuffle' : key === 'repeat' ? 'repeat' : key === 'showDNA' ? 'dnaVisible' : key === 'waveParticles' ? 'waveParticles' : key === 'fullscreen' ? 'fullscreen' : 'customHeader'));
      renderLogsIfOpen();
    });
    return input;
  }
  function selectControl(value, options, onChange, menuTitle) {
    var wrapper = create('div', 'mw-settings-dropdown');
    var selectedValue = options.find(function (item) { return item.value === value; }) || options[0];
    var trigger = create('button', 'mw-settings-dropdown-trigger');
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    var label = create('span', 'mw-settings-dropdown-value', selectedValue ? selectedValue.label : '');
    var arrow = create('span', 'mw-settings-dropdown-arrow', '⌄');
    arrow.setAttribute('aria-hidden', 'true');
    trigger.append(label, arrow);

    var menu = create('div', 'mw-settings-dropdown-menu');
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;
    var heading = menuTitle
      ? create('div', 'mw-settings-dropdown-heading', menuTitle.toLocaleUpperCase())
      : null;

    function closeMenu(returnFocus) {
      wrapper.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
      if (returnFocus) trigger.focus();
    }

    function choose(item) {
      selectedValue = item;
      label.textContent = item.label;
      renderOptions();
      closeMenu(false);
      onChange(item.value);
    }

    function renderOptions() {
      menu.replaceChildren();
      if (heading) menu.append(heading);
      options.forEach(function (item) {
        var option = create('button', 'mw-settings-dropdown-option');
        option.type = 'button';
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', item.value === selectedValue.value ? 'true' : 'false');
        option.classList.toggle('is-selected', item.value === selectedValue.value);
        var text = create('span', '', item.label);
        var check = create('span', 'mw-settings-dropdown-check', '✓');
        check.setAttribute('aria-hidden', 'true');
        option.append(text, check);
        option.addEventListener('click', function () { choose(item); });
        menu.append(option);
      });
    }

    trigger.addEventListener('click', function () {
      var willOpen = menu.hidden;
      document.querySelectorAll('.mw-settings-dropdown.is-open').forEach(function (other) {
        if (other !== wrapper) {
          other.classList.remove('is-open');
          var otherMenu = other.querySelector('.mw-settings-dropdown-menu');
          var otherTrigger = other.querySelector('.mw-settings-dropdown-trigger');
          if (otherMenu) otherMenu.hidden = true;
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });
      wrapper.classList.toggle('is-open', willOpen);
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) {
        var selectedOption = menu.querySelector('.is-selected');
        if (selectedOption) selectedOption.focus();
      }
    });

    wrapper.addEventListener('keydown', function (event) {
      var optionsList = Array.prototype.slice.call(menu.querySelectorAll('.mw-settings-dropdown-option'));
      var currentIndex = optionsList.indexOf(document.activeElement);
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      } else if (event.key === 'ArrowDown' && !menu.hidden) {
        event.preventDefault();
        optionsList[Math.min(optionsList.length - 1, currentIndex + 1)]?.focus();
      } else if (event.key === 'ArrowUp' && !menu.hidden) {
        event.preventDefault();
        optionsList[Math.max(0, currentIndex - 1)]?.focus();
      } else if (event.key === 'Tab') {
        closeMenu(false);
      }
    });

    renderOptions();
    wrapper.append(trigger, menu);
    return wrapper;
  }
  function button(label, className, callback) {
    var btn = create('button', 'mw-settings-button' + (className ? ' ' + className : ''), label);
    btn.type = 'button';
    btn.addEventListener('click', callback);
    return btn;
  }
  function setStatus(message, isError) {
    if (!statusNode) return;
    statusNode.textContent = message;
    statusNode.className = 'mw-settings-status' + (isError ? ' error' : '');
  }
  function renderLogsIfOpen() {
    if (activePage === 'logs') renderPage('logs');
  }
  function close() {
    if (shell) shell.classList.remove('is-open');
    document.body.classList.remove('mw-settings-open');
  }
  function openPluginManager() {
    close();
    if (window.MusicWavePluginManager && typeof window.MusicWavePluginManager.open === 'function') {
      window.MusicWavePluginManager.open();
    } else {
      window.setTimeout(function () {
        if (window.MusicWavePluginManager) window.MusicWavePluginManager.open();
      }, 100);
    }
  }

  function renderPage(pageId) {
    var selectedNavPage = pageId;
    if (pageId === 'view') pageId = 'appearance';
    if (pageId === 'player') pageId = 'playback';
    if (pageId === 'workshop') pageId = 'themes';
    if (pageId === 'about') pageId = 'whatsNew';
    activePage = selectedNavPage;
    var labels = {
      appearance:'view', view:'view', general:'general', history:'history', integrations:'integrations',
      playback:'player', player:'player', audio:'audio', miniPlayer:'miniPlayer', plugins:'plugins', updates:'updates', shortcuts:'shortcuts',
      themes:'workshop', workshop:'workshop', logs:'logs', whatsNew:'about', about:'about', statistics:'statistics', notifications:'notifications', proxy:'proxy', overlay:'overlay', custom:'custom'
    };
    pageTitle.textContent = t(labels[pageId] || 'general');
    shell.querySelectorAll('[data-settings-page]').forEach(function (item) {
      item.classList.toggle('is-active', item.dataset.settingsPage === selectedNavPage);
    });
    content.replaceChildren();
    statusNode = null;
    var page = create('div', 'mw-settings-page');

    if (pageId === 'appearance') {
      var s = section(t('appearanceSection'));
      var borderlessStatus = create('span', 'mw-settings-key', t('unavailable'));
      row(s, t('borderless'), t('borderlessDesc'), borderlessStatus);
      var fullscreen = switchControl('fullscreen', !!document.fullscreenElement, async function (enabled) {
        try {
          if (enabled) {
            if (!document.documentElement.requestFullscreen) throw new Error(t('browserFullscreenUnsupported'));
            await document.documentElement.requestFullscreen();
          } else if (document.fullscreenElement && document.exitFullscreen) {
            await document.exitFullscreen();
          }
        } catch (error) {
          config.fullscreen = !!document.fullscreenElement;
          save();
          renderPage('appearance');
          setStatus(error.message || t('fullscreenError'), true);
        }
      });
      row(s, t('fullscreen'), t('fullscreenDesc'), fullscreen);
      var custom = switchControl('customHeader', config.customHeader, function (enabled) {
        applyConfig();
      });
      row(s, t('customHeader'), t('customHeaderDesc'), custom);
      var style = selectControl(config.headerStyle, [
        { value:'auto', label:t('styleAuto') },
        { value:'classic', label:t('styleClassic') },
        { value:'minimal', label:t('styleMinimal') }
      ], function (value) { config.headerStyle = value; save(); applyConfig(); log(t('titleStyle')); setStatus(t('saved')); }, t('titleStyle'));
      row(s, t('titleStyle'), t('titleStyleDesc'), style);
      var dna = switchControl('showDNA', config.showDNA, function () { applyConfig(); });
      row(s, t('dnaVisible'), t('dnaVisibleDesc'), dna);
      var particles = switchControl('waveParticles', config.waveParticles, function (enabled) {
        if (window.MusicWaveParticles) window.MusicWaveParticles.setEnabled(enabled);
        setStatus(t('saved'));
      });
      row(s, t('waveParticles'), t('waveParticlesDesc'), particles);
      page.append(s);
      var note = create('div', 'mw-settings-note', t('customHeaderDesc'));
      page.append(note);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (pageId === 'miniPlayer') {
      var s = section(t('miniPlayerSection'), t('miniStyleDesc'));
      function miniChoices(key, label, description, choices, current) {
        var group = create('div', 'mw-mini-choice-group');
        choices.forEach(function (choice) {
          var option = button(choice.label, 'mw-mini-choice' + (config[key] === choice.value ? ' is-selected' : ''), function () {
            config[key] = choice.value; save(); applyConfig(); log(label);
            renderPage('miniPlayer');
          });
          option.setAttribute('aria-pressed', config[key] === choice.value ? 'true' : 'false');
          group.append(option);
        });
        row(s, label, description, group);
      }
      var preview = create('div', 'mw-mini-preview-wrap');
      preview.innerHTML = '<div class="mw-mini-preview"><span class="mw-mini-preview-art"></span><span class="mw-mini-preview-copy"><i></i><i></i></span><span class="mw-mini-preview-dots">••</span><span class="mw-mini-preview-progress"></span></div>';
      s.append(preview);
      miniChoices('miniStyle', t('miniStyle'), t('miniStyleDesc'), [
        {value:'full',label:t('full')},{value:'rounded',label:t('rounded')},{value:'hybrid',label:t('hybrid')}
      ]);
      miniChoices('miniPosition', t('miniPosition'), t('miniPositionDesc'), [
        {value:'bottom-left',label:t('bottomLeft')},{value:'bottom-right',label:t('bottomRight')},{value:'top-left',label:t('topLeft')},{value:'top-right',label:t('topRight')}
      ]);
      miniChoices('miniBackground', t('miniBackground'), t('miniBackgroundDesc'), [
        {value:'theme',label:t('themeBackground')},{value:'cover',label:t('coverBackground')},{value:'cover-tint',label:t('coverTint')}
      ]);
      miniChoices('miniProgress', t('miniProgress'), t('miniProgressDesc'), [
        {value:'line',label:t('progressLine')},{value:'background',label:t('progressBackground')},{value:'around',label:t('progressAround')}
      ]);
      miniChoices('miniCover', t('miniCover'), t('miniCoverDesc'), [
        {value:'square',label:t('square')},{value:'round',label:t('round')}
      ]);
      miniChoices('miniShape', t('miniShape'), t('miniShapeDesc'), [
        {value:'default',label:t('square')},{value:'capsule',label:t('capsule')}
      ]);
      page.append(s);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (['statistics','notifications','proxy','overlay','custom'].indexOf(pageId) !== -1) {
      var s = section(t(pageId), t('placeholderDesc'));
      s.append(create('div', 'mw-settings-note', t('placeholderTitle')));
      page.append(s);
    }

    if (pageId === 'audio') {
      pageTitle.textContent = t('audio');
      var audioPage = create('div', 'mw-settings-page');
      var audioSection = section(t('playbackSection'));
      row(audioSection, t('volume'), t('volumeDesc'), (function () {
        var wrap = create('div', 'mw-settings-control');
        var range = create('input', 'mw-settings-range'); range.type='range'; range.min='0'; range.max='1'; range.step='0.01'; range.value=String(config.volume);
        var val = create('span','mw-settings-range-value',Math.round(config.volume*100)+'%');
        range.addEventListener('input',function(){config.volume=Number(range.value);if(typeof audio!=='undefined')audio.volume=config.volume;val.textContent=Math.round(config.volume*100)+'%';save();});
        wrap.append(range,val); return wrap;
      })());
      audioPage.append(audioSection); content.append(audioPage); return;
    }

    if (pageId === 'general') {
      var s = section(t('generalSection'));
      var languageSelect = selectControl(lang(), [
        { value:'ru', label:'Русский' }, { value:'en', label:'English' }, { value:'it', label:'Italiano' }
      ], function (value) {
        if (typeof setLanguage === 'function') setLanguage(value);
        config.language = value; save(); log(t('language')); renderPage('general');
      }, t('language'));
      row(s, t('language'), t('languageDesc'), languageSelect);
      page.append(s);
    }

    if (pageId === 'history') {
      var s = section(t('historySection'));
      var history = switchControl('saveHistory', config.saveHistory, function () {
        window.MusicWaveSettingsState.historyEnabled = config.saveHistory;
        setStatus(t('saved'));
      });
      row(s, t('saveHistory'), t('saveHistoryDesc'), history);
      var clearButton = button(t('clear'), 'danger', function () {
        localStorage.setItem('myListenedHistory', '[]');
        try { listenedHistory = []; renderHistoryShelves(); } catch (error) {}
        log(t('clearHistory'));
        setStatus(t('clearedHistory'));
      });
      row(s, t('clearHistory'), t('clearHistoryDesc'), clearButton);
      page.append(s);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (pageId === 'integrations') {
      var s = section(t('integrationsSection'));
      var unavailable = create('span', 'mw-settings-key', t('unavailable'));
      row(s, t('nuclearJam'), t('nuclearJamDesc'), unavailable);
      var pluginCard = create('div', 'mw-settings-open-plugin');
      var copy = create('div');
      copy.append(create('strong', '', t('pluginSources')), create('p', '', t('pluginSourcesDesc')));
      pluginCard.append(copy, button(t('openPlugins'), 'primary', openPluginManager));
      s.append(pluginCard);
      page.append(s);
    }

    if (pageId === 'playback') {
      var s = section(t('playbackSection'));
      row(s, t('autoNext'), t('autoNextDesc'), switchControl('autoNext', config.autoNext, function () {
        window.MusicWaveSettingsState.autoNext = config.autoNext; setStatus(t('saved'));
      }));
      row(s, t('shuffle'), t('shuffleDesc'), switchControl('shuffle', config.shuffle, function (enabled) {
        if (typeof isShuffle !== 'undefined') isShuffle = enabled;
        var btn = document.getElementById('shuffle-btn');
        if (btn) btn.classList.toggle('active-mode', enabled);
      }));
      row(s, t('repeat'), t('repeatDesc'), switchControl('repeat', config.repeat, function (enabled) {
        if (typeof isRepeat !== 'undefined') isRepeat = enabled;
        var btn = document.getElementById('repeat-btn');
        if (btn) btn.classList.toggle('active-mode', enabled);
      }));
      var volumeControl = create('div', 'mw-settings-control');
      var volume = create('input', 'mw-settings-range');
      volume.type = 'range'; volume.min = '0'; volume.max = '1'; volume.step = '0.01'; volume.value = String(config.volume);
      var value = create('span', 'mw-settings-range-value', Math.round(config.volume * 100) + '%');
      volume.addEventListener('input', function () {
        config.volume = Number(volume.value);
        if (typeof audio !== 'undefined') audio.volume = config.volume;
        var mainSlider = document.getElementById('volume-slider');
        if (mainSlider) mainSlider.value = volume.value;
        value.textContent = Math.round(config.volume * 100) + '%';
        save();
      });
      volumeControl.append(volume, value);
      row(s, t('volume'), t('volumeDesc'), volumeControl);
      page.append(s);
    }

    if (pageId === 'plugins') {
      var s = section(t('pluginsSection'), t('pluginsDesc'));
      var pluginCard = create('div', 'mw-settings-open-plugin');
      var copy = create('div');
      copy.append(create('strong', '', t('pluginsSection')), create('p', '', t('pluginsDesc')));
      pluginCard.append(copy, button(t('openPlugins'), 'primary', openPluginManager));
      s.append(pluginCard);
      page.append(s);
    }

    if (pageId === 'updates') {
      var s = section(t('updatesSection'), t('updatesDesc'));
      var repoCard = create('div', 'mw-settings-open-plugin');
      var copy = create('div');
      copy.append(create('strong', '', 'MASTERPIECE'), create('p', '', t('version')));
      repoCard.append(copy, button(t('openRepo'), '', function () { window.open(repoUrl, '_blank', 'noopener,noreferrer'); }));
      s.append(repoCard);
      var check = button(t('checkUpdates'), 'primary', async function () {
        check.disabled = true;
        check.textContent = t('checking');
        try {
          var response = await fetch('https://api.github.com/repos/abrkosty08-dev/my-music-weve/commits/main', { cache:'no-store' });
          if (!response.ok) throw new Error(t('updateError'));
          var data = await response.json();
          var message = t('latest') + ': ' + String(data.sha || '').slice(0, 10);
          setStatus(message, false);
        } catch (error) {
          setStatus(error.message || t('updateError'), true);
        } finally {
          check.disabled = false;
          check.textContent = t('checkUpdates');
        }
      });
      s.append(check);
      page.append(s);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (pageId === 'shortcuts') {
      var s = section(t('shortcutsSection'), t('shortcutsDesc'));
      row(s, t('shortcutsEnabled'), t('shortcutsDesc'), switchControl('shortcuts', config.shortcuts, function () { setStatus(t('saved')); }));
      var list = create('div', 'mw-settings-shortcut-list');
      [
        [t('shortcutPlay'), 'Space'],
        [t('shortcutSeek'), '← / →'],
        [t('shortcutSearch'), 'Ctrl + K']
      ].forEach(function (item) {
        var line = create('div', 'mw-settings-shortcut');
        line.append(create('span', '', item[0]), create('kbd', 'mw-settings-key', item[1]));
        list.append(line);
      });
      s.append(list, create('p', 'mw-settings-description', t('shortcutsHint')));
      page.append(s);
    }

    if (pageId === 'themes') {
      var s = section(t('themesSection'));
      var themeSelect = selectControl(config.theme, [
        { value:'dark', label:t('themeDark') },
        { value:'light', label:t('themeLight') },
        { value:'amoled', label:t('themeAmoled') },
        { value:'ocean', label:t('themeOcean') },
        { value:'forest', label:t('themeForest') },
        { value:'sunset', label:t('themeSunset') }
      ], function (value) {
        config.theme = value; save(); applyConfig(); log(t('theme')); setStatus(t('saved'));
      }, t('theme'));
      row(s, t('theme'), t('themeDesc'), themeSelect);
      page.append(s);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (pageId === 'logs') {
      var s = section(t('logsSection'), t('logsDesc'));
      var clear = button(t('clearLogs'), 'danger', function () {
        logs = []; localStorage.setItem('musicWaveSettingsLogs', '[]'); renderPage('logs');
      });
      s.append(clear);
      var list = create('div', 'mw-settings-log-list');
      if (!logs.length) list.append(create('div', 'mw-settings-empty', t('noLogs')));
      logs.forEach(function (entry) {
        var line = create('div', 'mw-settings-log-entry');
        line.append(create('span', 'mw-settings-log-time', entry.time), create('span', '', entry.message));
        list.append(line);
      });
      s.append(list); page.append(s);
    }

    if (pageId === 'whatsNew') {
      var s = section(t('whatsNewSection'));
      s.append(create('div', 'mw-settings-note', t('whatsNewText')));
      page.append(s);
    }

    content.append(page);
    if (statusNode && !statusNode.textContent) statusNode.textContent = '';
  }

  function buildShell() {
    shell = create('div', '');
    shell.id = 'musicwave-settings-shell';
    var sidebar = create('aside', 'mw-settings-sidebar');
    var brand = create('div', 'mw-settings-brand', t('brand'));
    sidebar.append(brand);

    function navGroup(groupTitle, items) {
      sidebar.append(create('div', 'mw-settings-group-label', groupTitle));
      var nav = create('nav', 'mw-settings-nav');
      items.forEach(function (item) {
        var button = create('button', '', '');
        button.type = 'button';
        button.dataset.settingsPage = item.id;
        button.append(create('span', 'mw-settings-nav-icon', item.icon), create('span', '', t(item.label)));
        button.addEventListener('click', function () { renderPage(item.id); });
        nav.append(button);
      });
      sidebar.append(nav);
    }

    navGroup(t('settingsGroup'), [
      {id:'statistics',label:'statistics',icon:'▥'},
      {id:'notifications',label:'notifications',icon:'♧'}
    ]);
    navGroup(t('appGroup'), [
      {id:'general',label:'general',icon:'⚙'},
      {id:'audio',label:'audio',icon:'♫'},
      {id:'integrations',label:'integrations',icon:'⌘'},
      {id:'proxy',label:'proxy',icon:'◎'},
      {id:'shortcuts',label:'shortcuts',icon:'⌨'},
      {id:'about',label:'about',icon:'ⓘ'}
    ]);
    navGroup(t('interfaceGroup'), [
      {id:'view',label:'view',icon:'◐'},
      {id:'player',label:'player',icon:'▷'},
      {id:'miniPlayer',label:'miniPlayer',icon:'▣'},
      {id:'overlay',label:'overlay',icon:'▧'},
      {id:'custom',label:'custom',icon:'◇'},
      {id:'workshop',label:'workshop',icon:'♧'}
    ]);

    sidebar.append(create('div', 'mw-settings-sidebar-footer', 'MASTERPIECE · ' + t('version')));
    var main = create('main', 'mw-settings-main');
    var top = create('header', 'mw-settings-top');
    pageTitle = create('h1', '', t('appearance'));
    var closeButton = create('button', 'mw-settings-close', '×');
    closeButton.type = 'button';
    closeButton.title = t('close');
    closeButton.setAttribute('aria-label', t('close'));
    closeButton.addEventListener('click', close);
    top.append(pageTitle, closeButton);
    content = create('div', 'mw-settings-content');
    main.append(top, content);
    shell.append(sidebar, main);
    document.body.append(shell);
    shell.addEventListener('click', function (event) { if (event.target === shell) close(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && shell.classList.contains('is-open') && !document.fullscreenElement) close();
    });
  }

  function open(page) {
    if (!shell) buildShell();
    shell.classList.add('is-open');
    document.body.classList.add('mw-settings-open');
    renderPage(page || 'appearance');
    applyConfig();
  }

  document.addEventListener('fullscreenchange', function () {
    config.fullscreen = !!document.fullscreenElement;
    save();
    if (activePage === 'appearance' && shell && shell.classList.contains('is-open')) renderPage('appearance');
  });

  window.addEventListener('musicwave:languagechange', function () {
    config.language = localStorage.getItem('myMusicLang') || 'ru';
    save();
    if (shell && shell.classList.contains('is-open')) {
      var scroll = content.scrollTop;
      var current = activePage;
      shell.remove();
      shell = null;
      buildShell();
      shell.classList.add('is-open');
      renderPage(current);
      content.scrollTop = scroll;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!config.shortcuts || (shell && shell.classList.contains('is-open'))) return;
    var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable) return;
    if (event.code === 'Space') {
      event.preventDefault();
      var play = document.getElementById('bottom-play-btn');
      if (play) play.click();
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      if (typeof audio !== 'undefined' && Number.isFinite(audio.duration)) {
        event.preventDefault();
        audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + (event.key === 'ArrowRight' ? 5 : -5)));
      }
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      var search = document.getElementById('center-search-input');
      if (search) search.focus();
    }
  });

  window.addEventListener('musicwave:playbackchange', function (event) {
    var detail = event.detail || {};
    if (typeof detail.shuffle === 'boolean') config.shuffle = detail.shuffle;
    if (typeof detail.repeat === 'boolean') config.repeat = detail.repeat;
    save();
  });
  window.addEventListener('musicwave:volumechange', function (event) {
    var detail = event.detail || {};
    if (typeof detail.volume === 'number' && Number.isFinite(detail.volume)) {
      config.volume = Math.max(0, Math.min(1, detail.volume));
      save();
    }
  });

  window.MusicWaveSettingsState = {
    historyEnabled: config.saveHistory,
    autoNext: config.autoNext
  };
  applyConfig();
  buildShell();
  window.MusicWaveSettings = { open: open, close: close };
})();
