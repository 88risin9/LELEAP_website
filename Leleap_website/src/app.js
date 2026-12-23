'use strict';

const app = document.getElementById('app');
const languages = { en: 'EN', 'zh-HK': '繁', 'zh-CN': '简' };
const sections = { about, services, industries };
let language = 'en';
try {
  const saved = localStorage.getItem('leleap-language');
  if (Object.hasOwn(languages, saved)) language = saved;
} catch { /* Some browsers disable storage for local files. */ }

const tr = value => typeof value === 'string' ? value : value[language];
const current = active => active ? ' aria-current="page"' : '';
const arrow = '<span aria-hidden="true">→</span>';
const linkButton = (path, text, outline = false) =>
  `<a class="button${outline ? ' outline' : ''}" href="#/${path}">${tr(text)} ${arrow}</a>`;
const list = items => `<ul>${items.map(item => `<li>${tr(item)}</li>`).join('')}</ul>`;
const relatedLink = link => link
  ? `<a class="related" href="#/${link.path}">${tr(link.label)} ${arrow}</a>`
  : '';

// Hash routes work over file:// without a server or rewrite rules.
function getRoute() {
  const [path, query] = location.hash.slice(1).split('?');
  const [section, child] = path.split('/').filter(Boolean);
  const page = Object.hasOwn(navigation, section) ? section : 'home';
  const entries = sections[page];
  const item = entries?.find(entry => entry.id === child) || entries?.[0];
  return { page, item, params: new URLSearchParams(query) };
}

function LanguageSwitcher() {
  return `<div class="languages" role="group" aria-label="${tr(labels.language)}">
    ${Object.entries(languages).map(([code, text]) =>
      `<button lang="${code}" data-language="${code}" aria-pressed="${language === code}">${text}</button>`
    ).join('')}
  </div>`;
}

function Header(page) {
  const links = Object.entries(navigation).map(([key, text]) =>
    `<a href="#/${key === 'home' ? '' : key}"${current(page === key)}>${tr(text)}</a>`
  ).join('');
  return `<header><div class="wrap header-inner">
    <a class="wordmark" href="#/" aria-label="${company.brand} · ${tr(navigation.home)}">
      <img src="src/assets/leleap.jpg" alt="LeLeap ${tr(company.name)}">
    </a>
    <nav id="primary">${links}</nav>
    ${LanguageSwitcher()}
    <button class="menu-toggle" aria-controls="primary" aria-expanded="false">${tr(labels.menu)}</button>
  </div></header>`;
}

function Footer() {
  return `<footer><div class="wrap footer-inner">
    <span>© ${new Date().getFullYear()} ${company.brand}. ${tr(labels.rights)}</span>
    <span>${tr(company.location)}</span><a href="#/contact">${tr(navigation.contact)}</a>
  </div></footer>`;
}

function ImagePlaceholder(description, ratio = '16:9', title = null) {
  const size = { '16:9': 'wide', '4:3': 'standard', '1:1': 'square' }[ratio];
  return `<div class="placeholder ${size}">
    <span class="placeholder-label">${tr(labels.placeholder)}</span>
    ${title ? `<strong>${tr(title)}</strong>` : ''}
    <p>${tr(description)}</p>
    ${title ? `<small>${ratio}</small>` : ''}
  </div>`;
}

function Home() {
  const [line1, line2] = tr(company.slogan).split('\n');
  return `<section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">${tr(home.eyebrow)}</p>
      <h1>${line1}<br><span>${line2}</span></h1>
      <p class="intro">${tr(home.intro)}</p>
      <div class="actions">${linkButton('partnerships', home.partner)}
        ${linkButton('about/company', navigation.about, true)}</div>
    </div>
    ${ImagePlaceholder(home.image, '4:3', home.imageTitle)}
  </section>
  <nav class="shortcuts" aria-label="${tr(labels.services)}">
    ${services.map((service, i) => `<a href="#/services/${service.id}">
      <span class="index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="entry-arrow" aria-hidden="true">↗</span>
      <strong>${tr(service.name)}</strong>
    </a>`).join('')}
  </nav>`;
}

function PageTitle(title, subtitle) {
  return `<div class="page-title"><h1>${tr(title)}</h1>
    ${subtitle ? `<p>${tr(subtitle)}</p>` : ''}</div>`;
}

function SubMenu(page, item) {
  return `<nav class="${page === 'about' ? 'sidebar' : 'tabs'}" aria-label="${tr(navigation[page])}">
    ${sections[page].map(entry => `<a href="#/${page}/${entry.id}"${current(entry === item)}>${tr(entry.name)}</a>`).join('')}
  </nav>`;
}

function AboutContent(item) {
  return `${PageTitle(labels.about)}<div class="about-layout">
    ${SubMenu('about', item)}
    <article><h2>${tr(item.title || item.name)}</h2>
      ${item.items ? `<div class="values">${item.items.map(([name, text]) =>
        `<div><h3>${tr(name)}</h3><p>${tr(text)}</p></div>`).join('')}</div>` : ''}
      ${(item.paragraphs || []).map(text => `<p>${tr(text)}</p>`).join('')}
      ${relatedLink(item.related)}
      ${item.image ? ImagePlaceholder(item.image) : ''}
    </article>
  </div>`;
}

function ServiceContent(item) {
  return `${PageTitle(labels.services, labels.serviceIntro)}${SubMenu('services', item)}
    <section class="service">
      ${ImagePlaceholder(item.image, '4:3')}
      <div><h2>${tr(item.name)}</h2><p>${tr(item.intro)}</p>
        <h3>${tr(labels.scenario)}</h3><p>${tr(item.scenario)}</p>
        <h3>${tr(labels.scope)}</h3>${list(item.scope)}
        <div class="service-actions">${linkButton('contact?type=' + item.type, item.action)}
          ${relatedLink(item.related)}</div>
      </div>
    </section>`;
}

function IndustryContent(item) {
  return `${PageTitle(labels.industries, labels.focusIntro)}${SubMenu('industries', item)}
    <section class="focus">
      <h2>${tr(item.name)}</h2><p>${tr(item.intro)}</p>
      <div class="products">${item.products.map(([name, description]) =>
        `<figure>${ImagePlaceholder(description, '1:1')}<figcaption>${tr(name)}</figcaption></figure>`
      ).join('')}</div>
      ${linkButton('contact?category=' + item.id, item.action)}
    </section>`;
}

function FAQ() {
  return `<section class="faq"><h2>${tr(labels.faq)}</h2>
    ${faq.map(([q, a]) => `<details><summary>${tr(q)}</summary><p>${tr(a)}</p></details>`).join('')}
  </section>`;
}

function PartnershipContent(params) {
  return `${PageTitle(labels.partnerships)}<div class="partners">
    ${partnerships.map(partner => `<section${partner.type === params.get('partner') ? ' class="selected-partner"' : ''}>
      ${ImagePlaceholder(partner.image)}
      <h2>${tr(partner.name)}</h2><p>${tr(partner.intro)}</p>
      ${list(partner.scope)}${linkButton('contact?type=' + partner.type, partner.action)}
    </section>`).join('')}
  </div>
  <section class="process">
    <h2>${tr(labels.process)}</h2>
    <ol>${processSteps.map((step, i) => `<li>
      <span class="index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${tr(step)}
    </li>`).join('')}</ol>
  </section>
  ${FAQ()}`;
}

function ContactForm(params) {
  const categories = Object.fromEntries(industries.map(item => [item.id, item.name]));
  categories.other = formText.other;
  const input = (name, type = 'text', autocomplete = 'off') =>
    `<label>${tr(formText[name])}<input name="${name}" type="${type}" autocomplete="${autocomplete}"></label>`;
  const select = (name, choices) => `<label>${tr(formText[name])}
    <select name="${name}"><option value="">${tr(formText.select)}</option>
    ${Object.entries(choices).map(([key, text]) =>
      `<option value="${key}"${params.get(name) === key ? ' selected' : ''}>${tr(text)}</option>`
    ).join('')}</select></label>`;
  return `<form novalidate aria-labelledby="enquiry-title" aria-describedby="preview-note">
    <div class="full">
      <h2 id="enquiry-title">${tr(formText.title)}</h2>
      <p id="preview-note">${tr(formText.preview)}</p>
    </div>
    ${select('type', enquiryTypes)}${select('category', categories)}
    ${input('fullName', 'text', 'name')}${input('company', 'text', 'organization')}
    ${input('email', 'email', 'email')}${input('phone', 'tel', 'tel')}
    ${input('country', 'text', 'country-name')}${input('market')}
    ${input('products')}${input('brandName')}${input('quantity')}
    <div class="full">
      <label for="message">${tr(formText.message)}</label>
      <p id="message-hint" aria-live="polite"></p>
      <textarea name="message" id="message" aria-describedby="message-hint" rows="3"></textarea>
    </div>
    <div class="full"><button class="button" type="submit">${tr(formText.submit)} ${arrow}</button>
    <p role="status" hidden>${tr(formText.notice)}</p></div>
  </form>`;
}

// Keep hidden drafts in the current form, but exclude them from active fields.
const extraFields = {
  market: ['sourcing', 'purchasing', 'brand', 'oem'],
  products: ['supplier'],
  brandName: ['brand'],
  quantity: ['sourcing', 'purchasing', 'oem']
};

function updateEnquiry(form) {
  const type = form.elements.namedItem('type').value;
  const visible = [form.elements.namedItem('country')];
  for (const [name, types] of Object.entries(extraFields)) {
    const field = form.elements.namedItem(name);
    field.disabled = !types.includes(type);
    field.closest('label').hidden = field.disabled;
    if (!field.disabled) visible.push(field);
  }
  visible.forEach((field, index) => {
    field.closest('label').classList.toggle('full', index === visible.length - 1 && index % 2 === 0);
  });
  form.querySelector('#message-hint').textContent = tr(enquiryHints[type] || enquiryHints.general);
}

function Contact(params) {
  return `${PageTitle(labels.contact)}<div class="contact-layout">
    ${ContactForm(params)}
    <aside><h2>${company.brand}</h2><p>${tr(company.name)}<br>${tr(company.location)}</p>
      <dl>${company.contacts.map(({ label, value }) =>
        `<dt>${tr(label)}</dt><dd>${value || tr(labels.pending)}</dd>`).join('')}</dl>
    </aside>
  </div>`;
}

function render(previousForm = null) {
  const { page, item, params } = getRoute();
  const views = {
    home: Home, about: () => AboutContent(item), services: () => ServiceContent(item),
    industries: () => IndustryContent(item), partnerships: () => PartnershipContent(params), contact: () => Contact(params)
  };
  document.documentElement.lang = language;
  document.title = [item && tr(item.name), tr(navigation[page]), company.brand].filter(Boolean).join(' · ');
  app.innerHTML = `${Header(page)}<main class="wrap ${page}">${views[page]()}</main>${Footer()}`;
  const form = app.querySelector('form');
  if (form) {
    if (previousForm) {
      for (const field of previousForm.elements) {
        if (field.name) form.elements.namedItem(field.name).value = field.value;
      }
      form.querySelector('[role=status]').hidden = previousForm.querySelector('[role=status]').hidden;
    }
    updateEnquiry(form);
  }
}

function switchLanguage(code) {
  const form = app.querySelector('form');
  const expanded = [...app.querySelectorAll('details')].map(el => el.open);
  language = code;
  try { localStorage.setItem('leleap-language', code); } catch { /* Session only. */ }
  render(form);
  app.querySelectorAll('details').forEach((el, i) => { el.open = expanded[i]; });
  app.querySelector(`[data-language="${code}"]`).focus({ preventScroll: true });
}

function setMenu(open) {
  const button = app.querySelector('.menu-toggle');
  button.setAttribute('aria-expanded', String(open));
  button.textContent = tr(open ? labels.close : labels.menu);
  app.querySelector('#primary').classList.toggle('open', open);
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.dataset.language) switchLanguage(button.dataset.language);
  else if (button?.matches('.menu-toggle')) setMenu(button.getAttribute('aria-expanded') !== 'true');
  else if (event.target.closest('a')) setMenu(false);
});
app.addEventListener('keydown', event => {
  if (event.key === 'Escape' && app.querySelector('#primary.open')) {
    setMenu(false);
    app.querySelector('.menu-toggle').focus();
  }
});
app.addEventListener('change', event => {
  if (event.target.name === 'type') updateEnquiry(event.target.form);
});
app.addEventListener('input', event => {
  if (event.target.form) event.target.form.querySelector('[role=status]').hidden = true;
});
app.addEventListener('submit', event => {
  event.preventDefault();
  event.target.querySelector('[role=status]').hidden = false;
});
function showPage() {
  render();
  const partner = app.querySelector('.selected-partner');
  if (partner && window.matchMedia('(max-width: 760px)').matches) {
    partner.scrollIntoView({ block: 'start' });
  } else {
    window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', showPage);
showPage();
