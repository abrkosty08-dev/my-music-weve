/* MASTERPIECE storage adapter — tolerates corrupt, blocked, or full browser storage. */
window.MWStorage = window.MWStorage || (function () {
    'use strict';
    var warnedKeys = Object.create(null);
    function getText(key, fallback) {
        try {
            var storage = window['localStorage'];
            var value = storage.getItem(String(key));
            return value === null ? (fallback === undefined ? null : fallback) : value;
        } catch (error) {
            return fallback === undefined ? null : fallback;
        }
    }
    function getJSON(key, fallback) {
        var raw = getText(key, null);
        if (raw === null || raw === '') return fallback;
        try { return JSON.parse(raw); } catch (error) { return fallback; }
    }
    function setText(key, value) {
        try {
            var storage = window['localStorage'];
            storage.setItem(String(key), String(value));
            return true;
        } catch (error) {
            if (!warnedKeys[key]) {
                warnedKeys[key] = true;
                console.warn('[MASTERPIECE] Could not save browser data for "' + key + '".', error);
            }
            return false;
        }
    }
    function remove(key) {
        try { var storage = window['localStorage']; storage.removeItem(String(key)); return true; }
        catch (error) { return false; }
    }
    return { getText:getText, getJSON:getJSON, setText:setText, remove:remove };
})();


        /* ==========================================
           0. ПЕРЕВОДЫ (РУССКИЙ / ENGLISH / ITALIANO)
           ========================================== */
        const translations = {
            ru: {
                pageTitle: 'Моя волна — ДНК',
                libraryTitle: 'Моя медиатека',
                saveBtn: '+ Сохранить',
                tabPlaylists: 'Плейлисты',
                tabAlbums: 'Альбомы',
                tabArtists: 'Исполнители',
                searchPlaceholder: 'Поиск треков, артистов, миксов...',
                searchNoResults: 'Ничего не найдено',
                searchLibrary: 'В твоей библиотеке', searchArtists: 'Исполнители', searchAlbums: 'Альбомы', searchTracks: 'Треки', searchLoading: 'Ищем в музыкальных каталогах…', searchMoreChars: 'Введи минимум 2 символа для поиска по всему каталогу', searchAddArtist: 'Добавить в исполнители', searchAddAlbum: 'Сохранить альбом', searchPlayPreview: 'Открыть превью', searchNoRemote: 'Внешние каталоги пока не нашли совпадений',
                emptyLibTitle: 'Здесь пока пусто',
                emptyLibDesc: 'Нажми «+ Сохранить», чтобы добавить треки в этот список',
                mainTitle: 'Моя волна',
                subtitleDefault: 'Персональная подборка треков и рекомендаций для вас',
                nowPlaying: 'Сейчас играет',
                previewNote: ' — фрагмент около 30 секунд',
                previewEnded: 'Фрагмент закончился. Полная версия недоступна в превью Deezer.',
                langLabel: 'Язык / Language',
                waveTitle: 'Настройки волны',
                waveReset: 'Сброс',
                waveColor: 'Цвет ДНК',
                waveSpeed: 'Скорость',
                waveAmp: 'Размах',
                waveRepel: 'Разлёт от мышки',
                wavePulse: 'Пульсация в такт',
                quickTitle: 'Быстрый выбор',
                quickSub: 'Недавно прослушанное — запустите волну по любому треку',
                emptySlot: 'Пусто',
                bestMixesTitle: 'Твои лучшие миксы',
                forYouKicker: 'Только для тебя',
                forYouTitle: 'Мои миксы дня',
                showAll: 'Показать все',
                mixSuffix: 'микс',
                mixOf: 'и похожие треки',
                dailyMixPrefix: 'Микс дня #',
                afterListen: 'Появится после прослушивания',
                artistsTitle: 'Отслеживаемые артисты',
                artistsEmpty: 'Здесь появятся твои любимые артисты',
                artistsHint: 'Нажми ♥ рядом с артистом в поиске или в его профиле',
                defaultArtist: 'Сохранённый трек',
                playbackFailed: 'Не удалось воспроизвести трек. Если это старый загруженный файл, добавь его через «+ Сохранить» ещё раз.'
            },
            en: {
                pageTitle: 'My Wave — DNA',
                libraryTitle: 'Your Library',
                saveBtn: '+ Save',
                tabPlaylists: 'Playlists',
                tabAlbums: 'Albums',
                tabArtists: 'Artists',
                searchPlaceholder: 'Search tracks, artists, mixes...',
                searchNoResults: 'Nothing found',
                searchLibrary: 'Your library', searchArtists: 'Artists', searchAlbums: 'Albums', searchTracks: 'Tracks', searchLoading: 'Searching music catalogs…', searchMoreChars: 'Enter at least 2 characters to search the full catalog', searchAddArtist: 'Add to artists', searchAddAlbum: 'Save album', searchPlayPreview: 'Open preview', searchNoRemote: 'No matches in external catalogs yet',
                emptyLibTitle: 'Nothing here yet',
                emptyLibDesc: 'Click "+ Save" to add tracks to this list',
                mainTitle: 'My Wave',
                subtitleDefault: 'Personal selection of tracks and recommendations for you',
                nowPlaying: 'Now playing',
                previewNote: ' — about a 30-second preview',
                previewEnded: 'Preview ended. The full track is not available in Deezer previews.',
                langLabel: 'Language',
                waveTitle: 'Wave settings',
                waveReset: 'Reset',
                waveColor: 'DNA color',
                waveSpeed: 'Speed',
                waveAmp: 'Amplitude',
                waveRepel: 'Mouse repel',
                wavePulse: 'Beat pulse',
                quickTitle: 'Quick picks',
                quickSub: 'Recently played — start a wave from any track',
                emptySlot: 'Empty',
                bestMixesTitle: 'Your top mixes',
                forYouKicker: 'Made for you',
                forYouTitle: 'My daily mixes',
                showAll: 'Show all',
                mixSuffix: 'mix',
                mixOf: 'and similar tracks',
                dailyMixPrefix: 'Daily Mix #',
                afterListen: 'Appears after listening',
                artistsTitle: 'Followed artists',
                artistsEmpty: 'Your favorite artists will appear here',
                artistsHint: 'Click ♥ next to an artist in search or on their profile',
                defaultArtist: 'Saved track',
                playbackFailed: 'Could not play this track. If it is an older uploaded file, add it again with “+ Save”.'
            },
            it: {
                pageTitle: 'La mia onda — DNA',
                libraryTitle: 'La tua libreria',
                saveBtn: '+ Salva',
                tabPlaylists: 'Playlist',
                tabAlbums: 'Album',
                tabArtists: 'Artisti',
                searchPlaceholder: 'Cerca brani, artisti, mix...',
                searchNoResults: 'Nessun risultato',
                searchLibrary: 'La tua libreria', searchArtists: 'Artisti', searchAlbums: 'Album', searchTracks: 'Brani', searchLoading: 'Ricerca nei cataloghi musicali…', searchMoreChars: 'Inserisci almeno 2 caratteri per cercare nel catalogo', searchAddArtist: 'Aggiungi agli artisti', searchAddAlbum: 'Salva album', searchPlayPreview: 'Apri anteprima', searchNoRemote: 'Nessuna corrispondenza nei cataloghi esterni',
                emptyLibTitle: 'Qui è ancora vuoto',
                emptyLibDesc: 'Clicca su "+ Salva" per aggiungere brani a questa lista',
                mainTitle: 'La mia onda',
                subtitleDefault: 'Selezione personale di brani e consigli per te',
                nowPlaying: 'In riproduzione',
                previewNote: ' — anteprima di circa 30 secondi',
                previewEnded: 'Anteprima terminata. La versione completa non è disponibile nelle anteprime Deezer.',
                langLabel: 'Lingua',
                waveTitle: 'Impostazioni onda',
                waveReset: 'Ripristina',
                waveColor: 'Colore DNA',
                waveSpeed: 'Velocità',
                waveAmp: 'Ampiezza',
                waveRepel: 'Repulsione mouse',
                wavePulse: 'Pulsazione a tempo',
                quickTitle: 'Scelta rapida',
                quickSub: 'Ascoltati di recente — avvia un\'onda da qualsiasi brano',
                emptySlot: 'Vuoto',
                bestMixesTitle: 'I tuoi mix migliori',
                forYouKicker: 'Solo per te',
                forYouTitle: 'I miei mix del giorno',
                showAll: 'Mostra tutto',
                mixSuffix: 'mix',
                mixOf: 'e brani simili',
                dailyMixPrefix: 'Mix del giorno #',
                afterListen: 'Apparirà dopo l\'ascolto',
                artistsTitle: 'Artisti seguiti',
                artistsEmpty: 'Qui appariranno i tuoi artisti preferiti',
                artistsHint: 'Clicca ♥ accanto a un artista nella ricerca o sul profilo',
                defaultArtist: 'Brano salvato',
                playbackFailed: 'Impossibile riprodurre questo brano. Se è un vecchio file caricato, aggiungilo di nuovo con “+ Salva”.'
            }
        };

        let currentLang = window.MWStorage.getText('myMusicLang', 'ru') || 'ru';

        function t(key) {
            return (translations[currentLang] && translations[currentLang][key]) || translations.ru[key] || key;
        }

        /* ==========================================
           1. ДАННЫЕ, ПОИСК, ПЛЕЕР И НАСТРОЙКИ ВОЛНЫ
           ========================================== */
        const defaultWaveConfig = {
            color: '#ffffff',
            speed: 1,
            amplitude: 58,
            repelRadius: 110,
            pulseEnabled: true
        };

        const storedWaveConfig = window.MWStorage.getJSON('myWaveConfig', {});
        const safeWaveConfig = storedWaveConfig && typeof storedWaveConfig === 'object' && !Array.isArray(storedWaveConfig) ? storedWaveConfig : {};
        function clampWaveValue(value, min, max, fallback) {
            const number = Number(value);
            return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
        }
        let waveConfig = {
            color: /^#[0-9a-f]{6}$/i.test(safeWaveConfig.color || '') ? safeWaveConfig.color : defaultWaveConfig.color,
            speed: clampWaveValue(safeWaveConfig.speed, 0.2, 3, defaultWaveConfig.speed),
            amplitude: clampWaveValue(safeWaveConfig.amplitude, 25, 105, defaultWaveConfig.amplitude),
            repelRadius: clampWaveValue(safeWaveConfig.repelRadius, 0, 220, defaultWaveConfig.repelRadius),
            pulseEnabled: typeof safeWaveConfig.pulseEnabled === 'boolean' ? safeWaveConfig.pulseEnabled : defaultWaveConfig.pulseEnabled
        };

        let savedItems = window.MWStorage.getJSON('mySavedMusic', []);
        if (!Array.isArray(savedItems)) savedItems = [];
        savedItems = savedItems.filter(item => item && typeof item === 'object' && item.id);
        let listenedHistory = window.MWStorage.getJSON('myListenedHistory', []);
        if (!Array.isArray(listenedHistory)) listenedHistory = [];
        listenedHistory = listenedHistory.filter(item => item && typeof item === 'object' && item.id);
        let artworkLookupCache = window.MWStorage.getJSON('mwArtworkLookupCache', {});
        if (!artworkLookupCache || typeof artworkLookupCache !== 'object' || Array.isArray(artworkLookupCache)) artworkLookupCache = {};
        let artworkLookupPending = new Set();
        let sessionUrls = {};
        let currentTab = 'all';
        let currentPlayingId = null;
        let playbackRequestId = 0;
        let cancelPendingMetadataWait = null;
        let autoNextTimer = null;
        let localAudioDbPromise = null;
        let searchQuery = '';
        let remoteSearchResults = null;
        let remoteSearchQuery = '';
        let remoteSearchTimer = null;
        let remoteSearchController = null;
        let isActive = false;
        let isShuffle = false;
        let isRepeat = false;
        let isLiked = false;

        const badgeColors = ['#1db954', '#ff453a', '#ffd60a', '#64d2ff', '#bf5af2', '#ff9f0a'];

        const audio = document.getElementById('audio-player');
        // Set CORS mode before any source is assigned. Without this, Web Audio
        // (including the Equalizer plugin) receives silence from Deezer previews.
        audio.crossOrigin = 'anonymous';
        audio.preload = 'metadata';
        audio.volume = 0.85;

        function openLocalAudioDatabase() {
            if (!window.indexedDB) return Promise.reject(new Error('IndexedDB is unavailable.'));
            if (!localAudioDbPromise) {
                localAudioDbPromise = new Promise(function (resolve, reject) {
                    var request = window.indexedDB.open('MusicWaveLocalAudio', 1);
                    request.onupgradeneeded = function () {
                        var db = request.result;
                        if (!db.objectStoreNames.contains('tracks')) db.createObjectStore('tracks');
                    };
                    request.onsuccess = function () {
                        var db = request.result;
                        db.onversionchange = function () { db.close(); };
                        resolve(db);
                    };
                    request.onerror = function () {
                        reject(request.error || new Error('Could not open local audio storage.'));
                    };
                });
            }
            return localAudioDbPromise;
        }

        function saveLocalAudioFile(id, file) {
            return openLocalAudioDatabase().then(function (db) {
                return new Promise(function (resolve, reject) {
                    var transaction = db.transaction('tracks', 'readwrite');
                    transaction.objectStore('tracks').put(file, id);
                    transaction.oncomplete = function () { resolve(true); };
                    transaction.onerror = function () { reject(transaction.error || new Error('Could not save audio file.')); };
                    transaction.onabort = function () { reject(transaction.error || new Error('Audio storage was interrupted.')); };
                });
            });
        }

        function loadLocalAudioFile(id) {
            return openLocalAudioDatabase().then(function (db) {
                return new Promise(function (resolve, reject) {
                    var request = db.transaction('tracks', 'readonly').objectStore('tracks').get(id);
                    request.onsuccess = function () { resolve(request.result || null); };
                    request.onerror = function () { reject(request.error || new Error('Could not load saved audio.')); };
                });
            });
        }

        const libraryList = document.getElementById('library-list');
        const saveInput = document.getElementById('save-audio-input');
        const toggleBtn = document.getElementById('toggle-wave-btn');
        const topPlayIcon = document.getElementById('top-play-icon');
        const bottomPlayBtn = document.getElementById('bottom-play-btn');
        const bottomPlayIcon = document.getElementById('bottom-play-icon');
        const subtitleEl = document.getElementById('now-playing-subtitle');
        const quickCardsEl = document.getElementById('quick-cards');
        const bestMixesGrid = document.getElementById('best-mixes-grid');
        const forYouGrid = document.getElementById('for-you-grid');

        const centerSearchWrap = document.getElementById('center-search-wrap');
        const centerSearchInput = document.getElementById('center-search-input');
        const searchClearBtn = document.getElementById('search-clear-btn');
        const searchResultsDropdown = document.getElementById('search-results-dropdown');

        const settingsBtn = document.getElementById('settings-btn');
        const settingsPopover = document.getElementById('settings-popover');
        const waveSettingsBtn = document.getElementById('wave-settings-btn');
        const wavePopover = document.getElementById('wave-popover');
        const waveResetBtn = document.getElementById('wave-reset-btn');
        const waveColorPicker = document.getElementById('wave-color-picker');
        const waveSpeedSlider = document.getElementById('wave-speed-slider');
        const waveAmpSlider = document.getElementById('wave-amp-slider');
        const waveRepelSlider = document.getElementById('wave-repel-slider');
        const wavePulseToggle = document.getElementById('wave-pulse-toggle');
        const waveSpeedVal = document.getElementById('wave-speed-val');
        const waveAmpVal = document.getElementById('wave-amp-val');
        const waveRepelVal = document.getElementById('wave-repel-val');

        const playerThumb = document.getElementById('player-thumb');
        const playerTitle = document.getElementById('player-title');
        const playerArtist = document.getElementById('player-artist');
        const seekBar = document.getElementById('seek-bar');
        const seekFill = document.getElementById('seek-fill');
        const playerTime = document.getElementById('player-time');
        const volumeSlider = document.getElementById('volume-slider');
        const muteBtn = document.getElementById('mute-btn');
        const likeBtn = document.getElementById('like-btn');
        const likeIcon = document.getElementById('like-icon');
        const dislikeBtn = document.getElementById('dislike-btn');
        const shuffleBtn = document.getElementById('shuffle-btn');
        const prevTrackBtn = document.getElementById('prev-track-btn');
        const nextTrackBtn = document.getElementById('next-track-btn');
        const repeatBtn = document.getElementById('repeat-btn');
        const focusBtn = document.getElementById('focus-btn');
        const themePulseBtn = document.getElementById('theme-pulse-btn');

        function closePopovers() {
            settingsPopover.classList.remove('visible');
            settingsBtn.classList.remove('open');
            wavePopover.classList.remove('visible');
            waveSettingsBtn.classList.remove('open');
        }

        function hideSearchDropdown() {
            searchResultsDropdown.classList.remove('visible');
        }

        function appendSearchHeading(label) {
            var heading = document.createElement('div');
            heading.className = 'search-result-heading';
            heading.textContent = label;
            searchResultsDropdown.appendChild(heading);
        }

        function appendSearchRow(title, subtitle, tag, onClick) {
            var row = document.createElement('div');
            row.className = 'search-result-item';
            row.tabIndex = 0;
            row.setAttribute('role', 'button');

            var meta = document.createElement('div');
            meta.className = 'search-result-meta';
            var titleNode = document.createElement('div');
            titleNode.className = 'search-result-title';
            titleNode.textContent = title || 'Unknown';
            var subNode = document.createElement('div');
            subNode.className = 'search-result-sub';
            subNode.textContent = subtitle || '';
            meta.append(titleNode, subNode);

            var badge = document.createElement('span');
            badge.className = 'search-result-tag';
            badge.textContent = tag;
            row.append(meta, badge);
            row.addEventListener('click', onClick);
            row.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onClick();
                }
            });
            searchResultsDropdown.appendChild(row);
        }

        function addRemoteLibraryItem(item) {
            var existing = savedItems.find(function (saved) { return saved.id === item.id; });
            if (existing) {
                Object.keys(item).forEach(function (key) {
                    if ((existing[key] === undefined || existing[key] === null || existing[key] === '') && item[key]) {
                        existing[key] = item[key];
                    }
                });
                window.MWStorage.setText('mySavedMusic', JSON.stringify(savedItems));
                renderLibrary();
                return existing;
            }
            savedItems.unshift(item);
            window.MWStorage.setText('mySavedMusic', JSON.stringify(savedItems));
            renderLibrary();
            return item;
        }

        function activateLibraryTab(tab) {
            currentTab = tab;
            document.querySelectorAll('.filter-tabs .tab-btn').forEach(function (button) {
                button.classList.toggle('active', button.dataset.tab === tab);
            });
            renderLibrary();
            hideSearchDropdown();
        }

        var musicDetailOverlay = null;

        function closeMusicDetail() {
            if (musicDetailOverlay) {
                musicDetailOverlay.remove();
                musicDetailOverlay = null;
            }
        }

        function openMusicDetail(title, subtitle) {
            closeMusicDetail();
            var backdrop = document.createElement('div');
            backdrop.className = 'mw-detail-backdrop';
            var modal = document.createElement('section');
            modal.className = 'mw-detail-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            var head = document.createElement('header');
            head.className = 'mw-detail-head';
            var headingBox = document.createElement('div');
            var heading = document.createElement('h2');
            heading.textContent = title || 'Music';
            var sub = document.createElement('p');
            sub.textContent = subtitle || '';
            headingBox.append(heading, sub);
            var close = document.createElement('button');
            close.className = 'mw-detail-close';
            close.type = 'button';
            close.textContent = '×';
            close.setAttribute('aria-label', 'Close');
            close.addEventListener('click', closeMusicDetail);
            head.append(headingBox, close);
            var body = document.createElement('div');
            body.className = 'mw-detail-body';
            modal.append(head, body);
            backdrop.append(modal);
            backdrop.addEventListener('click', function (event) {
                if (event.target === backdrop) closeMusicDetail();
            });
            document.addEventListener('keydown', onMusicDetailEscape);
            document.body.append(backdrop);
            musicDetailOverlay = backdrop;
            return { heading: heading, subtitle: sub, body: body };
        }

        function onMusicDetailEscape(event) {
            if (event.key === 'Escape' && musicDetailOverlay) {
                closeMusicDetail();
                document.removeEventListener('keydown', onMusicDetailEscape);
            }
        }

        function trustedDeezerImage(url) {
            try {
                var parsed = new URL(url);
                if (parsed.protocol !== 'https:') return '';
                if (parsed.hostname !== 'api.deezer.com' && parsed.hostname !== 'cdn-images.dzcdn.net') return '';
                return parsed.href;
            } catch (error) { return ''; }
        }

        function getMusicArtworkUrl(item) {
            if (!item) return '';
            var savedVersion = item.id ? savedItems.find(function (saved) { return saved.id === item.id; }) : null;
            var album = item.album || {};
            var savedAlbum = savedVersion && savedVersion.album ? savedVersion.album : {};
            var candidates = [
                item.cover, item.coverUrl, item.artwork, item.image, item.picture,
                album.cover_xl, album.cover_big, album.cover_medium, album.cover,
                savedVersion && savedVersion.cover,
                savedVersion && savedVersion.coverUrl,
                savedVersion && savedVersion.artwork,
                savedAlbum.cover_xl, savedAlbum.cover_big, savedAlbum.cover_medium, savedAlbum.cover,
                item.id && artworkLookupCache[item.id]
            ];
            for (var i = 0; i < candidates.length; i++) {
                var safeUrl = trustedDeezerImage(candidates[i]);
                if (safeUrl) return safeUrl;
            }
            return '';
        }

        function artworkSearchBase() {
            if (/(^|\.)vercel\.app$/i.test(window.location.hostname)) return window.location.origin;
            return (window.MWStorage.getText('mw_api_base_url') || '').replace(/\/$/, '');
        }

        function normalizeArtworkText(value) {
            return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
        }

        async function requestArtworkForItem(item) {
            if (!item || !item.id || item.category === 'artist' || item.category === 'album') return;
            if (getMusicArtworkUrl(item) || Object.prototype.hasOwnProperty.call(artworkLookupCache, item.id) || artworkLookupPending.has(item.id)) return;

            var title = String(item.title || '').trim();
            var artist = String(item.artist || '').trim();
            if (title.length < 2) return;

            var base = artworkSearchBase();
            if (!base) return;

            artworkLookupPending.add(item.id);
            try {
                var query = (title + ' ' + artist).slice(0, 150);
                var response = await fetch(base + '/api/deezer/search?q=' + encodeURIComponent(query), {
                    headers: { accept: 'application/json' }
                });
                if (!response.ok) throw new Error('Artwork search failed: ' + response.status);
                var data = await response.json();
                var tracks = Array.isArray(data.data) ? data.data : [];
                var wantedTitle = normalizeArtworkText(title);
                var wantedArtist = normalizeArtworkText(artist);
                var best = null;
                var bestScore = 0;

                tracks.forEach(function (track) {
                    var foundTitle = normalizeArtworkText(track.title);
                    var foundArtist = normalizeArtworkText(track.artist && track.artist.name);
                    var titleMatches = foundTitle === wantedTitle ||
                        (wantedTitle.length >= 5 && (foundTitle.includes(wantedTitle) || wantedTitle.includes(foundTitle)));
                    if (!titleMatches) return;
                    var score = 4;
                    if (wantedArtist && foundArtist && (foundArtist === wantedArtist || foundArtist.includes(wantedArtist) || wantedArtist.includes(foundArtist))) score += 3;
                    if (track.album && (track.album.cover_big || track.album.cover_medium || track.album.cover)) score += 1;
                    if (score > bestScore) { best = track; bestScore = score; }
                });

                var coverUrl = best && best.album
                    ? trustedDeezerImage(best.album.cover_big || best.album.cover_medium || best.album.cover)
                    : '';
                artworkLookupCache[item.id] = coverUrl || '';
                window.MWStorage.setText('mwArtworkLookupCache', JSON.stringify(artworkLookupCache));

                if (coverUrl) {
                    savedItems.forEach(function (saved) { if (saved.id === item.id) saved.cover = coverUrl; });
                    listenedHistory.forEach(function (saved) { if (saved.id === item.id) saved.cover = coverUrl; });
                    window.MWStorage.setText('mySavedMusic', JSON.stringify(savedItems));
                    window.MWStorage.setText('myListenedHistory', JSON.stringify(listenedHistory));
                    renderLibrary();
                    renderHistoryShelves();
                }
            } catch (error) {
                // Leave the item eligible for a later retry after a transient network failure.
            } finally {
                artworkLookupPending.delete(item.id);
            }
        }

        function createArtworkElement(item, extraClass) {
            var artwork = document.createElement('div');
            artwork.className = 'mw-artwork' + (extraClass ? ' ' + extraClass : '');
            var title = item && item.title ? item.title : 'Music';
            var artist = item && item.artist ? item.artist : '';
            artwork.setAttribute('role', 'img');
            artwork.setAttribute('aria-label', title + (artist ? ' — ' + artist : ''));

            var palettes = [
                ['#26364f', '#59406d'], ['#1e4945', '#263a62'],
                ['#5a3445', '#26324f'], ['#53432c', '#34315b'],
                ['#24465c', '#4b3157'], ['#3b3b58', '#23504d']
            ];
            var seedText = title + '|' + artist;
            var seed = 0;
            for (var j = 0; j < seedText.length; j++) seed = (seed * 31 + seedText.charCodeAt(j)) >>> 0;
            var palette = palettes[seed % palettes.length];
            artwork.style.background = 'linear-gradient(135deg, ' + palette[0] + ', ' + palette[1] + ')';

            function showFallback() {
                if (artwork.querySelector('.mw-artwork-fallback')) return;
                var fallback = document.createElement('span');
                fallback.className = 'mw-artwork-fallback';
                fallback.setAttribute('aria-hidden', 'true');
                fallback.textContent = '♫';
                artwork.appendChild(fallback);
            }

            var imageUrl = getMusicArtworkUrl(item);
            if (imageUrl) {
                var image = document.createElement('img');
                image.alt = '';
                image.loading = 'lazy';
                image.decoding = 'async';
                image.src = imageUrl;
                image.addEventListener('error', function () {
                    image.remove();
                    showFallback();
                }, { once: true });
                artwork.appendChild(image);
            } else {
                showFallback();
                requestArtworkForItem(item);
            }
            return artwork;
        }

        function trustedDeezerPreview(url) {
            try {
                var parsed = new URL(url);
                return parsed.protocol === 'https:' && parsed.hostname.endsWith('.dzcdn.net') ? parsed.href : '';
            } catch (error) { return ''; }
        }

        function appendDetailSection(body, title) {
            var section = document.createElement('section');
            section.className = 'mw-detail-section';
            var heading = document.createElement('h3');
            heading.textContent = title;
            section.append(heading);
            body.append(section);
            return section;
        }

        function appendDetailRow(section, title, subtitle, image, buttonText, onClick) {
            var row = document.createElement('div');
            row.className = 'mw-detail-row';
            if (image) {
                var cover = document.createElement('img');
                cover.alt = '';
                cover.loading = 'lazy';
                cover.src = trustedDeezerImage(image);
                row.append(cover);
            }
            var copy = document.createElement('div');
            copy.className = 'mw-detail-row-copy';
            var name = document.createElement('strong');
            name.textContent = title || 'Unknown';
            var detail = document.createElement('span');
            detail.textContent = subtitle || '';
            copy.append(name, detail);
            row.append(copy);
            if (buttonText && onClick) {
                var button = document.createElement('button');
                button.type = 'button';
                button.className = 'mw-detail-button';
                button.textContent = buttonText;
                button.addEventListener('click', onClick);
                row.append(button);
            }
            section.append(row);
            return row;
        }

        function saveRemoteArtistToLibrary(artist) {
            var item = addRemoteLibraryItem({
                id: 'deezer-artist-' + artist.id,
                title: artist.name || 'Unknown artist',
                artist: artist.nb_fan ? Number(artist.nb_fan).toLocaleString() + ' fans · Deezer' : 'Deezer',
                category: 'artist',
                cover: artist.picture_medium || artist.picture || ''
            });
            activateLibraryTab('artist');
            subtitleEl.textContent = item.title + ' — ' + t('searchAddArtist');
        }

        async function openArtistProfile(artist) {
            hideSearchDropdown();
            var dialog = openMusicDetail(artist.name || 'Artist', 'Deezer · Artist profile');
            var loading = document.createElement('div');
            loading.className = 'mw-detail-muted';
            loading.textContent = 'Loading artist profile…';
            dialog.body.append(loading);
            try {
                var base = /(^|\.)vercel\.app$/i.test(window.location.hostname)
                    ? window.location.origin
                    : (window.MWStorage.getText('mw_api_base_url') || '').replace(/\/$/, '');
                if (!base) throw new Error('MASTERPIECE API is not connected.');
                var response = await fetch(base + '/api/deezer/artist?id=' + encodeURIComponent(artist.id));
                var data = await response.json();
                if (!response.ok) throw new Error(data.error || 'Could not load artist profile.');
                if (!musicDetailOverlay) return;
                dialog.heading.textContent = data.artist.name || artist.name || 'Artist';
                dialog.subtitle.textContent = 'Deezer · ' + (Number(data.artist.nb_fan || 0).toLocaleString() + ' fans');
                dialog.body.replaceChildren();

                var hero = document.createElement('div');
                hero.className = 'mw-detail-hero';
                var portrait = document.createElement('img');
                portrait.className = 'mw-detail-cover artist';
                portrait.alt = '';
                portrait.src = trustedDeezerImage(data.artist.picture_medium || data.artist.picture);
                var heroInfo = document.createElement('div');
                heroInfo.className = 'mw-detail-meta';
                heroInfo.textContent = [data.artist.nb_album ? data.artist.nb_album + ' albums' : '', data.artist.nb_fan ? Number(data.artist.nb_fan).toLocaleString() + ' fans' : ''].filter(Boolean).join(' · ');
                hero.append(portrait, heroInfo);
                dialog.body.append(hero);

                var actions = document.createElement('div');
                actions.className = 'mw-detail-actions';
                var save = document.createElement('button');
                save.type = 'button';
                save.className = 'mw-detail-button primary';
                save.textContent = t('searchAddArtist');
                save.addEventListener('click', function () { saveRemoteArtistToLibrary(data.artist); save.textContent = '✓ ' + t('alreadyInstalled'); });
                actions.append(save);
                if (data.artist.link) {
                    var external = document.createElement('a');
                    external.className = 'mw-detail-button';
                    external.href = data.artist.link;
                    external.target = '_blank';
                    external.rel = 'noopener noreferrer';
                    external.textContent = 'Deezer';
                    actions.append(external);
                }
                dialog.body.append(actions);

                var tracks = Array.isArray(data.tracks) ? data.tracks : [];
                var trackSection = appendDetailSection(dialog.body, t('searchTracks'));
                if (!tracks.length) {
                    var noTracks = document.createElement('div'); noTracks.className = 'mw-detail-muted'; noTracks.textContent = 'No tracks available.'; trackSection.append(noTracks);
                }
                tracks.slice(0, 10).forEach(function (track) {
                    appendDetailRow(trackSection, track.title, track.duration ? Math.floor(track.duration / 60) + ':' + String(track.duration % 60).padStart(2, '0') : '', track.album && (track.album.cover_medium || track.album.cover) || '', track.preview ? t('searchPlayPreview') : '', function () {
                        addAndPlayRemoteTrack(track, data.artist.picture_medium || data.artist.picture);
                        closeMusicDetail();
                    });
                });

                var albums = Array.isArray(data.albums) ? data.albums : [];
                var albumSection = appendDetailSection(dialog.body, t('searchAlbums'));
                if (!albums.length) {
                    var noAlbums = document.createElement('div'); noAlbums.className = 'mw-detail-muted'; noAlbums.textContent = 'No albums available.'; albumSection.append(noAlbums);
                }
                albums.slice(0, 12).forEach(function (album) {
                    appendDetailRow(albumSection, album.title, album.release_date || album.record_type || '', album.cover_medium || album.cover, 'Open', function () {
                        openAlbumProfile(album);
                    });
                });
            } catch (error) {
                if (!musicDetailOverlay) return;
                dialog.body.replaceChildren();
                var message = document.createElement('div');
                message.className = 'mw-detail-muted';
                message.textContent = error.message || 'Could not load artist profile.';
                dialog.body.append(message);
            }
        }

        async function openAlbumProfile(album) {
            hideSearchDropdown();
            var dialog = openMusicDetail(album.title || 'Album', 'Deezer · Album');
            var loading = document.createElement('div');
            loading.className = 'mw-detail-muted';
            loading.textContent = 'Loading album…';
            dialog.body.append(loading);
            try {
                var base = /(^|\.)vercel\.app$/i.test(window.location.hostname)
                    ? window.location.origin
                    : (window.MWStorage.getText('mw_api_base_url') || '').replace(/\/$/, '');
                if (!base) throw new Error('MASTERPIECE API is not connected.');
                var response = await fetch(base + '/api/deezer/album?id=' + encodeURIComponent(album.id));
                var data = await response.json();
                if (!response.ok) throw new Error(data.error || 'Could not load album.');
                if (!musicDetailOverlay) return;
                dialog.heading.textContent = data.album.title || album.title || 'Album';
                dialog.subtitle.textContent = [data.album.artist && data.album.artist.name, data.album.release_date, data.album.record_type].filter(Boolean).join(' · ');
                dialog.body.replaceChildren();

                var hero = document.createElement('div');
                hero.className = 'mw-detail-hero';
                var cover = document.createElement('img');
                cover.className = 'mw-detail-cover';
                cover.alt = '';
                cover.src = trustedDeezerImage(data.album.cover_medium || data.album.cover);
                var heroInfo = document.createElement('div');
                heroInfo.className = 'mw-detail-meta';
                heroInfo.textContent = (data.album.nb_tracks || '') + ' tracks';
                hero.append(cover, heroInfo);
                dialog.body.append(hero);

                var actions = document.createElement('div');
                actions.className = 'mw-detail-actions';
                var save = document.createElement('button');
                save.type = 'button';
                save.className = 'mw-detail-button primary';
                save.textContent = t('searchAddAlbum');
                save.addEventListener('click', function () {
                    var artistName = data.album.artist && data.album.artist.name ? data.album.artist.name : 'Deezer';
                    addRemoteLibraryItem({ id: 'deezer-album-' + data.album.id, title: data.album.title, artist: artistName + (data.album.release_date ? ' · ' + data.album.release_date : ''), category: 'album', cover: data.album.cover_big || data.album.cover_medium || data.album.cover || '' });
                    activateLibraryTab('album');
                    save.textContent = '✓ ' + t('alreadyInstalled');
                });
                actions.append(save);
                dialog.body.append(actions);

                var section = appendDetailSection(dialog.body, t('searchTracks'));
                (Array.isArray(data.tracks) ? data.tracks : []).forEach(function (track) {
                    appendDetailRow(section, track.title, track.duration ? Math.floor(track.duration / 60) + ':' + String(track.duration % 60).padStart(2, '0') : '', '', track.preview ? t('searchPlayPreview') : '', function () {
                        addAndPlayRemoteTrack(track, data.album.cover_big || data.album.cover_medium || data.album.cover);
                        closeMusicDetail();
                    });
                });
            } catch (error) {
                if (!musicDetailOverlay) return;
                dialog.body.replaceChildren();
                var message = document.createElement('div');
                message.className = 'mw-detail-muted';
                message.textContent = error.message || 'Could not load album.';
                dialog.body.append(message);
            }
        }

        function addRemoteArtist(artist) {
            openArtistProfile(artist);
        }

        function addRemoteAlbum(release) {
            openAlbumProfile(release);
        }

        function addAndPlayRemoteTrack(track, fallbackCover) {
            var album = track.album || {};
            var item = addRemoteLibraryItem({
                id: 'deezer-track-' + track.id,
                title: track.title || 'Unknown track',
                artist: track.artist && track.artist.name ? track.artist.name : 'Deezer',
                category: 'track',
                source: 'deezer',
                externalId: String(track.id),
                cover: album.cover_big || album.cover_medium || album.cover || fallbackCover || ''
            });
            if (track.preview) {
                sessionUrls[item.id] = track.preview;
                playSavedItem(item);
                hideSearchDropdown();
            } else {
                subtitleEl.textContent = item.title + ' — preview unavailable';
            }
        }

        function renderRemoteSearchResults() {
            if (remoteSearchQuery !== searchQuery.trim()) return;
            if (remoteSearchResults === null) {
                var loading = document.createElement('div');
                loading.className = 'search-empty-state';
                loading.textContent = t('searchLoading');
                searchResultsDropdown.appendChild(loading);
                return;
            }

            var data = remoteSearchResults;
            var artists = Array.isArray(data.artists) ? data.artists : [];
            var albums = Array.isArray(data.releases) ? data.releases : [];
            var tracks = Array.isArray(data.tracks) ? data.tracks : [];
            var hasResults = artists.length || albums.length || tracks.length;

            if (artists.length) {
                appendSearchHeading(t('searchArtists'));
                artists.forEach(function (artist) {
                    var detail = [artist.nb_album ? artist.nb_album + ' albums' : '', artist.nb_fan ? Number(artist.nb_fan).toLocaleString() + ' fans' : ''].filter(Boolean).join(' · ');
                    appendSearchRow(artist.name, detail, t('tabArtists'), function () {
                        addRemoteArtist(artist);
                    });
                });
            }

            if (albums.length) {
                appendSearchHeading(t('searchAlbums'));
                albums.forEach(function (release) {
                    var credit = release.artist && release.artist.name ? release.artist.name : '';
                    appendSearchRow(release.title, [credit, release.release_date || release.record_type].filter(Boolean).join(' · '), t('tabAlbums'), function () {
                        addRemoteAlbum(release);
                    });
                });
            }

            if (tracks.length) {
                appendSearchHeading(t('searchTracks'));
                tracks.forEach(function (track) {
                    appendSearchRow(track.title, track.artist && track.artist.name ? track.artist.name : '', track.preview ? 'Deezer' : t('searchTracks'), function () {
                        addAndPlayRemoteTrack(track);
                    });
                });
            }

            if (!hasResults) {
                var empty = document.createElement('div');
                empty.className = 'search-empty-state';
                empty.textContent = t('searchNoRemote');
                searchResultsDropdown.appendChild(empty);
            }
        }

        async function requestRemoteSearch(query) {
            var base = /(^|\.)vercel\.app$/i.test(window.location.hostname)
                ? window.location.origin
                : (window.MWStorage.getText('mw_api_base_url') || '').replace(/\/$/, '');
            if (!base) return;

            if (remoteSearchController) remoteSearchController.abort();
            remoteSearchController = new AbortController();
            var controller = remoteSearchController;

            try {
                var response = await fetch(base + '/api/search?q=' + encodeURIComponent(query), {
                    headers: { accept: 'application/json' },
                    signal: controller.signal
                });
                var data = await response.json();
                if (!response.ok) throw new Error(data.error || ('Search error ' + response.status));
                if (controller !== remoteSearchController || query !== searchQuery.trim()) return;
                remoteSearchResults = data;
                renderSearchDropdown();
            } catch (error) {
                if (error.name === 'AbortError') return;
                if (controller !== remoteSearchController || query !== searchQuery.trim()) return;
                remoteSearchResults = { artists: [], releases: [], tracks: [], error: error.message };
                renderSearchDropdown();
            }
        }

        function scheduleRemoteSearch(query) {
            if (remoteSearchTimer) clearTimeout(remoteSearchTimer);
            if (remoteSearchController) remoteSearchController.abort();
            remoteSearchResults = null;
            remoteSearchQuery = query;
            if (query.length < 2) return;
            remoteSearchTimer = setTimeout(function () { requestRemoteSearch(query); }, 320);
        }

        function renderSearchDropdown() {
            const q = searchQuery.trim().toLowerCase();
            searchClearBtn.classList.toggle('visible', searchQuery.length > 0);

            if (!q) {
                hideSearchDropdown();
                return;
            }

            searchResultsDropdown.replaceChildren();
            const uniqueMap = new Map();
            [...savedItems, ...listenedHistory].forEach(item => {
                if (item && item.id && !uniqueMap.has(item.id)) uniqueMap.set(item.id, item);
            });

            const matches = Array.from(uniqueMap.values()).filter(item =>
                String(item.title || '').toLowerCase().includes(q) ||
                String(item.artist || '').toLowerCase().includes(q)
            );

            if (matches.length) {
                appendSearchHeading(t('searchLibrary'));
                matches.slice(0, 5).forEach(item => {
                    appendSearchRow(item.title, item.artist, getCategoryLabel(item.category), function () {
                        playSavedItem(item);
                        hideSearchDropdown();
                    });
                });
            }

            if (q.length < 2) {
                var more = document.createElement('div');
                more.className = 'search-empty-state';
                more.textContent = t('searchMoreChars');
                searchResultsDropdown.appendChild(more);
            } else {
                renderRemoteSearchResults();
            }

            searchResultsDropdown.classList.add('visible');
        }

        centerSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderLibrary();
            renderHistoryShelves();
            scheduleRemoteSearch(searchQuery.trim());
            renderSearchDropdown();
        });

        centerSearchInput.addEventListener('focus', () => {
            if (searchQuery.trim()) {
                if (searchQuery.trim().length >= 2 && remoteSearchQuery !== searchQuery.trim()) {
                    scheduleRemoteSearch(searchQuery.trim());
                }
                renderSearchDropdown();
            }
        });

        centerSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideSearchDropdown();
                centerSearchInput.blur();
            }
        });

        searchClearBtn.addEventListener('click', () => {
            searchQuery = '';
            centerSearchInput.value = '';
            if (remoteSearchTimer) clearTimeout(remoteSearchTimer);
            if (remoteSearchController) remoteSearchController.abort();
            remoteSearchResults = null;
            remoteSearchQuery = '';
            searchClearBtn.classList.remove('visible');
            hideSearchDropdown();
            renderLibrary();
            renderHistoryShelves();
            centerSearchInput.focus();
        });

        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideSearchDropdown();
            closePopovers();
            if (window.MusicWaveSettings) window.MusicWaveSettings.open('view');
        });

        waveSettingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideSearchDropdown();
            const willOpen = !wavePopover.classList.contains('visible');
            closePopovers();
            if (willOpen) {
                wavePopover.classList.add('visible');
                waveSettingsBtn.classList.add('open');
            }
        });

        // Keep clicks on wave controls inside the popover; do not let the
        // document-level outside-click handler close it while using sliders.
        wavePopover.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        document.addEventListener('click', (e) => {
            if (!settingsPopover.contains(e.target) && !settingsBtn.contains(e.target) &&
                !wavePopover.contains(e.target) && !waveSettingsBtn.contains(e.target)) {
                closePopovers();
            }
            if (!centerSearchWrap.contains(e.target)) {
                hideSearchDropdown();
            }
        });

        function hexToRgb(hex) {
            const clean = hex.replace('#', '');
            if (clean.length !== 6) return { r: 255, g: 255, b: 255 };
            const num = parseInt(clean, 16);
            return {
                r: (num >> 16) & 255,
                g: (num >> 8) & 255,
                b: num & 255
            };
        }

        let dnaRgb = hexToRgb(waveConfig.color);

        function syncWaveUI() {
            dnaRgb = hexToRgb(waveConfig.color);
            waveColorPicker.value = waveConfig.color;
            waveSpeedSlider.value = waveConfig.speed;
            waveAmpSlider.value = waveConfig.amplitude;
            waveRepelSlider.value = waveConfig.repelRadius;
            wavePulseToggle.checked = waveConfig.pulseEnabled;

            waveSpeedVal.textContent = `${Number(waveConfig.speed).toFixed(1)}x`;
            waveAmpVal.textContent = `${waveConfig.amplitude}px`;
            waveRepelVal.textContent = `${waveConfig.repelRadius}px`;

            document.querySelectorAll('#wave-swatches .swatch-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.color.toLowerCase() === waveConfig.color.toLowerCase());
            });

            window.MWStorage.setText('myWaveConfig', JSON.stringify(waveConfig));
            window.dispatchEvent(new CustomEvent('musicwave:waveconfigchange', {
                detail: { speed: waveConfig.speed, color: waveConfig.color, repelRadius: waveConfig.repelRadius }
            }));
        }

        document.querySelectorAll('#wave-swatches .swatch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                waveConfig.color = btn.dataset.color;
                syncWaveUI();
            });
        });

        waveColorPicker.addEventListener('input', (e) => {
            waveConfig.color = e.target.value;
            syncWaveUI();
        });

        waveSpeedSlider.addEventListener('input', (e) => {
            waveConfig.speed = parseFloat(e.target.value);
            syncWaveUI();
        });

        waveAmpSlider.addEventListener('input', (e) => {
            waveConfig.amplitude = parseInt(e.target.value, 10);
            syncWaveUI();
        });

        waveRepelSlider.addEventListener('input', (e) => {
            waveConfig.repelRadius = parseInt(e.target.value, 10);
            syncWaveUI();
        });

        wavePulseToggle.addEventListener('change', (e) => {
            waveConfig.pulseEnabled = e.target.checked;
            syncWaveUI();
        });

        waveResetBtn.addEventListener('click', () => {
            waveConfig = { ...defaultWaveConfig };
            syncWaveUI();
        });

        document.querySelectorAll('.lang-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                setLanguage(btn.dataset.lang);
            });
        });

        function setLanguage(lang) {
            if (!translations[lang]) return;
            currentLang = lang;
            window.MWStorage.setText('myMusicLang', lang);
            document.documentElement.lang = lang;
            document.title = t('pageTitle');

            document.querySelectorAll('.lang-option-btn').forEach(b => {
                const active = b.dataset.lang === lang;
                b.classList.toggle('active', active);
                b.querySelector('.lang-check').textContent = active ? '✓' : '';
            });

            document.getElementById('t-library-title').textContent = t('libraryTitle');
            document.getElementById('t-save-btn').querySelector('span').textContent = t('saveBtn');
            document.getElementById('t-tab-playlists').textContent = t('tabPlaylists');
            document.getElementById('t-tab-albums').textContent = t('tabAlbums');
            document.getElementById('t-tab-artists').textContent = t('tabArtists');
            centerSearchInput.placeholder = t('searchPlaceholder');
            document.getElementById('t-main-title').textContent = t('mainTitle');
            document.getElementById('t-lang-label').textContent = t('langLabel');
            document.getElementById('t-wave-title').textContent = t('waveTitle');
            document.getElementById('wave-reset-btn').textContent = t('waveReset');
            document.getElementById('t-wave-color').textContent = t('waveColor');
            document.getElementById('t-wave-speed').textContent = t('waveSpeed');
            document.getElementById('t-wave-amp').textContent = t('waveAmp');
            document.getElementById('t-wave-repel').textContent = t('waveRepel');
            document.getElementById('t-wave-pulse').textContent = t('wavePulse');
            document.getElementById('t-quick-title').textContent = t('quickTitle');
            document.getElementById('t-quick-sub').textContent = t('quickSub');
            document.getElementById('t-best-mixes-title').textContent = t('bestMixesTitle');
            document.getElementById('t-for-you-kicker').textContent = t('forYouKicker');
            document.getElementById('t-for-you-title').textContent = t('forYouTitle');
            document.getElementById('t-show-all-1').textContent = t('showAll');
            document.getElementById('t-show-all-2').textContent = t('showAll');
            document.getElementById('t-artists-title').textContent = t('artistsTitle');
            document.getElementById('t-artists-empty').textContent = t('artistsEmpty');
            document.getElementById('t-artists-hint').textContent = t('artistsHint');

            const currentItem = savedItems.find(x => x.id === currentPlayingId);
            if (currentItem) {
                subtitleEl.textContent = `${t('nowPlaying')}: ${currentItem.title} — ${currentItem.artist}`;
            } else {
                subtitleEl.textContent = t('subtitleDefault');
            }

            renderLibrary();
            renderHistoryShelves();
            if (searchResultsDropdown.classList.contains('visible')) {
                renderSearchDropdown();
            }
            window.dispatchEvent(new CustomEvent('musicwave:languagechange', { detail: { lang: lang } }));
        }

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTab = btn.dataset.tab;
                renderLibrary();
            });
        });

        saveInput.addEventListener('change', async (e) => {
            const files = Array.from(e.target.files);
            const audioSaveTasks = [];
            files.forEach(file => {
                const id = 'track_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
                const rawName = file.name.replace(/\.[^/.]+$/, "");
                
                let title = rawName;
                let artist = t('defaultArtist');
                if (rawName.includes(' - ')) {
                    const parts = rawName.split(' - ');
                    artist = parts[0].trim();
                    title = parts.slice(1).join(' - ').trim();
                }

                sessionUrls[id] = URL.createObjectURL(file);
                audioSaveTasks.push(saveLocalAudioFile(id, file).catch(function (error) {
                    console.warn('[MusicWave] Could not persist local audio file:', error);
                }));

                savedItems.unshift({
                    id: id,
                    title: title,
                    artist: artist,
                    category: currentTab
                });
            });

            window.MWStorage.setText('mySavedMusic', JSON.stringify(savedItems));
            await Promise.all(audioSaveTasks);
            renderLibrary();
            if (searchQuery.trim()) {
                renderSearchDropdown();
            }
            saveInput.value = '';
        });

        function getCategoryLabel(cat) {
            if (cat === 'album') return t('tabAlbums');
            if (cat === 'artist') return t('tabArtists');
            return t('tabPlaylists');
        }

        function renderLibrary() {
            const q = searchQuery.trim().toLowerCase();
            const filtered = savedItems.filter(item => {
                const tabMatch = currentTab === 'all' || item.category === currentTab;
                if (!tabMatch) return false;
                if (!q) return true;
                return item.title.toLowerCase().includes(q) || item.artist.toLowerCase().includes(q);
            });

            if (filtered.length === 0) {
                libraryList.innerHTML = `
                    <div class="library-empty">
                        <p>${q ? t('searchNoResults') : t('emptyLibTitle')}</p>
                        ${q ? '' : `<span>${t('emptyLibDesc')}</span>`}
                    </div>
                `;
            } else {
                libraryList.innerHTML = '';
                const frag = document.createDocumentFragment();
                filtered.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'lib-item' + (item.category === 'artist' ? ' artist-type' : '') + (currentPlayingId === item.id ? ' playing' : '');
                    
                    const cover = createArtworkElement(item, 'lib-cover');
                    const info = document.createElement('div');
                    info.className = 'lib-info';
                    const name = document.createElement('div');
                    name.className = 'lib-name';
                    name.textContent = item.title || 'Unknown';
                    const sub = document.createElement('div');
                    sub.className = 'lib-sub';
                    sub.textContent = getCategoryLabel(item.category) + ' • ' + (item.artist || '');
                    info.append(name, sub);
                    const deleteButton = document.createElement('button');
                    deleteButton.className = 'del-item-btn';
                    deleteButton.type = 'button';
                    deleteButton.title = '✕';
                    deleteButton.setAttribute('aria-label', 'Удалить ' + (item.title || 'трек'));
                    deleteButton.textContent = '✕';
                    div.append(cover, info, deleteButton);

                    div.addEventListener('click', (e) => {
                        if (e.target.classList.contains('del-item-btn')) return;
                        playSavedItem(item);
                    });

                    deleteButton.addEventListener('click', () => {
                        savedItems = savedItems.filter(x => x.id !== item.id);
                        listenedHistory = listenedHistory.filter(x => x.id !== item.id);
                        window.MWStorage.setText('mySavedMusic', JSON.stringify(savedItems));
                        window.MWStorage.setText('myListenedHistory', JSON.stringify(listenedHistory));
                        if (currentPlayingId === item.id) {
                            audio.pause();
                            currentPlayingId = null;
                            updateBottomTrackSlot(null);
                            subtitleEl.textContent = t('subtitleDefault');
                            setPlayState(false);
                        }
                        renderLibrary();
                        renderHistoryShelves();
                        if (searchQuery.trim()) {
                            renderSearchDropdown();
                        }
                    });

                    frag.appendChild(div);
                });
                libraryList.appendChild(frag);
            }
        }

        function renderHistoryShelves() {
            const q = searchQuery.trim().toLowerCase();
            const sourceHistory = q
                ? listenedHistory.filter(item =>
                    item.title.toLowerCase().includes(q) ||
                    item.artist.toLowerCase().includes(q)
                )
                : listenedHistory;

            const quickFrag = document.createDocumentFragment();
            for (let idx = 0; idx < 6; idx++) {
                const card = document.createElement('div');
                const item = sourceHistory[idx];
                if (item) {
                    card.className = 'empty-card filled';
                    const cover = createArtworkElement(item, 'quick-cover');
                    const copy = document.createElement('div');
                    copy.className = 'quick-card-copy';
                    const title = document.createElement('strong');
                    title.className = 'quick-card-title';
                    title.textContent = item.title || 'Unknown';
                    const artist = document.createElement('span');
                    artist.className = 'quick-card-artist';
                    artist.textContent = item.artist || '';
                    copy.append(title, artist);
                    card.append(cover, copy);
                    card.onclick = () => playSavedItem(item);
                } else {
                    card.className = 'empty-card';
                    card.textContent = t('emptySlot');
                }
                quickFrag.appendChild(card);
            }
            quickCardsEl.replaceChildren(quickFrag);

            const bestFrag = document.createDocumentFragment();
            for (let i = 0; i < 6; i++) {
                const item = sourceHistory[i];
                const card = document.createElement('div');
                if (item) {
                    const accent = badgeColors[i % badgeColors.length];
                    card.className = 'mix-card has-track';
                    const cover = createArtworkElement(item, 'mix-cover');
                    const badge = document.createElement('div');
                    badge.className = 'mix-badge';
                    badge.style.borderLeftColor = accent;
                    badge.textContent = (item.title || 'Music') + ': ' + t('mixSuffix');
                    cover.appendChild(badge);
                    const description = document.createElement('div');
                    description.className = 'mix-desc';
                    description.textContent = (item.artist || '') + ' ' + t('mixOf');
                    card.append(cover, description);
                    card.onclick = () => playSavedItem(item);
                } else {
                    card.className = 'mix-card empty-slot';
                    card.innerHTML = `
                        <div class="mix-cover">${t('emptySlot')}</div>
                        <div class="mix-desc">${t('afterListen')}</div>
                    `;
                }
                bestFrag.appendChild(card);
            }
            bestMixesGrid.replaceChildren(bestFrag);

            const forYouFrag = document.createDocumentFragment();
            for (let i = 0; i < 6; i++) {
                const item = sourceHistory[i];
                const card = document.createElement('div');
                if (item) {
                    const accent = badgeColors[(i + 2) % badgeColors.length];
                    card.className = 'mix-card has-track';
                    const cover = createArtworkElement(item, 'mix-cover');
                    const badge = document.createElement('div');
                    badge.className = 'mix-badge';
                    badge.style.borderLeftColor = accent;
                    badge.textContent = t('dailyMixPrefix') + (i + 1);
                    cover.appendChild(badge);
                    const description = document.createElement('div');
                    description.className = 'mix-desc';
                    description.textContent = (item.title || 'Music') + ' — ' + (item.artist || '');
                    card.append(cover, description);
                    card.onclick = () => playSavedItem(item);
                } else {
                    card.className = 'mix-card empty-slot';
                    card.innerHTML = `
                        <div class="mix-cover">${t('emptySlot')}</div>
                        <div class="mix-desc">${t('afterListen')}</div>
                    `;
                }
                forYouFrag.appendChild(card);
            }
            forYouGrid.replaceChildren(forYouFrag);
        }

        function updateBottomTrackSlot(item) {
            var rightTrack = document.getElementById('player-right-track');
            var rightCover = document.getElementById('player-right-cover');
            var rightCoverImg = document.getElementById('player-right-cover-img');
            var rightTitle = document.getElementById('player-right-title');
            var rightArtist = document.getElementById('player-right-artist');
            if (item) {
                playerThumb.classList.add('has-song');
                playerThumb.textContent = '🎵';
                playerTitle.textContent = item.title || 'Без названия';
                playerArtist.textContent = item.artist || 'Неизвестный исполнитель';
                if (rightTrack) rightTrack.dataset.trackId = String(item.id || '');
                if (rightTitle) rightTitle.textContent = item.title || 'Без названия';
                if (rightArtist) rightArtist.textContent = item.artist || 'Неизвестный исполнитель';
                var artwork = getMusicArtworkUrl(item);
                if (rightCoverImg) {
                    rightCoverImg.src = artwork || '';
                    rightCoverImg.alt = item.title || 'Обложка трека';
                }
                if (rightCover) rightCover.classList.toggle('has-art', !!artwork);
                requestArtworkForItem(item).then(function () {
                    if (!rightTrack || rightTrack.dataset.trackId !== String(item.id || '')) return;
                    var foundArtwork = getMusicArtworkUrl(item);
                    if (rightCoverImg && foundArtwork) rightCoverImg.src = foundArtwork;
                    if (rightCover && foundArtwork) rightCover.classList.add('has-art');
                });
            } else {
                playerThumb.classList.remove('has-song');
                playerThumb.textContent = '';
                playerTitle.textContent = '';
                playerArtist.textContent = '';
                if (rightTrack) rightTrack.dataset.trackId = '';
                if (rightCoverImg) rightCoverImg.removeAttribute('src');
                if (rightCover) rightCover.classList.remove('has-art');
                if (rightTitle) rightTitle.textContent = 'Ничего не играет';
                if (rightArtist) rightArtist.textContent = 'Выбери трек';
            }
        }

        function releaseCachedAudioUrl(itemId) {
            const cachedUrl = sessionUrls[itemId];
            if (typeof cachedUrl === 'string' && cachedUrl.indexOf('blob:') === 0) {
                try { URL.revokeObjectURL(cachedUrl); } catch (error) {}
                delete sessionUrls[itemId];
            }
        }

        async function resolvePlayableAudioUrl(item) {
            var deezerId = item.externalId || '';
            if (!deezerId && String(item.id || '').startsWith('deezer-track-')) {
                deezerId = String(item.id).slice('deezer-track-'.length);
            }
            var isDeezerItem = item.source === 'deezer' || String(item.id || '').startsWith('deezer-track-') ||
                (deezerId && /^[0-9]+$/.test(String(deezerId)));
            // Reuse local Blob URLs only; provider preview URLs may expire between plays.
            if (sessionUrls[item.id] && !isDeezerItem) return sessionUrls[item.id];

            // Restore uploaded local tracks from IndexedDB after a page reload.
            try {
                var storedFile = await loadLocalAudioFile(item.id);
                if (storedFile) {
                    sessionUrls[item.id] = URL.createObjectURL(storedFile);
                    return sessionUrls[item.id];
                }
            } catch (error) {
                console.warn('[MusicWave] Could not restore local audio:', error);
            }

            // Deezer preview URLs expire, so refresh them using the stable track ID.
            if (deezerId && /^[0-9]+$/.test(String(deezerId))) {
                var apiBase = /(^|\.)vercel\.app$/i.test(window.location.hostname)
                    ? window.location.origin
                    : (window.MWStorage.getText('mw_api_base_url') || '').replace(/\/$/, '');
                if (apiBase) {
                    var searchText = [item.title || '', item.artist || ''].join(' ').trim().slice(0, 150);
                    var response = await fetch(apiBase + '/api/deezer/search?q=' + encodeURIComponent(searchText), {
                        headers: { accept: 'application/json' }
                    });
                    var payload = await response.json();
                    if (!response.ok) throw new Error(payload.error || 'Could not refresh the track preview.');
                    var matches = Array.isArray(payload.data) ? payload.data : [];
                    var matchedTrack = matches.find(function (track) {
                        return String(track.id) === String(deezerId);
                    }) || matches.find(function (track) {
                        return normalizeArtworkText(track.title) === normalizeArtworkText(item.title) &&
                            normalizeArtworkText(track.artist && track.artist.name) === normalizeArtworkText(item.artist);
                    });
                    var previewUrl = trustedDeezerPreview(matchedTrack && matchedTrack.preview);
                    if (previewUrl) {
                        sessionUrls[item.id] = previewUrl;
                        return previewUrl;
                    }
                }
            }
            return '';
        }

        function waitForAudioMetadata() {
            if (cancelPendingMetadataWait) cancelPendingMetadataWait();

            return new Promise(function (resolve, reject) {
                var settled = false;

                var timeoutId = null;
                function cleanup() {
                    audio.removeEventListener('loadedmetadata', onLoadedMetadata);
                    audio.removeEventListener('durationchange', onDurationChange);
                    audio.removeEventListener('error', onError);
                    audio.removeEventListener('abort', onAbort);
                    if (timeoutId !== null) window.clearTimeout(timeoutId);
                    if (cancelPendingMetadataWait === cancel) cancelPendingMetadataWait = null;
                }

                function finish(ready) {
                    if (settled) return;
                    settled = true;
                    cleanup();
                    resolve(ready);
                }

                function onLoadedMetadata() {
                    if (audio.readyState >= 1) finish(true);
                }

                function onDurationChange() {
                    var duration = Number(audio.duration);
                    if (Number.isFinite(duration) && duration > 0) finish(true);
                }

                function onError() {
                    if (settled) return;
                    settled = true;
                    cleanup();
                    reject(audio.error || new Error('Audio metadata could not be loaded.'));
                }
                function onAbort() {
                    if (settled) return;
                    settled = true;
                    cleanup();
                    reject(new Error('Audio loading was interrupted.'));
                }

                function cancel() {
                    finish(false);
                }

                cancelPendingMetadataWait = cancel;
                audio.addEventListener('loadedmetadata', onLoadedMetadata);
                audio.addEventListener('durationchange', onDurationChange);
                audio.addEventListener('error', onError);
                audio.addEventListener('abort', onAbort);
                timeoutId = window.setTimeout(function () {
                    if (settled) return;
                    settled = true;
                    cleanup();
                    reject(new Error('Audio metadata loading timed out.'));
                }, 15000);

                // Handle a resource whose metadata was cached before listeners ran.
                if (audio.readyState >= 1) onLoadedMetadata();
            });
        }

        async function playSavedItem(item) {
            var requestId = ++playbackRequestId;

            // A manual or automatic track change cancels any pending auto-next.
            if (autoNextTimer !== null) {
                clearTimeout(autoNextTimer);
                autoNextTimer = null;
            }

            // Stop the previous source immediately so its timeupdate events cannot
            // overwrite the new track's progress while its URL is being resolved.
            if (cancelPendingMetadataWait) cancelPendingMetadataWait();
            var previousPlayingId = currentPlayingId;
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            if (previousPlayingId && previousPlayingId !== item.id) releaseCachedAudioUrl(previousPlayingId);

            currentPlayingId = item.id;
            updateBottomTrackSlot(item);
            setPlayState(false);
            // Reset the seek bar immediately when switching tracks.
            seekFill.style.width = '0%';
            playerTime.textContent = '0:00 / 0:00';
            seekBar.setAttribute('aria-valuemax', '0');
            seekBar.setAttribute('aria-valuenow', '0');
            lastRenderedPct = -1;

            const historyEnabled = !window.MusicWaveSettingsState || window.MusicWaveSettingsState.historyEnabled !== false;
            if (historyEnabled) {
                listenedHistory = [item, ...listenedHistory.filter(x => x.id !== item.id)];
                window.MWStorage.setText('myListenedHistory', JSON.stringify(listenedHistory));
            }

            renderLibrary();
            renderHistoryShelves();

            try {
                var playableUrl = await resolvePlayableAudioUrl(item);
                if (requestId !== playbackRequestId) return;
                if (!playableUrl) throw new Error('No playable audio source was found.');

                // Wait for this source's metadata before reading its duration or playing.
                var metadataPromise = waitForAudioMetadata();

                // Keep CORS enabled for MediaElementAudioSourceNode and the equalizer.
                audio.crossOrigin = 'anonymous';
                audio.src = playableUrl;
                audio.load();

                var metadataReady = await metadataPromise;
                if (!metadataReady || requestId !== playbackRequestId) return;

                // Always begin a newly selected track from its first second.
                try { audio.currentTime = 0; } catch (seekError) { console.warn('[MusicWave] Could not reset track position:', seekError); }
                updateSeekProgress();
                await audio.play();

                if (requestId !== playbackRequestId) return;
                var isDeezerPreview = item.source === 'deezer' || String(item.id || '').startsWith('deezer-track-');
                subtitleEl.textContent = `${t('nowPlaying')}: ${item.title} — ${item.artist}` + (isDeezerPreview ? t('previewNote') : '');
                setPlayState(true);
            } catch (error) {
                if (requestId !== playbackRequestId) return;
                console.error('[MusicWave] Playback failed:', error);
                subtitleEl.textContent = t('playbackFailed');
                setPlayState(false);
            }
        }

        function setPlayState(playing) {
            isActive = playing;
            const pauseSvg = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
            const playSvg = '<path d="M8 5v14l11-7z"/>';

            topPlayIcon.innerHTML = isActive ? pauseSvg : playSvg;
            bottomPlayIcon.innerHTML = isActive ? pauseSvg : playSvg;
        }

        function togglePlayPause() {
            // User interaction cancels an automatic next-track that has not fired yet.
            if (autoNextTimer !== null) {
                clearTimeout(autoNextTimer);
                autoNextTimer = null;
            }

            if (!isActive) {
                if (audio.src) {
                    audio.play().then(function () {
                        setPlayState(true);
                    }).catch(function (error) {
                        console.error('[MusicWave] Playback could not start:', error);
                        setPlayState(false);
                        subtitleEl.textContent = t('playbackFailed');
                    });
                } else if (savedItems.length > 0) {
                    playSavedItem(savedItems[0]);
                    return;
                } else {
                    setPlayState(false);
                }
            } else {
                if (audio.src) audio.pause();
                setPlayState(false);
            }
        }

        toggleBtn.addEventListener('click', togglePlayPause);
        bottomPlayBtn.addEventListener('click', togglePlayPause);

        function stepTrack(direction) {
            if (savedItems.length === 0) return;
            if (isShuffle) {
                const randIdx = Math.floor(Math.random() * savedItems.length);
                playSavedItem(savedItems[randIdx]);
                return;
            }
            const curIdx = savedItems.findIndex(x => x.id === currentPlayingId);
            const nextIdx = curIdx === -1
                ? 0
                : (curIdx + direction + savedItems.length) % savedItems.length;
            playSavedItem(savedItems[nextIdx]);
        }

        prevTrackBtn.addEventListener('click', () => stepTrack(-1));
        nextTrackBtn.addEventListener('click', () => stepTrack(1));

        audio.addEventListener('ended', () => {
            // Complete the bar at the exact end of the current audio source.
            updateSeekProgress(true);

            // Deezer exposes short excerpts, not complete tracks. Do not silently
            // jump to another song when such an excerpt ends.
            var endedItem = savedItems.find(function (item) { return item.id === currentPlayingId; });
            if (endedItem && (endedItem.source === 'deezer' || String(endedItem.id || '').startsWith('deezer-track-'))) {
                if (isRepeat) {
                    audio.currentTime = 0;
                    updateSeekProgress();
                    audio.play().then(function () { setPlayState(true); }).catch(function (error) {
                        console.error('[MusicWave] Preview repeat failed:', error);
                        setPlayState(false);
                    });
                } else {
                    setPlayState(false);
                    subtitleEl.textContent = t('previewEnded');
                }
                return;
            }

            if (isRepeat) {
                audio.currentTime = 0;
                updateSeekProgress();
                audio.play().catch(function (error) {
                    console.error('[MusicWave] Repeat playback failed:', error);
                    setPlayState(false);
                });
            } else if (!window.MusicWaveSettingsState || window.MusicWaveSettingsState.autoNext !== false) {
                setPlayState(false);

                // Let the completed state render before starting and resetting the next track.
                if (autoNextTimer !== null) clearTimeout(autoNextTimer);
                autoNextTimer = setTimeout(function () {
                    autoNextTimer = null;
                    stepTrack(1);
                }, 100);
            } else {
                setPlayState(false);
            }
        });

        likeBtn.addEventListener('click', () => {
            isLiked = !isLiked;
            likeBtn.classList.toggle('active-mode', isLiked);
            likeIcon.setAttribute('fill', isLiked ? '#1db954' : 'none');
            likeIcon.setAttribute('stroke', isLiked ? '#1db954' : 'currentColor');
        });

        dislikeBtn.addEventListener('click', () => {
            dislikeBtn.classList.toggle('active-mode');
            if (isLiked) {
                isLiked = false;
                likeBtn.classList.remove('active-mode');
                likeIcon.setAttribute('fill', 'none');
                likeIcon.setAttribute('stroke', 'currentColor');
            }
        });

        shuffleBtn.addEventListener('click', () => {
            isShuffle = !isShuffle;
            shuffleBtn.classList.toggle('active-mode', isShuffle);
            window.dispatchEvent(new CustomEvent('musicwave:playbackchange', { detail: { shuffle: isShuffle } }));
        });

        repeatBtn.addEventListener('click', () => {
            isRepeat = !isRepeat;
            repeatBtn.classList.toggle('active-mode', isRepeat);
            window.dispatchEvent(new CustomEvent('musicwave:playbackchange', { detail: { repeat: isRepeat } }));
        });

        volumeSlider.addEventListener('input', () => {
            audio.volume = parseFloat(volumeSlider.value);
            audio.muted = audio.volume === 0;
            window.dispatchEvent(new CustomEvent('musicwave:volumechange', { detail: { volume: audio.volume } }));
        });

        muteBtn.addEventListener('click', () => {
            audio.muted = !audio.muted;
            muteBtn.classList.toggle('active-mode', audio.muted);
        });

focusBtn.addEventListener('click', () => {
            focusBtn.classList.toggle('active-mode');
            document.querySelector('.dna-wrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        themePulseBtn.addEventListener('click', () => {
            themePulseBtn.classList.toggle('active-mode');
            document.body.style.filter = themePulseBtn.classList.contains('active-mode') ? 'brightness(0.92)' : 'none';
        });

        function formatTime(sec) {
            if (!sec || isNaN(sec)) return '0:00';
            const m = Math.floor(sec / 60);
            const s = Math.floor(sec % 60);
            return `${m}:${s < 10 ? '0' + s : s}`;
        }

        let lastRenderedPct = -1;

        function updateSeekProgress(forceComplete) {
            const duration = Number(audio.duration);
            const currentTime = Number(audio.currentTime) || 0;
            const hasDuration = Number.isFinite(duration) && duration > 0;
            const displayedTime = forceComplete && hasDuration
                ? duration
                : Math.max(0, currentTime);
            const pct = hasDuration
                ? (forceComplete ? 100 : Math.max(0, Math.min(100, (currentTime / duration) * 100)))
                : 0;
            const roundedPct = Math.round(pct * 10) / 10;

            // Drive the fill and elapsed label from the active audio clock.
            seekFill.style.width = roundedPct + '%';
            playerTime.textContent = formatTime(displayedTime) + ' / ' + (hasDuration ? formatTime(duration) : '0:00');
            seekBar.setAttribute('aria-valuemax', hasDuration ? String(Math.floor(duration)) : '0');
            seekBar.setAttribute('aria-valuenow', String(Math.floor(displayedTime)));

            lastRenderedPct = roundedPct;
        }

        // Metadata events set the correct total length as soon as a new song loads.
        ['loadstart', 'loadedmetadata', 'durationchange', 'loadeddata', 'play',
         'timeupdate', 'seeking', 'seeked', 'pause', 'emptied'].forEach(function (eventName) {
            audio.addEventListener(eventName, updateSeekProgress);
        });

        seekBar.addEventListener('click', (e) => {
            const duration = Number(audio.duration);
            if (!Number.isFinite(duration) || duration <= 0) return;
            const rect = seekBar.getBoundingClientRect();
            if (!rect.width) return;
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            audio.currentTime = ratio * duration;
            updateSeekProgress();
        });

        seekBar.addEventListener('keydown', function (event) {
            const duration = Number(audio.duration);
            if (!Number.isFinite(duration) || duration <= 0) return;
            let nextTime = audio.currentTime;
            if (event.key === 'ArrowLeft') nextTime -= 5;
            else if (event.key === 'ArrowRight') nextTime += 5;
            else if (event.key === 'Home') nextTime = 0;
            else if (event.key === 'End') nextTime = duration;
            else return;
            event.preventDefault();
            audio.currentTime = Math.max(0, Math.min(duration, nextTime));
            updateSeekProgress();
        });

        // Draw the initial empty state and keep the bar correct when metadata is restored.
        updateSeekProgress();

        syncWaveUI();
        setLanguage(currentLang);

        /* ==========================================
           2. ОПТИМИЗИРОВАННАЯ 3D СПИРАЛЬ ДНК
           ========================================== */
        const canvas = document.getElementById('dna-canvas');
        const ctx = canvas.getContext('2d', { alpha: true });

        let cssWidth = 0;
        let cssHeight = 0;
        let dnaAnimationFrameId = 0;
        const dnaMotionPreference = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
        function shouldRunDNAAnimation() {
            return !document.hidden && !document.body.classList.contains('mw-hide-dna') &&
                !(dnaMotionPreference && dnaMotionPreference.matches);
        }
        function stopDNAAnimation() {
            if (dnaAnimationFrameId) window.cancelAnimationFrame(dnaAnimationFrameId);
            dnaAnimationFrameId = 0;
        }
        function startDNAAnimation() {
            if (document.hidden || document.body.classList.contains('mw-hide-dna')) { stopDNAAnimation(); return; }
            if (dnaMotionPreference && dnaMotionPreference.matches) { stopDNAAnimation(); animateDNA(); return; }
            if (!dnaAnimationFrameId) animateDNA();
        }
        let loopWidth = 0;
        let particles = [];
        let spinAngle = 0;
        let scrollOffset = 0;

        const mouse = {
            x: -9999,
            y: -9999
        };

        let canvasRect = { left: 0, top: 0 };
        function updateCanvasRect() {
            canvasRect = canvas.getBoundingClientRect();
        }

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX - canvasRect.left;
            mouse.y = e.clientY - canvasRect.top;
        }, { passive: true });

        window.addEventListener('mouseleave', () => {
            mouse.x = -9999;
            mouse.y = -9999;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                mouse.x = e.touches[0].clientX - canvasRect.left;
                mouse.y = e.touches[0].clientY - canvasRect.top;
            }
        }, { passive: true });

        window.addEventListener('touchend', () => {
            mouse.x = -9999;
            mouse.y = -9999;
        }, { passive: true });

        function initDNA() {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            cssWidth = canvas.offsetWidth || window.innerWidth;
            cssHeight = canvas.offsetHeight || 240;

            canvas.width = Math.floor(cssWidth * dpr);
            canvas.height = Math.floor(cssHeight * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            updateCanvasRect();
            particles = [];

            const step = 16;
            const columns = Math.ceil((cssWidth + 120) / step);
            loopWidth = columns * step;
            const frequency = (Math.PI * 4) / loopWidth;

            for (let i = 0; i < columns; i++) {
                const baseX = i * step;
                const helixAngle = baseX * frequency;

                for (let strand = 0; strand < 2; strand++) {
                    for (let p = 0; p < 9; p++) {
                        particles.push({
                            baseX: baseX + (Math.random() - 0.5) * 16,
                            helixAngle: helixAngle + strand * Math.PI,
                            offsetY: (Math.random() - 0.5) * 22,
                            offsetZ: (Math.random() - 0.5) * 22,
                            size: Math.random() * 1.6 + 0.6,
                            glow: Math.random() > 0.72,
                            dispX: 0,
                            dispY: 0,
                            vx: 0,
                            vy: 0,
                            renderX: 0,
                            renderY: 0,
                            renderZ: 0
                        });
                    }
                }

                if (i % 4 === 0) {
                    for (let r = -1; r <= 1; r += 0.2) {
                        particles.push({
                            isRung: true,
                            baseX: baseX + (Math.random() - 0.5) * 6,
                            helixAngle: helixAngle,
                            ratio: r,
                            offsetY: (Math.random() - 0.5) * 7,
                            offsetZ: (Math.random() - 0.5) * 7,
                            size: Math.random() * 1.2 + 0.5,
                            glow: false,
                            dispX: 0,
                            dispY: 0,
                            vx: 0,
                            vy: 0,
                            renderX: 0,
                            renderY: 0,
                            renderZ: 0
                        });
                    }
                }
            }
        }

        function animateDNA() {
            dnaAnimationFrameId = 0;
            ctx.clearRect(0, 0, cssWidth, cssHeight);
            const centerY = cssHeight * 0.5;

            const activeMult = isActive ? 2.4 : 1;
            const spinSpeed = 0.012 * waveConfig.speed * activeMult;
            const moveSpeed = 0.7 * waveConfig.speed * activeMult;
            const pulse = (isActive && waveConfig.pulseEnabled) ? Math.sin(spinAngle * 3) * 8 : 0;
            const amplitude = waveConfig.amplitude + pulse;
            const repelRadius = waveConfig.repelRadius;
            const repelSq = repelRadius * repelRadius;

            spinAngle += spinSpeed;
            scrollOffset = (scrollOffset + moveSpeed) % loopWidth;

            const cosSpin = Math.cos(spinAngle);
            const sinSpin = Math.sin(spinAngle);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                const screenX = (p.baseX + scrollOffset) % loopWidth - 60;
                const totalAngle = p.helixAngle + spinAngle;

                const rotOffsetY = p.offsetY * cosSpin - p.offsetZ * sinSpin;
                const rotOffsetZ = p.offsetY * sinSpin + p.offsetZ * cosSpin;

                const sinA = Math.sin(totalAngle);
                const cosA = Math.cos(totalAngle);

                let targetY, z;
                if (p.isRung) {
                    targetY = sinA * amplitude * p.ratio + rotOffsetY;
                    z = cosA * amplitude * p.ratio + rotOffsetZ;
                } else {
                    targetY = sinA * amplitude + rotOffsetY;
                    z = cosA * amplitude + rotOffsetZ;
                }

                const currentX = screenX + p.dispX;
                const currentY = centerY + targetY + p.dispY;

                const dx = currentX - mouse.x;
                const dy = currentY - mouse.y;
                const distSq = dx * dx + dy * dy;

                if (repelRadius > 0 && distSq < repelSq && distSq > 0.0001) {
                    const dist = Math.sqrt(distSq);
                    const force = (repelRadius - dist) / repelRadius;
                    const push = (force * 6.5) / dist;
                    p.vx += dx * push;
                    p.vy += dy * push;
                }

                p.vx = (p.vx - p.dispX * 0.06) * 0.85;
                p.vy = (p.vy - p.dispY * 0.06) * 0.85;

                p.dispX += p.vx;
                p.dispY += p.vy;

                p.renderX = screenX + p.dispX;
                p.renderY = centerY + targetY + p.dispY;
                p.renderZ = z;
            }

            particles.sort((a, b) => a.renderZ - b.renderZ);

            const { r, g, b } = dnaRgb;
            const twoPi = Math.PI * 2;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (p.renderX < -30 || p.renderX > cssWidth + 30) continue;

                const scale = (p.renderZ + 150) / 250;
                const alpha = Math.max(0.08, Math.min(0.95, scale * 0.85));
                const radius = Math.max(0.5, p.size * scale * 1.25);

                if (p.glow) {
                    ctx.beginPath();
                    ctx.arc(p.renderX, p.renderY, radius * 2.2, 0, twoPi);
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.14})`;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(p.renderX, p.renderY, radius, 0, twoPi);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                ctx.fill();
            }

            if (shouldRunDNAAnimation()) dnaAnimationFrameId = window.requestAnimationFrame(animateDNA);
        }

        window.addEventListener('resize', function () {
            initDNA();
            if (shouldRunDNAAnimation() && !dnaAnimationFrameId) startDNAAnimation();
            else if (!shouldRunDNAAnimation()) stopDNAAnimation();
        }, { passive: true });
        document.querySelector('.main-area').addEventListener('scroll', updateCanvasRect, { passive: true });
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopDNAAnimation();
            else startDNAAnimation();
        });
        if ('MutationObserver' in window) {
            var dnaVisibilityObserver = new MutationObserver(function () {
                if (document.body.classList.contains('mw-hide-dna')) stopDNAAnimation();
                else startDNAAnimation();
            });
            dnaVisibilityObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        }
        if (dnaMotionPreference) {
            var handleMotionPreference = function () { stopDNAAnimation(); startDNAAnimation(); };
            if (typeof dnaMotionPreference.addEventListener === 'function') dnaMotionPreference.addEventListener('change', handleMotionPreference);
            else if (typeof dnaMotionPreference.addListener === 'function') dnaMotionPreference.addListener(handleMotionPreference);
        }
        initDNA();
        startDNAAnimation();
    