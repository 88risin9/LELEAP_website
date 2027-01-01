(() => {
  'use strict';

  const {
    features, company, navigation, labels, home, about, services, industries, partnerships,
    processSteps, faq, enquiryTypes, formText, enquiryHints, privacy
  } = window.LELEAP_CONTENT;
  const app = document.getElementById('app');
  const languages = { en: 'EN', 'zh-HK': '繁', 'zh-CN': '简' };
  const sections = { about, services, industries };
  const menuItems = Object.entries(navigation).filter(([key]) => features.productCategories || key !== 'industries');
  let language = 'en';
  try {
    const saved = localStorage.getItem('leleap-language');
    if (Object.hasOwn(languages, saved)) language = saved;
  } catch { /* Some browsers disable storage for local files. */ }

  // Plain text for DOM properties. Escape once at the HTML template boundary.
  const text = value => typeof value === 'string' ? value : value[language];
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => entities[char]);
  const tr = value => escapeHtml(text(value));
  const current = active => active ? ' aria-current="page"' : '';
  const arrow = '<span aria-hidden="true">→</span>';
  const linkButton = (path, text, outline = false) =>
    `<a class="button${outline ? ' outline' : ''}" href="#/${escapeHtml(path)}">${tr(text)} ${arrow}</a>`;
  const list = items => `<ul>${items.map(item => `<li>${tr(item)}</li>`).join('')}</ul>`;
  const relatedLink = link => link
    ? `<a class="related" href="#/${escapeHtml(link.path)}">${tr(link.label)} ${arrow}</a>`
    : '';

  // Hash routes work over file:// without a server or rewrite rules.
  function replaceRoute(path) {
    const hash = '#/' + path;
    try { history.replaceState(null, '', hash); }
    catch { location.replace(hash); }
  }

  function getRoute() {
    const [path, query] = location.hash.slice(1).split('?');
    const [section, child] = path.split('/').filter(Boolean);
    if (!features.productCategories && section === 'industries') {
      replaceRoute('services');
      return { page: 'services', item: services[0], params: new URLSearchParams() };
    }
    const page = section === 'privacy' || Object.hasOwn(navigation, section) ? section : 'home';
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
    if (['industries', 'contact', 'privacy'].includes(page)) type = params.get('type');
    if (page === 'partnerships') type = partnerships.find(entry => entry.type === params.get('partner'))?.type;
    if (Object.hasOwn(enquiryTypes, type)) query.set('type', type);
    const paths = {};
    if (features.productCategories) {
      paths.categoryQuery = query.has('type') ? '?' + query : '';
      paths.industries = 'industries' + paths.categoryQuery;
      const category = page === 'industries' ? item.id : ['contact', 'privacy'].includes(page) && params.get('category');
      if (category === 'other' || industries.some(entry => entry.id === category)) {
        query.set('category', category);
      }
    }
    const search = query.toString() ? '?' + query : '';
    return { ...paths, contact: 'contact' + search, privacy: 'privacy' + search };
  }

  function Header(page, paths) {
    const links = menuItems.map(([key, text]) =>
      `<a href="#/${escapeHtml(key === 'home' ? '' : paths[key] || key)}"${current(page === key)}>${tr(text)}</a>`
    ).join('');
    return `<a href="#main-content" class="skip-link">${tr(labels.skip)}</a>
    <header><div class="wrap header-inner">
      <a class="wordmark" href="#/" aria-label="${tr(company.brand)} · ${tr(navigation.home)}">
        <img src="${tr(company.logo)}" alt="LeLeap${language === 'en' ? '' : ' ' + tr(company.name)}" width="574" height="164">
      </a>
      <button class="menu-toggle" aria-controls="primary" aria-expanded="false">${tr(labels.menu)}</button>
      <nav id="primary" aria-label="${tr(labels.primary)}">${links}</nav>
      ${LanguageSwitcher()}
    </div></header>`;
  }

  function Footer(page, paths) {
    return `<footer><div class="wrap footer-inner">
      <span>© ${new Date().getFullYear()} ${tr(company.brand)}. ${tr(labels.rights)}</span>
      <span>${tr(company.location)}</span>
      <nav aria-label="${tr(labels.footer)}">
        <a href="#/services">${tr(navigation.services)}</a>
        ${paths.industries ? `<a href="#/${escapeHtml(paths.industries)}">${tr(navigation.industries)}</a>` : ''}
        <a href="#/partnerships">${tr(navigation.partnerships)}</a>
        <a href="#/${escapeHtml(paths.contact)}">${tr(navigation.contact)}</a>
        <a href="#/${escapeHtml(paths.privacy)}"${current(page === 'privacy')}>${tr(privacy.title)}</a>
      </nav>
    </div></footer>`;
  }

  function MediaSlot({ src, alt, ratio = '16:9', title }, eager = false) {
    const sizes = { '16:9': 'wide', '4:3': 'standard', '1:1': 'square' };
    const size = Object.hasOwn(sizes, ratio) ? sizes[ratio] : 'wide';
    const placeholder = `<div class="media placeholder ${size}">
      <span class="placeholder-label">${tr(labels.placeholder)}</span>
      ${title ? `<strong>${tr(title)}</strong>` : ''}
      <p>${tr(alt)}</p>
      ${title ? `<small>${escapeHtml(ratio)}</small>` : ''}
    </div>`;
    if (!src?.trim()) return placeholder;
    return `<div class="media ${size}">
      <img src="${escapeHtml(src)}" alt="${tr(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
      <template>${placeholder}</template>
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
      ${MediaSlot(home.image, true)}
    </section>
    <nav class="shortcuts" aria-label="${tr(labels.services)}">
      ${services.map((service, i) => `<a href="#/services/${escapeHtml(service.id)}">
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
    const link = entry => `<a href="#/${page}/${escapeHtml(entry.id + query)}"${current(entry === item)}>${tr(entry.name)}</a>`;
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
        ${item.image ? MediaSlot(item.image) : ''}
      </article>
    </div>`;
  }

  function ServiceContent(item, paths) {
    const related = item.related?.path === 'industries'
      ? { ...item.related, path: paths.industries } : item.related;
    return `${PageTitle(labels.services, labels.serviceIntro)}${SubMenu('services', item)}
      <section class="service">
        ${MediaSlot(item.image)}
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
        <div class="products">${item.products.map(({ name, image }) =>
          `<figure>${MediaSlot(image)}<figcaption>${tr(name)}</figcaption></figure>`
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
      ${partnerships.map(partner => `<a href="#/partnerships?partner=${escapeHtml(partner.type)}"${current(partner.type === selected)}>${tr(partner.shortcut)}</a>`).join('')}
    </nav>
    <div class="partners">
      ${partnerships.map(partner => `<section tabindex="-1"${partner.type === selected ? ' class="selected-partner"' : ''}>
        ${MediaSlot(partner.image)}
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

  function ContactForm(params, paths) {
    const required = ['type', 'fullName', 'email', 'message'];
    const caption = name => tr(formText[name]) + (required.includes(name)
      ? ' <span class="required" aria-hidden="true">*</span>' : '');
    const input = (name, type = 'text', autocomplete = 'off', placeholder) => {
      const hint = placeholder ? ` placeholder="${tr(placeholder)}"` : '';
      return `<label>${caption(name)}<input name="${name}" type="${type}" autocomplete="${autocomplete}"${hint}${required.includes(name) ? ' required' : ''}></label>`;
    };
    const select = (name, choices) => `<label>${caption(name)}
      <select name="${name}"${required.includes(name) ? ' required' : ''}><option value="">${tr(formText.select)}</option>
      ${Object.entries(choices).map(([key, text]) =>
        `<option value="${escapeHtml(key)}"${params.get(name) === key ? ' selected' : ''}>${tr(text)}</option>`
      ).join('')}</select></label>`;
    const interestField = features.productCategories
      ? select('category', { ...Object.fromEntries(industries.map(item => [item.id, item.name])), other: formText.other })
      : input('productInterest', 'text', 'off', formText.interestPlaceholder);
    return `<form method="post" aria-labelledby="enquiry-title" aria-describedby="preview-note">
      <div class="full">
        <h2 id="enquiry-title">${tr(formText.title)}</h2>
        <p id="preview-note">${tr(formText.preview)}
          <span class="required">* ${tr(formText.required)}</span></p>
      </div>
      ${select('type', enquiryTypes)}${interestField}
      <div class="full draft-switch" aria-live="polite" aria-atomic="true"></div>
      ${input('fullName', 'text', 'name')}${input('email', 'email', 'email')}
      <div class="full">
        <label for="message">${caption('message')}</label>
        <p id="message-hint" aria-live="polite"></p>
        <textarea name="message" id="message" aria-describedby="message-hint" rows="3" required></textarea>
      </div>
      <details class="full"><summary>${tr(formText.optional)}</summary>
        <div class="optional-fields">
          ${input('company', 'text', 'organization')}${input('phone', 'tel', 'tel')}
          ${input('country', 'text', 'country-name')}
          ${Object.keys(extraFields).map(name => input(name)).join('')}
        </div>
      </details>
      <div class="full"><button class="button" type="submit">${tr(formText.submit)} ${arrow}</button>
      <button class="clear-draft" type="button">${tr(formText.clear)}</button>
      <a class="form-privacy" href="#/${escapeHtml(paths.privacy)}">${tr(privacy.title)}</a>
      <p role="status"></p></div>
    </form>`;
  }

  // With categories off, productInterest already covers the supplier's product range.
  const extraFields = {
    market: ['sourcing', 'purchasing', 'brand', 'oem'],
    ...(features.productCategories ? { products: ['supplier'] } : {}),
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
    form.querySelector('#message-hint').textContent = text(enquiryHints[type] || enquiryHints.general);
  }

  function contactValue({ type, value }) {
    const display = text(value).trim();
    if (!display) return tr(labels.pending);
    let href = '';
    if (type === 'email' && /^[^\s@?&]+@[^\s@?&]+$/.test(display)) {
      href = 'mailto:' + encodeURIComponent(display).replace('%40', '@').replaceAll('%2B', '+');
    }
    const number = display.replace(/[\s().-]/g, '');
    if (/^\+?\d+$/.test(number)) {
      if (type === 'tel') href = 'tel:' + number;
      if (type === 'whatsapp') href = 'https://wa.me/' + number.replace(/^\+/, '');
    }
    const target = type === 'whatsapp' ? ' target="_blank" rel="noopener noreferrer"' : '';
    return href ? `<a href="${escapeHtml(href)}"${target}>${escapeHtml(display)}</a>` : escapeHtml(display);
  }

  function Contact(params, paths) {
    return `${PageTitle(labels.contact)}<div class="contact-layout">
      ${ContactForm(params, paths)}
      <aside><h2>${tr(company.brand)}</h2><p>${tr(company.name)}<br>${tr(company.location)}</p>
        <dl>${company.contacts.map(contact =>
          `<dt>${tr(contact.label)}</dt><dd>${contactValue(contact)}</dd>`).join('')}</dl>
      </aside>
    </div>`;
  }

  function Privacy(paths) {
    return `${PageTitle(privacy.title, privacy.intro)}
      <article>${privacy.items.map(([title, copy]) =>
        `<h2>${tr(title)}</h2><p>${tr(copy)}</p>`).join('')}
        ${relatedLink({ path: paths.contact, label: privacy.back })}
      </article>`;
  }

  // Drafts never leave this document. A stored draft cannot override a CTA's selections.
  const drafts = new Map();
  const sharedFields = ['fullName', 'email', 'company', 'phone', 'country'];
  const shared = {};
  function selectionOf(form) {
    const selection = { type: form.elements.namedItem('type').value };
    if (features.productCategories) selection.category = form.elements.namedItem('category').value;
    return selection;
  }
  const draftKey = ({ type, category }) => features.productCategories ? type + '/' + category : type;
  const hasText = key => Object.values(drafts.get(key)?.values ?? {}).some(Boolean);

  function rememberDraft(form, selection = selectionOf(form)) {
    const values = {};
    for (const [name, value] of new FormData(form)) {
      if (name === 'type' || name === 'category') continue;
      if (sharedFields.includes(name)) shared[name] = value;
      else values[name] = value;
    }
    drafts.set(draftKey(selection), { values, expanded: form.querySelector('details').open });
  }

  function restoreDraft(form) {
    const draft = drafts.get(draftKey(selectionOf(form)));
    for (const field of form.querySelectorAll('input, textarea')) {
      field.value = shared[field.name] ?? draft?.values[field.name] ?? '';
    }
    form.querySelector('details').open = draft?.expanded ?? false;
    form.querySelector('.draft-switch').replaceChildren();
    form.querySelector('[role=status]').textContent = '';
    updateEnquiry(form);
    form.querySelectorAll('[required]').forEach(field => {
      field.removeAttribute('aria-invalid');
      validateField(field);
    });
  }

  function confirmDraft(form, name, option) {
    const dialog = document.createElement('dialog');
    dialog.className = 'draft-conflict';
    dialog.setAttribute('aria-labelledby', 'draft-title');
    dialog.setAttribute('aria-describedby', 'draft-note');
    dialog.innerHTML = `<h2 id="draft-title">${escapeHtml(option)}</h2>
      <p id="draft-note">${tr(name === 'type' ? formText.draftType : formText.draftCategory)}</p>
      <div class="actions">
        <button type="button" class="button outline" value="cancel" autofocus>${tr(formText.keepEditing)}</button>
        <button type="button" class="button" value="open">${tr(formText.openDraft)}</button>
        <button type="button" class="button outline" value="replace">${tr(formText.replaceDraft)}</button>
      </div>`;
    form.append(dialog);
    dialog.addEventListener('click', event => {
      if (event.target.matches('button')) dialog.close(event.target.value);
    });
    return new Promise(resolve => {
      dialog.addEventListener('close', () => {
        dialog.remove();
        resolve(dialog.returnValue);
      }, { once: true });
      dialog.showModal();
    });
  }

  function showDraftNotice(form, sourceKey) {
    const notice = form.querySelector('.draft-switch');
    const [type, category] = sourceKey.split('/');
    const categoryOption = category && [...form.elements.namedItem('category').options].find(o => o.value === category);
    const label = [type && text(enquiryTypes[type]), categoryOption?.textContent].filter(Boolean).join(' / ');
    const info = document.createElement('span');
    info.dataset.source = sourceKey;
    info.textContent = text(formText.draftSaved).replace('{draft}', label);
    notice.append(info);

    // Copy only fields supported by both enquiries, never the shared contact details.
    const values = drafts.get(sourceKey).values;
    const fields = [...form.querySelectorAll('input:enabled, textarea')].filter(field => !sharedFields.includes(field.name));
    const matching = fields.filter(field => values[field.name]);
    if (!matching.length || fields.some(field => field.value)) return;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = text(formText.copyDraft);
    copy.addEventListener('click', () => {
      if (fields.some(field => field.value)) return;
      for (const field of matching) {
        field.value = values[field.name];
        const details = field.closest('details');
        if (details) details.open = true;
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
      matching[0].focus();
    });
    notice.append(copy);
  }

  function bindDraft(form) {
    restoreDraft(form);
    let previous = selectionOf(form);
    form.addEventListener('change', async event => {
      const field = event.target;
      if (!field.matches('select')) return;
      // The controls still hold the previous enquiry's details until the new one is restored.
      rememberDraft(form, previous);
      const next = selectionOf(form);
      const open = form.querySelector('details').open;
      // Visiting a selection can save an empty draft. Only actual enquiry text takes precedence.
      const previousKey = draftKey(previous);
      const nextKey = draftKey(next);
      if (!previous[field.name] && hasText(previousKey)) {
        let choice = 'replace';
        if (hasText(nextKey)) {
          // Leave the original selection and both drafts intact until the user confirms.
          const option = field.selectedOptions[0].textContent;
          field.value = previous[field.name];
          choice = await confirmDraft(form, field.name, option);
          if (!form.isConnected || !['open', 'replace'].includes(choice)) return;
          field.value = next[field.name];
        }
        if (choice === 'replace') {
          drafts.set(nextKey, drafts.get(previousKey));
          drafts.delete(previousKey);
        }
      }
      restoreDraft(form);
      if (previous[field.name] && hasText(previousKey)) showDraftNotice(form, previousKey);
      previous = next;
      if (open) form.querySelector('details').open = true;

      // Only public filter identifiers go into the URL, never form text.
      const paths = enquiryPaths({ page: 'contact', params: new URLSearchParams(next) });
      for (const section of ['contact', 'industries', 'privacy']) {
        if (!paths[section]) continue;
        app.querySelectorAll(`a[href^="#/${section}"]`).forEach(link => {
          link.href = '#/' + paths[section];
        });
      }
      replaceRoute(paths.contact);
    });
  }

  function clearDraft(form) {
    if (!window.confirm(text(formText.confirmClear))) return;
    drafts.delete(draftKey(selectionOf(form)));
    for (const name of sharedFields) delete shared[name];
    restoreDraft(form);
    form.elements.namedItem('type').focus();
  }

  function validateField(field) {
    let error = '';
    if (!field.value.trim()) error = text(field.name === 'type' ? formText.chooseType : formText.missing);
    else if (field.validity.typeMismatch) error = text(formText.invalidEmail);
    field.setCustomValidity(error);
    if (field.validity.valid) field.removeAttribute('aria-invalid');
  }

  // Replace this prototype adapter when a delivery service is configured.
  async function submitEnquiry(data) {
    return formText.notice;
  }

  function render(selection) {
    const previous = app.querySelector('form');
    if (previous) rememberDraft(previous);
    const route = getRoute();
    if (selection && route.page === 'contact') route.params = new URLSearchParams(selection);
    const { page, item, params } = route;
    const paths = enquiryPaths(route);
    if (!features.productCategories && ['contact', 'privacy'].includes(page) && params.has('category')) {
      replaceRoute(paths[page]);
    }
    const views = {
      home: Home, about: () => AboutContent(item), services: () => ServiceContent(item, paths),
      industries: () => IndustryContent(item, paths), partnerships: () => PartnershipContent(params),
      contact: () => Contact(params, paths), privacy: () => Privacy(paths)
    };
    document.documentElement.lang = language;
    const title = page === 'privacy' ? privacy.title : navigation[page];
    document.title = [item && text(item.name), text(title), company.brand].filter(Boolean).join(' · ');
    app.innerHTML = `${Header(page, paths)}<main id="main-content" tabindex="-1" class="wrap ${page}">${views[page]()}</main>${Footer(page, paths)}`;
    const form = app.querySelector('form');
    if (form) bindDraft(form);
  }

  function switchLanguage(code) {
    const noticeVisible = Boolean(app.querySelector('[role=status]')?.textContent);
    const menuOpen = app.querySelector('#primary.open');
    const expanded = [...app.querySelectorAll('details')].map(el => el.open);
    language = code;
    try { localStorage.setItem('leleap-language', code); } catch { /* Session only. */ }
    const form = app.querySelector('form');
    const source = form?.querySelector('.draft-switch [data-source]')?.dataset.source;
    const reported = [...app.querySelectorAll('form [aria-invalid="true"]')].map(field => field.name);
    render(form && selectionOf(form));
    if (source) showDraftNotice(app.querySelector('form'), source);
    for (const name of reported) {
      const field = app.querySelector('form').elements.namedItem(name);
      if (!field.validity.valid) field.setAttribute('aria-invalid', 'true');
    }
    if (noticeVisible) app.querySelector('[role=status]').textContent = text(formText.notice);
    if (menuOpen) setMenu(true);
    app.querySelectorAll('details').forEach((el, i) => { el.open = expanded[i]; });
    app.querySelector(`[data-language="${code}"]`).focus({ preventScroll: true });
  }

  function setMenu(open) {
    const button = app.querySelector('.menu-toggle');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = text(open ? labels.close : labels.menu);
    app.querySelector('#primary').classList.toggle('open', open);
  }

  app.addEventListener('error', event => {
    if (!event.target.matches('.media > img')) return;
    const slot = event.target.parentElement;
    slot.replaceWith(slot.querySelector('template').content);
  }, true);

  app.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.dataset.language) switchLanguage(button.dataset.language);
    else if (button?.matches('.menu-toggle')) setMenu(button.getAttribute('aria-expanded') !== 'true');
    else if (button?.matches('.clear-draft')) clearDraft(button.form);
    else if (event.target.closest('a')) {
      setMenu(false);
      const link = event.target.closest('a');
      if (link.matches('.skip-link')) {
        event.preventDefault();
        app.querySelector('main').focus({ preventScroll: true });
        app.querySelector('main').scrollIntoView();
      } else if (link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        if (!focusPartner()) {
          app.querySelector('main').focus({ preventScroll: true });
          window.scrollTo(0, 0);
        }
      }
    }
  });
  app.addEventListener('keydown', event => {
    if (event.key === 'Escape' && app.querySelector('#primary.open')) {
      setMenu(false);
      app.querySelector('.menu-toggle').focus();
    }
  });
  app.addEventListener('invalid', event => {
    event.target.setAttribute('aria-invalid', 'true');
  }, true);
  app.addEventListener('input', event => {
    // Select changes are validated by restoreDraft only once the choice is accepted.
    if (event.target.matches('select')) return;
    if (event.target.required) validateField(event.target);
    const form = event.target.form;
    if (!form) return;
    if (!sharedFields.includes(event.target.name)) form.querySelector('.draft-switch').replaceChildren();
    form.querySelector('[role=status]').textContent = '';
  });
  app.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target;
    const status = form.querySelector('[role=status]');
    const message = await submitEnquiry(Object.fromEntries(new FormData(form)));
    status.textContent = text(message);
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
    const previous = app.querySelector('main');
    const fromSubMenu = document.activeElement?.closest('.sidebar, .tabs');
    render();
    if (focusPartner()) return;
    if (previous) {
      const currentItem = fromSubMenu && app.querySelector('main nav a[aria-current]');
      (currentItem || app.querySelector('main')).focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', showPage);
  showPage();
})();
