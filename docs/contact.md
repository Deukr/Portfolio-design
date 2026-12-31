# Сторінка Contact

Погоджений опис окремої сторінки Contact. Реалізована в `src/app/(site)/contact/page.tsx`.
Тексти сайту наведено англійською, дослівно з коду.

## Адреса й обгортка

- Адреса: `/contact`.
- Шапка й футер спільні, з `src/app/(site)/SiteShell.tsx` (див. [layout.md](layout.md)).
- Основний вміст — `<main id="content" tabIndex={-1}>`.
- Пункт Contact у шапці й футері веде на `/contact`; на цій сторінці пункт у шапці підсвічений. Також на `/contact` ведуть кнопка Let’s connect
  у секції `about-cta` сторінки `/about` і посилання contact page під формою в секції `contact` головної.
  Обидва — звичайні посилання з повним завантаженням сторінки.
- Окремих метаданих не погоджено: назва вкладки з `(site)/layout.tsx`.
- Резюме на сторінці немає. Instagram і TikTok лишаються у футері.

## Структура

Одна градієнтна панель без ілюстрації. Сітка така сама, як у секції Contact на головній: від `md` дві колонки,
зліва вступ і канали, справа тільки форма.

| № | Секція | id | Заголовок | Колонка | Компоненти |
|---|---|---|---|---|---|
| 1 | Contact intro | `contact-intro` | `h1` Contact | ліва | — |
| 2 | Contact channels | `contact-channels` | `h2` Get in touch | ліва | `SocialLink` (`showLabel`), `CopyEmailButton` |
| 3 | Contact form | `contact-form` | `h2` Send me a message (прихований, лише для скринрідера) | права | `ContactForm` |

Канали — три круглі посилання з підписами Email, LinkedIn, Behance (дизайн, наданий власницею сайту); під ними компактний рядок: адреса текстом (посилання `mailto`) і кнопка Copy email.
Якщо в колонці тісно, кнопка переноситься під адресу. Окремої картки для email немає.
Обидві колонки відцентровані: не ширше `max-w-reading`, по центру своєї колонки й по висоті.
Рядок про строк відповіді під формою тут прихований (`showReplyNote={false}`): він є у вступі.

## Заголовки

Як на сторінці About: `h1` — `text-stat font-black`, від `md` `text-display`; `h2` — `text-heading`, від `md`
`text-stat`; `h3` на сторінці немає. Увесь `h1` і останнє слово кожного `h2` — `accent`.

## Тексти

- Абзац 1: I’d love to hear from you. Whether you have a project in mind, a career opportunity or an idea for collaboration, feel free to get in touch.
- Абзац 2: I usually respond within 1–2 business days.
- Get in touch: Feel free to reach out or connect with me on social media.
- Email: коло й адреса minide028@gmail.com ведуть на `mailto:minide028@gmail.com`; кнопка Copy email → Copied (2 с).
- Помилка копіювання: Couldn’t copy. Select the address instead.
- LinkedIn: https://www.linkedin.com/in/yuliya-cherepanova
- Behance: https://www.behance.net/cherepanov40ce

Тексти форми ті самі, що на головній (див. [homepage.md](homepage.md)). Email Address і Send Message лишені
в Title Case на прохання власниці сайту не змінювати форму.

## Форма (`contact-form`)

Спільний компонент `ContactForm`, той самий, що в секції `contact` на головній. Id секцій (`contact`,
`contact-form`) задають сторінки, а не компонент.

| Елемент | Текст |
|---|---|
| Поле імені | Name / Your name |
| Поле пошти | Email Address / Your email address |
| Поле повідомлення | Tell me about your project / Share your ideas and project details... |
| Підказка | Up to 1000 characters |
| Кнопка | Send Message; під час надсилання Sending... |
| Порожнє ім’я | Please enter your name. |
| Порожня пошта | Please enter your email address. |
| Неправильна пошта | Please enter a valid email address. |
| Порожнє повідомлення | Please tell me about your project. |
| Понад 1000 символів | Your message must be 1000 characters or fewer. |
| Успіх | Thank you! Your message has been sent. I’ll get back to you soon. |
| Помилка надсилання | Something went wrong. Please try again or contact me by email. |

Поля перевіряє сервер (`contact.validation.ts`), лист надсилає Server Action (`contact.actions.ts`) через Resend.
Приховане поле-пастка захищає від ботів.

## Адаптивність

Контрольні ширини: 375, 768, 1024, 1440 px. Точки перелому: `md` = 768 px, `lg` = 1024 px.

| Секція | 375 | 768 | 1024 і 1440 |
|---|---|---|---|
| `contact-intro` | `h1` `text-stat` (36px), абзаци на всю ширину | ліва колонка, `h1` `text-display` | ліва колонка, абзаци не ширші за `max-w-reading` |
| `contact-channels` | `h2` `text-heading`; три круги в ряд; адреса й кнопка в ряд, за браку місця кнопка під адресою; кнопка компактна | `h2` `text-stat`; кнопка звичайна `md` | як на 768 |
| `contact-form` | під каналами, `p-4` | права колонка, `p-6` | права колонка, `p-8`, не ширша за `max-w-reading` |

Від `md` обидві колонки вирівняні по центру по висоті, проміжок між ними `gap-6`, від `lg` `gap-8`. Нижче `md` —
одна колонка в порядку: вступ, канали, форма. Горизонтальної прокрутки не повинно бути на жодній ширині.
