// function setTheme(e) {
//   localStorage.setItem("theme", e);
//   let Theme = localStorage.getItem("theme");
//   document.body.className = Theme;
//   console.log(e);
// }

// let theme = localStorage.getItem("theme");
// setTheme(theme);

// document.getElementById("theme-1-btn").addEventListener("click", () => {
//   setTheme("theme-01-ocean");
// });
// document.getElementById("theme-2-btn").addEventListener("click", () => {
//   setTheme("theme-02-forest");
// });
// document.getElementById("theme-3-btn").addEventListener("click", () => {
//   setTheme("theme-03-plum");
// });

// document.getElementById("theme-4-btn").addEventListener("click", () => {
//   setTheme("theme-04-warm-graphite");
// });
// document.getElementById("theme-5-btn").addEventListener("click", () => {
//   setTheme("theme-05-wine");
// });
// document.getElementById("theme-6-btn").addEventListener("click", () => {
//   setTheme("theme-06-brutal");
// });
// document.getElementById("theme-7-btn").addEventListener("click", () => {
//   setTheme("theme-07-neon");
// });
// document.getElementById("theme-8-btn").addEventListener("click", () => {
//   setTheme("theme-08-deepsea");
// });
// document.getElementById("theme-9-btn").addEventListener("click", () => {
//   setTheme("theme-09-colorblock");
// });
// document.getElementById("theme-10-btn").addEventListener("click", () => {
//   setTheme("theme-10-terminal");
// });
// document.getElementById("theme-11-btn").addEventListener("click", () => {
//   setTheme("theme-11-graphite");
// });
// document.getElementById("theme-12-btn").addEventListener("click", () => {
//   setTheme("theme-12-cobalt");
// });
// document.getElementById("theme-13-btn").addEventListener("click", () => {
//   setTheme("theme-13-emerald");
// });



function setTheme(e) {
  localStorage.setItem("theme", e);
  let Theme = localStorage.getItem("theme");
  document.body.className = Theme;
  // console.log(e);
}

let theme = localStorage.getItem("theme");
let th = !theme ? "theme-01-ocean" : theme
setTheme(th);

document.getElementById("theme-1-btn").addEventListener("click", () => {
  setTheme( "theme-01-ocean");
});
document.getElementById("theme-2-btn").addEventListener("click", () => {
  setTheme("theme-02-forest");
});
document.getElementById("theme-3-btn").addEventListener("click", () => {
  setTheme("theme-03-plum");
});
document.getElementById("theme-4-btn").addEventListener("click", () => {
  setTheme("theme-04-warm-graphite");
});
document.getElementById("theme-5-btn").addEventListener("click", () => {
  setTheme("theme-05-wine");
});
document.getElementById("theme-6-btn").addEventListener("click", () => {
  setTheme("theme-06-brutal");
});
document.getElementById("theme-7-btn").addEventListener("click", () => {
  setTheme("theme-07-neon");
});
document.getElementById("theme-8-btn").addEventListener("click", () => {
  setTheme("theme-08-deepsea");
});
document.getElementById("theme-9-btn").addEventListener("click", () => {
  setTheme("theme-09-colorblock");
});
document.getElementById("theme-10-btn").addEventListener("click", () => {
  setTheme("theme-10-terminal");
});
document.getElementById("theme-11-btn").addEventListener("click", () => {
  setTheme("theme-11-graphite");
});
document.getElementById("theme-12-btn").addEventListener("click", () => {
  setTheme("theme-12-cobalt");
});
document.getElementById("theme-13-btn").addEventListener("click", () => {
  setTheme("theme-13-emerald");
});
document.getElementById("theme-14-btn").addEventListener("click", () => {
  setTheme("theme-14-contrast");
});
document.getElementById("theme-15-btn").addEventListener("click", () => {
  setTheme("theme-15-violet");
});
document.getElementById("theme-16-btn").addEventListener("click", () => {
  setTheme("theme-16-deep-teal");
});
document.getElementById("theme-17-btn").addEventListener("click", () => {
  setTheme("theme-17-jade");
});
document.getElementById("theme-18-btn").addEventListener("click", () => {
  setTheme("theme-18-pine");
});
document.getElementById("theme-19-btn").addEventListener("click", () => {
  setTheme("theme-19-ocean");
});
document.getElementById("theme-20-btn").addEventListener("click", () => {
  setTheme("theme-20-azure");
});
document.getElementById("theme-21-btn").addEventListener("click", () => {
  setTheme("theme-21-royal");
});
document.getElementById("theme-22-btn").addEventListener("click", () => {
  setTheme("theme-22-indigo");
});
document.getElementById("theme-23-btn").addEventListener("click", () => {
  setTheme("theme-23-violet");
});
document.getElementById("theme-24-btn").addEventListener("click", () => {
  setTheme("theme-24-purple");
});
document.getElementById("theme-25-btn").addEventListener("click", () => {
  setTheme("theme-25-orchid");
});
document.getElementById("theme-26-btn").addEventListener("click", () => {
  setTheme("theme-26-plum-magenta");
});
document.getElementById("theme-27-btn").addEventListener("click", () => {
  setTheme("theme-27-steel");
});
document.getElementById("theme-28-btn").addEventListener("click", () => {
  setTheme("theme-28-neutral");
});
document.getElementById("theme-29-btn").addEventListener("click", () => {
  setTheme("theme-29-light-neutral");
});
document.getElementById("theme-30-btn").addEventListener("click", () => {
  setTheme("theme-30-slate-blue");
});
document.getElementById("theme-31-btn").addEventListener("click", () => {
  setTheme("theme-31-mint-dark");
});
document.getElementById("theme-32-btn").addEventListener("click", () => {
  setTheme("theme-32-vivid-cyan");
});
document.getElementById("theme-33-btn").addEventListener("click", () => {
  setTheme("theme-33-electric-blue");
});
document.getElementById("theme-34-btn").addEventListener("click", () => {
  setTheme("theme-34-vivid-emerald");
});
document.getElementById("theme-35-btn").addEventListener("click", () => {
  setTheme("theme-35-vivid-violet");
});
document.getElementById("theme-36-btn").addEventListener("click", () => {
  setTheme("theme-36-vivid-magenta");
});
document.getElementById("theme-37-btn").addEventListener("click", () => {
  setTheme("theme-37-teal-blue");
});
document.getElementById("theme-38-btn").addEventListener("click", () => {
  setTheme("theme-38-navy-soft");
});
document.getElementById("theme-39-btn").addEventListener("click", () => {
  setTheme("theme-39-white-cards-blue");
});
document.getElementById("theme-40-btn").addEventListener("click", () => {
  setTheme("theme-40-white-cards-green");
});
document.getElementById("theme-41-btn").addEventListener("click", () => {
  setTheme("theme-41-white-cards-purple");
});
document.getElementById("theme-42-btn").addEventListener("click", () => {
  setTheme("theme-42-white-cards-cyan");
});
document.getElementById("theme-43-btn").addEventListener("click", () => {
  setTheme("theme-43-colorblock-indigo");
});
document.getElementById("theme-44-btn").addEventListener("click", () => {
  setTheme("theme-44-brutal-teal");
});
document.getElementById("theme-45-btn").addEventListener("click", () => {
  setTheme("theme-45-terminal-green");
});
document.getElementById("theme-46-btn").addEventListener("click", () => {
  setTheme("theme-46-airy-blue");
});
document.getElementById("theme-47-btn").addEventListener("click", () => {
  setTheme("theme-47-airy-sky");
});
document.getElementById("theme-48-btn").addEventListener("click", () => {
  setTheme("theme-48-airy-teal");
});
document.getElementById("theme-49-btn").addEventListener("click", () => {
  setTheme("theme-49-airy-mint");
});
document.getElementById("theme-50-btn").addEventListener("click", () => {
  setTheme("theme-50-airy-violet");
});
document.getElementById("theme-51-btn").addEventListener("click", () => {
  setTheme("theme-51-airy-magenta");
});
document.getElementById("theme-52-btn").addEventListener("click", () => {
  setTheme("theme-52-pastel-blue");
});
document.getElementById("theme-53-btn").addEventListener("click", () => {
  setTheme("theme-53-pastel-aqua");
});
document.getElementById("theme-54-btn").addEventListener("click", () => {
  setTheme("theme-54-pastel-mint");
});
document.getElementById("theme-55-btn").addEventListener("click", () => {
  setTheme("theme-55-pastel-lavender");
});
document.getElementById("theme-56-btn").addEventListener("click", () => {
  setTheme("theme-56-pastel-pink");
});
document.getElementById("theme-57-btn").addEventListener("click", () => {
  setTheme("theme-57-pastel-periwinkle");
});
document.getElementById("theme-58-btn").addEventListener("click", () => {
  setTheme("theme-58-navy-sidebar");
});
document.getElementById("theme-59-btn").addEventListener("click", () => {
  setTheme("theme-59-teal-sidebar");
});
document.getElementById("theme-60-btn").addEventListener("click", () => {
  setTheme("theme-60-indigo-sidebar");
});
document.getElementById("theme-61-btn").addEventListener("click", () => {
  setTheme("theme-61-graphite-sidebar");
});
document.getElementById("theme-62-btn").addEventListener("click", () => {
  setTheme("theme-62-green-sidebar");
});
document.getElementById("theme-63-btn").addEventListener("click", () => {
  setTheme("theme-63-plum-sidebar");
});
document.getElementById("theme-64-btn").addEventListener("click", () => {
  setTheme("theme-64-tinted-lilac");
});
document.getElementById("theme-65-btn").addEventListener("click", () => {
  setTheme("theme-65-tinted-sky");
});
document.getElementById("theme-66-btn").addEventListener("click", () => {
  setTheme("theme-66-colorblock-blue");
});
document.getElementById("theme-67-btn").addEventListener("click", () => {
  setTheme("theme-67-colorblock-teal");
});
document.getElementById("theme-68-btn").addEventListener("click", () => {
  setTheme("theme-68-brutal-blue");
});
document.getElementById("theme-69-btn").addEventListener("click", () => {
  setTheme("theme-69-brutal-lilac");
});
document.getElementById("theme-70-btn").addEventListener("click", () => {
  setTheme("theme-70-soft-round-blue");
});
document.getElementById("theme-71-btn").addEventListener("click", () => {
  setTheme("theme-71-soft-round-mint");
});
document.getElementById("theme-72-btn").addEventListener("click", () => {
  setTheme("theme-72-minimal-white");
});
document.getElementById("theme-73-btn").addEventListener("click", () => {
  setTheme("theme-73-mono-white");
});
document.getElementById("theme-74-btn").addEventListener("click", () => {
  setTheme("theme-74-terminal-light");
});
document.getElementById("theme-75-btn").addEventListener("click", () => {
  setTheme("theme-75-tinted-aqua");
});
document.getElementById("theme-76-btn").addEventListener("click", () => {
  setTheme("theme-76-volt-split");
});
document.getElementById("theme-77-btn").addEventListener("click", () => {
  setTheme("theme-77-ultraviolet-dawn");
});
document.getElementById("theme-78-btn").addEventListener("click", () => {
  setTheme("theme-78-arctic-terminal");
});
document.getElementById("theme-79-btn").addEventListener("click", () => {
  setTheme("theme-79-neon-tokyo");
});
document.getElementById("theme-80-btn").addEventListener("click", () => {
  setTheme("theme-80-sky-chrome");
});
document.getElementById("theme-81-btn").addEventListener("click", () => {
  setTheme("theme-81-dark-mixed");
});
document.getElementById("theme-82-btn").addEventListener("click", () => {
  setTheme("theme-82-dark-softer");
});
document.getElementById("theme-83-btn").addEventListener("click", () => {
  setTheme("theme-83-teal-warm");
});
document.getElementById("theme-84-btn").addEventListener("click", () => {
  setTheme("theme-84-calm-slate");
});
document.getElementById("theme-85-btn").addEventListener("click", () => {
  setTheme("theme-85-solid-modern");
});
document.getElementById("theme-86-btn").addEventListener("click", () => {
  setTheme("theme-86-mint-plum");
});
document.getElementById("theme-87-btn").addEventListener("click", () => {
  setTheme("theme-87-sea-coral");
});
document.getElementById("theme-88-btn").addEventListener("click", () => {
  setTheme("theme-88-berry-lime");
});
document.getElementById("theme-89-btn").addEventListener("click", () => {
  setTheme("theme-89-navy-peach");
});
document.getElementById("theme-90-btn").addEventListener("click", () => {
  setTheme("theme-90-forest-lilac");
});
document.getElementById("theme-91-btn").addEventListener("click", () => {
  setTheme("theme-91-wine-aqua");
});
document.getElementById("theme-92-btn").addEventListener("click", () => {
  setTheme("theme-92-indigo-citrus");
});
document.getElementById("theme-93-btn").addEventListener("click", () => {
  setTheme("theme-93-teal-magenta");
});
document.getElementById("theme-94-btn").addEventListener("click", () => {
  setTheme("theme-94-copper-slate");
});
document.getElementById("theme-95-btn").addEventListener("click", () => {
  setTheme("theme-95-ocean-sunset");
});