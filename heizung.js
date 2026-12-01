// Heizung Handy-Ansicht - Lader. Laedt immer die aktuelle app.js (ohne Browser-Cache).
(function(){
var u='https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js';
function tag(){var s=document.createElement('script');s.src=u;document.body.appendChild(s);}
if(!window.fetch){tag();return;}
fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.text();}).then(function(t){var s=document.createElement('script');s.textContent=t+'\n//# sourceURL=heizung-app.js';document.body.appendChild(s);}).catch(tag);
})();
