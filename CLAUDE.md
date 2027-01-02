@AGENTS.md

# Portfolio-design

## Проєкт і стек

- Сайт-портфоліо «Digital Specialist».

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Storybook 11. Анімації — GSAP (розділ «Анімації»).
- Сайт: `src/app/(site)/` (`layout.tsx` і `SiteShell.tsx`: кореневий layout сайту, шапка й `Footer`; сторінка `page.tsx`: `HeroScreen.tsx` + секції `About`, `SelectedWork`, `SkillsToolkit`, `Contact`; сторінка `/about`: `about/page.tsx`; сторінка `/contact`: `contact/page.tsx`; сторінки `/work` і `/work/[slug]`: `work/`); дані кейсів: `src/lib/work.ts`; 404: `src/app/global-not-found.tsx` і `(site)/not-found.tsx` (спільний вміст — `NotFoundContent.tsx`); шрифти й токени: `src/app/fonts.ts`, `src/app/globals.css`; компоненти: `src/components/`; картинки: `src/assets/` (картинки кейсів — виняток, див. CMS).
- Адмінка: `src/app/(admin)/` (окремий кореневий layout без стилів сайту), API — `src/app/api/keystatic/`.
- Команди: `npm run dev` (порт 3000), `npm run storybook` (порт 6006), `npm run build`, `npm run lint`.
- Мова інтерфейсу, Storybook (зокрема `title`) і коментарів у коді — тільки англійська. Цей файл і спілкування зі мною — українською або російською.
- `lang="en"` у `layout` не змінюй. Шрифти лишаються з `subsets: ['latin', 'cyrillic']`.

## CMS (Keystatic)

- На сайті (production) — GitHub-режим: репозиторій `Deukr/Portfolio-design`, збереження йде одразу в `main` і публікує сайт. `npm run dev` — локальний режим; GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1`. Адмінка англійською: http://127.0.0.1:3000/keystatic.
- Змінні для GitHub-режиму (локально в `.env`, для сайту — у Vercel): `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Без перших трьох збірка проходить, а `/api/keystatic` відповідає 503.
- Конфіг: `keystatic.config.ts` (колекція `work`), режим зберігання — `keystatic.storage.ts`.
- Локальний режим адмінки працює тільки через `npm run dev`. `src/proxy.ts` віддає 404 на `/keystatic` у production лише в локальному режимі, тобто зараз не блокує.
- Кейси: `src/content/work/<slug>/index.mdoc` (поля у frontmatter, текст кейсу — Markdoc).
- Картинки кейсів: `public/images/work/<slug>/`: `cover.webp`, `ogImage.jpg` (або `.png`) і картинки з тексту. Теку з slug Keystatic додає сам, тож `{slug}` у шляху не пиши. Картинки з тексту отримують унікальні імена, щоб не затерти одна одну й обкладинку.
- Обкладинка й картинки в тексті — WebP, картинка для шерингу — JPG або PNG.
- Обов’язкові поля: назва, slug, категорія (Design category), роль, рік, порядок, короткий опис, обкладинка, її alt, картинка для шерингу. Теги, текст кейсу й чернетка — ні.
- `order` не повторюється: адмінка цього не перевіряє, тому `npm run build` зупиняється на повторах (`scripts/check-work-order.mjs`).
- Сайт показує кейси на `/work` і `/work/<slug>` ([docs/work.md](docs/work.md)); чернетки не показує. Пункт меню називається Projects.
- Preview чернеток — посилання Preview в адмінці: `/preview/work/<slug>` лише після входу з правом запису в репозиторій, вміст із `main` у GitHub, без кешу ([docs/work.md](docs/work.md)).
- HTTP 404 для чернеток і невідомих `/work/<slug>` віддає `src/proxy.ts` за списком із `published-work.ts` (збирається під час збірки).

## Анімації

- **Перед будь-якою роботою з анімаціями, переходами чи станами наведення й натискання використовуй скіл `portfolio-motion`** (`.claude/skills/portfolio-motion/SKILL.md`): правила проєкту та обов’язкові перевірки, зокрема «прокрути → перейди → вернись → прокрути ще раз» (нічого не лишається прозорим чи прихованим). Офіційні скіли `gsap-*` — лише про API GSAP.
- Для анімацій сторінок (поява блоків під час прокручування, послідовна поява карток кейсів) використовуємо GSAP (`gsap`, `@gsap/react`, плагін ScrollTrigger). Інших бібліотек анімацій не додавай.
- `gsap`, `ScrollTrigger` і `useGSAP` імпортуй тільки з `@/lib/gsap` (там реєструються плагіни), не з пакетів.
- Код анімацій — у клієнтських компонентах-обгортках у `src/components/animations/` (`src/components/motion.ts` — інше: хуки reduced motion і видимості). Сторінки й секції лишаються серверними й тільки обгортають свій вміст. Кожна обгортка — компонент із `.stories.tsx` та `.mdx`.
- Анімацію створюй усередині `useGSAP` зі `scope` (ref), щоб вона прибиралася разом із компонентом.
- Reduced motion не означає вимкнути всі анімації: прибирається просторовий рух (зсув, підйом, масштаб, обертання, розкриття картинок, прокручування з плавністю, зсув при натисканні), а м’яке проявлення через `opacity` і crossfade сторінок дозволені. `Intro` і `Reveal` — лише `opacity` 0,3 с, без послідовності й затримок. Натискання лишає відгук кольором. Папки, орбіта й лічильники — без руху, увесь вміст доступний (`gsap.matchMedia()`, `useReducedMotion`, `motion-safe:` / `motion-reduce:`).
- Вихід першого екрана — `Intro` (`@/components/animations/Intro`): елементи позначаються `data-intro-item` (`rise` / `fade` / `reveal` / `card`), слова заголовка — `IntroWords`. Усе разом — до 1,5 с. На новій сторінці перший екран обгортай у `Intro`; шапку й `/keystatic` не анімуй.
- Поява під час прокручування — `Reveal` (`@/components/animations/Reveal`): `data-reveal` `title` (слова — `RevealWords`) / `rise` / `item` / `fade`, один раз, 0,55 с, зсув 14px. Стримано: великі блоки, а не дрібні елементи; галерея кейса — один блок. Не анімуй розділювачі, шапку, футер і компоненти з власним рухом; без паралаксу, обертання, масштабування, розмиття й безкінечних анімацій.
- Перехід між сторінками — crossfade 300 мс через `@view-transition` у `globals.css` (тільки CSS, [docs/layout.md](docs/layout.md)). Клієнтський роутер, `<ViewTransition>` чи JS для цього не додавай; посилання з повним завантаженням не заміняй на `Link`.
- Без JavaScript вміст має бути видимим: у серверній розмітці його не ховай. Єдиний виняток — `Intro.module.css`: ховає лише за `scripting: enabled` і сам показує через 4 с. Для появи не використовуй `autoAlpha` / `visibility`, бо прихований елемент не отримує фокус.
- Наявні анімації на CSS і matter-js (`ProjectFolder`, `SkillsFolder`, `ToolOrbit`, `AnimatedCounter`) на GSAP без прохання не переписуй.

## Робота з Git

- Уся робота ведеться в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Токени — блок `@theme` у `src/app/globals.css`. Стандартну палітру Tailwind скинуто. Клас: `bg-accent`, `text-accent`, `border-accent`; основний текст — `text-text`.

| Токен | Hex | Для чого |
|---|---|---|
| `canvas` | `#FAFAFA` | фон сторінки |
| `surface` | `#FFFFFF` | картки, діалог, secondary-кнопка, текст на `accent` |
| `line` | `#E4D5F3` | розділювачі, рамки карток і діалогу (не межі полів форми) |
| `accent` | `#7952B3` | головна кнопка, акцентний текст, контур фокуса |
| `accent-hover` | `#63409A` | наведення на головну кнопку, активний пункт меню |
| `accent-soft` | `#EFE5FA` | фон при наведенні, disabled головної кнопки, кінець градієнта панелі |
| `text` | `#151319` | основний текст, затемнення під діалогом (`bg-text/40`) |
| `muted` | `#595064` | приглушений текст, межа secondary-кнопки, кнопки Menu й поля форми |
| `danger` | `#A62643` | тексти помилок форми, межі полів і повідомлень з помилкою |

Контраст: текст не менше 4,5:1, межа поля форми й контур фокуса не менше 3:1.

## Типографіка

Основний шрифт `font-sans`: Inter, запасні Arial, sans-serif. Акцентний `font-display`: Satoshi 700 і 900 (Fontshare API, тільки латиниця) — заголовки й цифри досягнень; додається класом разом із розміром. Обидва — `src/app/fonts.ts`. Стандартні розміри Tailwind скинуто.

| Клас | Розмір / висота рядка / жирність | Для чого |
|---|---|---|
| `text-hero` | 48–64px (нижче `md`), 72–144px від ширини колонки (`@container`) / 0.95 / 900, −0.045em | тільки `h1` «Digital Specialist» |
| `text-display` | 54–90px / 1.02 / 900, трекінг −4px (до 700px −2px) | заголовки секцій Contact і Selected Work (від `md`); `h1` сторінок About і Contact (від `md`) |
| `text-stat` | 36px / 1.15 / 700 | цифри досягнень; заголовок секції Selected Work (нижче `md`), назва галереї (від `md`), декоративна обкладинка; на сторінках About і Contact: `h1` (нижче `md`, з `font-black`) і `h2` (від `md`) |
| `text-heading` | 22px / 1.15 / 700 | логотип, заголовок діалогу; на сторінках About і Contact: `h2` (нижче `md`); на About `h3` (від `md`) |
| `text-lead` | 19px / 1.6 / 400 | підзаголовок під головним заголовком |
| `text-card-title` | 16px / 1.15 / 700 | назви в картках і категоріях; `h3` сторінки About (нижче `md`) |
| `text-body` | 16px / 1.6 / 400 | абзаци, пункти меню |
| `text-button` | 14px / 1.15 / 400 | кнопки |
| `text-caption` | 14px / 1.15 / 400 | підписи, підказки, надзаголовок |

Розмірів не більше дев'яти (зараз 9).

## Відступи, радіуси та пропорції

- Відступи: тільки 8, 12, 16, 24, 32px — числа 2, 3, 4, 6, 8 (`p-4`, `gap-2`, `px-6 py-3`).
- Радіуси: `rounded-control` 8px (кнопки, поля), `rounded-card` 14px (картки, діалог, панель).
- Пропорції: `aspect-cover` 4:3 (обкладинка), `aspect-portrait` 4:5 (портрет), `aspect-illustration` 16:9.
- Ширина тексту: `max-w-reading` 448px (абзац першого екрана, діалог).
- `rounded-full` — для круглих індикаторів, стрілок (`ArrowBadge`), іконок соцмереж (`SocialLink`) і капсул навичок (`SkillsFolder`).
- Тільки для сторінок: `max-w-page` 1200px, `py-section` / `gap-section` 128px (нижче `md` — 48px).
- Фокус: `outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent`. Ці 3px і 4px — не відступи компонентів.

## Компоненти

Лежать у `src/components/`, імпорт `@/components/Назва`. Поруч `.stories.tsx` та `.mdx`; у Storybook — `Components/Назва`. `className` вони не приймають. Повний опис параметрів — у `.mdx`.

| Компонент | Призначення й варіанти | Стани |
|---|---|---|
| `Button` | дія або (з `href`) посилання у вигляді кнопки: `variant` `primary` / `secondary`, `size` `md` / `lg`, `compactOnMobile` (менша нижче `md`), `reloadDocument` (посилання з повним завантаженням сторінки) | default, hover, focus, disabled з `disabledReason` (посилання — без disabled) |
| `Navigation` | шапка: PORTFOLIO, Home, About, Projects, Skills, Contact; `activeItem`, `onItemSelect`, `logoHref`, `aria-label`; нижче `lg` (1024px) — меню | default, hover, focus, active; меню відкрите / закрите |
| `WorkCard` | картка-посилання у вигляді вікна браузера: `cover`, `title`, `description`, `href` (обов'язкові), `role`, `year`, `tags`, `reloadDocument`, `onAccent` (на фоні `accent`: контур фокуса `surface`), `compact` (нижча картка на `/work`: від `md` обкладинка 16:9 без обрізання) | default, hover, focus |
| `ProjectFolder` | папка з чотирма категоріями: `open`, `onOpenChange`, `onCategorySelect` | відкрита / закрита, hover, focus, reduced motion |
| `SkillsFolder` | скляна папка з капсулами навичок, які можна перетягувати (matter-js): `open`, `onOpenChange`, `onDraggingChange`, `reducedMotion`; заповнює висоту батька | відкрита / закрита, focus, перетягування, reduced motion (hover на папці — лише курсор) |
| `ToolOrbit` | логотипи інструментів рухаються по скругленому прямокутнику навколо `children`: `paused`, `reducedMotion`; логотипи — `src/assets/tools/` | рух / пауза, hover, focus, reduced motion |
| `SocialLink` | кругле посилання-іконка: `network` `tiktok` / `instagram` / `email` / `linkedin` / `behance`, `href`, `showLabel` (підпис під колом) | default, hover, focus (без disabled) |
| `AnimatedCounter` | число, що один раз рахується від 0, коли з’являється на екрані: `value`, `suffix` | лічить / кінцеве значення, reduced motion (неінтерактивний) |
| `ArrowBadge` | декоративна кругла стрілка: `size` `sm` / `lg`, `tone` `accent` / `accent-hover`, `active` | default, filled (hover / focus батька або `active`) |
| `FolderCard` | папка категорії в Selected work (з `href` — посилання): `title`, `description`, `tone` `accent` / `tint` / `deep` / `soft` | default, hover, focus |
| `FolderTabs` | папка з нумерованими вкладками (tabs): `items` (`label`, `title`, `text`, `image?`), `aria-label`; у кожній вкладці рамка 16:9 під декоративну картинку; від `md` на вкладках лише назви, нижче `md` — лише номери | default, hover, focus, відкрита вкладка (без disabled) |
| `CategoryTab` | вкладка-папка, посилання на категорію, вигляд як у `FolderTabs`: `label`, `shortLabel` (нижче `md`), `href`, `active` | default, hover, focus, active (без disabled) |
| `CategoryFolder` | панель категорій на `/work`: ряд `CategoryTab` і панель `accent-hover` з вмістом: `items`, `activeId`, `aria-label`, `children` | стани `CategoryTab` |
| `GalleryCard` | картка роботи в галереї (кнопка): `cover`, `category`, `description`, `label` | default, hover, focus |
| `ImageGallery` | сітка мініатюр на сторінці кейса, відкриває `ImageLightbox`: `images` (з `wholeImage` і `caption` у кожної), `title`, `description`, `columns` 2 / 3 / 4, `width` `full` / `medium` / `compact`, `ratio` `cover` / `portrait` / `illustration` | default, hover (іконка збільшення), focus (без disabled) |
| `ImageLightbox` | переглядач на все вікно (власний `<dialog>`, не `Dialog`): `open`, `title?`, `images`, `index`, `onIndexChange`, `onClose`; панель з іконками, стрілки ← →, лічильник, Zoom in / out до 100%, режими Fit to width / Fit to window / Actual size / Device size; початковий режим — `viewMode` і `designWidth` зображення (поля Initial viewing mode і Design width в адмінці), а без них (Auto) за розмірами файла | відкритий / закритий, hover, focus, Zoom disabled на межах |
| `ImageWithText` | зображення (відкриває `ImageLightbox`) й форматований текст у дві колонки: `image`, `alt`, `title`, `imagePosition` `left` / `right`, `viewMode`, `designWidth` | default, hover (іконка збільшення), focus (без disabled) |
| `Input` | однорядкове поле з міткою: `label`, `error` та атрибути `<input>` | default, hover, focus, disabled, error |
| `Textarea` | багаторядкове поле з міткою: `label`, `hint`, `error` та атрибути `<textarea>`; `hint` ховається, коли є помилка | default, hover, focus, disabled, error |
| `FormAlert` | повідомлення форми: `tone` `error` / `success`, `title`, `children` | error, success |
| `ContactForm` | форма зв’язку (головна й `/contact`), одна на сторінку: `showReplyNote` (рядок про строк відповіді), `action` (лише для Storybook) | default, надсилання, помилки полів, помилка надсилання, успіх |
| `CtaSection` | запрошення наприкінці сторінки (`/about`, `/work`): градієнтна панель, `h2` з акцентною частиною, абзац і `primary` `Button`-посилання з повним завантаженням: `id`, `title`, `titleAccent`, `description`, `buttonLabel`, `href` | default, hover, focus (без disabled) |
| `CopyEmailButton` | копіює email (`/contact`): `email`; `secondary` `Button`, нижче `md` компактна | default, hover, focus, Copied, помилка копіювання (без disabled) |
| `Dialog` | модальне вікно: `open`, `title`, `children`, `onClose`, `size` `reading` / `wide` (ширина `wide` — у `Dialog.module.css`) | відкритий / закритий; Close — це `Button` |

Секції сторінки лежать у `src/components/sections/`. `SelectedWork` (`id="projects"`) відкриває галерею за хешем `#print`, `#ui-ux`, `#social-media`, `#ai-content`. `SkillsToolkit` (`id="skills"`) — папка навичок і орбіта інструментів. `Contact` (`id="contact"`) — запрошення з ілюстрацією та `ContactForm`; поля перевіряються на сервері (`contact.validation.ts`), лист надсилає Server Action (`contact.actions.ts`) через Resend. `Footer` (`id="footer"`) — логотип, ті самі пункти, що в `Navigation` (`navigationItems`), `SocialLink` і копірайт. Змінні середовища: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (одержувач), необов’язково `CONTACT_FROM_EMAIL` (відправник); локально в `.env.local`, для сайту — у Vercel.

- Прямокутні кнопки — без стрілок (`↗`, `←`, `→`), тільки текст. Єдиний виняток (на моє прохання): Back to projects
  під вмістом кейса, з декоративною `←`; кнопки-іконки панелі `ImageLightbox` (Previous, Next, Zoom, Close). Круглі стрілки — `ArrowBadge`.
- `Button`: для переходу на іншу сторінку — `<Button href="…">` (справжнє посилання). Новий варіант чи розмір — спершу запитай мене.
- Переходи між сторінками: там, де клієнтська навігація з `cacheComponents` спричиняє підтверджену проблему
  клавіатурного фокуса (наступний Tab після переходу потрапляє у футер), використовуй звичайне посилання з повним
  завантаженням: `<a href>` або `<Button href reloadDocument>`. Зараз це More about me, contact page і View all projects на головній,
  Let’s connect на `/about`, Get in touch на `/work`, чотири папки Selected work, картки кейсів і Back to projects. Вкладки категорій на `/work` лишаються `Link`: сторінка та сама, фокус не губиться. Інші посилання без такої перевірки не переводь.
- Власна `<button>` дозволена лише в спеціалізованих компонентах (Menu в `Navigation`, папка й категорії, `FolderCard`, `GalleryCard`, папка й капсули `SkillsFolder`, інструменти `ToolOrbit`, вкладки `FolderTabs`, мініатюри `ImageGallery`, зображення `ImageWithText`, кнопки-іконки `ImageLightbox`); опиши це в `.mdx`.
- `Navigation`: один на сторінку; пункти — посилання, змінюються тільки в компоненті; роль `menu` не використовуй; Escape закриває меню.
- `WorkCard`: під заголовком `h2` (на `/work` він прихований), без кнопок і посилань усередині; роботу без сторінки не показуй. Обкладинка декоративна (`alt=""`); `work-cover-example.jpg` — лише приклад.
- `ProjectFolder`: один раз на головній. Анімація одноразова, коротша за 5 с; повторювану без паузи не роби. Геометрія в `.module.css` — не токени.

## Правила

- Англійські тексти інтерфейсу на всіх сторінках, нинішніх і майбутніх, — тільки в Sentence case: заголовки `h1`–`h3`,
  назви секцій і карток, кнопки, пункти навігації, вкладки, мітки. З великої — лише перше слово фрази; власні назви,
  офіційні назви, бренди й абревіатури пишуться за правилами англійської (Yuliya, Erfurt, AI, UI/UX). Регістр задається
  в самому тексті: CSS `text-transform: capitalize` і клас `capitalize` не використовуй. Зміст і формулювання затверджених
  текстів не змінюй. Головна сторінка, навігація й футер ще не переведені: їх змінюй лише на моє прохання.
- SEO: кожна сторінка сайту задає `title` і Open Graph через `pageMetadata` (`src/lib/seo.ts`), бо Next.js не
  зливає `openGraph` з layout. Спільна картинка для шерингу — `public/og-default.jpg` (1200×630, тимчасова).
- Шапка і футер — тільки в `src/app/(site)/SiteShell.tsx` (його використовують layout сайту й 404), сторінки їх не дублюють.
- Кольори, розміри тексту, радіуси й пропорції — тільки з токенів.
- Класів, яких немає в `@theme` (`text-white`, `bg-black`, `text-lg`, `rounded-xl` тощо), не використовуй.
- Відступи в компонентах — тільки 2, 3, 4, 6, 8. `max-w-page` і `section` — тільки на сторінках.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Нових кольорів не додавай. Відтінки для ілюстрації — `color-mix()` з токенів. `danger` — тільки для помилок.
- Значення з макета, що трапляється раз, зводь до найближчого токена; новий токен — лише для повторюваної ролі й після погодження.
- Готові компоненти використовуй замість нових.
- Кожен інтерактивний елемент має default, hover, focus, disabled; поле форми — ще й помилку. Винятки без disabled у наявному коді: пункти й Menu в `Navigation`, `WorkCard`, `CategoryTab`, `ProjectFolder`, `FolderCard`, `GalleryCard`, `SkillsFolder`, `ToolOrbit`, `FolderTabs`, `CopyEmailButton`, `ImageGallery`, `ImageWithText`, а також звичайні навігаційні посилання (зокрема `Button` з `href`).
- Переходи станів — лише `motion-safe:transition-feedback` (200 мс, `globals.css`), не `transition-colors` / `transition-all`: рамка фокуса має з’являтися одразу. Кожен натискний елемент має `active:` (колір або зсув 1px `translate-y-px`), бо на телефоні hover не працює. Підкреслення під час наведення — `underline decoration-transparent hover:decoration-current`. Без масштабування, підстрибування та свічення. Папки й орбіту інструментів не чіпай.
- Відключена кнопка — через `aria-disabled` (не `disabled`) з поясненням: `<Button disabled disabledReason="…">`.
- Картинки кейсів із Keystatic лежать у `public/images/work/`. Решта картинок — у `src/assets/` та імпортуються в код (не з `public/`). Формат відповідає розширенню.
- Після зміни компонента онови його `.stories.tsx` (Controls) і `.mdx`; після зміни токенів — `src/foundations/Tokens.mdx` і цей файл.

## Посилання

- План сайту: [docs/site-plan.html](docs/site-plan.html)
- Опис головної сторінки (секції, id, адаптивність): [docs/homepage.md](docs/homepage.md)
- Опис сторінки About `/about`: [docs/about.md](docs/about.md)
- Опис сторінки Contact `/contact`: [docs/contact.md](docs/contact.md)
- Опис сторінок Projects `/work`: [docs/work.md](docs/work.md)
- Спільне для всіх сторінок (шапка, футер, обгортка): [docs/layout.md](docs/layout.md)
- Макет першого екрана (джерело токенів, не Figma): [docs/hero-mockup.html](docs/hero-mockup.html)
- Storybook: http://localhost:6006 після `npm run storybook` (опублікованої адреси в репозиторії немає).
