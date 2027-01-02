# Головна сторінка

Опис секцій сторінки `/` (`src/app/(site)/page.tsx`): порядок, id, зміст, компоненти та адаптивність.
Тексти сайту наведено англійською, дослівно з коду.

**Джерела:** [план сайту](site-plan.html), код, дизайн-система (`CLAUDE.md`, `src/app/globals.css`),
вимоги ДЗ4, надані в чаті для Selected Work і Contact. Секції 2–5 описано за кодом коміту `b986a8c`.
План сайту оновлено за поточною структурою проєкту; те, чого ще немає, позначено в ньому як Later.

## Структура

| № | Секція | id | Компоненти | Стан |
|---|---|---|---|---|
| 2 | Hero | `content` | `Button`, `ProjectFolder` | готова |
| 3 | Key achievements | `achievements` | `AnimatedCounter`, розмітка в `HeroScreen.tsx` | готова |
| 4 | About | `about` | `About.tsx` | готова |
| 5 | My work includes (Selected work) | `projects` | `FolderCard`, `GalleryCard`, `Button`, `Dialog`, `ArrowBadge` | готова |
| 6 | Skills & Toolkit | `skills` | `SkillsFolder`, `ToolOrbit` | готова |
| 7 | Contact | `contact` | `ContactForm` (`Input`, `Textarea`, `Button`, `FormAlert`) | готова |

Навігація та футер описані в [layout.md](layout.md): вони спільні для всіх сторінок.
Секції 2–3 лежать в одній панелі першого екрана (`src/app/(site)/HeroScreen.tsx`).

## Адреси з `#`

| Хеш | Що відбувається |
|---|---|
| `#skills` | прокрутка до секції Skills & Toolkit |
| `#about` | прокрутка до секції About |
| `#achievements` | прокрутка до цифр на першому екрані |
| `#projects` | прокрутка до секції, видно папки категорій |
| `#print`, `#ui-ux`, `#social-media`, `#ai-content` | відкривається галерея категорії |
| `#contact` | прокрутка до форми |
| `#top` | прокрутка на початок сторінки (логотип у футері, `/#top`) |

## Адаптивність: загальне

Контрольні ширини: 375, 768, 1024, 1440 px. Точки перелому: `md` = 768 px, `lg` = 1024 px, `xl` = 1280 px.
Горизонтальної прокрутки та накладань не повинно бути на жодній ширині.
Максимальна ширина вмісту — `max-w-page`.

## 2. Hero

**Зміст:**

- надзаголовок: DESIGN · CONTENT · AI · WEB;
- заголовок `h1`: Digital Specialist;
- підзаголовок: Connecting creativity, technology and people.;
- абзац: I design visual and digital content, create multilingual materials and bring ideas to life with modern tools.;
- кнопки Explore My Work (відкриває папку) і Learn More (веде на `#about`);
- `ProjectFolder` з чотирма категоріями, кожна веде в галерею секції 5.

Посилання Skip to content з [layout.md](layout.md) веде на цю секцію.

**Композиція:** ліва вісь — логотип і весь текст (заголовок вирівняно за видимим краєм літер, `page.module.css`).
Від `md` права вісь — правий край шапки: на ньому закінчується сітка категорій відкритої папки. Зсув колонки
виводиться з ширини картки (44%, не більше 210px у `ProjectFolder.module.css`): змінюючи її, онови й `.folderColumn`.

CTA до секції `contact` на першому екрані в початковому дизайні не було, і її не додають (рішення власниці
сайту). Пункт Contact у навігації веде на сторінку `/contact` з формою.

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

**Зміст:** заголовок `h2` Hi, I’m Yuliya!; абзац «I’m a Digital Specialist based in Erfurt, Germany, with over
15 years of professional experience in business, client relations, international education and social projects.
Today, I bring this experience into visual design, social media, web content and AI technologies.»; посилання
More about me на `/about`; портрет з декоративними рамками. Решта про досвід — на сторінці [About](about.md).

**Посилання:** звичайне `<a>` з повним завантаженням `/about` (не `Link`: при `cacheComponents` після клієнтського
переходу наступний Tab потрапляє у футер). `text-accent` з постійним підкресленням, на hover `accent-hover`,
контур фокуса `accent`.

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

**Поведінка:** папка — посилання на `/work?category=<id>` (повне завантаження). Галереї лишилися: їх відкривають
хеші `#print`, `#ui-ux`, `#social-media`, `#ai-content` і папка першого екрана; у галереї є кнопка
Back to categories. Під папками (і під галереєю) — кнопка View all projects: `Button` `secondary` `lg`, веде на
[`/work`](work.md) повним завантаженням; нижче `md` на всю ширину. Клік по картці відкриває діалог: назва, опис, посилання, зображення.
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
| 1024 | горизонтальна композиція; мінімальна висота 600px, тому пропорція близько 3:2 |
| 1440 | горизонтальна композиція 2:1 |

## 7. Contact

**Зміст:** надзаголовок OPEN FOR NEW OPPORTUNITIES; заголовок Let’s work together!;
опис «I’m open to career opportunities with companies and creative agencies, as well as freelance
projects. Whether you’re a recruiter, a potential client, or someone with a creative idea —
I’d love to hear from you.»; декоративна ілюстрація; форма; під формою рядок «Prefer another way to get in
touch? Visit my contact page.», де contact page — посилання на `/contact`.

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

Рядок із посиланням на `/contact` є лише в секції головної (`Contact.tsx`), не в `ContactForm`: на `/contact` його немає.
Посилання — звичайне `<a>` з повним завантаженням, оформлене так само, як у секції About; рядок `text-caption text-muted` по центру.

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка: тексти, зменшена ілюстрація, форма |
| 768 | дві колонки: тексти з ілюстрацією та форма |
| 1024 | дві колонки, більші проміжки й поля форми |
| 1440 | як на 1024, вміст обмежений `max-w-page` |

## Відкладено (Later)

- Окрема сторінка Skills: зараз це секція `skills` головної.
- CV на сайті: замість кнопки View CV на першому екрані є Learn More.
- Німецька версія сайту.
- About: згадка про виконаний річний план компанії та посилання на її програми.

## Відкриті питання

1. **Skills:** чи позначати навички, які ще вивчаються, як Currently learning? У секції Skills & Toolkit такої позначки немає.
2. **CV:** чи готова англійська версія та чи потрібне CV на сайті?
3. **1M+ monthly video views:** яка платформа й період? (позначено в плані сайту)
4. **Зведення помилок форми:** воно було у вимогах ДЗ4, але прибране. Чи лишаємо так?
