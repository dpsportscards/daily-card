// Next-show banner: reads the schedule JSON your Whatnot scraper already produces.
// Accepts a list of shows, or {shows:[...]}, where each show has a start time
// (start / startTime / date / datetime) and a title (title / name). Hidden if unavailable.
(function(){
  var cfg = window.CAL_CONFIG || {};
  var box = document.querySelector('[data-next-show]');
  if(!box || !cfg.schedule_json_url) return;
  fetch(cfg.schedule_json_url,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(data){
    if(!data) return;
    var shows = Array.isArray(data) ? data : (data.shows || []);
    var now = Date.now(), best = null;
    shows.forEach(function(s){
      var t = Date.parse(s.start || s.startTime || s.date || s.datetime || '');
      var end = t + 3*3600*1000;
      if(!isNaN(t) && end > now && (!best || t < best.t)) best = {t:t, s:s};
    });
    if(!best) return;
    var live = best.t <= now;
    var when = new Date(best.t).toLocaleString('en-US',{weekday:'long',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
    var title = best.s.title || best.s.name || 'Vintage card show';
    var url = best.s.url || cfg.whatnot_url;
    var a = document.createElement('a'); a.href = url;
    a.textContent = live ? 'Live now on Whatnot: ' + title : 'Next show on Whatnot: ' + title + ', ' + when;
    box.appendChild(a); box.hidden = false;
  }).catch(function(){});
})();
