(function () {
  const C = window.CFG, LANGS = window.L, $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }, set(v) { try { localStorage.setItem("lang", v); } catch (e) {} } };
  const ok = (v) => v === "ar" || v === "en";
  let lang = [new URLSearchParams(location.search).get("lang"), store.get()].find(ok) || ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");
  const WA_MSG = { en: "Hello Dr. Triesh, I would like to ask about an online consultation.", ar: "مرحبًا د. طريش، أود الاستفسار عن استشارة عبر الإنترنت." };
  const page = document.body.dataset.page;

  let faqCat = 0;
  function renderFaq() {
    const cats = LANGS[lang].faq; faqCat = Math.min(faqCat, cats.length - 1);
    $("faq-tabs").innerHTML = cats.map((c, k) => `<button type="button" class="tab${c.alert ? " alert-tab" : ""}${k === faqCat ? " on" : ""}" data-k="${k}" aria-pressed="${k === faqCat}">${esc(c.cat)}</button>`).join("");
    $("faq").innerHTML = cats[faqCat].items.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p>${f.list ? `<ul>${f.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</details>`).join("");
  }

  function render() {
    const T = LANGS[lang], U = T.ui, h = document.documentElement;
    h.lang = lang; h.dir = T.dir; document.title = page === "cv" ? U.cvHtmlTitle : U.htmlTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = U[el.dataset.i18n]; });
    $("lang-btn").textContent = U.langBtn; $("lang-btn").lang = lang === "ar" ? "en" : "ar";
    $("brand-name").textContent = T.name;

    const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(WA_MSG[lang])}`;
    $("wa-float").href = wa; $("wa-float").textContent = U.wa;
    if ($("wa-hero")) $("wa-hero").href = wa;
    $("f-name").textContent = T.name; $("f-role").textContent = T.role; $("f-loc").textContent = T.location; $("f-walabel").textContent = U.footerWa;
    $("f-phone").textContent = C.phoneShow; $("f-phone").href = wa;
    $("f-mail").textContent = C.email; $("f-mail").href = "mailto:" + C.email;
    const mail = "mailto:" + C.email + "?subject=" + encodeURIComponent(U.mailSubject);
    document.querySelectorAll(".mail-link").forEach((el) => { el.href = mail; el.textContent = C.email; });
    if ($("email-btn")) $("email-btn").href = mail;
    if ($("faq-wa")) { $("faq-wa").href = wa; $("faq-mail").href = mail; }
    if ($("c-wa-num")) { $("c-wa-num").textContent = C.phoneShow; $("c-wa-num").href = wa; $("c-wa-btn").href = wa; $("c-loc").textContent = T.location; }
    if ($("cv-wa")) { $("cv-wa").textContent = C.phoneShow; $("cv-wa").href = wa; }
    $("socials").innerHTML = C.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join("");

    const acc = (g) => `<details class="acc"${g.open ? " open" : ""}><summary>${esc(g.id)}</summary>` + g.items.map((i) => `<div class="item">${i.w ? `<small>${esc(i.w)}</small>` : ""}<b>${esc(i.t)}</b>${i.s ? `<em>${esc(i.s)}</em>` : ""}` + (i.p.length ? `<ul>${i.p.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "") + (i.l ? `<p class="links">${i.l.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(" &middot; ")}</p>` : "") + `</div>`).join("") + `</details>`;

    if (page === "cv") {
      $("cv-sub").textContent = T.cvName + " · " + T.location;
      $("cv-list").innerHTML = T.cv.map(acc).join("");
      $("certs").innerHTML = T.certificates.map((c) => `<li>${esc(c)}</li>`).join("");
      $("keys").innerHTML = T.keys.map((k) => `<span>${esc(k)}</span>`).join("");
      return;
    }

    $("portrait").alt = T.name + ", " + T.role;
    $("trust").innerHTML = U.trust.map((t) => `<li>${esc(t)}</li>`).join("");
    $("summary").innerHTML = T.summary.map((p) => `<p>${esc(p)}</p>`).join("");
    $("stats").innerHTML = T.stats.map((s) => `<div class="stat"><b><bdi dir="ltr">${esc(s.value)}</bdi></b><span>${esc(s.label)}</span></div>`).join("");
    $("service-cards").innerHTML = T.services.map((s) => `<div class="card"><span class="tag">${esc(U.tagOnline)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a href="#book">${esc(U.bookLink)}</a></div>`).join("");
    $("focus").innerHTML = T.focus.map((s) => `<span>${esc(s)}</span>`).join("");
    $("places").innerHTML = T.inPerson.map((p) => `<div class="card"><span class="tag">${esc(p.city)}</span><h3>${esc(p.place)}</h3><p>${esc(p.text)}</p><ul class="hours">${p.hours.map((h) => `<li><span>${esc(h.day)}</span><b>${esc(h.time)}</b></li>`).join("")}</ul></div>`).join("");
    $("online-note").textContent = U.alsoOnline + T.online.join(U.sep) + ".";
    $("steps").innerHTML = U.steps.map((s) => `<li>${esc(s)}</li>`).join("");
    const R = T.research;
    $("r-title").textContent = R.title; $("r-sub").textContent = R.sub;
    $("paper").innerHTML = `<span class="badge">${esc(R.badge)}</span><h3 dir="ltr" lang="en">${esc(R.paperTitle)}</h3><div class="meta"><span>${esc(R.journal)}</span><span>${esc(R.date)}</span><span>${esc(R.role)}</span></div><p>${esc(R.text)}</p><div class="actions"><a class="btn" href="${esc(R.paperUrl)}" target="_blank" rel="noopener">${esc(R.btn)}</a><a class="btn ghost" href="${esc(R.doiUrl)}" target="_blank" rel="noopener" dir="ltr">DOI</a></div>`;
    $("r-cards").innerHTML = R.cards.map((c) => `<div class="card"><h3>${esc(c.t)}</h3><p>${esc(c.x)}</p></div>`).join("");
    $("highlights").innerHTML = T.highlights.map((s) => `<span>${esc(s)}</span>`).join("");
    renderFaq();

    // Google Form: embedded in the page (reloaded only if the form link changes, so typed answers are kept)
    const url = (lang === "ar" && C.formUrlAr) ? C.formUrlAr : C.formUrl, fr = $("frame");
    $("open-form").href = url;
    if (fr.dataset.url !== url) {
      fr.dataset.url = url;
      fr.innerHTML = C.embedForm ? `<iframe src="${esc(url)}?embedded=true" title="Appointment request form" loading="lazy"></iframe>`
        : `<div class="cta-card"><a class="btn big" href="${esc(url)}" target="_blank" rel="noopener"><span>${esc(U.ctaMain)}</span><small>${esc(U.ctaSub)}</small></a></div>`;
    }
  }

  $("lang-btn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; store.set(lang); render(); });
  if ($("print-btn")) {
    $("print-btn").addEventListener("click", () => window.print());
    window.addEventListener("beforeprint", () => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
  }
  if ($("faq-tabs")) $("faq-tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) { faqCat = +t.dataset.k; renderFaq(); } });
  render();
})();
