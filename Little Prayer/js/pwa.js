window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.installPrompt=e;});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});}
