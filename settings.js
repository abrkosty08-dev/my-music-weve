(function () {
  'use strict';

  function storageReadText(key, fallback) {
    return window.MWStorage ? window.MWStorage.getText(key, fallback) : (fallback === undefined ? null : fallback);
  }
  function storageReadJSON(key, fallback) {
    return window.MWStorage ? window.MWStorage.getJSON(key, fallback) : fallback;
  }
  function storageWriteText(key, value) {
    return window.MWStorage ? window.MWStorage.setText(key, value) : false;
  }

  var repoUrl = 'https://github.com/abrkosty08-dev/my-music-weve';
  var settingsKey = 'musicWaveServiceSettings';
  var defaults = {
    fullscreen: false,
    customHeader: false,
    headerStyle: 'auto',
    showDNA: true,
    waveParticles: false,
    language: storageReadText('myMusicLang', 'ru') || 'ru',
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
    miniShape: 'default',
    viewTheme:'dark', viewPalette:'neutral', viewTransparency:30, viewBlur:10, viewFontStyle:'system', viewFontFace:'system', viewFontSize:16, viewFontWeight:'auto', viewCorners:'medium', showPlatforms:false, windowButtons:'windows', windowScale:100, fullscreenScale:100, tabsPosition:'left', tabsStyle:'default', tabSearch:'top', adaptiveTabs:false, hideInactiveTabs:false,
    playerStyle:'normal', playerTitleAlign:'left', artistAvatars:true, playerVisualizer:'off', playerSeekStyle:'normal', playerCanvas:false, playerCoverPosition:'left', coverInCover:false
  };

  function readSettings() {
    try {
      var stored = storageReadJSON(settingsKey, {});
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) stored = {};
      return Object.assign({}, defaults, stored);
    } catch (error) {
      return Object.assign({}, defaults);
    }
  }

  var config = readSettings();
  var activePage = 'view';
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
      nuclearJamDesc:'Эта интеграция запускает локальный веб-сервер. Vercel не может запускать фоновые локальные серверы; такая функция возможна только в отдельном desktop-приложении.',
      pluginSources:'Источники и расширения', pluginSourcesDesc:'Управляй доступными расширениями музыкального сервиса.',
      openPlugins:'Открыть менеджер плагинов',
      playbackSection:'Воспроизведение', autoNext:'Автоматически включать следующий трек', autoNextDesc:'После окончания текущего трека автоматически запускает следующий.',
      shuffle:'Случайное воспроизведение', shuffleDesc:'Включает перемешивание для кнопок предыдущего и следующего трека.',
      repeat:'Повторять текущий трек', repeatDesc:'После окончания текущий трек начинается заново.',
      volume:'Громкость по умолчанию', volumeDesc:'Уровень громкости музыкального плеера.',
      pluginsSection:'Плагины', pluginsDesc:'Устанавливай, включай и удаляй расширения MASTERPIECE.', updatesSection:'Обновления',
      updatesDesc:'MASTERPIECE размещён на Vercel. Новые версии публикуются автоматически после обновления репозитория.',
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
      week:'Неделя', month:'Месяц', year:'Год', allTime:'Всё время', minutes:'Минуты', listens:'Прослушивания', artists:'Исполнителей', mostArtist:'Чаще всего', mostTrack:'Чаще всего', withFriends:'С друзьями', friendsEmpty:'Здесь будет общее с друзьями', moreFavorites:'Ещё любимые', noStats:'Статистика начнёт собираться после воспроизведения музыки.',
      themeMode:'Тема', themeModeDesc:'Тёмный, светлый или как в системе', dark:'Тёмная', light:'Светлая', system:'Системная', color:'Цвет', colorDesc:'Готовые палитры, цвета обложки или своя тема', trackColor:'Под трек', neutral:'Neutral', amoled:'AMOLED', crimson:'Crimson', none:'Нет', transparency:'Прозрачность', transparencyDesc:'Насколько плотные панели над фоном', glassBlur:'Размытие стекла', typography:'Текст', fontStyle:'Шрифт', fontStyleDesc:'Какой шрифт использовать во всём приложении', fontFace:'Гарнитура', fontSize:'Размер шрифта', fontWeight:'Жирность шрифта', shape:'Форма', corners:'Скругление углов', cornersDesc:'Насколько круглые углы панелей, обложек и кнопок', noCorners:'Нет', smallCorners:'Маленькое', mediumCorners:'Среднее', largeCorners:'Большое', showPlatforms:'Показывать площадки', showPlatformsDesc:'Значок сервиса рядом с длительностью трека', windowButtons:'Кнопки окна', windowButtonsDesc:'Стиль кнопок окна приложения', automatic:'Авто', windows:'Windows', macos:'macOS', windowScale:'Масштаб в окне', fullScale:'Масштаб на весь экран', scaleDesc:'Размер всего интерфейса', tabs:'Вкладки', tabsPosition:'Позиция вкладок', tabsPositionDesc:'У какого края окна стоит панель вкладок', tabsStyle:'Стиль вкладок', tabsStyleDesc:'Как выглядит панель вкладок', compact:'Компактный', full:'Полный', rounded:'Круглый', tabSearch:'Поиск', tabSearchDesc:'Как открывается поиск', top:'Сверху', window:'Окном', adaptTabs:'Подстраивать вкладки', hideInactive:'Скрытие элементов',
      playerStyle:'Стиль плеера', playerStyleDesc:'Как выглядит большой плеер', normal:'Обычный', vinyl:'Пластинка', big:'Большой', titleAlign:'Выравнивание заголовка', titleAlignDesc:'Где в плеере стоят название и исполнитель', left:'Слева', center:'По центру', right:'Справа', artistAvatars:'Аватарки артистов', artistAvatarsDesc:'Круглая обложка рядом с информацией об исполнителе', visualizer:'Визуализатор', visualizerDesc:'Где показывать визуализатор в плеере', off:'Выключено', bars:'Полоса', onCover:'На обложке', nearCover:'Рядом с обложкой', seekType:'Тип ползунка', seekTypeDesc:'Как выглядит полоса времени трека', thin:'Тонкий', thick:'Плавный', canvas:'Канвас', canvasDesc:'Особое оформление обложки, если оно доступно у трека', coverPosition:'Позиция обложки', coverPositionDesc:'С какой стороны плеера стоит обложка', coverInside:'Обложка в обложке', coverInsideDesc:'Маленькая обложка внутри большой',
      version:'Веб-версия · Vercel', supportedInWeb:'Работает в браузере', noLocalServer:'Локальный сервер недоступен в Vercel'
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
      nuclearJamDesc:'This integration starts a local web server. Vercel cannot run local background servers; this feature requires a separate desktop application.',
      pluginSources:'Sources and extensions', pluginSourcesDesc:'Manage the extensions available to the music service.',
      openPlugins:'Open plugin manager',
      playbackSection:'Playback', autoNext:'Automatically play the next track', autoNextDesc:'Starts the next track automatically when the current one ends.',
      shuffle:'Shuffle playback', shuffleDesc:'Enables shuffle for the previous and next track controls.',
      repeat:'Repeat current track', repeatDesc:'Restarts the current track when it ends.',
      volume:'Default volume', volumeDesc:'Playback volume level for the music player.',
      pluginsSection:'Plugins', pluginsDesc:'Install, enable and remove MASTERPIECE extensions.', updatesSection:'Updates',
      updatesDesc:'MASTERPIECE is hosted on Vercel. New versions are published automatically when the repository is updated.',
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
      week:'Week',month:'Month',year:'Year',allTime:'All time',minutes:'Minutes',listens:'Listens',artists:'Artists',mostArtist:'Top artist',mostTrack:'Top track',withFriends:'With friends',friendsEmpty:'Shared listening with friends will appear here',moreFavorites:'More favorites',noStats:'Statistics will appear after you start playing music.',themeMode:'Theme',themeModeDesc:'Dark, light or follow your system',dark:'Dark',light:'Light',system:'System',color:'Color',colorDesc:'Color palettes and track colors',trackColor:'Track',neutral:'Neutral',amoled:'AMOLED',crimson:'Crimson',none:'None',transparency:'Transparency',transparencyDesc:'Panel opacity over the background',glassBlur:'Glass blur',typography:'Typography',fontStyle:'Font style',fontStyleDesc:'Font family style for the application',fontFace:'Typeface',fontSize:'Font size',fontWeight:'Font weight',shape:'Shape',corners:'Corner radius',cornersDesc:'Roundness of panels, covers and buttons',noCorners:'None',smallCorners:'Small',mediumCorners:'Medium',largeCorners:'Large',showPlatforms:'Show platforms',showPlatformsDesc:'Show a service mark next to track duration',windowButtons:'Window controls',windowButtonsDesc:'A website cannot change browser window controls; this option is saved for a desktop client',automatic:'Auto',windows:'Windows',macos:'macOS',windowScale:'Window scale',fullScale:'Fullscreen scale',scaleDesc:'Overall interface size',tabs:'Tabs',tabsPosition:'Tab position',tabsPositionDesc:'Which edge contains the tab bar',tabsStyle:'Tab style',tabsStyleDesc:'Appearance of the tab bar',compact:'Compact',full:'Full',rounded:'Rounded',tabSearch:'Search',tabSearchDesc:'How search opens',top:'Top',window:'Window',adaptTabs:'Adapt tabs',hideInactive:'Hide inactive elements',playerStyle:'Player style',playerStyleDesc:'Appearance of the main player',normal:'Normal',vinyl:'Vinyl',big:'Large',titleAlign:'Title alignment',titleAlignDesc:'Alignment of the track and artist name',left:'Left',center:'Center',right:'Right',artistAvatars:'Artist avatars',artistAvatarsDesc:'Small round artwork next to artist information',visualizer:'Visualizer',visualizerDesc:'Where to show the player visualizer',off:'Off',bars:'Bars',onCover:'On cover',nearCover:'Near cover',seekType:'Seek bar type',seekTypeDesc:'Appearance of the track progress bar',thin:'Thin',thick:'Smooth',canvas:'Canvas',canvasDesc:'Special cover treatment where artwork is available',coverPosition:'Cover position',coverPositionDesc:'Which side of the player contains the artwork',coverInside:'Cover within cover',coverInsideDesc:'Small artwork inside the large cover',
      placeholderTitle:'Section prepared', placeholderDesc:'Settings for this section will be added separately. Other MASTERPIECE settings continue to work.',
      version:'Web version · Vercel', supportedInWeb:'Works in browser', noLocalServer:'Local server is unavailable on Vercel'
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
      nuclearJamDesc:'Questa integrazione avvia un server web locale. Vercel non può eseguire server locali in background; questa funzione richiede un’applicazione desktop separata.',
      pluginSources:'Fonti ed estensioni', pluginSourcesDesc:'Gestisci le estensioni disponibili per il servizio musicale.',
      openPlugins:'Apri il gestore dei plugin',
      playbackSection:'Riproduzione', autoNext:'Riproduci automaticamente il brano successivo', autoNextDesc:'Avvia il brano successivo quando termina quello corrente.',
      shuffle:'Riproduzione casuale', shuffleDesc:'Attiva la riproduzione casuale per i controlli del brano precedente e successivo.',
      repeat:'Ripeti il brano corrente', repeatDesc:'Riavvia il brano corrente al termine.',
      volume:'Volume predefinito', volumeDesc:'Livello del volume del lettore musicale.',
      pluginsSection:'Plugin', pluginsDesc:'Installa, attiva e rimuovi le estensioni di MASTERPIECE.', updatesSection:'Aggiornamenti',
      updatesDesc:'MASTERPIECE è ospitato su Vercel. Le nuove versioni vengono pubblicate automaticamente quando il repository viene aggiornato.',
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
      week:'Settimana',month:'Mese',year:'Anno',allTime:'Sempre',minutes:'Minuti',listens:'Ascolti',artists:'Artisti',mostArtist:'Artista più ascoltato',mostTrack:'Brano più ascoltato',withFriends:'Con gli amici',friendsEmpty:'Qui apparirà la musica ascoltata in comune con gli amici',moreFavorites:'Altri preferiti',noStats:'Le statistiche inizieranno dopo la riproduzione della musica.',themeMode:'Tema',themeModeDesc:'Scuro, chiaro o come il sistema',dark:'Scuro',light:'Chiaro',system:'Sistema',color:'Colore',colorDesc:'Palette di colori e colori dei brani',trackColor:'Del brano',neutral:'Neutro',amoled:'AMOLED',crimson:'Cremisi',none:'Nessuno',transparency:'Trasparenza',transparencyDesc:'Opacità dei pannelli sullo sfondo',glassBlur:'Sfocatura vetro',typography:'Testo',fontStyle:'Stile carattere',fontStyleDesc:'Stile del carattere usato nell’applicazione',fontFace:'Font',fontSize:'Dimensione carattere',fontWeight:'Spessore carattere',shape:'Forma',corners:'Arrotondamento angoli',cornersDesc:'Quanto sono arrotondati pannelli, copertine e pulsanti',noCorners:'Nessuno',smallCorners:'Piccolo',mediumCorners:'Medio',largeCorners:'Grande',showPlatforms:'Mostra piattaforme',showPlatformsDesc:'Mostra il servizio accanto alla durata del brano',windowButtons:'Controlli finestra',windowButtonsDesc:'Un sito non può modificare i controlli del browser; opzione salvata per l’app desktop',automatic:'Automatico',windows:'Windows',macos:'macOS',windowScale:'Scala finestra',fullScale:'Scala schermo intero',scaleDesc:'Dimensione generale dell’interfaccia',tabs:'Schede',tabsPosition:'Posizione schede',tabsPositionDesc:'Su quale bordo si trova la barra delle schede',tabsStyle:'Stile schede',tabsStyleDesc:'Aspetto della barra delle schede',compact:'Compatto',full:'Completo',rounded:'Arrotondato',tabSearch:'Ricerca',tabSearchDesc:'Come si apre la ricerca',top:'In alto',window:'Finestra',adaptTabs:'Adatta schede',hideInactive:'Nascondi elementi inattivi',playerStyle:'Stile lettore',playerStyleDesc:'Aspetto del lettore principale',normal:'Normale',vinyl:'Vinile',big:'Grande',titleAlign:'Allineamento titolo',titleAlignDesc:'Allineamento del titolo e dell’artista',left:'Sinistra',center:'Centro',right:'Destra',artistAvatars:'Avatar artisti',artistAvatarsDesc:'Immagine rotonda accanto alle informazioni dell’artista',visualizer:'Visualizzatore',visualizerDesc:'Dove mostrare il visualizzatore nel lettore',off:'Disattivato',bars:'Barre',onCover:'Sulla copertina',nearCover:'Vicino alla copertina',seekType:'Tipo barra di avanzamento',seekTypeDesc:'Aspetto della barra di avanzamento del brano',thin:'Sottile',thick:'Morbida',canvas:'Tela',canvasDesc:'Stile speciale della copertina quando disponibile',coverPosition:'Posizione copertina',coverPositionDesc:'Da quale lato del lettore si trova la copertina',coverInside:'Copertina nella copertina',coverInsideDesc:'Piccola copertina dentro quella grande',
      placeholderTitle:'Sezione preparata', placeholderDesc:'Le impostazioni di questa sezione saranno aggiunte separatamente. Le altre impostazioni di MASTERPIECE continuano a funzionare.',
      version:'Versione web · Vercel', supportedInWeb:'Funziona nel browser', noLocalServer:'Server locale non disponibile su Vercel'
    }
  };

  function lang() {
    var value = storageReadText('myMusicLang') || config.language || 'ru';
    return words[value] ? value : 'ru';
  }
  function t(key) {
    var dictionary = words[lang()] || words.ru;
    return dictionary[key] || words.ru[key] || key;
  }
  function save() {
    storageWriteText(settingsKey, JSON.stringify(config));
    window.MusicWaveSettingsState = {
      historyEnabled: config.saveHistory,
      autoNext: config.autoNext
    };
  }
  function readLogs() {
    var stored = storageReadJSON('musicWaveSettingsLogs', []);
    return Array.isArray(stored) ? stored : [];
  }
  function log(message) {
    logs.unshift({ time: new Date().toLocaleTimeString(), message: message });
    logs = logs.slice(0, 60);
    storageWriteText('musicWaveSettingsLogs', JSON.stringify(logs));
  }
  function applyConfig() {
    document.body.classList.toggle('mw-compact-header', !!config.customHeader);
    document.body.classList.toggle('mw-custom-titlebar', !!config.customHeader);
    document.body.classList.toggle('mw-hide-dna', !config.showDNA);
    if (window.MusicWaveParticles && typeof window.MusicWaveParticles.setEnabled === 'function') {
      window.MusicWaveParticles.setEnabled(!!config.waveParticles);
    }
    document.body.classList.toggle('mw-light-theme', config.theme === 'light');
    document.body.dataset.theme = config.theme || 'dark';
    document.body.dataset.headerStyle = config.headerStyle || 'auto';
    document.body.dataset.miniStyle = config.miniStyle || 'full';
    document.body.dataset.miniPosition = config.miniPosition || 'bottom-right';
    document.body.dataset.miniBackground = config.miniBackground || 'theme';
    document.body.dataset.miniProgress = config.miniProgress || 'line';
    document.body.dataset.miniCover = config.miniCover || 'square';
    document.body.dataset.miniShape = config.miniShape || 'default';
    var systemLight=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches;
    document.body.classList.toggle('mw-light-theme',config.viewTheme==='light'||(config.viewTheme==='system'&&systemLight));
    ['viewPalette','viewFontStyle','viewFontFace','viewFontSize','viewFontWeight','viewCorners','windowButtons','windowScale','fullscreenScale','tabsPosition','tabsStyle','tabSearch','playerStyle','playerTitleAlign','playerVisualizer','playerSeekStyle','playerCoverPosition'].forEach(function(k){document.body.dataset[k.replace(/[A-Z]/g,function(m){return '-'+m.toLowerCase();})]=String(config[k]||'');});
    ['adaptiveTabs','hideInactiveTabs','showPlatforms','artistAvatars','playerCanvas','coverInCover'].forEach(function(k){document.body.dataset[k.replace(/[A-Z]/g,function(m){return '-'+m.toLowerCase();})]=String(!!config[k]);});
    document.documentElement.style.setProperty('--mw-panel-alpha',String(Math.max(0,Math.min(85,Number(config.viewTransparency)||0))/100));
    document.documentElement.style.setProperty('--mw-panel-blur',String(Math.max(0,Math.min(30,Number(config.viewBlur)||0))+'px'));
    document.documentElement.style.setProperty('--mw-window-scale',String((document.fullscreenElement?Number(config.fullscreenScale):Number(config.windowScale)||100)/100));
    var trackMeta=document.querySelector('.player-track-meta');
    if(trackMeta&&!trackMeta.querySelector('.mw-player-visualizer')){var visual=document.createElement('span');visual.className='mw-player-visualizer';for(var vi=0;vi<4;vi++)visual.appendChild(document.createElement('i'));trackMeta.appendChild(visual);}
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
  function settingChoices(parent,key,label,description,options,pageId){var group=create('div','mw-settings-segmented');options.forEach(function(item){var b=button(item.label,'mw-settings-segment'+(config[key]===item.value?' is-selected':''),function(){config[key]=item.value;save();applyConfig();log(label);renderPage(pageId);});b.setAttribute('aria-pressed',config[key]===item.value?'true':'false');group.append(b);});row(parent,label,description,group);}
  function settingRange(parent,key,label,description,min,max,step,suffix){var wrap=create('div','mw-settings-range-wrap'),range=create('input','mw-settings-range'),value=create('span','mw-settings-range-value',String(config[key])+suffix);range.type='range';range.min=min;range.max=max;range.step=step;range.value=config[key];range.addEventListener('input',function(){config[key]=Number(range.value);value.textContent=String(config[key])+suffix;save();applyConfig();});wrap.append(range,value);row(parent,label,description,wrap);}
  function settingToggle(parent,key,label,description){row(parent,label,description,switchControl(key,config[key],function(){applyConfig();}));}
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
    if (pageId === 'appearance') pageId = 'view';
    var selectedNavPage = pageId;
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

    if (pageId === 'view') {
      var s=section(t('themeMode'));
      settingChoices(s,'viewTheme',t('themeMode'),t('themeModeDesc'),[{value:'dark',label:t('dark')},{value:'light',label:t('light')},{value:'system',label:t('system')}],'view');
      settingChoices(s,'viewPalette',t('color'),t('colorDesc'),[{value:'track',label:t('trackColor')},{value:'neutral',label:t('neutral')},{value:'amoled',label:t('amoled')},{value:'crimson',label:t('crimson')},{value:'none',label:t('none')}],'view');
      settingRange(s,'viewTransparency',t('transparency'),t('transparencyDesc'),0,80,5,'%');settingRange(s,'viewBlur',t('glassBlur'),t('glassBlur'),0,30,1,'px');page.append(s);
      var txt=section(t('typography'));settingChoices(txt,'viewFontStyle',t('fontStyle'),t('fontStyleDesc'),[{value:'system',label:'Система'},{value:'modern',label:'Модерн'},{value:'serif',label:'Засечки'},{value:'mono',label:'Моно'}],'view');settingChoices(txt,'viewFontFace',t('fontFace'),t('fontFace'),[{value:'system',label:'Система'},{value:'inter',label:'Inter'},{value:'arial',label:'Arial'},{value:'segoe',label:'Segoe UI'},{value:'roboto',label:'Roboto'}],'view');settingChoices(txt,'viewFontSize',t('fontSize'),t('scaleDesc'),[{value:12,label:'12'},{value:14,label:'14'},{value:16,label:'16 Auto'},{value:18,label:'18'},{value:20,label:'20'}],'view');settingChoices(txt,'viewFontWeight',t('fontWeight'),t('fontWeight'),[{value:'auto',label:'Авто'},{value:'400',label:'400'},{value:'500',label:'500'},{value:'600',label:'600'},{value:'700',label:'700'}],'view');page.append(txt);
      var form=section(t('shape'));settingChoices(form,'viewCorners',t('corners'),t('cornersDesc'),[{value:'none',label:t('noCorners')},{value:'small',label:t('smallCorners')},{value:'medium',label:t('mediumCorners')},{value:'large',label:t('largeCorners')}],'view');settingToggle(form,'showPlatforms',t('showPlatforms'),t('showPlatformsDesc'));settingChoices(form,'windowButtons',t('windowButtons'),t('windowButtonsDesc'),[{value:'auto',label:t('automatic')},{value:'windows',label:t('windows')},{value:'macos',label:t('macos')}],'view');settingRange(form,'windowScale',t('windowScale'),t('scaleDesc'),75,125,5,'%');settingRange(form,'fullscreenScale',t('fullScale'),t('scaleDesc'),75,125,5,'%');page.append(form);
      var tabs=section(t('tabs'));settingChoices(tabs,'tabsPosition',t('tabsPosition'),t('tabsPositionDesc'),[{value:'left',label:'◧'},{value:'top',label:'▱'},{value:'right',label:'◨'},{value:'bottom',label:'▰'}],'view');settingChoices(tabs,'tabsStyle',t('tabsStyle'),t('tabsStyleDesc'),[{value:'default',label:t('automatic')},{value:'compact',label:t('compact')},{value:'full',label:t('full')},{value:'round',label:t('rounded')}],'view');settingChoices(tabs,'tabSearch',t('tabSearch'),t('tabSearchDesc'),[{value:'top',label:t('top')},{value:'window',label:t('window')}],'view');settingToggle(tabs,'adaptiveTabs',t('adaptTabs'),t('adaptTabs'));settingToggle(tabs,'hideInactiveTabs',t('hideInactive'),t('hideInactive'));page.append(tabs);
    }

    if (pageId === 'player') {
      var s=section(t('playerStyle'),t('playerStyleDesc'));settingChoices(s,'playerStyle',t('playerStyle'),t('playerStyleDesc'),[{value:'normal',label:t('normal')},{value:'vinyl',label:t('vinyl')},{value:'big',label:t('big')}],'player');settingChoices(s,'playerTitleAlign',t('titleAlign'),t('titleAlignDesc'),[{value:'left',label:t('left')},{value:'center',label:t('center')},{value:'right',label:t('right')}],'player');settingToggle(s,'artistAvatars',t('artistAvatars'),t('artistAvatarsDesc'));settingChoices(s,'playerVisualizer',t('visualizer'),t('visualizerDesc'),[{value:'off',label:t('off')},{value:'bars',label:t('bars')},{value:'cover',label:t('onCover')},{value:'near',label:t('nearCover')}],'player');settingChoices(s,'playerSeekStyle',t('seekType'),t('seekTypeDesc'),[{value:'normal',label:t('normal')},{value:'thin',label:t('thin')},{value:'thick',label:t('thick')}],'player');page.append(s);
      var cover=section(t('miniCover'));settingToggle(cover,'playerCanvas',t('canvas'),t('canvasDesc'));settingChoices(cover,'playerCoverPosition',t('coverPosition'),t('coverPositionDesc'),[{value:'left',label:t('left')},{value:'right',label:t('right')}],'player');settingToggle(cover,'coverInCover',t('coverInside'),t('coverInsideDesc'));page.append(cover);
    }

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

    if (pageId === 'statistics') {
      var key='mwPlaybackStatsV1',data=storageReadJSON(key,{days:{},tracks:{}});
      if(!data||typeof data!=='object'||Array.isArray(data))data={days:{},tracks:{}};
      if(!data.days||typeof data.days!=='object'||Array.isArray(data.days))data.days={};
      if(!data.tracks||typeof data.tracks!=='object'||Array.isArray(data.tracks))data.tracks={};
      var range='week',metric='minutes',period=create('div','mw-stats-periods'),chart=create('div','mw-stats-chart-card'),summary=create('div','mw-stats-summary'),rankings=create('div','mw-stats-rankings'),friends=create('div','mw-stats-friends'),favorites=create('div','mw-stats-favorites');
      function dateKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
      function draw(){period.replaceChildren();[['week',t('week')],['month',t('month')],['year',t('year')],['all',t('allTime')]].forEach(function(p){period.append(button(p[1],'mw-stats-period'+(range===p[0]?' is-active':''),function(){range=p[0];draw();}));});
        var count=range==='week'?7:range==='month'?30:range==='year'?365:0,days=[],today=new Date();
        if(range==='all'){days=Object.keys(data.days).sort().map(function(k){var v=data.days[k]||{},p=k.split('-');return{date:new Date(Number(p[0]),Number(p[1])-1,Number(p[2])),key:k,seconds:Number(v.seconds)||0,plays:Number(v.plays)||0};});}
        else {for(var i=count-1;i>=0;i--){var d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-i),v=data.days[dateKey(d)]||{};days.push({date:d,key:dateKey(d),seconds:Number(v.seconds)||0,plays:Number(v.plays)||0});}}
        var seconds=days.reduce(function(a,b){return a+b.seconds;},0),plays=days.reduce(function(a,b){return a+b.plays;},0),display=metric==='minutes'?Math.round(seconds/60):plays,chartItems=days;
        if(range==='month'){chartItems=[];for(var w=0;w<5;w++){var part=days.slice(w*6,w===4?30:(w+1)*6);chartItems.push({label:'Нед '+(w+1),seconds:part.reduce(function(a,d){return a+d.seconds;},0),plays:part.reduce(function(a,d){return a+d.plays;},0)});}}
        if(range==='year'||range==='all'){chartItems=[];for(var m=11;m>=0;m--){var md=new Date();md.setDate(1);md.setMonth(md.getMonth()-m);var prefix=md.getFullYear()+'-'+String(md.getMonth()+1).padStart(2,'0'),part=days.filter(function(d){return d.key.indexOf(prefix)===0;});chartItems.push({label:md.toLocaleDateString(undefined,{month:'short'}),seconds:part.reduce(function(a,d){return a+d.seconds;},0),plays:part.reduce(function(a,d){return a+d.plays;},0)});}}
        chart.replaceChildren();var head=create('div','mw-stats-chart-head'),big=create('div','mw-stats-big-value',String(display));big.append(create('span','mw-stats-unit',metric==='minutes'?'мин':t('listens')));head.append(big);var tabs=create('div','mw-stats-metric-tabs');[['minutes',t('minutes')],['plays',t('listens')]].forEach(function(p){tabs.append(button(p[1],'mw-stats-metric'+(metric===p[0]?' is-active':''),function(){metric=p[0];draw();}));});head.append(tabs);chart.append(head);chart.append(create('div','mw-stats-date',range==='week'?days[0].date.toLocaleDateString(undefined,{day:'numeric',month:'short'})+' — '+days[6].date.toLocaleDateString(undefined,{day:'numeric',month:'short'}):range==='month'?'Последние 30 дней':range==='year'?'Последние 12 месяцев':'За всё время'));
        var bars=create('div','mw-stats-bars'),max=1;chartItems.forEach(function(d){max=Math.max(max,metric==='minutes'?Math.round(d.seconds/60):d.plays);});chartItems.forEach(function(d){var n=metric==='minutes'?Math.round(d.seconds/60):d.plays,col=create('div','mw-stats-bar-column'),bar=create('div','mw-stats-bar');bar.style.height=Math.max(n?8:2,Math.round(n/max*100))+'%';if(!n)bar.classList.add('is-empty');col.append(bar,create('span','mw-stats-bar-label',d.label||d.date.toLocaleDateString(undefined,{weekday:'short'})));bars.append(col);});chart.append(bars);
        var uniqueArtists={};Object.keys(data.tracks).forEach(function(k){var name=(data.tracks[k]||{}).artist;if(name)uniqueArtists[String(name).toLowerCase()]=true;});
        summary.replaceChildren();[[Math.round(seconds/60),t('minutes')],[plays,t('listens')],[Object.keys(uniqueArtists).length,t('artists')]].forEach(function(p){var item=create('div','mw-stats-summary-item');item.append(create('strong','',String(p[0])),create('span','',p[1]));summary.append(item);});
        var tracks=Object.keys(data.tracks).map(function(k){var x=data.tracks[k];return{key:k,title:x.title||'Без названия',artist:x.artist||'Неизвестный исполнитель',plays:Number(x.plays)||0,seconds:Number(x.seconds)||0};}),history=[];try{history=storageReadJSON('myListenedHistory',[]);if(!Array.isArray(history))history=[];}catch(error){}history.forEach(function(x){var title=String(x.title||'Без названия'),artist=String(x.artist||'Неизвестный исполнитель'),k=(artist+'|'+title).toLowerCase();if(!tracks.some(function(z){return z.key===k;}))tracks.push({key:k,title:title,artist:artist,plays:0,seconds:0});});tracks.sort(function(a,b){return b.plays-a.plays||b.seconds-a.seconds;});
        var artistMap={};tracks.forEach(function(x){if(!artistMap[x.artist])artistMap[x.artist]={name:x.artist,plays:0};artistMap[x.artist].plays+=x.plays;});var topArtists=Object.keys(artistMap).map(function(k){return artistMap[k];}).sort(function(a,b){return b.plays-a.plays;});
        rankings.replaceChildren();function card(label,name,meta){var c=create('div','mw-stats-rank-card');c.append(create('div','mw-stats-rank-label',label));var line=create('div','mw-stats-rank-content');line.append(create('span','mw-stats-avatar',String(name||'—').slice(0,1).toUpperCase()));var cp=create('div','mw-stats-rank-copy');cp.append(create('strong','',name||'—'),create('span','',meta));line.append(cp);c.append(line);return c;}rankings.append(card(t('mostArtist'),topArtists[0]&&topArtists[0].name,topArtists[0]?topArtists[0].plays+' прослуш.':'—'),card(t('mostTrack'),tracks[0]&&tracks[0].title,tracks[0]?tracks[0].artist+' · '+tracks[0].plays:'—'));
        favorites.replaceChildren(create('div','mw-stats-section-label',t('moreFavorites')));var grid=create('div','mw-stats-fav-grid');tracks.slice(0,6).forEach(function(x){var item=create('div','mw-stats-fav-item'),av=create('span','mw-stats-avatar',x.artist.slice(0,1).toUpperCase()),cp=create('div','mw-stats-fav-copy');cp.append(create('strong','',x.artist),create('span','',x.title));item.append(av,cp);grid.append(item);});if(!tracks.length)grid.append(create('div','mw-stats-empty',t('noStats')));favorites.append(grid);friends.replaceChildren(create('strong','',t('withFriends')),create('div','mw-stats-friends-empty',t('friendsEmpty')));
      }
      page.append(period,chart,summary,rankings,friends,favorites);draw();
    }

    if (['notifications','proxy','overlay','custom'].indexOf(pageId) !== -1) {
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
        storageWriteText('myListenedHistory', '[]');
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
        config.theme = value;
        config.viewTheme = value === 'light' ? 'light' : 'dark';
        save(); applyConfig(); log(t('theme')); setStatus(t('saved'));
      }, t('theme'));
      row(s, t('theme'), t('themeDesc'), themeSelect);
      page.append(s);
      statusNode = create('div', 'mw-settings-status');
      page.append(statusNode);
    }

    if (pageId === 'logs') {
      var s = section(t('logsSection'), t('logsDesc'));
      var clear = button(t('clearLogs'), 'danger', function () {
        logs = []; storageWriteText('musicWaveSettingsLogs', '[]'); renderPage('logs');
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
    renderPage(page || 'view');
    applyConfig();
  }

  document.addEventListener('fullscreenchange', function () {
    config.fullscreen = !!document.fullscreenElement;
    save();
    applyConfig();
    if (activePage === 'view' && shell && shell.classList.contains('is-open')) renderPage('view');
  });

  window.addEventListener('musicwave:languagechange', function () {
    config.language = storageReadText('myMusicLang') || 'ru';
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

  function installPlaybackStatsRecorder(){var el=document.getElementById('audio-player');if(!el||el.dataset.statsRecorder==='ready')return;el.dataset.statsRecorder='ready';var key='mwPlaybackStatsV1',db=storageReadJSON(key,{days:{},tracks:{}});
      if(!db||typeof db!=='object'||Array.isArray(db))db={days:{},tracks:{}};
      if(!db.days||typeof db.days!=='object'||Array.isArray(db.days))db.days={};
      if(!db.tracks||typeof db.tracks!=='object'||Array.isArray(db.tracks))db.tracks={};var last=null,lastKey='';function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}function info(){var title=(document.getElementById('player-title')||{}).textContent||'',artist=(document.getElementById('player-artist')||{}).textContent||'';title=title.trim();artist=artist.trim();return title?{title:title,artist:artist,key:(artist+'|'+title).toLowerCase()}:null;}function save(){try{storageWriteText(key,JSON.stringify(db));}catch(e){}}function day(){var k=today();return db.days[k]||(db.days[k]={seconds:0,plays:0});}function track(x){return db.tracks[x.key]||(db.tracks[x.key]={title:x.title,artist:x.artist,seconds:0,plays:0});}el.addEventListener('play',function(){var x=info();if(!x)return;var isNewTrack=lastKey!==x.key;lastKey=x.key;last=Number(el.currentTime)||0;if(isNewTrack){day().plays++;track(x).plays++;}save();});el.addEventListener('timeupdate',function(){if(el.paused)return;var x=info();if(!x)return;var now=Number(el.currentTime)||0;if(lastKey!==x.key){lastKey=x.key;last=now;return;}if(last!==null){var delta=now-last;if(delta>0&&delta<=8){day().seconds+=delta;track(x).seconds+=delta;save();}}last=now;});['pause','seeking','seeked','ended'].forEach(function(e){el.addEventListener(e,function(){last=null;if(e==='ended')lastKey='';});});}

  window.MusicWaveSettingsState = {
    historyEnabled: config.saveHistory,
    autoNext: config.autoNext
  };
  window.MusicWaveSettings = { open: open, close: close };
  try { applyConfig(); } catch (error) { console.error('[MASTERPIECE] Settings initialization failed:', error); }
  buildShell();
  installPlaybackStatsRecorder();
})();
