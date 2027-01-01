# Сторінка About

Погоджений опис окремої сторінки About (варіант Б макета). **Реалізована** в `src/app/(site)/about/page.tsx`.
Тексти сайту наведено англійською, дослівно в затвердженій редакції: їх не редагують і нових фактів не додають.

## Адреса й призначення

- Адреса: `/about` (`src/app/(site)/about/page.tsx`).
- Призначення: розповісти, хто така Юлія Черепанова, про професійний досвід і підхід до роботи та запросити
  зв’язатися.

## Шапка, футер і обгортка

Шапка й футер спільні: їх підключає `src/app/(site)/SiteShell.tsx`, правила описані в [layout.md](layout.md).
Сторінка їх не дублює й не змінює.

- Основний вміст — `<main id="content" tabIndex={-1}>`, щоб працювало посилання Skip to content.
- Панелі Intro і CTA не заходять під шапку (клас `underHeader` тут не використовується).
- Посилання About у шапці й футері веде на `/about`; на цій сторінці пункт у шапці підсвічений. Також на `/about` веде посилання More about me в секції `about` головної (див. [homepage.md](homepage.md)).
- Окремих метаданих сторінки не погоджено: назва вкладки лишається з `(site)/layout.tsx`.
- Секція `about` головної — коротке вступне слово з посиланням сюди; розповідь про досвід є лише на `/about`.

## Структура

| № | Секція | id | Заголовок | Оформлення | Компоненти |
|---|---|---|---|---|---|
| 1 | About Intro | `about-intro` | `h1` | градієнтна панель | `next/image` |
| 2 | Professional experience | `about-experience` | `h2` | градієнтна панель | `FolderTabs` |
| 3 | What drives my work | `about-approach` | `h2`, два `h3` | на фоні `canvas`, дві картки | — |
| 4 | Open to new opportunities | `about-cta` | `h2` | градієнтна панель | `CtaSection` |

Назва «About Intro» службова й на сторінці не виводиться. Надзаголовків у секціях немає.

## Структура заголовків

| Тег | Де | Текст |
|---|---|---|
| `h1` | один на сторінку, Intro | Creative by nature. Digital by choice. |
| `h2` | кожен основний розділ після Intro | Professional experience; What drives my work; Open to new opportunities |
| `h3` | підрозділи всередині `h2` | Current role; Professional background; Digital journey; My approach; Customer-centric mindset; Curiosity & innovation |
| `p` | основний текст | усі абзаци |

Рівні не пропускаються.
Шапка й футер заголовків не додають.

## Спільне оформлення

- **Панелі Intro, Professional experience і CTA (дві останні без рамки):** той самий вигляд, що в панелі Contact на головній (класи `panel` і `compact` з
  `src/app/(site)/page.module.css`, зібрані в `src/components/panel.ts`): ширина 97%, градієнт від `surface` до `accent-soft`,
  `rounded-card`, `border border-line`, `px-4 py-8 md:px-8`.
- **Секція 3:** обгортка як на головній (`frame` з `src/app/(site)/layout.module.css`), `px-4 py-8 md:px-8`.
  Відступи перед і після Professional experience та перед CTA зменшені (`pt-8`, `py-8`).
- **Ширина вмісту:** `max-w-page`.
- **Заголовки:** `font-display`, ієрархія `h1` > `h2` > `h3` на всіх ширинах; `text-hero` не використовується.

  | Тег | Нижче `md` (375) | Від `md` (768, 1024, 1440) |
  |---|---|---|
  | `h1` | `text-stat font-black` (36px) | `text-display` (54–90px) |
  | `h2` | `text-heading` (22px, 700) | `text-stat` (36px, 700) |
  | `h3` | `text-card-title` (16px) | `text-heading` (22px) |
- **Кольори:** `canvas`, `surface`, `line`, `text`, `muted`, `accent`, `accent-soft`, `accent-hover` (кнопка та папка).
  Виділені слова заголовків — `text-accent`.
- Нових токенів і системних компонентів немає.

## 1. About Intro (`about-intro`)

**Тексти**

- `h1`: Creative by nature. Digital by choice. (акцентом — Digital by choice.)
- Абзац 1: Hi, I’m Yuliya, a Digital Specialist based in Erfurt, Germany. My work combines visual design, social media, web content and AI technologies.
- Абзац 2: I enjoy transforming ideas into meaningful digital experiences that connect creativity, technology and people.

**Портрет**

- Наявний файл `src/assets/about-portrait.jpg` (той самий, що на головній).
- `alt`: Portrait of Yuliya Cherepanova.
- `aspect-portrait`, `rounded-card`, `object-cover`.

**Композиція**

- Від `md`: портрет зліва (2/5), текст справа (3/5), по центру по вертикалі, `gap-8`; від `xl` колонки рівні.
- Фото не розростається: його обгортка разом із декором — `w-5/6`, від `sm` (640px) `w-1/2`, від `md` вся своя
  колонка, від `lg` `w-5/6`, від `xl` `w-2/3`; не ширше `max-w-reading`, по центру, `px-6 py-6`.
- На всіх ширинах навколо портрета декор, як у секції About на головній: нахилена рамка `accent` з прозорістю,
  підкладка `accent-soft` і зірочка. При наведенні декор повертається, фото стоїть на місці; з reduced motion
  руху немає. Декор прихований від скринрідера.

**Порядок тексту:** `h1`, під ним (`mb-6`) абзаци. Привітання — частина першого абзацу.

**Типографіка й ширини:** абзаци `text-body text-muted`, `gap-4`, на всю ширину своєї колонки.

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка: фото з рамкою, під ним текст |
| 640–767 | одна колонка, фото з рамкою в половину вмісту |
| 768, 1024 | дві колонки: фото (2/5) і текст (3/5) |
| 1440 | дві рівні колонки |

## 2. Professional experience (`about-experience`)

**Тексти**

- `h2`: Professional experience (акцентом — experience)

| № | Вкладка | `h3` | Текст |
|---|---|---|---|
| 01 | Role | Current role | I currently work as a Digital Specialist at Private Akademie für Interkulturelle Bildung und Soziales gGmbH. |
| 02 | Experience | Professional background | With over 15 years of professional experience in business, client relations, international education and social projects, I bring a broader perspective to digital work. |
| 03 | Journey | Digital journey | My digital journey began in 2008, when I started developing a regional branch in international education, using digital tools to grow the business, reach clients and manage communication. |
| 04 | Approach | My approach | I combine business thinking, creativity and technology to create digital solutions that bring real value to businesses and people. |

**Композиція:** заголовок, під ним (`mb-8`) папка з вкладками `FolderTabs` на всю ширину вмісту. Відкрита вкладка й
панель — `accent-hover` з текстом `surface`; закриті — `accent-soft` з рамкою `line`. Стрілки немає.
У кожній вкладці є рамка
`aspect-illustration` під картинку (Role — `src/assets/experience-role.webp`, Experience — `src/assets/experience-background.webp`, Journey —
`src/assets/experience-journey.webp`, Approach — `src/assets/experience-approach.webp`; усі декоративні): від `md` ліворуч (2/5) від тексту,
нижче `md` над ним. Висота панелі не змінюється при перемиканні. Керування з клавіатури описане в `FolderTabs.mdx`.

| Ширина | Вигляд |
|---|---|
| 375 | на вкладках лише номери |
| 768, 1024, 1440 | на вкладках лише назви |

## 3. What drives my work (`about-approach`)

**Тексти**

- `h2`: What drives my work (акцентом — work)
- Картка 1, `h3`: Customer-centric mindset
  - Years of working with clients have shaped the way I approach communication and digital experiences.
- Картка 2, `h3`: Curiosity & innovation
  - I continue to explore design, web technologies and AI, bringing new knowledge into my work.

**Композиція:** заголовок, під ним (`mb-8`) дві рівнозначні картки однакової висоти. Картки неінтерактивні:
звичайні блоки `rounded-card border border-line bg-surface p-6 md:p-8` (не `WorkCard` і не `FolderCard`).
Назва — `font-display text-card-title`, від `md` `text-heading`; текст — `text-body text-muted`, `mt-3`.

| Ширина | Вигляд |
|---|---|
| 375 | одна колонка, `gap-4` |
| 768 | одна колонка, `gap-4` |
| 1024 | дві картки в ряд, `gap-6` |
| 1440 | як на 1024, вміст обмежений `max-w-page` |

## 4. Open to new opportunities (`about-cta`)

**Тексти**

- `h2`: Open to new opportunities (акцентом — opportunities)
- I look forward to bringing my experience, creativity and digital skills to new professional challenges, collaborations and freelance projects.
- Кнопка: Let’s connect

**Компонент:** `CtaSection` (`src/components/CtaSection.tsx`), той самий, що на `/work`.

**Композиція:** заголовок, абзац і кнопка по центру. Абзац `text-body text-muted`, `max-w-reading`, `mt-6`;
кнопка нижче, `mt-6`.

**Кнопка:** `<Button href="/contact" size="lg" reloadDocument>Let’s connect</Button>` (`primary`) — справжнє посилання на сторінку
`/contact`. Стани default, hover і focus дає компонент; disabled у посилання немає.

`reloadDocument` — звичайне посилання `<a>` з повним завантаженням `/contact`. Без нього `cacheComponents` лишає
сторінку About прихованою в DOM, і наступний Tab після переходу потрапляє у футер. `cacheComponents` не вимикаємо.

| Ширина | Вигляд |
|---|---|
| 375 | кнопка на всю ширину |
| 768, 1024, 1440 | кнопка по ширині вмісту, по центру |

## Адаптивність: загальне

Контрольні ширини: 375, 768, 1024, 1440 px. Точки перелому: `md` = 768 px, `lg` = 1024 px, `xl` = 1280 px.
Горизонтальної прокрутки та накладань не повинно бути на жодній ширині. Відстань між секціями `section`
нижче `md` — 48px, від `md` — 128px.

## Перевіряти після змін

- Чотири контрольні ширини без горизонтальної прокрутки.
- Let’s connect відкриває сторінку `/contact` повним завантаженням; перший Tab — Skip to content, не футер.
- Skip to content переходить до вмісту; меню шапки працює нижче `lg`.
