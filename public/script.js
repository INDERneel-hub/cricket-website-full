document.addEventListener('DOMContentLoaded',()=>{
  const path = location.pathname;
  if(path==='/' || path==='/index.html'){
    // nothing extra on home
  } else if(path.includes('scores')){
    fetch('/api/live-scores').then(r=>r.json()).then(data=>{
      const el = document.getElementById('scores-list');
      if(!el) return;
      el.innerHTML = data.matches.map(m=>`<div class="card"><h3>${m.teams}</h3><p><strong>${m.score}</strong> — ${m.status}</p></div>`).join('');
    });
  } else if(path.includes('matches')){
    fetch('/api/upcoming').then(r=>r.json()).then(data=>{
      const el = document.getElementById('matches-list');
      if(!el) return;
      el.innerHTML = data.upcoming.map(m=>`<div class="card"><h3>${m.teams}</h3><p>${m.date} — ${m.venue}</p></div>`).join('');
    });
  } else if(path.includes('players')){
    fetch('/api/players').then(r=>r.json()).then(data=>{
      const el = document.getElementById('players-list');
      if(!el) return;
      el.innerHTML = data.players.map(p=>`<div class="card"><h3>${p.name}</h3><p>${p.role} — ${p.country}</p></div>`).join('');
    });
  } else if(path.includes('news')){
    fetch('/api/news').then(r=>r.json()).then(data=>{
      const el = document.getElementById('news-list');
      if(!el) return;
      el.innerHTML = data.news.map(n=>`<div class="card"><h3>${n.title}</h3><p>${n.excerpt}</p></div>`).join('');
    });
  }
});