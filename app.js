/**
 * Renders window.RESUME_DATA into a crisp 2-page A4 layout
 * and wires up recruiter-friendly web actions (Copy Email, Theme, Print).
 */
(function () {
  const data = window.RESUME_DATA;
  const root = document.getElementById("resume-root");

  if (!data || !root) {
    return;
  }

  function esc(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5L12 11.85 19.8 6H4.2Zm15.8 2.1-7.4 5.55a1 1 0 0 1-1.2 0L4 8.1V18h16V8.1Z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 2h9A1.5 1.5 0 0 1 18 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5v-17A1.5 1.5 0 0 1 7.5 2ZM12 19.8a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z"/></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
    website: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 9h-3.1a15.3 15.3 0 0 0-1.18-5.02A8.03 8.03 0 0 1 18.93 11ZM12 4.04c.83 1.2 1.48 2.97 1.82 4.96h-3.64c.34-1.99.99-3.76 1.82-4.96ZM4.26 14a8.1 8.1 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A8.03 8.03 0 0 1 5.07 16Zm2.95-8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.3 15.3 0 0 0 8.02 8ZM12 19.96c-.83-1.2-1.48-2.97-1.82-4.96h3.64c-.34 1.99-.99 3.76-1.82 4.96Zm2.34-6.96H9.66a14.4 14.4 0 0 1 0-4h4.68a14.4 14.4 0 0 1 0 4Zm.26 6.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.1 8.1 0 0 1 0 4h-3.38Z"/></svg>`
  };

  function renderHeader(basics) {
    if (!basics) return "";
    const photoHtml = basics.photo
      ? `
        <div class="header-photo-wrap">
          <img
            class="header-photo"
            src="${esc(basics.photo)}"
            alt="${esc(basics.name)}"
            loading="eager"
            decoding="sync"
          />
        </div>
      `
      : "";

    return `
      <header class="resume-header">
        <div class="header-text">
          <h1 class="resume-name">${esc(basics.name)}</h1>
          ${basics.headline ? `<p class="resume-headline">${esc(basics.headline)}</p>` : ""}
          ${basics.summary ? `<p class="resume-summary">${esc(basics.summary)}</p>` : ""}
        </div>
        ${photoHtml}
      </header>
    `;
  }

  function renderContactStrip(basics) {
    const c = (basics && basics.contact) || {};
    const items = [];

    if (c.email) {
      items.push(`
        <li class="contact-item">
          <span class="contact-icon">${ICONS.email}</span>
          <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>
        </li>
      `);
    }
    if (c.phone) {
      const telHref = c.phone.replace(/[^+\d]/g, "");
      items.push(`
        <li class="contact-item">
          <span class="contact-icon">${ICONS.phone}</span>
          <a href="tel:${esc(telHref)}">${esc(c.phone)}</a>
        </li>
      `);
    }
    if (c.location) {
      items.push(`
        <li class="contact-item">
          <span class="contact-icon">${ICONS.location}</span>
          <span>${esc(c.location)}</span>
        </li>
      `);
    }
    if (c.github && c.github.url) {
      items.push(`
        <li class="contact-item">
          <span class="contact-icon">${ICONS.github}</span>
          <a href="${esc(c.github.url)}" target="_blank" rel="noopener noreferrer">${esc(c.github.label || "GitHub")}</a>
        </li>
      `);
    }
    if (c.website && c.website.url) {
      items.push(`
        <li class="contact-item">
          <span class="contact-icon">${ICONS.website}</span>
          <a href="${esc(c.website.url)}" target="_blank" rel="noopener noreferrer">${esc(c.website.label || c.website.url)}</a>
        </li>
      `);
    }

    if (!items.length) return "";
    return `
      <section class="contact-strip" aria-label="Contact information">
        <ul class="contact-list">${items.join("")}</ul>
      </section>
    `;
  }

  function renderExperience(items) {
    if (!Array.isArray(items) || !items.length) return "";
    const entries = items
      .map((job) => {
        const bullets =
          Array.isArray(job.highlights) && job.highlights.length
            ? `<ul class="dash-list">${job.highlights.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
            : "";

        return `
          <article class="entry">
            <h3 class="entry-role">${esc(job.role)}</h3>
            ${job.company ? `<p class="entry-org">${esc(job.company)}</p>` : ""}
            ${job.dates ? `<p class="entry-date">${esc(job.dates)}</p>` : ""}
            ${bullets && job.highlightsLabel ? `<p class="entry-micro-label">${esc(job.highlightsLabel)}</p>` : ""}
            ${bullets}
          </article>
        `;
      })
      .join("");

    return `
      <section class="resume-section">
        <h2 class="section-title">Work Experience</h2>
        ${entries}
      </section>
    `;
  }

  function renderEducation(items) {
    if (!Array.isArray(items) || !items.length) return "";
    const entries = items
      .map(
        (edu) => `
          <article class="entry">
            <h3 class="entry-role">${esc(edu.degree)}</h3>
            ${edu.institution ? `<p class="entry-org">${esc(edu.institution)}</p>` : ""}
            ${edu.dates ? `<p class="entry-date">${esc(edu.dates)}</p>` : ""}
            ${edu.details ? `<p class="entry-details">${esc(edu.details)}</p>` : ""}
          </article>
        `
      )
      .join("");

    return `
      <section class="resume-section">
        <h2 class="section-title">Education</h2>
        ${entries}
      </section>
    `;
  }

  function renderCategorizedSkills(categories) {
    if (!Array.isArray(categories) || !categories.length) return "";
    const groupsHtml = categories
      .map(
        (group) => `
          <div class="skill-group">
            <h3 class="skill-group-title">${esc(group.category)}</h3>
            <ul class="skills-grid">
              ${(group.items || []).map((skill) => `<li>${esc(skill)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    return `
      <section class="resume-section">
        <h2 class="section-title">Skills</h2>
        ${groupsHtml}
      </section>
    `;
  }

  function renderInterests(items) {
    if (!Array.isArray(items) || !items.length) return "";
    return `
      <section class="resume-section">
        <h2 class="section-title">Interests</h2>
        <div class="interests-list">
          ${items.map((item) => `<span class="interest-pill">${esc(item)}</span>`).join("")}
        </div>
      </section>
    `;
  }

  function renderProjectList(title, items) {
    if (!Array.isArray(items) || !items.length) return "";
    const entries = items
      .map((proj) => {
        const linkHtml =
          proj.link && proj.link.url
            ? `<a class="project-live-link" href="${esc(proj.link.url)}" target="_blank" rel="noopener noreferrer">${esc(proj.link.label || proj.link.url)}</a>`
            : "";

        const metaRow =
          proj.meta || linkHtml
            ? `<div class="project-meta-row">${proj.meta ? `<span>${esc(proj.meta)}</span>` : ""}${linkHtml}</div>`
            : "";

        const techHtml = proj.tech
          ? `<p class="project-tech"><strong>Tech:</strong> ${esc(proj.tech)}</p>`
          : "";

        const bullets =
          Array.isArray(proj.highlights) && proj.highlights.length
            ? `<ul class="dash-list">${proj.highlights.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
            : "";

        return `
          <article class="project-entry">
            <h3 class="project-title">${esc(proj.name)}</h3>
            ${metaRow}
            ${techHtml}
            ${bullets}
          </article>
        `;
      })
      .join("");

    return `
      <section class="resume-section">
        <h2 class="section-title">${esc(title)}</h2>
        ${entries}
      </section>
    `;
  }

  // Page 1: Header + Contact Strip + Experience & Education (Left) + Categorized Skills & Interests (Right)
  const page1Html = `
    <div class="resume-page" aria-label="Resume Page 1">
      ${renderHeader(data.basics)}
      ${renderContactStrip(data.basics)}
      <div class="resume-body">
        <div class="resume-column">
          ${renderExperience(data.experience)}
          ${renderEducation(data.education)}
        </div>
        <div class="resume-column">
          ${renderCategorizedSkills(data.skillCategories)}
          ${renderInterests(data.interests)}
        </div>
      </div>
    </div>
  `;

  // Page 2: Continuation Header + Personal Projects (Left) + School Projects (Right)
  const page2Html = `
    <div class="resume-page" aria-label="Resume Page 2">
      <div class="page-continuation-header">
        <span class="continuation-name">${esc(data.basics && data.basics.name)}</span>
        <span class="continuation-meta">Projects Portfolio &bull; Page 2 of 2</span>
      </div>
      <div class="resume-body resume-body--projects">
        <div class="resume-column">
          ${renderProjectList("Personal Projects", data.personalProjects)}
        </div>
        <div class="resume-column">
          ${renderProjectList("School Projects", data.schoolProjects)}
        </div>
      </div>
    </div>
  `;

  root.innerHTML = page1Html + page2Html;

  // Set clean document title (used as default PDF filename when saving)
  if (data.basics && data.basics.name) {
    document.title = `${data.basics.name} — CV`;
    const toolbarTitle = document.getElementById("toolbar-title");
    if (toolbarTitle) {
      toolbarTitle.textContent = data.basics.name;
    }
  }

  // Footer year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Print / Download PDF button
  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // One-click Copy Email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  const srStatus = document.getElementById("sr-status");
  const email = data.basics && data.basics.contact && data.basics.contact.email;

  if (copyBtn && email) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }

      if (copyLabel) copyLabel.textContent = "Email Copied!";
      if (srStatus) srStatus.textContent = `Copied ${email} to clipboard.`;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        if (copyLabel) copyLabel.textContent = "Copy Email";
      }, 2000);
    });
  }

  // Web-only Dark / Light mode toggle
  const themeBtn = document.getElementById("theme-toggle");
  if (localStorage.getItem("cv-theme") === "dark") {
    document.body.classList.add("dark");
  }
  function syncThemeLabel() {
    if (!themeBtn) return;
    themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(
        "cv-theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
      syncThemeLabel();
    });
  }
})();
