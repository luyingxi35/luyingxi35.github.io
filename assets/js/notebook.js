(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s));
  const body = document.body,
    theme = $(".switch"),
    menu = $(".menu");
  const storage = "yingxi-theme-" + body.className;
  try {
    if (localStorage.getItem(storage) === "alt") body.classList.add("alt");
  } catch {}
  function updateTheme() {
    const dark = body.classList.contains("alt");
    theme.title = dark ? "Switch to light mode" : "Switch to dark mode";
    theme.setAttribute("aria-label", theme.title);
  }
  theme.onclick = () => {
    body.classList.toggle("alt");
    try {
      localStorage.setItem(
        storage,
        body.classList.contains("alt") ? "alt" : "default",
      );
    } catch {}
    updateTheme();
  };
  updateTheme();
  function toggleMenu(open) {
    body.classList.toggle("show-nav", open);
    menu.setAttribute("aria-expanded", open);
  }
  menu.onclick = () => toggleMenu(!body.classList.contains("show-nav"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && body.classList.contains("show-nav")) {
      toggleMenu(false);
      menu.focus();
    }
  });
  const tabs = all("nav a"),
    stops = tabs.map((a) => $(a.hash));
  function updateNav() {
    let index = 0;
    stops.forEach((el, j) => {
      if (el.getBoundingClientRect().top < Math.max(108, innerHeight * 0.24))
        index = j;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
      index = tabs.length - 1;
    tabs.forEach((a, j) => {
      if (index === j) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    body.classList.toggle("past", scrollY > 18);
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav);
  updateNav();
  function pressed(b, on, label) {
    b.setAttribute("aria-pressed", on);
    b.querySelector("span").textContent = label;
    b.title = label;
    b.setAttribute("aria-label", label);
  }
  const view = $(".view-toggle");
  view.onclick = () => {
    const compact = $("#publications").classList.toggle("compact");
    pressed(view, !compact, compact ? "Show figures" : "Hide figures");
  };

  const galleries = [all("article.pub"), all("article.project")],
    dialog = $("dialog");
  let figures = galleries[0];
  let index = 0;
  function showFigure(j) {
    index = (j + figures.length) % figures.length;
    const p = figures[index],
      im = p.querySelector("img"),
      big = $(".diagram img");
    big.src = im.src;
    big.alt = im.alt;
    $("dialog h3").textContent = p.querySelector("h3").textContent;
    $(".dialogcontrols span").textContent = index + 1 + " / " + figures.length;
    $(".diagram").classList.remove("full");
    $(".diagram").scrollTo(0, 0);
    if (!dialog.open) dialog.showModal();
  }
  galleries.forEach((group) =>
    group.forEach(
      (p, j) =>
        (p.querySelector(".pub-img").onclick = () => {
          figures = group;
          showFigure(j);
        }),
    ),
  );
  $(".prev").onclick = () => showFigure(index - 1);
  $(".next").onclick = () => showFigure(index + 1);
  $(".close").onclick = () => dialog.close();
  $(".diagram img").onclick = () => $(".diagram").classList.toggle("full");
  dialog.addEventListener("click", (e) => {
    if (
      e.target === dialog &&
      !(
        e.clientX > dialog.getBoundingClientRect().left &&
        e.clientX < dialog.getBoundingClientRect().right &&
        e.clientY > dialog.getBoundingClientRect().top &&
        e.clientY < dialog.getBoundingClientRect().bottom
      )
    )
      dialog.close();
  });
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowRight") showFigure(index + 1);
    if (e.key === "ArrowLeft") showFigure(index - 1);
  };
  let timer;
  all(".copy").forEach(
    (b) =>
      (b.onclick = async () => {
        const mail = b.previousElementSibling.href.slice(7);
        let ok = false;
        try {
          await navigator.clipboard.writeText(mail);
          ok = true;
        } catch {
          const t = document.createElement("textarea");
          t.value = mail;
          t.style.position = "fixed";
          body.append(t);
          t.select();
          ok = document.execCommand("copy");
          t.remove();
          b.focus();
        }
        b.classList.toggle("done", ok);
        $(".toast").textContent = ok ? "Email address copied" : mail;
        $(".toast").classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(() => {
          $(".toast").classList.remove("show");
          all(".done").forEach((x) => x.classList.remove("done"));
        }, 2000);
      }),
  );
})();
