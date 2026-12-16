export const THEME_STORAGE_KEY = "portfolio-theme";

export const themeScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=sessionStorage.getItem(k);var d=s!=="light";document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
