# Плагины MASTERPIECE

Сайт использует собственную браузерную систему плагинов. Она не совместима напрямую с расширениями Nuclear: Nuclear использует свой SDK и API приложения.

## Добавление плагина

1. Создай JavaScript-файл внутри папки `plugins/`.
2. Добавь его описание в массив `plugins` файла `registry.json`.
3. Укажи уникальный `id`, категорию и путь `entry`.
4. Опубликуй изменения в GitHub Pages.

Категории в стиле Nuclear: `streaming` (воспроизведение), `metadata` (поиск и сведения о музыке), `dashboard` (главная страница), `discovery` (рекомендации), `playlists` (плейлисты), а также `lyrics`, `scrobbling`, `player`, `ui`, `other`.

Сейчас менеджер уже поддерживает каталог, установку, включение и отключение браузерных плагинов. Категории провайдеров подготовлены для последующих интеграций; сами внешние музыкальные источники ещё нужно подключать отдельно.

## API плагина

Скрипт загружается после установки и должен зарегистрировать плагин:

```js
window.MusicWavePluginAPI.register({
  id: 'my-plugin',
  activate(api) {
    const removeAction = api.registerAction('open', () => {
      const dialog = api.openDialog({
        title: 'Мой плагин',
        subtitle: 'Описание расширения'
      });

      const message = document.createElement('p');
      message.textContent = 'Плагин работает!';
      dialog.body.append(message);
    });

    const unsubscribe = api.on('trackchange', (track) => {
      console.log('Сейчас играет:', track?.title);
    });

    return () => {
      removeAction();
      unsubscribe();
    };
  }
});
```

Доступные методы API:

- `api.getCurrentTrack()` — сведения о текущем треке.
- `api.getAudioElement()` — HTML audio-плеер.
- `api.registerAction(id, callback)` — зарегистрировать действие для кнопок приложения.
- `api.on(event, callback)` — подписаться на событие; сейчас поддерживается `trackchange`.
- `api.openDialog({ title, subtitle })` — открыть окно; возвращает `{ body, close }`.

## Безопасность

Код плагина выполняется в контексте страницы и имеет доступ к её возможностям. Устанавливай только плагины из источников, которым доверяешь. Не добавляй в плагины секретные ключи или пароли.
