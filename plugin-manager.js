
    /* MUSICWAVE_PLUGIN_MANAGER_V1 */
    (function () {
        'use strict';

        var categories = [
            { id: 'all' }, { id: 'streaming' }, { id: 'metadata' }, { id: 'lyrics' },
            { id: 'scrobbling' }, { id: 'dashboard' }, { id: 'playlists' }, { id: 'discovery' },
            { id: 'other' }, { id: 'player' }, { id: 'ui' }
        ];

        var pluginTranslations = {
            ru: {
                title:'Плагины', subtitle:'Расширяй возможности своей музыкальной волны', store:'Магазин', installedTab:'Установленные', search:'Поиск плагинов...', close:'Закрыть', button:'Плагины', buttonTitle:'Открыть магазин плагинов',
                category_all:'Все', category_streaming:'Трансляция', category_metadata:'Метаданные', category_lyrics:'Тексты', category_scrobbling:'История', category_dashboard:'Панель', category_discovery:'Рекомендации', category_playlists:'Плейлисты', category_player:'Плеер', category_ui:'Интерфейс', category_other:'Другое',
                unknownAuthor:'Автор неизвестен', by:'от', noDescription:'Без описания.', catalogOnly:'Адаптируется', alreadyInstalled:'Установлен', install:'Установить', enable:'Включить плагин', disable:'Отключить плагин', open:'Открыть', remove:'Удалить',
                noInstalled:'У тебя пока нет установленных плагинов.', noCategory:'В этой категории пока нет плагинов.',
                installedSuccess:'Плагин установлен и включён.', enabledSuccess:'Плагин включён.', disabledSuccess:'Плагин отключён.', removedSuccess:'Плагин удалён из списка установленных.',
                installError:'Не удалось установить плагин.', enableError:'Не удалось включить плагин.', pluginError:'Ошибка плагина.',
                catalogLoadError:'Не удалось загрузить каталог расширений.', catalogFormatError:'Файл каталога имеет неверный формат.',
                sameOriginOnly:'Разрешены только плагины с этого сайта.', registrationMissing:'Файл загрузился, но плагин не зарегистрировался.', fileLoadError:'Не удалось загрузить файл плагина.',
                invalidPlugin:'У плагина некорректное описание.', pluginNotInRegistry:'Плагин отсутствует в каталоге.', registerActionError:'registerAction ожидает идентификатор и функцию.', pluginDefault:'Плагин', serverConnect:'Подключить сервер', serverSaved:'Сервер успешно подключён.', serverFailed:'Не удалось подключиться к серверу.', serverPrompt:'Вставь адрес API-сервера (Vercel или Cloudflare Worker)', serverMissing:'Сервер MASTERPIECE API не подключён.'
            },
            en: {
                title:'Plugins', subtitle:'Extend the possibilities of your music wave', store:'Store', installedTab:'Installed', search:'Search plugins...', close:'Close', button:'Plugins', buttonTitle:'Open plugin store',
                category_all:'All', category_streaming:'Streaming', category_metadata:'Metadata', category_lyrics:'Lyrics', category_scrobbling:'History', category_dashboard:'Dashboard', category_discovery:'Recommendations', category_playlists:'Playlists', category_player:'Player', category_ui:'Interface', category_other:'Other',
                unknownAuthor:'Unknown author', by:'by', noDescription:'No description.', catalogOnly:'Being adapted', alreadyInstalled:'Installed', install:'Install', enable:'Enable plugin', disable:'Disable plugin', open:'Open', remove:'Remove',
                noInstalled:"You don't have any installed plugins yet.", noCategory:'There are no plugins in this category yet.',
                installedSuccess:'Plugin installed and enabled.', enabledSuccess:'Plugin enabled.', disabledSuccess:'Plugin disabled.', removedSuccess:'Plugin removed from installed plugins.',
                installError:'Could not install the plugin.', enableError:'Could not enable the plugin.', pluginError:'Plugin error.',
                catalogLoadError:'Could not load the plugin catalog.', catalogFormatError:'The plugin catalog has an invalid format.',
                sameOriginOnly:'Only plugins hosted on this site are allowed.', registrationMissing:'The file loaded, but the plugin did not register.', fileLoadError:'Could not load the plugin file.',
                invalidPlugin:'The plugin definition is invalid.', pluginNotInRegistry:'The plugin is not in the catalog.', registerActionError:'registerAction expects an ID and a callback.', pluginDefault:'Plugin', serverConnect:'Connect server', serverSaved:'Server connected successfully.', serverFailed:'Could not connect to the server.', serverPrompt:'Paste your API server URL (Vercel or Cloudflare Worker)', serverMissing:'The MASTERPIECE API server is not connected.'
            },
            it: {
                title:'Plugin', subtitle:'Espandi le possibilità della tua onda musicale', store:'Negozio', installedTab:'Installati', search:'Cerca plugin...', close:'Chiudi', button:'Plugin', buttonTitle:'Apri il negozio dei plugin',
                category_all:'Tutti', category_streaming:'Streaming', category_metadata:'Metadati', category_lyrics:'Testi', category_scrobbling:'Cronologia', category_dashboard:'Dashboard', category_discovery:'Consigli', category_playlists:'Playlist', category_player:'Lettore', category_ui:'Interfaccia', category_other:'Altro',
                unknownAuthor:'Autore sconosciuto', by:'di', noDescription:'Nessuna descrizione.', catalogOnly:'In adattamento', alreadyInstalled:'Installato', install:'Installa', enable:'Attiva plugin', disable:'Disattiva plugin', open:'Apri', remove:'Rimuovi',
                noInstalled:'Non hai ancora plugin installati.', noCategory:'Non ci sono ancora plugin in questa categoria.',
                installedSuccess:'Plugin installato e attivato.', enabledSuccess:'Plugin attivato.', disabledSuccess:'Plugin disattivato.', removedSuccess:'Plugin rimosso dai plugin installati.',
                installError:'Impossibile installare il plugin.', enableError:'Impossibile attivare il plugin.', pluginError:'Errore del plugin.',
                catalogLoadError:'Impossibile caricare il catalogo dei plugin.', catalogFormatError:'Il catalogo dei plugin ha un formato non valido.',
                sameOriginOnly:'Sono consentiti solo i plugin ospitati su questo sito.', registrationMissing:'Il file è stato caricato, ma il plugin non si è registrato.', fileLoadError:'Impossibile caricare il file del plugin.',
                invalidPlugin:'La definizione del plugin non è valida.', pluginNotInRegistry:'Il plugin non è presente nel catalogo.', registerActionError:'registerAction richiede un ID e una funzione.', pluginDefault:'Plugin', serverConnect:'Collega server', serverSaved:'Server collegato correttamente.', serverFailed:'Impossibile collegarsi al server.', serverPrompt:'Incolla l’URL del server API (Vercel o Cloudflare Worker)', serverMissing:'Il server API MASTERPIECE non è collegato.'
            }
        };
        function getPluginLanguage() {
            try { if (typeof currentLang !== 'undefined' && pluginTranslations[currentLang]) return currentLang; } catch (error) {}
            var storedLanguage = window.MWStorage.getText('myMusicLang', 'ru') || 'ru';
            return pluginTranslations[storedLanguage] ? storedLanguage : 'ru';
        }
        function pt(key) {
            var language = pluginTranslations[getPluginLanguage()] || pluginTranslations.ru;
            return language[key] || pluginTranslations.ru[key] || key;
        }
        function pluginField(plugin, field) {
            var value = plugin[field];
            if (value && typeof value === 'object') return value[getPluginLanguage()] || value.ru || value.en || value.it || '';
            return value || '';
        }

        var registry = [];
        var installed = readStore('mw_plugins_installed', []);
        var enabled = readStore('mw_plugins_enabled', {});
        var definitions = {};
        var activations = {};
        var scriptLoads = {};
        var actions = {};
        var eventListeners = {};
        var activeTab = 'store';
        var activeCategory = 'all';
        var searchQuery = '';
        var managerOverlay;
        var listNode;
        var statusNode;
        var api = {};

        function readStore(key, fallback) {
            var value = window.MWStorage.getJSON(key, fallback);
            if (key === 'mw_plugins_installed' && !Array.isArray(value)) return fallback;
            if (key === 'mw_plugins_enabled' && (!value || typeof value !== 'object' || Array.isArray(value))) return fallback;
            return value === null || value === undefined ? fallback : value;
        }

        function saveStore() {
            window.MWStorage.setText('mw_plugins_installed', JSON.stringify(installed));
            window.MWStorage.setText('mw_plugins_enabled', JSON.stringify(enabled));
        }

        function getAudio() {
            return document.getElementById('audio-player');
        }

        function getCurrentTrack() {
            var title = document.getElementById('player-title');
            var artist = document.getElementById('player-artist');
            if (!title || !title.textContent.trim()) return null;
            return {
                title: title.textContent.trim(),
                artist: artist ? artist.textContent.trim() : '',
                src: getAudio() ? getAudio().currentSrc || getAudio().src : ''
            };
        }

        function emit(eventName, detail) {
            (eventListeners[eventName] || []).slice().forEach(function (callback) {
                try { callback(detail); } catch (error) { console.error('[MusicWave plugin]', error); }
            });
        }

        function createDialog(options) {
            var overlay = document.createElement('div');
            overlay.className = 'mw-plugin-dialog-overlay is-open';
            var dialog = document.createElement('section');
            dialog.className = 'mw-plugin-dialog';
            var head = document.createElement('div');
            head.className = 'mw-plugin-dialog-head';
            var heading = document.createElement('div');
            var title = document.createElement('h3');
            title.textContent = options.title || pt('pluginDefault');
            var subtitle = document.createElement('p');
            subtitle.textContent = options.subtitle || '';
            heading.append(title, subtitle);
            var close = document.createElement('button');
            close.className = 'mw-plugin-close';
            close.type = 'button';
            close.textContent = '×';
            close.title = pt('close');
            close.setAttribute('aria-label', pt('close'));
            head.append(heading, close);
            var body = document.createElement('div');
            body.className = 'mw-plugin-dialog-body';
            dialog.append(head, body);
            overlay.append(dialog);
            document.body.append(overlay);

            function closeDialog() {
                overlay.remove();
                document.removeEventListener('keydown', onKey);
            }
            function onKey(event) {
                if (event.key === 'Escape') closeDialog();
            }
            close.addEventListener('click', closeDialog);
            overlay.addEventListener('click', function (event) {
                if (event.target === overlay) closeDialog();
            });
            document.addEventListener('keydown', onKey);
            return { body: body, close: closeDialog };
        }

        function createPluginAPI(plugin) {
            if (!actions[plugin.id]) actions[plugin.id] = {};
            return {
                getCurrentTrack: getCurrentTrack,
                serverFetch: async function (path) {
                    var autoBase = /(^|\.)vercel\.app$/i.test(window.location.hostname) ? window.location.origin : '';
                    var base = (autoBase || window.MWStorage.getText('mw_api_base_url', '') || '').replace(/\/$/, '');
                    if (!base) throw new Error(pt('serverMissing'));
                    var response = await fetch(base + path, { headers: { accept: 'application/json' } });
                    var data = await response.json();
                    if (!response.ok) throw new Error(data.error || ('API error ' + response.status));
                    return data;
                },
                getAudioElement: getAudio,
                openDialog: createDialog,
                registerAction: function (actionId, callback) {
                    if (typeof actionId !== 'string' || typeof callback !== 'function') {
                        throw new Error(pt('registerActionError'));
                    }
                    actions[plugin.id][actionId] = callback;
                    return function () {
                        delete actions[plugin.id][actionId];
                        renderPluginList();
                    };
                },
                on: function (eventName, callback) {
                    if (typeof callback !== 'function') return function () {};
                    if (!eventListeners[eventName]) eventListeners[eventName] = [];
                    eventListeners[eventName].push(callback);
                    return function () {
                        eventListeners[eventName] = eventListeners[eventName].filter(function (fn) {
                            return fn !== callback;
                        });
                    };
                }
            };
        }

        function registerPlugin(definition) {
            if (!definition || typeof definition.id !== 'string' || typeof definition.activate !== 'function') {
                throw new Error(pt('invalidPlugin'));
            }
            if (!registry.some(function (item) { return item.id === definition.id; })) {
                throw new Error(pt('pluginNotInRegistry') + ' ' + definition.id);
            }
            definitions[definition.id] = definition;
        }

        window.MusicWavePluginAPI = { register: registerPlugin };

        function findPlugin(id) {
            return registry.find(function (plugin) { return plugin.id === id; });
        }

        function loadPluginScript(plugin) {
            if (definitions[plugin.id]) return Promise.resolve(definitions[plugin.id]);
            if (scriptLoads[plugin.id]) return scriptLoads[plugin.id];

            var url = new URL(plugin.entry, window.location.href);
            if (url.origin !== window.location.origin) {
                return Promise.reject(new Error(pt('sameOriginOnly')));
            }

            scriptLoads[plugin.id] = new Promise(function (resolve, reject) {
                var element = document.createElement('script');
                element.src = url.href;
                element.async = true;
                element.onload = function () {
                    if (definitions[plugin.id]) resolve(definitions[plugin.id]);
                    else reject(new Error(pt('registrationMissing')));
                };
                element.onerror = function () {
                    delete scriptLoads[plugin.id];
                    reject(new Error(pt('fileLoadError')));
                };
                document.head.appendChild(element);
            });
            return scriptLoads[plugin.id];
        }

        async function activatePlugin(plugin) {
            if (activations[plugin.id]) return;
            var definition = await loadPluginScript(plugin);
            var cleanup = await definition.activate(createPluginAPI(plugin));
            activations[plugin.id] = typeof cleanup === 'function' ? cleanup : function () {};
            renderPluginList();
        }

        function deactivatePlugin(plugin) {
            if (activations[plugin.id]) {
                try { activations[plugin.id](); } catch (error) { console.error(error); }
                delete activations[plugin.id];
            }
            actions[plugin.id] = {};
            renderPluginList();
        }

        function categoryLabel(id) {
            var item = categories.find(function (category) { return category.id === id; });
            return item ? pt('category_' + item.id) : pt('category_other');
        }

        function makeButton(label, className, handler) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'mw-plugin-action' + (className ? ' ' + className : '');
            button.textContent = label;
            button.addEventListener('click', handler);
            return button;
        }

        function makeCard(plugin, isInstalled) {
            var card = document.createElement('article');
            card.className = 'mw-plugin-card';

            var icon = document.createElement('div');
            icon.className = 'mw-plugin-icon';
            icon.textContent = plugin.icon || (plugin.category === 'player' ? '♫' : '＋');

            var copy = document.createElement('div');
            copy.className = 'mw-plugin-copy';
            var titleRow = document.createElement('div');
            titleRow.className = 'mw-plugin-title-row';
            var title = document.createElement('span');
            title.className = 'mw-plugin-title';
            title.textContent = pluginField(plugin, 'name') || plugin.id;
            var version = document.createElement('span');
            version.className = 'mw-plugin-version';
            version.textContent = 'v' + (plugin.version || '1.0');
            titleRow.append(title, version);

            var description = document.createElement('p');
            description.className = 'mw-plugin-description';
            description.textContent = pluginField(plugin, 'description') || pt('noDescription');
            var meta = document.createElement('p');
            meta.className = 'mw-plugin-meta';
            meta.textContent = pt('by') + ' ' + (plugin.author || pt('unknownAuthor'));
            var categoryBadges = document.createElement('div');
            categoryBadges.className = 'mw-plugin-tags';
            var pluginCategories = Array.isArray(plugin.categories) && plugin.categories.length
                ? plugin.categories
                : [plugin.category || 'other'];
            pluginCategories.forEach(function (categoryId) {
                var tag = document.createElement('span');
                tag.className = 'mw-plugin-tag';
                tag.textContent = categoryLabel(categoryId);
                categoryBadges.append(tag);
            });
            copy.append(titleRow, description, meta, categoryBadges);

            var controls = document.createElement('div');
            controls.className = 'mw-plugin-actions';

            if (activeTab === 'store') {
                if (isInstalled) {
                    var installedText = document.createElement('span');
                    installedText.className = 'mw-plugin-version';
                    installedText.textContent = pt('alreadyInstalled');
                    controls.append(installedText);
                } else if (plugin.catalogOnly || !plugin.entry) {
                    var unavailable = makeButton(pt('catalogOnly'), '', function () {
                        if (plugin.sourceRepo) window.open(plugin.sourceRepo, '_blank', 'noopener,noreferrer');
                    });
                    unavailable.disabled = true;
                    unavailable.title = plugin.sourceRepo || '';
                    unavailable.classList.add('is-unavailable');
                    controls.append(unavailable);
                } else {
                    controls.append(makeButton(pt('install'), 'primary', async function () {
                        installed.push(plugin.id);
                        enabled[plugin.id] = true;
                        saveStore();
                        renderPluginList();
                        try {
                            await activatePlugin(plugin);
                            setStatusByKey('installedSuccess', false);
                        } catch (error) {
                            installed = installed.filter(function (id) { return id !== plugin.id; });
                            enabled[plugin.id] = false;
                            saveStore();
                            renderPluginList();
                            setStatus(error.message || pt('installError'), true);
                        }
                    }));
                }
            } else {
                var toggle = document.createElement('input');
                toggle.type = 'checkbox';
                toggle.className = 'mw-plugin-toggle';
                toggle.checked = enabled[plugin.id] !== false;
                toggle.title = toggle.checked ? pt('disable') : pt('enable');
                toggle.setAttribute('aria-label', pt('enable') + ' ' + (pluginField(plugin, 'name') || plugin.id));
                toggle.addEventListener('change', async function () {
                    enabled[plugin.id] = toggle.checked;
                    saveStore();
                    if (toggle.checked) {
                        try {
                            await activatePlugin(plugin);
                            setStatusByKey('enabledSuccess', false);
                        } catch (error) {
                            enabled[plugin.id] = false;
                            toggle.checked = false;
                            saveStore();
                            setStatus(error.message || pt('enableError'), true);
                        }
                    } else {
                        deactivatePlugin(plugin);
                        setStatusByKey('disabledSuccess', false);
                    }
                    renderPluginList();
                });
                controls.append(toggle);

                var pluginActions = actions[plugin.id] || {};
                var actionIds = Object.keys(pluginActions);
                if (actionIds.length) {
                    controls.append(makeButton(pt('open'), '', function () {
                        try { pluginActions[actionIds[0]](); }
                        catch (error) { setStatus(error.message || pt('pluginError'), true); }
                    }));
                }

                controls.append(makeButton(pt('remove'), 'danger', function () {
                    deactivatePlugin(plugin);
                    installed = installed.filter(function (id) { return id !== plugin.id; });
                    delete enabled[plugin.id];
                    saveStore();
                    renderPluginList();
                    setStatusByKey('removedSuccess', false);
                }));
            }

            card.append(icon, copy, controls);
            return card;
        }

        var lastStatusKey = null;
        var lastStatusIsError = false;
        function setStatus(message, isError) {
            lastStatusKey = null;
            lastStatusIsError = !!isError;
            if (!statusNode) return;
            statusNode.textContent = message;
            statusNode.className = 'mw-plugin-status' + (isError ? ' error' : '');
            statusNode.hidden = false;
        }
        function setStatusByKey(key, isError) {
            lastStatusKey = key;
            lastStatusIsError = !!isError;
            if (!statusNode) return;
            statusNode.textContent = pt(key);
            statusNode.className = 'mw-plugin-status' + (isError ? ' error' : '');
            statusNode.hidden = false;
        }
        function clearStatus() {
            lastStatusKey = null;
            if (!statusNode) return;
            statusNode.textContent = '';
            statusNode.hidden = true;
        }

        function renderPluginList() {
            if (!listNode) return;
            listNode.replaceChildren();
            var items = registry.filter(function (plugin) {
                var installedNow = installed.indexOf(plugin.id) !== -1;
                if (activeTab === 'installed' && !installedNow) return false;
                if (activeTab === 'store' && installedNow) return false;
                var pluginCategories = Array.isArray(plugin.categories) && plugin.categories.length
                    ? plugin.categories
                    : [plugin.category || 'other'];
                if (activeCategory !== 'all' && pluginCategories.indexOf(activeCategory) === -1) return false;
                var query = searchQuery.trim().toLowerCase();
                var tags = Array.isArray(plugin.tags) ? plugin.tags.join(' ') : '';
                if (query && [pluginField(plugin, 'name'), pluginField(plugin, 'description'), plugin.author, plugin.id, tags].join(' ').toLowerCase().indexOf(query) === -1) return false;
                return true;
            });

            if (!items.length) {
                var empty = document.createElement('div');
                empty.className = 'mw-plugin-empty';
                empty.textContent = activeTab === 'installed' ? pt('noInstalled') : pt('noCategory');
                listNode.append(empty);
                return;
            }

            items.forEach(function (plugin) {
                listNode.append(makeCard(plugin, installed.indexOf(plugin.id) !== -1));
            });
        }

        function renderCategories(container) {
            // Clear previous buttons before rendering to prevent duplicates after each click.
            container.replaceChildren();
            categories.forEach(function (category) {
                if (category.id === 'all' || registry.some(function (plugin) {
                    var pluginCategories = Array.isArray(plugin.categories) && plugin.categories.length ? plugin.categories : [plugin.category || 'other'];
                    return pluginCategories.indexOf(category.id) !== -1;
                })) {
                    var button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'mw-plugin-category' + (activeCategory === category.id ? ' is-active' : '');
                    button.textContent = categoryLabel(category.id);
                    button.addEventListener('click', function () {
                        activeCategory = category.id;
                        clearStatus();
                        renderCategories(container);
                        renderPluginList();
                    });
                    container.append(button);
                }
            });
        }


        function applyPluginManagerLanguage() {
            var button = document.getElementById('plugins-manager-btn');
            if (button) {
                button.title = pt('buttonTitle');
                var label = button.querySelector('.mw-plugin-button-label');
                if (label) label.textContent = pt('button');
            }
            if (!managerOverlay) return;
            var heading = managerOverlay.querySelector('.mw-plugin-heading h2');
            var subtitle = managerOverlay.querySelector('.mw-plugin-heading p');
            var close = managerOverlay.querySelector('.mw-plugin-close');
            var search = managerOverlay.querySelector('.mw-plugin-search');
            var tabs = managerOverlay.querySelectorAll('.mw-plugin-tab');
            var serverButton = managerOverlay.querySelector('.mw-plugin-server-connect');
            if (serverButton) serverButton.textContent = pt('serverConnect');
            if (heading) heading.textContent = pt('title');
            if (subtitle) subtitle.textContent = pt('subtitle');
            if (close) { close.title = pt('close'); close.setAttribute('aria-label', pt('close')); }
            if (search) { search.placeholder = pt('search'); search.setAttribute('aria-label', pt('search')); }
            if (tabs[0]) tabs[0].textContent = pt('store');
            if (tabs[1]) tabs[1].textContent = pt('installedTab');
            var categoryNode = managerOverlay.querySelector('.mw-plugin-categories');
            if (categoryNode) renderCategories(categoryNode);
            renderPluginList();
            if (statusNode && !statusNode.hidden && lastStatusKey) {
                statusNode.textContent = pt(lastStatusKey);
                statusNode.className = 'mw-plugin-status' + (lastStatusIsError ? ' error' : '');
            }
        }
        window.addEventListener('musicwave:languagechange', applyPluginManagerLanguage);

        function openManager() {
            if (managerOverlay) {
                managerOverlay.classList.add('is-open');
                applyPluginManagerLanguage();
                return;
            }

            managerOverlay = document.createElement('div');
            managerOverlay.className = 'mw-plugin-overlay is-open';
            managerOverlay.innerHTML =
                '<section class="mw-plugin-modal" role="dialog" aria-modal="true" aria-label="Менеджер плагинов">' +
                    '<header class="mw-plugin-head">' +
                        '<div class="mw-plugin-heading"><h2>Плагины</h2><p>Расширяй возможности своей музыкальной волны</p></div>' +
                        '<button class="mw-plugin-close" type="button" aria-label="Закрыть">×</button>' +
                    '</header>' +
                    '<nav class="mw-plugin-tabs">' +
                        '<button class="mw-plugin-tab is-active" data-tab="store" type="button">Магазин</button>' +
                        '<button class="mw-plugin-tab" data-tab="installed" type="button">Установленные</button>' +
                        '<button class="mw-plugin-tab mw-plugin-server-connect" type="button">Подключить сервер</button>' +
                    '</nav>' +
                    '<div class="mw-plugin-tools">' +
                        '<input class="mw-plugin-search" type="search" placeholder="Поиск плагинов..." aria-label="Поиск плагинов">' +
                        '<div class="mw-plugin-categories"></div>' +
                    '</div>' +
                    '<div class="mw-plugin-list"></div>' +
                    '<div class="mw-plugin-status" hidden></div>' +
                '</section>';
            document.body.append(managerOverlay);

            listNode = managerOverlay.querySelector('.mw-plugin-list');
            statusNode = managerOverlay.querySelector('.mw-plugin-status');
            var search = managerOverlay.querySelector('.mw-plugin-search');
            var categoryNode = managerOverlay.querySelector('.mw-plugin-categories');

            managerOverlay.querySelector('.mw-plugin-close').addEventListener('click', closeManager);
            var serverButton = managerOverlay.querySelector('.mw-plugin-server-connect');
            serverButton.addEventListener('click', async function () {
                var defaultApiBase = /(^|\.)vercel\.app$/i.test(window.location.hostname) ? window.location.origin : '';
                var value = window.prompt(pt('serverPrompt'), defaultApiBase || window.MWStorage.getText('mw_api_base_url', ''));
                if (value === null) return;
                value = value.trim().replace(/\/$/, '');
                if (!/^https?:\/\//i.test(value)) { setStatus(pt('serverFailed') + ' Invalid URL.', true); return; }
                try {
                    var check = await fetch(value + '/api/health');
                    if (!check.ok) check = await fetch(value + '/health');
                    var health = await check.json();
                    if (!check.ok || !health.ok || health.service !== 'MASTERPIECE API') throw new Error('API health check failed');
                    window.MWStorage.setText('mw_api_base_url', value);
                    setStatus(pt('serverSaved'), false);
                } catch (error) { setStatus(pt('serverFailed') + ' ' + error.message, true); }
            });
            serverButton.textContent = pt('serverConnect');
            managerOverlay.addEventListener('click', function (event) {
                if (event.target === managerOverlay) closeManager();
            });
            managerOverlay.querySelectorAll('.mw-plugin-tab').forEach(function (button) {
                button.addEventListener('click', function () {
                    if (!button.dataset.tab) return;
                    activeTab = button.dataset.tab;
                    activeCategory = 'all';
                    clearStatus();
                    managerOverlay.querySelectorAll('.mw-plugin-tab').forEach(function (tab) {
                        tab.classList.toggle('is-active', tab === button);
                    });
                    renderCategories(categoryNode);
                    renderPluginList();
                });
            });
            search.addEventListener('input', function () {
                searchQuery = search.value;
                renderPluginList();
            });
            applyPluginManagerLanguage();
            document.addEventListener('keydown', handleManagerEscape);
        }

        function handleManagerEscape(event) {
            if (event.key === 'Escape') closeManager();
        }

        function closeManager() {
            if (managerOverlay) managerOverlay.classList.remove('is-open');
            document.removeEventListener('keydown', handleManagerEscape);
        }

        async function loadRegistry() {
            try {
                var url = new URL('./plugins/registry.json', window.location.href);
                var response = await fetch(url.href, { cache: 'no-store' });
                if (!response.ok) throw new Error(pt('catalogLoadError'));
                var data = await response.json();
                if (!data || !Array.isArray(data.plugins)) throw new Error(pt('catalogFormatError'));
                registry = data.plugins;
                renderPluginList();
                for (var index = 0; index < registry.length; index++) {
                    var plugin = registry[index];
                    if (installed.indexOf(plugin.id) !== -1 && enabled[plugin.id] !== false) {
                        try { await activatePlugin(plugin); }
                        catch (error) { console.warn('[MusicWave plugin]', plugin.id, error); }
                    }
                }
            } catch (error) {
                registry = [];
                if (statusNode) setStatus(error.message || 'Не удалось открыть каталог плагинов.', true);
                console.error('[MusicWave plugin manager]', error);
            }
        }

        function initManagerButton() {
            var controls = document.querySelector('.top-controls');
            var playButton = document.getElementById('toggle-wave-btn');
            if (!controls || !playButton) return;

            var button = document.createElement('button');
            button.id = 'plugins-manager-btn';
            button.type = 'button';
            button.title = pt('buttonTitle');
            button.innerHTML =
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                    '<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>' +
                '</svg><span class="mw-plugin-button-label">' + pt('button') + '</span>';
            button.addEventListener('click', openManager);
            controls.insertBefore(button, playButton);
        }

        function installTrackObserver() {
            var title = document.getElementById('player-title');
            var artist = document.getElementById('player-artist');
            if (!title || !artist || !window.MutationObserver) return;
            var observer = new MutationObserver(function () {
                emit('trackchange', getCurrentTrack());
            });
            observer.observe(title, { childList: true, characterData: true, subtree: true });
            observer.observe(artist, { childList: true, characterData: true, subtree: true });
        }

        function loadPluginPreferences() {
            installed = Array.isArray(installed) ? installed : [];
            enabled = enabled && typeof enabled === 'object' ? enabled : {};
            saveStore();
        }

        window.MusicWavePluginManager = { open: openManager };
        loadPluginPreferences();
        initManagerButton();
        installTrackObserver();
        loadRegistry();
    })();
    