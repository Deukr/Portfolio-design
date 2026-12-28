# Головна сторінка

Опис секцій сторінки `/` (`src/app/page.tsx`): порядок, id, зміст, компоненти та адаптивність.
Тексти сайту наведено англійською, дослівно з коду.

**Джерела:** [план сайту](site-plan.html), код, дизайн-система (`CLAUDE.md`, `src/app/globals.css`),
вимоги ДЗ4, надані в чаті для Selected Work, Contact і Footer. Секції 1–5 описано за кодом коміту `b986a8c`, Footer — за його поточним кодом.
Якщо опис розходиться з планом сайту, тут зафіксовано те, що є зараз; план не змінювався.

## Структура

| № | Секція | id | Компоненти | Стан |
|---|---|---|---|---|
| 1 | Navigation | немає | `Navigation` | готова |
| 2 | Hero | `content` | `Button`, `ProjectFolder` | готова |
| 3 | Key achievements | немає | `AnimatedCounter`, розмітка в `HeroScreen.tsx` | готова |
| 4 | About | `about` | `About.tsx`, `Button` | готова |
| 5 | My work includes (Selected work) | `projects` | `FolderCard`, `GalleryCard`, `Button`, `Dialog`, `ArrowBadge` | готова |
| 6 | Skills & Toolkit | `skills` | `SkillsFolder`, `ToolOrbit` | готова |
| 7 | Contact | `contact` | `Input`, `Textarea`, `Button`, `FormAlert` | готова |
| 8 | Footer | `footer` | `Footer.tsx`, `SocialLink` | готова |

Секції 1–3 лежать в одній панелі першого екрана (`src/app/HeroScreen.tsx`).

## Адреси з `#`

| Хеш | Що відбувається |
|---|---|
| `#skills` | прокрутка до секції Skills & Toolkit |
| `#about` | прокрутка до секції About |
| `#projects` | прокрутка до секції, видно папки категорій |
| `#print`, `#ui-ux`, `#social-media`, `#ai-content` | відкривається галерея категорії |
| `#contact` | прокрутка до форми |
| `#top` | прокрутка на початок сторінки (логотип у футері) |

## Адаптивність: загальне

Контрольні ширини: 375, 768, 1024, 1440 px. Точки перелому: `md` = 768 px, `lg` = 1024 px, `xl` = 1280 px.
Горизонтальної прокрутки та накладань не повинно бути на жодній ширині.
Максимальна ширина вмісту — `max-w-page`.

## 1. Navigation

**Зміст:** логотип PORTFOLIO (у шапці це текст, не посилання) і пункти About, Projects, Skills, Contact
з якорями `#about`, `#projects`, `#skills`, `#contact`.

**Поведінка:** пункти мають стани default, hover, focus, active. Один компонент на сторінку.

| Ширина | Вигляд |
|---|---|
| 375 | логотип (`text-card-title`) і кнопка Menu; пункти у випадному меню, Escape його закриває |
| 768 | логотип (`text-heading`) і пункти в один ряд |
| 1024 | як на 768 |
| 1440 | як на 768 |

## 2. Hero

**Зміст:**

- надзаголовок: DESIGN · CONTENT · AI · WEB;
- заголовок `h1`: Digital Specialist;
- підзаголовок: Connecting creativity, technology and people.;
- абзац: I design visual and digital content, create multilingual materials and bring ideas to life with modern tools.;
- кнопки Explore My Work (відкриває папку) і Learn More (веде на `#about`);
- `ProjectFolder` з чотирма категоріями, кожна веде в галерею секції 5.

Перед панеллю є приховане посилання Skip to content (видиме з клавіатури).

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка: текст, під ним папка; «Specialist» з нового рядка; кнопки менші; папка нижча, підказка під нею |
| 768 | дві колонки: текст і папка; «Specialist» з нового рядка |
| 1024 | дві колонки; «Specialist» з нового рядка |
| 1440 | як на 1024, вміст обмежений `max-w-page` |

## 3. Key achievements

**Зміст:** 45K+ (TikTok & Instagram followers), 1M+ (Monthly video views),
10 (Languages for content adaptation).

**Поведінка:** коли блок з’являється на екрані, цифри один раз за 1800 мс рахуються від 0
(ease-out). З reduced motion одразу видно кінцеві значення.

| Ширина | Вигляд |
|---|---|
| 375 | три колонки, цифри `text-heading` |
| 768, 1024, 1440 | три колонки, цифри `text-stat` |

## 4. About

**Зміст:** надзаголовок A LITTLE ABOUT ME; заголовок Hi, I’m Yuliya!; підзаголовок
«Creative by nature. Digital by choice.»; три абзаци про досвід; кнопка Explore My Projects
(веде на `#projects`); портрет з декоративними рамками.

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка: портрет, під ним текст |
| 768 | дві рівні колонки: портрет і текст |
| 1024, 1440 | дві колонки: портрет (2/5) і текст (3/5) |

**Поведінка:** при наведенні на портрет рамка, кольорова підкладка та зірочка повертаються,
фото стоїть на місці. З reduced motion руху немає.

## 5. My work includes

**Зміст:** заголовок My work includes; підзаголовок «From print to digital — exploring design,
technology and creative storytelling.»; чотири папки категорій.

| Категорія | id | Проєкти |
|---|---|---|
| Print Design | `print` | MY TURN, MIRA, Peace Ambassadors |
| UI/UX & Web Design | `ui-ux` | MY TURN, Primary School Website, Plan & Cook, GrowNear, Personal Portfolio |
| Social Media Design | `social-media` | Deutsch & Musik, Courses & Events |
| AI & Content Creation | `ai-content` | Deutsch & Musik |

**Поведінка:** клік по папці ховає папки й показує галерею з назвою категорії та кнопкою
Back to categories. Клік по картці відкриває діалог: назва, опис, посилання, зображення.
Тексти та посилання проєктів — у `src/components/sections/selected-work.data.ts`.

| Ширина | Заголовок і підзаголовок | Папки | Галерея |
|---|---|---|---|
| 375 | один під одним | 2 × 2 | 1 колонка |
| 768 | в один ряд | 2 × 2 | 2 колонки |
| 1024 | в один ряд | 4 в ряд | 3 колонки |
| 1440 | в один ряд | 4 в ряд | 3 колонки; 5, якщо в категорії п’ять робіт |

## 6. Skills & Toolkit

**Зміст:** заголовок Skills & Toolkit; у центрі What I Do і папка My Creative Skills з 12 навичками;
внизу What I Use; навколо по траєкторії Figma, Canva, CapCut, WordPress, ChatGPT, Claude, Suno AI, & more.
Підказка: Click to open my skills / Drag, drop & explore.

**Поведінка:** папка відкривається лише кліком; капсули вилітають, падають, їх можна перетягувати й кидати.
Інструменти рухаються за годинниковою стрілкою (коло за 60 с) і зупиняються при наведенні, фокусі,
натисканні на інструмент, перетягуванні капсули та поза екраном. З reduced motion усе статичне,
підказка відкритої папки — Explore my skills.

| Ширина | Вигляд |
|---|---|
| 375 | вертикальна траєкторія; з відкритою папкою вища, капсули одна під одною |
| 768 | майже квадратна композиція |
| 1024, 1440 | горизонтальна композиція 2:1 |

## 7. Contact

**Зміст:** надзаголовок OPEN FOR NEW OPPORTUNITIES; заголовок Let’s work together!;
опис «I’m open to career opportunities with companies and creative agencies, as well as freelance
projects. Whether you’re a recruiter, a potential client, or someone with a creative idea —
I’d love to hear from you.»; декоративна ілюстрація; форма.

| Елемент | Текст |
|---|---|
| Поле імені | Name / Your name |
| Поле пошти | Email Address / Your email address |
| Поле повідомлення | Tell me about your project / Share your ideas and project details... |
| Підказка | Up to 1000 characters |
| Кнопка | Send Message; під час надсилання Sending... |
| Під кнопкою | I usually reply within 1–2 business days. |
| Порожнє ім’я | Please enter your name. |
| Порожня пошта | Please enter your email address. |
| Неправильна пошта | Please enter a valid email address. |
| Порожнє повідомлення | Please tell me about your project. |
| Понад 1000 символів | Your message must be 1000 characters or fewer. |
| Успіх | Thank you! Your message has been sent. I’ll get back to you soon. |
| Помилка надсилання | Something went wrong. Please try again or contact me by email. |

**Поведінка:** поля перевіряє сервер (`contact.validation.ts`); лист надсилає Server Action через
Resend. Помилки видно під полями, фокус переходить на перше помилкове поле, введене не стирається.
Є приховане поле-пастка для ботів. Зведення помилок над формою прибране на прохання власниці сайту.

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка: тексти, зменшена ілюстрація, форма |
| 768 | дві колонки: тексти з ілюстрацією та форма |
| 1024 | дві колонки, більші проміжки й поля форми |
| 1440 | як на 1024, вміст обмежений `max-w-page` |

## 8. Footer

**Зміст:** елемент `footer` з `id="footer"` після Contact, поза `main`.

- Тонка лінія `line` над футером, фон `canvas`.
- Верхній ряд: логотип PORTFOLIO (посилання на початок сторінки); About, Projects, Skills, Contact
  з тими самими якорями, що в `Navigation`; TikTok та Instagram (профілі проєкту
  Deutsch & Musik). LinkedIn і Facebook не додаються за рішенням власниці сайту.
- Нижній ряд: лінія-розділювач і по центру «© 2026 Yuliya Cherepanova. All rights reserved.»
  (`text-caption`, `muted`).

**Поведінка:** логотип веде на `#top` (початок сторінки); нижче `md` він менший, як у `Navigation`. Список пунктів спільний із `Navigation`.
Посилання мають default, hover, focus. Іконки соцмереж: прозорий фон, рамка й іконка
`accent`, `rounded-full`; на hover фон `accent`, іконка `surface`. Соцмережі відкриваються в новій вкладці
(`target="_blank"`, `rel="noopener noreferrer"`), їхній `aria-label` про це повідомляє.
SVG приховані від скринрідера. Компонент `Navigation` у футері не повторюється.

| Ширина | Вигляд |
|---|---|
| 375 | три ряди по центру: логотип, навігація (переноситься), соцмережі; копірайт може зайняти два рядки |
| 768 | логотип і навігація в першому ряду; соцмережі окремим рядом по центру |
| 1024 | три групи в один ряд: логотип, навігація, соцмережі |
| 1440 | як на 1024, вміст обмежений `max-w-page` |

## Відкриті питання

1. **About:** за планом сайту там ще посилання на програми компанії; у секції їх поки немає.
2. **Skills:** у плані сайту є позначка Currently learning; у секції Skills & Toolkit її немає.
3. **CV:** кнопку View CV замінено на Learn More; чи потрібне CV на сайті пізніше?
4. **1M+ monthly video views:** яка платформа й період? (позначено в плані сайту)
5. **Зведення помилок форми:** воно було у вимогах ДЗ4, але прибране. Чи лишаємо так?
6. **Німецька версія** з плану сайту: чи входить у поточний етап?
