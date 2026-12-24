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

// Use the same destination for a page's action, header and footer links.
function enquiryPaths({ page, item, params }) {
  const query = new URLSearchParams();
  let type;
  if (page === 'services') type = item.type;
  if (page === 'industries' || page === 'contact') type = params.get('type');
  if (page === 'partnerships') type = partnerships.find(entry => entry.type === params.get('partner'))?.type;
  if (Object.hasOwn(enquiryTypes, type)) query.set('type', type);
  const categoryQuery = query.has('type') ? '?' + query : '';
  const category = page === 'industries' ? item.id : page === 'contact' && params.get('category');
  if (category === 'other' || industries.some(entry => entry.id === category)) {
    query.set('category', category);
  }
  const search = query.toString().replaceAll('&', '&amp;');
  const contact = search ? 'contact?' + search : 'contact';
  return { categoryQuery, industries: 'industries' + categoryQuery, contact };
}

function Header(page, paths) {
  const links = Object.entries(navigation).map(([key, text]) =>
    `<a href="#/${key === 'home' ? '' : paths[key] || key}"${current(page === key)}>${tr(text)}</a>`
  ).join('');
  return `<header><div class="wrap header-inner">
    <a class="wordmark" href="#/" aria-label="${company.brand} · ${tr(navigation.home)}">
      <img src="src/assets/leleap.jpg" alt="LeLeap ${tr(company.name)}">
    </a>
    <button class="menu-toggle" aria-controls="primary" aria-expanded="false">${tr(labels.menu)}</button>
    <nav id="primary">${links}</nav>
    ${LanguageSwitcher()}
  </div></header>`;
}

function Footer(paths) {
  return `<footer><div class="wrap footer-inner">
    <span>© ${new Date().getFullYear()} ${company.brand}. ${tr(labels.rights)}</span>
    <span>${tr(company.location)}</span>
    <nav aria-label="${tr(labels.footer)}">
      <a href="#/services">${tr(navigation.services)}</a>
      <a href="#/${paths.industries}">${tr(navigation.industries)}</a>
      <a href="#/partnerships">${tr(navigation.partnerships)}</a>
      <a href="#/${paths.contact}">${tr(navigation.contact)}</a>
    </nav>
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
      <p class="service-line">${tr(home.services)}</p>
      <p class="intro">${tr(home.intro)}</p>
      <div class="actions">${linkButton('services', labels.seeServices)}
        ${linkButton('partnerships', home.partner, true)}</div>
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

function SubMenu(page, item, query = '') {
  const link = entry => `<a href="#/${page}/${entry.id}${query}"${current(entry === item)}>${tr(entry.name)}</a>`;
  if (page === 'about') {
    const primary = about.filter(entry => ['company', 'why'].includes(entry.id));
    const more = about.filter(entry => !primary.includes(entry));
    return `<nav class="sidebar" aria-label="${tr(navigation.about)}">
      ${primary.map(link).join('')}
      <details${more.includes(item) ? ' open' : ''}><summary>${tr(labels.moreAbout)}</summary>
        ${more.map(link).join('')}
      </details>
    </nav>`;
  }
  return `<nav class="tabs" aria-label="${tr(navigation[page])}">${sections[page].map(link).join('')}</nav>`;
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

function ServiceContent(item, paths) {
  const related = item.related?.path === 'industries'
    ? { ...item.related, path: paths.industries } : item.related;
  return `${PageTitle(labels.services, labels.serviceIntro)}${SubMenu('services', item)}
    <section class="service">
      ${ImagePlaceholder(item.image, '4:3')}
      <div><h2>${tr(item.name)}</h2><p>${tr(item.intro)}</p>
        <h3>${tr(labels.scenario)}</h3><p>${tr(item.scenario)}</p>
        <h3>${tr(labels.scope)}</h3>${list(item.scope)}
        <div class="service-actions">${linkButton(paths.contact, item.action)}
          ${relatedLink(related)}</div>
      </div>
    </section>`;
}

function IndustryContent(item, paths) {
  return `${PageTitle(labels.industries, labels.focusIntro)}${SubMenu('industries', item, paths.categoryQuery)}
    <section class="focus">
      <h2>${tr(item.name)}</h2><p>${tr(item.intro)}</p>
      <div class="products">${item.products.map(([name, description]) =>
        `<figure>${ImagePlaceholder(description, '1:1')}<figcaption>${tr(name)}</figcaption></figure>`
      ).join('')}</div>
      ${linkButton(paths.contact, item.action)}
    </section>`;
}

function FAQ() {
  return `<section class="faq"><h2>${tr(labels.faq)}</h2>
    ${faq.map(([q, a]) => `<details><summary>${tr(q)}</summary><p>${tr(a)}</p></details>`).join('')}
  </section>`;
}

function PartnershipContent(params) {
  const selected = params.get('partner');
  return `${PageTitle(labels.partnerships)}
  <nav class="partner-links" aria-label="${tr(navigation.partnerships)}">
    ${partnerships.map(partner => `<a href="#/partnerships?partner=${partner.type}"${current(partner.type === selected)}>${tr(partner.shortcut)}</a>`).join('')}
  </nav>
  <div class="partners">
    ${partnerships.map(partner => `<section tabindex="-1"${partner.type === selected ? ' class="selected-partner"' : ''}>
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
    ${input('fullName', 'text', 'name')}${input('email', 'email', 'email')}
    <div class="full">
      <label for="message">${tr(formText.message)}</label>
      <p id="message-hint" aria-live="polite"></p>
      <textarea name="message" id="message" aria-describedby="message-hint" rows="3"></textarea>
    </div>
    <details class="full"><summary>${tr(formText.optional)}</summary>
      <div class="optional-fields">
        ${input('company', 'text', 'organization')}${input('phone', 'tel', 'tel')}
        ${input('country', 'text', 'country-name')}${input('market')}
        ${input('products')}${input('brandName')}${input('quantity')}
      </div>
    </details>
    <div class="full"><button class="button" type="submit">${tr(formText.submit)} ${arrow}</button>
    <button class="clear-draft" type="button">${tr(formText.clear)}</button>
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

// Keep drafts in this document only. Use the entry selections, not personal details, as the key.
const drafts = new Map();
function rememberDraft(form) {
  const values = {};
  for (const field of form.elements) {
    if (field.name) values[field.name] = field.value;
  }
  drafts.set(form.dataset.draft, { values, expanded: form.querySelector('details').open });
}

function restoreDraft(form) {
  const fields = form.elements;
  const key = fields.namedItem('type').value + '/' + fields.namedItem('category').value;
  form.dataset.draft = key;
  const draft = drafts.get(key);
  if (draft) {
    for (const [name, value] of Object.entries(draft.values)) {
      fields.namedItem(name).value = value;
    }
    form.querySelector('details').open = draft.expanded;
  }
  updateEnquiry(form);
}

function render() {
  const previous = app.querySelector('form');
  if (previous) rememberDraft(previous);
  const route = getRoute();
  const { page, item, params } = route;
  const paths = enquiryPaths(route);
  const views = {
    home: Home, about: () => AboutContent(item), services: () => ServiceContent(item, paths),
    industries: () => IndustryContent(item, paths), partnerships: () => PartnershipContent(params), contact: () => Contact(params)
  };
  document.documentElement.lang = language;
  document.title = [item && tr(item.name), tr(navigation[page]), company.brand].filter(Boolean).join(' · ');
  app.innerHTML = `${Header(page, paths)}<main class="wrap ${page}">${views[page]()}</main>${Footer(paths)}`;
  const form = app.querySelector('form');
  if (form) restoreDraft(form);
}

function switchLanguage(code) {
  const noticeVisible = app.querySelector('[role=status]')?.hidden === false;
  const menuOpen = app.querySelector('#primary.open');
  const expanded = [...app.querySelectorAll('details')].map(el => el.open);
  language = code;
  try { localStorage.setItem('leleap-language', code); } catch { /* Session only. */ }
  render();
  if (noticeVisible) app.querySelector('[role=status]').hidden = false;
  if (menuOpen) setMenu(true);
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
  else if (button?.matches('.clear-draft')) clearDraft(button.form);
  else if (event.target.closest('a')) {
    setMenu(false);
    const link = event.target.closest('a');
    if (link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      if (link.matches('.partner-links a')) focusPartner();
      else window.scrollTo(0, 0);
    }
  }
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
function clearDraft(form) {
  if (!window.confirm(tr(formText.confirmClear))) return;
  drafts.delete(form.dataset.draft);
  form.reset();
  form.querySelector('[role=status]').hidden = true;
  form.querySelector('details').open = false;
  updateEnquiry(form);
}
app.addEventListener('submit', event => {
  event.preventDefault();
  event.target.querySelector('[role=status]').hidden = false;
});
function focusPartner() {
  const partner = app.querySelector('.selected-partner');
  if (partner && window.matchMedia('(max-width: 760px)').matches) {
    partner.focus({ preventScroll: true });
    partner.scrollIntoView({ block: 'start' });
    return true;
  }
  return false;
}
function showPage() {
  render();
  if (!focusPartner()) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();
