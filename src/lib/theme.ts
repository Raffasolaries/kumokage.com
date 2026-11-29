/**
 * Runs before first paint (inline in <head>): defaults to dark Sumi ink on first visit
 * unless the visitor explicitly saved "light" via the theme toggle. Prevents flash on load.
 */
export const THEME_INIT_SCRIPT = `(function(){var m="dark";try{var s=localStorage.getItem("kumokage-theme");if(s==="light"||s==="dark"){m=s}}catch(e){}document.documentElement.classList.toggle("dark",m==="dark")})()`;

export const THEME_COLORS = [
  { media: "(prefers-color-scheme: dark)", color: "#0e1217" },
  { media: "(prefers-color-scheme: light)", color: "#0e1217" },
];
