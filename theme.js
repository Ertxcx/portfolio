/* Dark/light toggle shared by every page. Remembers the choice and fires
   a "themechange" event so pages can redraw anything theme-dependent. */
(() => {
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  const saved = store.get("theme");
  if (saved) root.dataset.theme = saved;
  else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";

  addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.onclick = () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      store.set("theme", root.dataset.theme);
      dispatchEvent(new Event("themechange"));
    };
  });
})();
