[![Полутон 4.3.4 для Windows x64. Сначала суть. Потом детали.](docs/media/cover.png)](https://cj-isus.github.io/poluton-app/)

# Полутон для Windows

Задайте вопрос текстом или голосом, приложите снимок экрана или документ. В режиме двух ответов одна модель формулирует короткую подсказку, пока вторая готовит подробный разбор. Если подробности готовы раньше, Полутон показывает их сразу.

**[Скачать Полутон 4.3.4 для Windows x64 · ZIP, 227 МБ](https://github.com/cj-isus/poluton-app/releases/download/v4.3.4/Poluton-4.3.4-windows-x64.zip)**

[Попробовать демо](https://cj-isus.github.io/poluton-app/#demo) · [Первый запуск](https://cj-isus.github.io/poluton-app/#start) · [Памятка на А4](https://cj-isus.github.io/poluton-app/media/keys.pdf) · [О выпуске](https://github.com/cj-isus/poluton-app/releases/tag/v4.3.4)

## Как запустить

1. Скачайте **Poluton-4.3.4-windows-x64.zip**. В Проводнике выберите «Извлечь всё». Закройте предыдущую версию и откройте **Poluton.exe**. Оставьте папки `voice`, `lab` и `licenses` рядом с программой.
2. Нажмите <kbd>Ctrl</kbd> + <kbd>,</kbd> (запятая), откройте «Аккаунт» и выберите способ подключения. Сохраните настройки через <kbd>Ctrl</kbd> + <kbd>S</kbd>.
3. Введите «Чем выручка отличается от прибыли?» и нажмите <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. Обычный <kbd>Enter</kbd> добавляет строку.

| Как хотите работать | Что понадобится |
| --- | --- |
| [Через ChatGPT](https://cj-isus.github.io/poluton-app/#chatgpt) | Установленный клиент Codex и свой аккаунт с доступом к нему |
| [Через свой API](https://cj-isus.github.io/poluton-app/#api) | Адрес Chat Completions, имя модели и ключ на текущий сеанс |
| [С моделью на компьютере](https://cj-isus.github.io/poluton-app/#local) | Запущенный сервер LM Studio или Ollama и загруженная модель |

У каждого пользователя своё подключение. Оплаченный доступ, ключи и модель для генерации ответов в комплект не входят. Распознавание речи работает локально.

## Быстрые действия

| Действие | Клавиши |
| --- | --- |
| Отправить текст | <kbd>Ctrl</kbd> + <kbd>Enter</kbd> |
| Остановить ответ | <kbd>Esc</kbd> |
| Начать диктовку, затем вставить распознанный текст | <kbd>Ctrl</kbd> + <kbd>F8</kbd> в начале и в конце фразы |
| Начать или завершить голосовой разговор | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> |
| Приложить изображение | <kbd>Ctrl</kbd> + <kbd>O</kbd> |
| Сменить модель | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>M</kbd> |
| Переключиться между одним и двумя ответами | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Пробел</kbd> |

[Найти команду по названию или клавишам](https://cj-isus.github.io/poluton-app/#keys) · [Посмотреть окна и настройки](https://cj-isus.github.io/poluton-app/#screens)

## Перед первым вопросом

В пустой строке нового диалога <kbd>Ctrl</kbd> + <kbd>Enter</kbd> начинает голосовой ввод. После отправки микрофон может остаться включённым. Для завершения разговора нажмите <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>.

В режиме двух ответов обе модели получают вопрос и включённые материалы. Проверьте прикреплённые файлы и выбранный контекст. [Подробнее о данных](https://cj-isus.github.io/poluton-app/privacy/)

<details>
<summary><b>Как проверить архив и что делать, если программа не запускается</b></summary>

У исполняемого файла нет цифровой подписи. Скачивайте ZIP со [страницы выпуска](https://github.com/cj-isus/poluton-app/releases/tag/v4.3.4). В папке загрузки выполните в PowerShell

```powershell
Get-FileHash .\Poluton-4.3.4-windows-x64.zip -Algorithm SHA256
```

SHA-256 архива

```text
e50d1a71e435ed2cd6c304da409a4fdf4f5b62ee5bd8a0d89486467e2ef1962e
```

При несовпадении контрольной суммы не запускайте файл.

Нужна Windows x64 с поддержкой Direct3D 11. Для распознавания речи нужны библиотеки Visual C++ x64 с OpenMP, для редактора примеров — WebView2 Runtime. [Помощь с запуском и подключением](https://cj-isus.github.io/poluton-app/#faq)

</details>

## Что находится в репозитории

Здесь размещены сайт и инструкции. **В разделе Releases выбирайте файл Poluton-4.3.4-windows-x64.zip**. Автоматические архивы GitHub с названием «Source code» содержат только файлы сайта и документацию.

[Сообщить о проблеме](https://github.com/cj-isus/poluton-app/issues/new) · Перед публикацией уберите из описания и скриншотов личные данные, переписку и ключи.
