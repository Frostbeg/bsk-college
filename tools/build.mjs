import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const NAV = [
  { key: "about", label: "Колледж", href: "about.html", home: "#about" },
  { key: "specialties", label: "Специальности", href: "specialties.html", home: "#programs" },
  { key: "applicants", label: "Абитуриентам", href: "applicants.html", home: "#admission" },
  { key: "students", label: "Студентам", href: "students.html", home: "#students" },
  { key: "life", label: "Жизнь", href: "students.html#life", home: "#life" },
  { key: "news", label: "Новости", href: "news.html", home: "#news" },
  { key: "contacts", label: "Контакты", href: "contacts.html", home: "#contacts" },
];

const PHONE = "8 (35342) 5-75-37";
const PHONE_HREF = "tel:+73534257537";
const EMAIL = "gapoubsk@yandex.ru";
const ADDRESS = "461040, г. Бузулук, 1 микрорайон, д. 28";

function topbar() {
  return `
<div class="topbar">
  <div class="container topbar__inner">
    <div class="topbar__contacts">
      <a href="${PHONE_HREF}"><span class="material-symbols-outlined">call</span>${PHONE}</a>
      <a href="mailto:${EMAIL}"><span class="material-symbols-outlined">mail</span>${EMAIL}</a>
      <span class="topbar__address"><span class="material-symbols-outlined">location_on</span>Бузулук, 1 микрорайон, 28</span>
    </div>
    <div class="topbar__actions">
      <a href="https://do.bsk-bz.ru/" target="_blank" rel="noopener">СДО Moodle <span class="material-symbols-outlined">north_east</span></a>
      <button class="a11y-btn" id="a11yBtn" type="button" aria-pressed="false">
        <span class="material-symbols-outlined">visibility</span>
        <span>Версия для слабовидящих</span>
      </button>
    </div>
  </div>
</div>`;
}

function brand(href = "index.html") {
  return `
    <a class="brand" href="${href}" aria-label="БСК — Бузулукский строительный колледж, на главную">
      <svg class="brand__cube" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e9e2d6"/>
          </linearGradient>
          <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ff7a45"/><stop offset="1" stop-color="#e8491d"/>
          </linearGradient>
          <linearGradient id="cubeRight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#4d6cff"/><stop offset="1" stop-color="#1b3fa0"/>
          </linearGradient>
        </defs>
        <path d="M32 4 58 18 32 32 6 18Z" fill="url(#cubeTop)" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
        <path d="M6 18 32 32v28L6 46Z" fill="url(#cubeLeft)" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
        <path d="M58 18 32 32v28l26-14Z" fill="url(#cubeRight)" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
        <path d="M20 43V27l7 4v16M37 49V33l7 4v12" fill="none" stroke="#121316" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
      <span class="brand__text">
        <span class="brand__name">БСК</span>
        <span class="brand__desc">Бузулукский<br>строительный колледж</span>
      </span>
    </a>`;
}

function header(active = "") {
  const links = NAV.map(
    (n) => `      <a href="${n.href}" class="nav__link${active === n.key ? " is-active" : ""}">${n.label}</a>`
  ).join("\n");

  const mobileLinks = NAV.map(
    (n, i) => `    <a href="${n.href}"><span>${String(i + 1).padStart(2, "0")}</span>${n.label}</a>`
  ).join("\n");

  return `
<header class="header" id="header">
  <div class="container header__inner">
${brand()}
    <nav class="nav" aria-label="Основная навигация">
${links}
    </nav>
    <div class="header__cta">
      <a class="btn btn--primary btn--sm" href="applicants.html">
        <span class="btn__dot" aria-hidden="true"></span>
        Приём 2026
      </a>
      <button class="burger" id="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileMenu">
        <span></span><span></span>
      </button>
    </div>
  </div>
  <div class="progress" id="progress" aria-hidden="true"></div>
</header>

<div class="mobile-menu" id="mobileMenu" aria-hidden="true">
  <nav class="mobile-menu__nav" aria-label="Мобильная навигация">
${mobileLinks}
  </nav>
  <div class="mobile-menu__foot">
    <a class="btn btn--primary btn--block" href="applicants.html">Подать документы</a>
    <div class="mobile-menu__contacts">
      <a href="${PHONE_HREF}">${PHONE}</a>
      <a href="mailto:${EMAIL}">${EMAIL}</a>
      <span>Бузулук, 1 микрорайон, 28</span>
    </div>
  </div>
</div>`;
}

function footer() {
  return `
<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="brand brand--footer" href="index.html">
          <svg class="brand__cube" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M32 4 58 18 32 32 6 18Z" fill="#f5f1e8" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
            <path d="M6 18 32 32v28L6 46Z" fill="#ff5a1f" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
            <path d="M58 18 32 32v28l26-14Z" fill="#3b5bdb" stroke="#121316" stroke-width="2" stroke-linejoin="round"/>
          </svg>
          <span class="brand__text">
            <span class="brand__name">БСК</span>
            <span class="brand__desc">Бузулукский<br>строительный колледж</span>
          </span>
        </a>
        <p>Государственное автономное профессиональное образовательное учреждение Оренбургской области.</p>
      </div>
      <nav class="footer__nav" aria-label="Разделы">
        <h2 class="footer__heading">Разделы</h2>
        <a href="about.html">О колледже</a>
        <a href="specialties.html">Специальности</a>
        <a href="applicants.html">Абитуриентам</a>
        <a href="students.html">Студентам</a>
        <a href="news.html">Новости</a>
      </nav>
      <nav class="footer__nav" aria-label="Полезное">
        <h2 class="footer__heading">Полезное</h2>
        <a href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/" target="_blank" rel="noopener">Сведения об организации</a>
        <a href="https://bsk-bz.ru/%d0%b0%d0%b2%d1%82%d0%be%d1%88%d0%ba%d0%be%d0%bb%d0%b0/" target="_blank" rel="noopener">Автошкола</a>
        <a href="https://bsk-bz.ru/%d0%b1%d0%b8%d0%b1%d0%bb%d0%b8%d0%be%d1%82%d0%b5%d0%ba%d0%b0/" target="_blank" rel="noopener">Библиотека</a>
        <a href="https://bsk-bz.ru/%d0%b2%d0%be%d1%81%d0%bf%d0%b8%d1%82%d0%b0%d1%82%d0%b5%d0%bb%d1%8c%d0%bd%d1%8b%d0%b9-%d0%be%d1%82%d0%b4%d0%b5%d0%bb/" target="_blank" rel="noopener">Воспитательный отдел</a>
        <a href="https://bsk-bz.ru/%d1%86%d0%b5%d0%bd%d1%82%d1%80-%d0%ba%d0%b0%d1%80%d1%8c%d0%b5%d1%80%d1%8b/" target="_blank" rel="noopener">Центр карьеры</a>
      </nav>
      <div class="footer__contacts">
        <h2 class="footer__heading">Контакты</h2>
        <a href="${PHONE_HREF}">${PHONE}</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <p>${ADDRESS}</p>
        <div class="footer__social">
          <a href="https://vk.com/" target="_blank" rel="noopener" aria-label="VK — ВКонтакте">VK</a>
          <a href="https://t.me/" target="_blank" rel="noopener" aria-label="TG — Telegram">TG</a>
        </div>
      </div>
    </div>

    <div class="footer__wordmark" aria-hidden="true">БСК<span>1952</span></div>

    <div class="footer__bottom">
      <p>© <span data-year>2026</span> ГАПОУ «Бузулукский строительный колледж»</p>
      <p class="footer__disclaimer">Демонстрационный концепт редизайна. Не является официальным сайтом.</p>
      <div class="footer__bottom-links">
        <a href="#top">Наверх <span class="material-symbols-outlined">arrow_upward</span></a>
      </div>
    </div>
  </div>
</footer>

<div class="snackbar" id="snackbar" role="status" aria-live="polite"></div>`;
}

function document({ title, description, body, active, image = "assets/img/welding-2.jpg" }) {
  return `<!DOCTYPE html>
<html lang="ru" class="no-js">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#121316">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Unbounded:wght@400;500;600;700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,300..500,0..1,-50..200&display=swap" rel="stylesheet">
  <link rel="icon" href="assets/img/logo.png">
  <script>document.documentElement.classList.remove('no-js');</script>
  <script>
    /* Apple Liquid Glass: включаем только на iPhone / iPad / Mac */
    (function () {
      var d = document.documentElement;
      var ua = navigator.userAgent || "";
      var platform = navigator.platform || "";
      var apple = /iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua) ||
        (platform === "MacIntel" && navigator.maxTouchPoints > 1);
      var supports = window.CSS && CSS.supports &&
        (CSS.supports("backdrop-filter", "blur(1px)") ||
         CSS.supports("-webkit-backdrop-filter", "blur(1px)"));
      if (apple && supports) d.classList.add("glass");
    })();
  </script>
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/liquid-glass.css">
</head>
<body id="top">
<a class="skip-link" href="#main">Перейти к содержимому</a>
${topbar()}
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="js/app.js"></script>
</body>
</html>
`;
}

function crumbs(current, parentLabel = "", parentHref = "") {
  return `<nav class="crumbs" aria-label="Хлебные крошки">
    <a href="index.html">Главная</a>
    <span aria-hidden="true">/</span>
    ${parentLabel ? `<a href="${parentHref}">${parentLabel}</a><span aria-hidden="true">/</span>` : ""}
    <span aria-current="page">${current}</span>
  </nav>`;
}

function pagenav(active) {
  const items = [
    ["about", "О колледже", "about.html"],
    ["history", "История", "about.html#history"],
    ["specialties", "Специальности", "specialties.html"],
    ["applicants", "Абитуриентам", "applicants.html"],
    ["students", "Студентам", "students.html"],
    ["news", "Новости", "news.html"],
    ["contacts", "Контакты", "contacts.html"],
  ];
  return `<div class="pagenav"><div class="container pagenav__inner">${items
    .map(([k, label, href]) => `<a href="${href}"${k === active ? ' class="is-active"' : ""}>${label}</a>`)
    .join("")}</div></div>`;
}

const pages = {};

/* ============================================================
   ABOUT
   ============================================================ */
pages["about.html"] = document({
  title: "О колледже — Бузулукский строительный колледж",
  description:
    "История, руководство и структура ГАПОУ «Бузулукский строительный колледж»: с 1952 года готовим специалистов для строительства, нефтегаза, транспорта и права.",
  active: "about",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("О колледже")}
      <h1>Колледж,<br>который строит<br><em>город</em></h1>
      <p class="page-hero__lead">С 1952 года Бузулукский строительный колледж готовит рабочих и специалистов среднего звена. Здесь учат профессии не по презентациям, а руками — в мастерских и на производстве.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge">Карточка колледжа</span>
      <h2>ГАПОУ «БСК»</h2>
      <ul class="page-hero__list">
        <li>Основан <strong>1952</strong></li>
        <li>Статус колледжа <strong>с 1991</strong></li>
        <li>Учредитель <strong>Минобр Оренбургской области</strong></li>
        <li>Студентов <strong>1790</strong></li>
        <li>Преподавателей <strong>97</strong></li>
      </ul>
    </aside>
  </div>
</section>
${pagenav("about")}

<section class="section section--paper">
  <div class="container layout">
    <aside class="side">
      <p class="side__title">На этой странице</p>
      <nav class="side__nav" aria-label="Разделы страницы">
        <a href="#history">История <span class="material-symbols-outlined">south</span></a>
        <a href="#today">Колледж сегодня <span class="material-symbols-outlined">south</span></a>
        <a href="#director">Директор <span class="material-symbols-outlined">south</span></a>
        <a href="#structure">Структура <span class="material-symbols-outlined">south</span></a>
        <a href="#documents">Документы <span class="material-symbols-outlined">south</span></a>
      </nav>
      <div class="side__note">
        <strong>Приёмная комиссия</strong>
        <p>${PHONE}<br>${ADDRESS}</p>
        <a href="contacts.html">Все контакты <span class="material-symbols-outlined">arrow_forward</span></a>
      </div>
    </aside>

    <div class="prose" id="history">
      <p class="lead-para">Бузулукский строительный техникум открылся в 1952 году. В 1965-м он переехал в Бузулук, а в 1969-м получил здание в 1 микрорайоне, где колледж работает до сих пор.</p>
      <p>За семь десятилетий учреждение прошло путь от техникума до колледжа и стало одной из крупнейших образовательных организаций западного Оренбуржья. В 1991 году техникум получил статус колледжа, а в 2016-м стал стартовой площадкой регионального чемпионата рабочих профессий.</p>
      <p>Сегодня колледж готовит кадры для строительства, нефтегазовой отрасли, транспорта, правоохранительной системы и сервиса — от квалифицированных рабочих до специалистов среднего звена.</p>

      <div class="timeline">
        <div class="timeline__item"><span class="timeline__year">1952</span><p>Открыт Бузулукский строительный техникум.</p></div>
        <div class="timeline__item"><span class="timeline__year">1965</span><p>Учебное заведение переезжает в Бузулук.</p></div>
        <div class="timeline__item"><span class="timeline__year">1969</span><p>Колледж получает здание в 1 микрорайоне — здесь он работает и сегодня.</p></div>
        <div class="timeline__item"><span class="timeline__year">1991</span><p>Техникум получает статус колледжа.</p></div>
        <div class="timeline__item"><span class="timeline__year">2016</span><p>Колледж становится стартовой площадкой регионального чемпионата рабочих профессий.</p></div>
        <div class="timeline__item"><span class="timeline__year">Сегодня</span><p>Развиваются направления «Профессионалитет» и ТОП-50, открываются новые мастерские.</p></div>
      </div>

      <h2 id="today">Колледж сегодня</h2>
      <p>Два уровня подготовки — квалифицированные рабочие и специалисты среднего звена. Очное и заочное отделения, программы дополнительного образования, учебный центр и автошкола.</p>

      <ul class="facts">
        <li><strong>1790</strong><span>студентов очного отделения</span></li>
        <li><strong>143</strong><span>студента заочного отделения</span></li>
        <li><strong>97</strong><span>преподавателей, 84 — высшей и первой категории</span></li>
        <li><strong>11</strong><span>программ подготовки</span></li>
      </ul>

      <figure style="margin:32px 0 8px">
        <img src="assets/img/outdoor-group.jpg" alt="Студенты и преподаватели колледжа" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover">
        <figcaption style="margin-top:10px;font-size:.75rem;color:var(--muted)">Студенты и педагоги колледжа на городском мероприятии.</figcaption>
      </figure>

      <h2 id="director">Директор</h2>
      <div class="director">
        <img src="assets/img/director.jpg" alt="Николай Иванович Горько, директор колледжа" loading="lazy">
        <div>
          <p style="margin:0"><strong style="font-family:var(--font-display);font-size:1.125rem;font-weight:500">Николай Иванович Горько</strong><br><span style="font-size:.8125rem;color:var(--muted)">директор колледжа</span></p>
          <blockquote style="margin-top:16px">«Наша задача — выпустить не просто студента с дипломом, а специалиста, которого ждут на производстве».</blockquote>
        </div>
      </div>

      <h2 id="structure">Структура</h2>
      <p>Учебная, воспитательная и методическая работа, библиотека, автошкола и центр карьеры — всё внутри одного учреждения.</p>
      <div class="cards3" style="margin:24px 0">
        <div class="card"><span class="card__icon material-symbols-outlined">school</span><h3>Учебная часть</h3><p>Очное и заочное отделения, расписание, практика.</p></div>
        <div class="card"><span class="card__icon material-symbols-outlined">groups</span><h3>Воспитательный отдел</h3><p>Мероприятия, волонтёрство, студенческое самоуправление.</p></div>
        <div class="card"><span class="card__icon material-symbols-outlined">menu_book</span><h3>Библиотека</h3><p>Учебная литература, периодика и электронные ресурсы.</p></div>
        <div class="card"><span class="card__icon material-symbols-outlined">directions_car</span><h3>Автошкола</h3><p>Обучение вождению и дополнительным программам.</p></div>
        <div class="card"><span class="card__icon material-symbols-outlined">work</span><h3>Центр карьеры</h3><p>Вакансии, стажировки и взаимодействие с предприятиями.</p></div>
        <div class="card"><span class="card__icon material-symbols-outlined">science</span><h3>Методический отдел</h3><p>Повышение квалификации педагогов и методики обучения.</p></div>
      </div>

      <h2 id="documents">Документы и сведения</h2>
      <p>Официальные документы, лицензии, отчёты и локальные акты публикуются в разделе «Сведения об образовательной организации» на действующем сайте колледжа.</p>
      <div class="doc-list" style="margin-top:20px">
        <a href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/%d0%be%d1%81%d0%bd%d0%be%d0%b2%d0%bd%d1%8b%d0%b5-%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f/" target="_blank" rel="noopener"><span class="material-symbols-outlined">description</span><span>Основные сведения</span><span class="material-symbols-outlined">arrow_outward</span></a>
        <a href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/%d1%80%d1%83%d0%ba%d0%be%d0%b2%d0%be%d0%b4%d1%81%d1%82%d0%b2%d0%be-%d0%bf%d0%b5%d0%b4%d0%b0%d0%b3%d0%be%d0%b3%d0%b8%d1%87%d0%b5%d1%81%d0%ba%d0%b8%d0%b9-%d1%81%d0%be%d1%81%d1%82%d0%b0%d0%b2/" target="_blank" rel="noopener"><span class="material-symbols-outlined">badge</span><span>Руководство и педагогический состав</span><span class="material-symbols-outlined">arrow_outward</span></a>
        <a href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/%d0%b4%d0%be%d0%ba%d1%83%d0%bc%d0%b5%d0%bd%d1%82%d1%8b/" target="_blank" rel="noopener"><span class="material-symbols-outlined">folder_open</span><span>Документы</span><span class="material-symbols-outlined">arrow_outward</span></a>
        <a href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/%d0%be%d0%b1%d1%80%d0%b0%d0%b7%d0%be%d0%b2%d0%b0%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener"><span class="material-symbols-outlined">school</span><span>Образование</span><span class="material-symbols-outlined">arrow_outward</span></a>
      </div>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-band__inner">
    <div>
      <h2>Приходите знакомиться</h2>
      <p>Экскурсии по мастерским, встречи с преподавателями и ответы на вопросы о поступлении — в приёмной комиссии и на дне открытых дверей.</p>
    </div>
    <a class="btn btn--ink btn--lg" href="applicants.html">Абитуриентам <span class="material-symbols-outlined">arrow_forward</span></a>
  </div>
</section>`,
});

/* ============================================================
   SPECIALTIES
   ============================================================ */
const specialist = [
  ["08.02.01", "Строительство и эксплуатация зданий и сооружений", "Проектирование, возведение и обслуживание зданий, стройматериалы и технологии."],
  ["08.02.08", "Монтаж и эксплуатация оборудования и систем газоснабжения", "Газовое оборудование, сети, монтаж и безопасная эксплуатация."],
  ["21.02.01", "Разработка и эксплуатация нефтяных и газовых месторождений", "Бурение, добыча, оборудование скважин и промысловые технологии."],
  ["21.02.06", "Информационные системы обеспечения градостроительной деятельности", "Цифровые данные, кадастр и информационные системы в строительстве."],
  ["40.02.02", "Правоохранительная деятельность", "Правовая подготовка, работа с документами и основы службы в органах."],
];
const workers = [
  ["23.01.03", "Автомеханик", "Устройство автомобиля, ремонт, диагностика и техническое обслуживание."],
  ["23.01.09", "Машинист локомотива", "Железнодорожный транспорт, устройство локомотива и управление."],
  ["43.01.09", "Повар, кондитер", "Технология приготовления блюд, выпечка и кондитерское дело."],
  ["08.01.31", "Электромонтажник электрических сетей и электрооборудования", "Монтаж, подключение и обслуживание электрооборудования."],
  ["21.01.01", "Оператор нефтяных и газовых скважин", "Добыча, контроль режимов работы и обслуживание скважин."],
  ["21.01.03", "Бурильщик эксплуатационных и разведочных скважин", "Бурение, промывка, крепление и обустройство скважин."],
];

function pcard([code, name, text], note) {
  return `<a class="pcard" href="https://bsk-bz.ru/%d0%b0%d0%b1%d0%b8%d1%82%d1%83%d1%80%d0%b8%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/" target="_blank" rel="noopener">
    <div class="pcard__top"><span class="pcard__code">${code}</span><span class="badge">${note}</span></div>
    <h3>${name}</h3>
    <p>${text}</p>
    <div class="pcard__foot"><span>Подробнее на bsk-bz.ru</span><span class="material-symbols-outlined">arrow_outward</span></div>
  </a>`;
}

pages["specialties.html"] = document({
  title: "Специальности и профессии — Бузулукский строительный колледж",
  description:
    "11 программ подготовки в БСК: строительство, газоснабжение, нефть и газ, право, информационные системы, транспорт, кулинария и электрооборудование.",
  active: "specialties",
  image: "assets/img/workshop-1.jpg",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("Специальности")}
      <h1>Выбери<br>своё <em>направление</em></h1>
      <p class="page-hero__lead">11 программ: пять специальностей среднего звена и шесть рабочих профессий. Строительство, нефть и газ, право, транспорт и сервис — с практикой с первого курса.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge">Приём 2026–2027</span>
      <h2>Два уровня подготовки</h2>
      <ul class="page-hero__list">
        <li>Специалисты среднего звена <strong>5</strong></li>
        <li>Квалифицированные рабочие <strong>6</strong></li>
        <li>Форма обучения <strong>очная, заочная</strong></li>
        <li>Практика <strong>с 1 курса</strong></li>
      </ul>
    </aside>
  </div>
</section>
${pagenav("specialties")}

<section class="section section--paper">
  <div class="container">
    <div class="program-group">
      <div class="program-group__head"><h2>Специалисты среднего звена</h2><span>5 программ</span></div>
      <div class="programs-grid">
        ${specialist.map((p) => pcard(p, "СПО")).join("\n")}
      </div>
    </div>

    <div class="program-group">
      <div class="program-group__head"><h2>Рабочие профессии</h2><span>программы подготовки квалифицированных рабочих</span></div>
      <div class="programs-grid">
        ${workers.map((p) => pcard(p, "Рабочий")).join("\n")}
      </div>
    </div>

    <div class="card card--ink" style="flex-direction:row;align-items:center;justify-content:space-between;gap:32px;padding:clamp(24px,4vw,40px);flex-wrap:wrap">
      <div style="max-width:60ch">
        <span class="badge" style="border-color:rgba(244,240,232,.35);color:var(--paper)">Профессионалитет</span>
        <h3 style="font-size:clamp(1.25rem,2.2vw,1.75rem);margin-top:12px">Короткий путь до профессии — вместе с предприятиями</h3>
        <p style="margin-top:10px">Колледж развивает программы федерального проекта «Профессионалитет»: обучение под задачи реальных работодателей и практика на производстве.</p>
      </div>
      <a class="btn btn--primary btn--lg" href="https://bsk-bz.ru/%d0%be%d0%bf-%d0%ba%d0%bb%d0%b0%d1%81%d1%82%d0%b5%d1%80/" target="_blank" rel="noopener">О кластере <span class="material-symbols-outlined">arrow_outward</span></a>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    <div class="section-head reveal" style="margin-bottom:36px">
      <p class="eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>Как выбрать</p>
      <h2 class="section-title">Не знаете,<br>с чего начать?</h2>
    </div>
    <div class="cards3">
      <a class="card" href="applicants.html"><span class="card__icon material-symbols-outlined">explore</span><h3>Посмотрите программы</h3><p>Сравните направления по интересам: техника, стройка, нефть, право или сервис.</p><span class="card__link">Абитуриентам <span class="material-symbols-outlined">arrow_forward</span></span></a>
      <a class="card" href="contacts.html"><span class="card__icon material-symbols-outlined">call</span><h3>Задайте вопрос</h3><p>Приёмная комиссия подскажет, какие документы нужны и какие есть условия.</p><span class="card__link">Контакты <span class="material-symbols-outlined">arrow_forward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d0%b0%d0%b1%d0%b8%d1%82%d1%83%d1%80%d0%b8%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%b4%d0%b5%d0%bd%d1%8c-%d0%be%d1%82%d0%ba%d1%80%d1%8b%d1%82%d1%8b%d1%85-%d0%b4%d0%b2%d0%b5%d1%80%d0%b5%d0%b9/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">event</span><h3>Приходите на день открытых дверей</h3><p>Мастерские, преподаватели и атмосфера колледжа — без презентаций и обещаний.</p><span class="card__link">Даты <span class="material-symbols-outlined">arrow_forward</span></span></a>
    </div>
  </div>
</section>`,
});

/* ============================================================
   APPLICANTS
   ============================================================ */
pages["applicants.html"] = document({
  title: "Абитуриентам 2026 — Бузулукский строительный колледж",
  description:
    "Приём в БСК: специальности, документы, четыре шага до профессии, приёмная комиссия и день открытых дверей. Бузулук, 1 микрорайон, 28.",
  active: "applicants",
  image: "assets/img/open-doors.jpg",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("Абитуриентам")}
      <h1>Четыре шага<br>до <em>профессии</em></h1>
      <p class="page-hero__lead">Приём на 2026–2027 учебный год. Выберите направление, соберите документы и подайте заявление в приёмную комиссию — дальше начнётся практика.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge badge--orange">Приёмная комиссия</span>
      <h2>${PHONE}</h2>
      <p>${ADDRESS}</p>
      <ul class="page-hero__list">
        <li>Пн–Пт <strong>8:00–17:00</strong></li>
        <li>Сб <strong>9:00–14:00</strong></li>
        <li>Вс <strong>выходной</strong></li>
        <li>E-mail <strong>${EMAIL}</strong></li>
      </ul>
    </aside>
  </div>
</section>
${pagenav("applicants")}

<section class="section section--paper">
  <div class="container layout">
    <aside class="side">
      <p class="side__title">Приём 2026</p>
      <nav class="side__nav" aria-label="Разделы страницы">
        <a href="#steps">Четыре шага <span class="material-symbols-outlined">south</span></a>
        <a href="#documents">Документы <span class="material-symbols-outlined">south</span></a>
        <a href="#process">Как проходит приём <span class="material-symbols-outlined">south</span></a>
        <a href="#openday">День открытых дверей <span class="material-symbols-outlined">south</span></a>
        <a href="#faq">Вопросы и ответы <span class="material-symbols-outlined">south</span></a>
      </nav>
      <div class="side__note">
        <strong>Нужна консультация?</strong>
        <p>Позвоните в приёмную комиссию или напишите на почту — подскажем по вашей ситуации.</p>
        <a href="contacts.html">Написать <span class="material-symbols-outlined">arrow_forward</span></a>
      </div>
    </aside>

    <div class="prose">
      <h2 id="steps" style="margin-top:0">Четыре шага</h2>
      <ol>
        <li><strong>Выберите направление.</strong> Посмотрите <a href="specialties.html">11 программ</a> и определитесь с профессией. Если сомневаетесь — приходите на день открытых дверей или звоните в приёмную комиссию.</li>
        <li><strong>Соберите документы.</strong> Паспорт, аттестат, фотографии, медицинская справка, СНИЛС и полис — полный список ниже.</li>
        <li><strong>Подайте заявление.</strong> В приёмную комиссию по адресу: ${ADDRESS}. Телефон: ${PHONE}.</li>
        <li><strong>Дождитесь зачисления.</strong> Следите за списками и сроками на сайте колледжа. После зачисления вас пригласят на учёбу.</li>
      </ol>

      <h2 id="documents">Документы</h2>
      <p>Стандартный пакет для поступления. Точный перечень и требования уточняйте в приёмной комиссии — он может зависеть от выбранной программы и основания поступления.</p>
      <div class="doc-list" style="margin-top:20px">
        <div><span class="material-symbols-outlined">description</span><span>Заявление о приёме (заполняется в комиссии)</span></div>
        <div><span class="material-symbols-outlined">badge</span><span>Паспорт или иной документ, удостоверяющий личность</span></div>
        <div><span class="material-symbols-outlined">school</span><span>Аттестат об основном или среднем общем образовании</span></div>
        <div><span class="material-symbols-outlined">photo_camera</span><span>4 фотографии 3×4</span></div>
        <div><span class="material-symbols-outlined">medical_services</span><span>Медицинская справка 086/у</span></div>
        <div><span class="material-symbols-outlined">fingerprint</span><span>СНИЛС и полис обязательного медицинского страхования</span></div>
        <div><span class="material-symbols-outlined">verified_user</span><span>Документы, подтверждающие льготы, — при наличии</span></div>
      </div>
      <p style="margin-top:18px;font-size:.8125rem;color:var(--muted)"><span class="material-symbols-outlined" style="font-size:1rem;vertical-align:-2px;color:var(--orange-2)">info</span> Демонстрационный список. Актуальные требования публикует приёмная комиссия колледжа.</p>

      <h2 id="process">Как проходит приём</h2>
      <p>Приёмная комиссия принимает документы, проверяет комплектность и регистрирует заявление. По программам, где предусмотрены дополнительные испытания, абитуриент получает информацию о дате и порядке их проведения.</p>
      <p>Списки поступающих и приказы о зачислении публикуются на официальном сайте колледжа. Если вы подаёте документы на несколько специальностей, уточните порядок приоритетов в комиссии.</p>
      <blockquote>Не откладывайте подачу на последний день: в период высокого спроса очередь и сроки проверки документов увеличиваются.</blockquote>

      <h2 id="openday">День открытых дверей</h2>
      <p>Самый простой способ понять, подходит ли колледж, — прийти и посмотреть. На дне открытых дверей показывают мастерские, рассказывают о программах и отвечают на вопросы абитуриентов и родителей.</p>
      <p><a href="https://bsk-bz.ru/%d0%b0%d0%b1%d0%b8%d1%82%d1%83%d1%80%d0%b8%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%b4%d0%b5%d0%bd%d1%8c-%d0%be%d1%82%d0%ba%d1%80%d1%8b%d1%82%d1%8b%d1%85-%d0%b4%d0%b2%d0%b5%d1%80%d0%b5%d0%b9/" target="_blank" rel="noopener">Даты и запись на официальном сайте</a></p>

      <img src="assets/img/open-doors.jpg" alt="День открытых дверей в колледже" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;margin:24px 0 8px">

      <h2 id="faq">Вопросы и ответы</h2>
      <div class="faq">
        <details><summary>Можно ли поступить после 11 класса?<span class="material-symbols-outlined">add</span></summary><p>Да, приём ведётся на базе основного и среднего общего образования. Срок обучения зависит от программы и уровня образования — уточняйте в приёмной комиссии.</p></details>
        <details><summary>Есть ли общежитие?<span class="material-symbols-outlined">add</span></summary><p>В колледже есть общежития. Порядок предоставления мест и правила проживания уточняйте в учебной части и на странице «Студентам».</p></details>
        <details><summary>Какие документы нужны для подачи?<span class="material-symbols-outlined">add</span></summary><p>Паспорт, аттестат, 4 фото 3×4, медицинская справка 086/у, СНИЛС и полис. Полный список — выше на странице.</p></details>
        <details><summary>Можно ли учиться заочно?<span class="material-symbols-outlined">add</span></summary><p>Да, в колледже работает заочное отделение. Перечень направлений и график учебного процесса уточняйте в учебной части.</p></details>
      </div>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-band__inner">
    <div>
      <h2>Остались вопросы?</h2>
      <p>Позвоните в приёмную комиссию или напишите нам — ответим в рабочее время.</p>
    </div>
    <a class="btn btn--ink btn--lg" href="contacts.html">Связаться <span class="material-symbols-outlined">arrow_forward</span></a>
  </div>
</section>`,
});

/* ============================================================
   STUDENTS
   ============================================================ */
pages["students.html"] = document({
  title: "Студентам — Бузулукский строительный колледж",
  description:
    "Расписание, СДО Moodle, общежитие, стипендии, библиотека, центр карьеры и студенческая жизнь БСК.",
  active: "students",
  image: "assets/img/students-line.jpg",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("Студентам")}
      <h1>Всё для учёбы<br><em>в одном месте</em></h1>
      <p class="page-hero__lead">Расписание, дистанционные курсы, общежитие, стипендии и библиотека. Плюс студенческий совет, спорт, наука и музей — учёба не заканчивается парой.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge">Быстрый доступ</span>
      <h2>Сервисы студента</h2>
      <ul class="page-hero__list">
        <li>Расписание <a href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%be%d1%87%d0%bd%d0%be%d0%b5-%d0%be%d1%82%d0%b4%d0%b5%d0%bb%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener">открыть</a></li>
        <li>СДО Moodle <a href="https://do.bsk-bz.ru/" target="_blank" rel="noopener">перейти</a></li>
        <li>Заочное отделение <a href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%b7%d0%b0%d0%be%d1%87%d0%bd%d0%be%d0%b5-%d0%be%d1%82%d0%b4%d0%b5%d0%bb%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener">открыть</a></li>
        <li>Библиотека <a href="https://bsk-bz.ru/%d0%b1%d0%b8%d0%b1%d0%bb%d0%b8%d0%be%d1%82%d0%b5%d0%ba%d0%b0/" target="_blank" rel="noopener">перейти</a></li>
      </ul>
    </aside>
  </div>
</section>
${pagenav("students")}

<section class="section section--paper">
  <div class="container">
    <div class="section-head reveal" style="margin-bottom:36px">
      <p class="eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>Сервисы</p>
      <h2 class="section-title">Учёба и поддержка</h2>
    </div>
    <div class="cards3">
      <a class="card card--ink" href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%be%d1%87%d0%bd%d0%be%d0%b5-%d0%be%d1%82%d0%b4%d0%b5%d0%bb%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">calendar_month</span><h3>Расписание занятий</h3><p>Очное и заочное отделения, график учебного процесса и замены.</p><span class="card__link">Открыть <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://do.bsk-bz.ru/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">laptop_mac</span><h3>СДО Moodle</h3><p>Дистанционные курсы, задания и учебные материалы.</p><span class="card__link">Перейти <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%b7%d0%b0%d0%be%d1%87%d0%bd%d0%be%d0%b5-%d0%be%d1%82%d0%b4%d0%b5%d0%bb%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">nightlight</span><h3>Заочное отделение</h3><p>График, сессии и материалы для заочников.</p><span class="card__link">Открыть <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%be%d0%b1%d1%89%d0%b5%d0%b6%d0%b8%d1%82%d0%b8%d1%8f/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">bed</span><h3>Общежития</h3><p>Проживание, правила и порядок предоставления мест.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d1%81%d0%b2%d0%b5%d0%b4%d0%b5%d0%bd%d0%b8%d1%8f-%d0%be%d0%b1-%d0%be%d1%80%d0%b3%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d1%86%d0%b8%d0%b8/%d1%81%d1%82%d0%b8%d0%bf%d0%b5%d0%bd%d0%b4%d0%b8%d1%8f-%d0%b8-%d0%b8%d0%bd%d1%8b%d0%b5-%d0%b2%d0%b8%d0%b4%d1%8b-%d0%bc%d0%b0%d1%82%d0%b5%d1%80%d0%b8%d0%b0%d0%bb%d1%8c%d0%bd%d0%be%d0%b9-%d0%bf%d0%be/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">payments</span><h3>Стипендии</h3><p>Меры материальной поддержки и порядок назначения.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d0%b1%d0%b8%d0%b1%d0%bb%d0%b8%d0%be%d1%82%d0%b5%d0%ba%d0%b0/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">local_library</span><h3>Библиотека</h3><p>Каталог, учебники и электронные библиотечные системы.</p><span class="card__link">Перейти <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d1%86%d0%b5%d0%bd%d1%82%d1%80-%d0%ba%d0%b0%d1%80%d1%8c%d0%b5%d1%80%d1%8b/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">work</span><h3>Центр карьеры</h3><p>Вакансии, практика и трудоустройство выпускников.</p><span class="card__link">Перейти <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d0%b0%d0%b2%d1%82%d0%be%d1%88%d0%ba%d0%be%d0%bb%d0%b0/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">directions_car</span><h3>Автошкола</h3><p>Обучение вождению при колледже.</p><span class="card__link">Перейти <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d0%b2%d0%be%d1%81%d0%bf%d0%b8%d1%82%d0%b0%d1%82%d0%b5%d0%bb%d1%8c%d0%bd%d1%8b%d0%b9-%d0%be%d1%82%d0%b4%d0%b5%d0%bb/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">volunteer_activism</span><h3>Воспитательный отдел</h3><p>Мероприятия, волонтёрство и работа с родителями.</p><span class="card__link">Перейти <span class="material-symbols-outlined">arrow_outward</span></span></a>
    </div>
  </div>
</section>

<section class="section section--sand" id="life">
  <div class="container">
    <div class="section-head section-head--row reveal">
      <div>
        <p class="eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>Жизнь колледжа</p>
        <h2 class="section-title">Пары — это<br>не всё</h2>
      </div>
      <p class="section-lead" style="margin-top:0">Студенческий совет «Импульс», научное общество «Золотое сечение», спортивный клуб «Олимп» и музей «Возрождение».</p>
    </div>

    <div class="cards2">
      <a class="card card--orange" href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%87%d0%b5%d1%81%d0%ba%d0%b8%d0%b9-%d1%81%d0%be%d0%b2%d0%b5%d1%82-%d0%b8%d0%bc%d0%bf%d1%83%d0%bb%d1%8c%d1%81/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">campaign</span><h3 style="font-size:1.4rem">Студенческий совет «Импульс»</h3><p>Инициативы, события и представительство студентов.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card card--ink" href="https://bsk-bz.ru/%d1%81%d0%bd%d0%be-%d0%b7%d0%be%d0%bb%d0%be%d1%82%d0%be%d0%b5-%d1%81%d0%b5%d1%87%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">science</span><h3 style="font-size:1.4rem">СНО «Золотое сечение»</h3><p>Научные проекты, конференции и исследования.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d1%81%d1%81%d0%ba-%d0%be%d0%bb%d0%b8%d0%bc%d0%bf/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">sports_soccer</span><h3 style="font-size:1.4rem">Спортклуб «Олимп»</h3><p>Волейбол, футбол, ОФП и городские соревнования.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
      <a class="card" href="https://bsk-bz.ru/%d0%bc%d1%83%d0%b7%d0%b5%d0%b9-%d0%b2%d0%be%d0%b7%d1%80%d0%be%d0%b6%d0%b4%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener"><span class="card__icon material-symbols-outlined">museum</span><h3 style="font-size:1.4rem">Музей «Возрождение»</h3><p>История колледжа, экспонаты и экскурсии.</p><span class="card__link">Подробнее <span class="material-symbols-outlined">arrow_outward</span></span></a>
    </div>

    <div class="schedule-banner" style="margin-top:12px">
      <div class="schedule-banner__icon material-symbols-outlined">event_note</div>
      <div class="schedule-banner__text"><strong>Расписание и замены</strong><span>Актуальные изменения публикуются на официальном сайте колледжа.</span></div>
      <a class="btn btn--ink btn--sm" href="https://bsk-bz.ru/%d1%81%d1%82%d1%83%d0%b4%d0%b5%d0%bd%d1%82%d0%b0%d0%bc/%d0%be%d1%87%d0%bd%d0%be%d0%b5-%d0%be%d1%82%d0%b4%d0%b5%d0%bb%d0%b5%d0%bd%d0%b8%d0%b5/" target="_blank" rel="noopener">Открыть</a>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container layout">
    <div class="prose" style="grid-column:1/-1">
      <h2 style="margin-top:0">Поддержка студентов</h2>
      <p>В колледже работают психологическая служба, волонтёрское движение и спортивные секции. За помощью и консультацией можно обратиться к куратору группы или в воспитательный отдел.</p>
      <div class="facts">
        <li><strong>4</strong><span>направления внеучебной жизни</span></li>
        <li><strong>2</strong><span>уровня подготовки</span></li>
        <li><strong>70+</strong><span>лет истории</span></li>
        <li><strong>1</strong><span>команда</span></li>
      </div>
    </div>
  </div>
</section>`,
});

/* ============================================================
   NEWS
   ============================================================ */
const newsItems = [
  ["2026-11-20", "20 ноября 2026", "Официально", "Личный приём граждан по вопросам противодействия коррупции", "2 декабря 2026 года с 10:00 до 17:00 директор колледжа Николай Иванович Горько проведёт личный приём граждан."],
  ["2026-11-16", "16 ноября 2026", "Достижения", "Вперёд, к новым достижениям: студенты получили профессии", "Студенты колледжа завершили профессиональное обучение и получили свидетельства о профессии рабочего."],
  ["2026-11-05", "5 ноября 2026", "Культура", "Музыкальная площадка «Единство в музыке»", "Творческие коллективы колледжа приняли участие в музыкальной программе, посвящённой единству и культуре."],
  ["2026-10-21", "21 октября 2026", "Профессионалитет", "«Профессионалитет — ты в хорошей компании!»", "Колледж присоединился к всероссийской акции и рассказал школьникам о программах проекта."],
  ["2026-10-17", "17 октября 2026", "Абитуриентам", "Единый день открытых дверей", "Будущие студенты и родители познакомились с мастерскими, преподавателями и направлениями подготовки."],
];

pages["news.html"] = document({
  title: "Новости — Бузулукский строительный колледж",
  description: "Новости и события Бузулукского строительного колледжа: приём, достижения студентов, культура, спорт и «Профессионалитет».",
  active: "news",
  image: "assets/img/news-3.jpg",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("Новости")}
      <h1>Что происходит<br><em>в колледже</em></h1>
      <p class="page-hero__lead">Официальные объявления, достижения студентов, культура, спорт и события «Профессионалитета». Свежие новости также публикуются на действующем сайте.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge">Архив</span>
      <h2>Следите за событиями</h2>
      <p>Приём, конкурсы, чемпионаты и дни открытых дверей — всё в одном разделе.</p>
      <a class="btn btn--ghost btn--sm" style="margin-top:18px" href="https://bsk-bz.ru/category/%d0%b1%d0%b5%d0%b7-%d1%80%d1%83%d0%b1%d1%80%d0%b8%d0%ba%d0%b8/" target="_blank" rel="noopener">Все новости <span class="material-symbols-outlined">arrow_outward</span></a>
    </aside>
  </div>
</section>
${pagenav("news")}

<section class="section section--paper">
  <div class="container">
    <a class="news-feature" href="news-article.html">
      <div class="news-feature__media"><img src="assets/img/news-3.jpg" alt="Личный приём граждан директором колледжа" loading="lazy"></div>
      <div class="news-feature__body">
        <span class="badge badge--light" style="align-self:flex-start">Официально</span>
        <time datetime="2026-11-20" style="font-size:.6875rem;letter-spacing:.08em;text-transform:uppercase;color:var(--orange)">20 ноября 2026</time>
        <h2>Личный приём граждан по вопросам противодействия коррупции</h2>
        <p>2 декабря 2026 года с 10:00 до 17:00 директор колледжа Николай Иванович Горько проведёт личный приём граждан.</p>
        <span class="news-card__more">Читать <span class="material-symbols-outlined">arrow_forward</span></span>
      </div>
    </a>

    <div class="news-archive" style="margin-top:28px">
      ${newsItems
        .slice(1)
        .map(
          ([dt, label, tag, title, text]) => `<a class="news-row" href="news-article.html">
        <time datetime="${dt}">${label}</time>
        <div><h3>${title}</h3><span class="news-row__tag">${tag}</span></div>
        <span class="material-symbols-outlined">arrow_outward</span>
      </a>`
        )
        .join("\n")}
      <a class="news-row" href="https://bsk-bz.ru/category/%d0%b1%d0%b5%d0%b7-%d1%80%d1%83%d0%b1%d1%80%d0%b8%d0%ba%d0%b8/" target="_blank" rel="noopener">
        <time>Архив</time>
        <div><h3>Все новости на действующем сайте колледжа</h3></div>
        <span class="material-symbols-outlined">arrow_outward</span>
      </a>
    </div>
  </div>
</section>`,
});

/* ============================================================
   ARTICLE
   ============================================================ */
pages["news-article.html"] = document({
  title: "Студенты получили профессии — Бузулукский строительный колледж",
  description: "Студенты БСК завершили профессиональное обучение и получили свидетельства о профессии рабочего.",
  active: "news",
  image: "assets/img/news-1.jpg",
  body: `
<section class="page-hero article-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container">
    ${crumbs("Студенты получили профессии", "Новости", "news.html")}
    <div class="article-meta">
      <span class="badge">Достижения</span>
      <time datetime="2026-11-16">16 ноября 2026</time>
      <span>БСК</span>
    </div>
    <h1 style="max-width:20ch">Вперёд, к новым <em>достижениям</em></h1>
    <p class="page-hero__lead">Студенты колледжа завершили профессиональное обучение и получили свидетельства о профессии рабочего.</p>
  </div>
</section>

<div class="container">
  <div class="article-cover"><img src="assets/img/news-1.jpg" alt="Студенты колледжа со свидетельствами о профессии" loading="lazy"></div>
</div>

<section class="article-body">
  <div class="container">
    <div class="prose">
      <p>В Бузулукском строительном колледже состоялось вручение свидетельств о профессии рабочего. Документы получили студенты, успешно завершившие обучение по программам профессиональной подготовки.</p>
      <p>Профессиональное обучение даёт студентам дополнительный практический результат: вместе с основной специальностью они осваивают рабочую профессию и подтверждают её квалификационным документом.</p>
      <h2>Практика, которая остаётся с тобой</h2>
      <p>Колледж делает ставку на прикладные навыки: мастерские, полигоны, работа с оборудованием и участие в чемпионатном движении. Такой подход позволяет выпускнику выходить на рынок труда с реальным опытом, а не только с теорией.</p>
      <blockquote>«Наша задача — выпустить не просто студента с дипломом, а специалиста, которого ждут на производстве».<cite>Николай Иванович Горько, директор колледжа</cite></blockquote>
      <p>Поздравляем студентов с новым этапом и желаем профессиональных успехов. Следите за новостями колледжа — впереди новые события, конкурсы и достижения.</p>
      <p style="margin-top:28px"><a href="news.html">← Все новости колледжа</a></p>
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-band__inner">
    <div><h2>Хотите так же?</h2><p>Узнайте о программах подготовки и условиях приёма на 2026–2027 учебный год.</p></div>
    <a class="btn btn--ink btn--lg" href="applicants.html">Абитуриентам <span class="material-symbols-outlined">arrow_forward</span></a>
  </div>
</section>`,
});

/* ============================================================
   CONTACTS
   ============================================================ */
pages["contacts.html"] = document({
  title: "Контакты — Бузулукский строительный колледж",
  description: "Контакты БСК: 8 (35342) 5-75-37, gapoubsk@yandex.ru, 461040, г. Бузулук, 1 микрорайон, д. 28. Приёмная комиссия и график работы.",
  active: "contacts",
  body: `
<section class="page-hero">
  <div class="page-hero__grid-bg" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    <div>
      ${crumbs("Контакты")}
      <h1>Приходите,<br>мы <em>на связи</em></h1>
      <p class="page-hero__lead">Приёмная комиссия, учебная часть и администрация — в одном здании в 1 микрорайоне Бузулука. Звоните, пишите или приходите лично.</p>
    </div>
    <aside class="page-hero__card">
      <span class="badge badge--orange">Основной контакт</span>
      <h2>${PHONE}</h2>
      <p>${EMAIL}</p>
      <ul class="page-hero__list">
        <li>Адрес <strong>1 микрорайон, 28</strong></li>
        <li>Пн–Пт <strong>8:00–17:00</strong></li>
        <li>Сб <strong>9:00–14:00</strong></li>
      </ul>
    </aside>
  </div>
</section>
${pagenav("contacts")}

<section class="section section--paper">
  <div class="container contacts">
    <div class="contacts__info">
      <div class="contact-block"><span class="contact-block__label">Адрес</span><p>${ADDRESS}</p></div>
      <div class="contact-block"><span class="contact-block__label">Телефон</span><p><a href="${PHONE_HREF}">${PHONE}</a></p></div>
      <div class="contact-block"><span class="contact-block__label">Электронная почта</span><p><a href="mailto:${EMAIL}">${EMAIL}</a></p></div>
      <div class="contact-block"><span class="contact-block__label">Режим работы</span><p>Пн–Пт: 8:00–17:00<br>Сб: 9:00–14:00<br>Вс: выходной</p></div>
      <div class="map-card">
        <iframe title="Карта: Бузулук, 1 микрорайон, 28" src="https://www.openstreetmap.org/export/embed.html?bbox=52.2500%2C52.7760%2C52.2900%2C52.8000&amp;layer=mapnik&amp;marker=52.7880%2C52.2700" loading="lazy" referrerpolicy="no-referrer"></iframe>
      </div>
    </div>

    <form class="contact-form" id="contactForm" novalidate>
      <h2>Напишите нам</h2>
      <p>Вопрос о поступлении, обучении или сотрудничестве — ответим в рабочее время.</p>
      <div class="field">
        <label for="name">Имя</label>
        <input id="name" name="name" type="text" placeholder="Как к вам обращаться" required>
      </div>
      <div class="field-row">
        <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" placeholder="you@example.com" required></div>
        <div class="field"><label for="phone">Телефон</label><input id="phone" name="phone" type="tel" placeholder="+7 (___) ___-__-__"></div>
      </div>
      <div class="field">
        <label for="message">Сообщение</label>
        <textarea id="message" name="message" placeholder="Ваш вопрос" required></textarea>
      </div>
      <label class="checkbox"><input type="checkbox" required><span>Согласен на обработку персональных данных</span></label>
      <button class="btn btn--primary btn--block" type="submit">Отправить сообщение <span class="material-symbols-outlined">send</span></button>
      <p class="form-note">Демонстрационная форма — сообщение не отправляется на сервер.</p>
    </form>
  </div>
</section>

<section class="section section--sand">
  <div class="container layout">
    <div class="prose" style="grid-column:1/-1">
      <h2 style="margin-top:0">Куда обратиться</h2>
      <table class="info-table">
        <tr><th>Приёмная комиссия</th><td>${PHONE} · ${EMAIL}<br>Вопросы поступления, документы, сроки приёма.</td></tr>
        <tr><th>Учебная часть</th><td>Расписание, зачётные книжки, академические вопросы. Телефон приёмной: ${PHONE}.</td></tr>
        <tr><th>Общежитие</th><td>Проживание и правила заселения — через учебную часть.</td></tr>
        <tr><th>Официальный сайт</th><td><a href="https://bsk-bz.ru/" target="_blank" rel="noopener">bsk-bz.ru</a> — документы, новости и разделы колледжа.</td></tr>
      </table>
    </div>
  </div>
</section>`,
});

/* ---------- write ---------- */
mkdirSync(join(ROOT, "assets", "img"), { recursive: true });
for (const [file, html] of Object.entries(pages)) {
  writeFileSync(join(ROOT, file), html, "utf8");
  console.log("built", file, (html.length / 1024).toFixed(1) + " KB");
}


