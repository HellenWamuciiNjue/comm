/* HOME – landing page. Owner: front-end lead. */
Hub.register({id:'home',icon:'🏡',title:'Home',color:'#4b5bd1',render(root){
  const n=(k)=>Hub.store.get(k,[]).length;
  const tiles=Hub.sections.filter(s=>s.id!=='home').map(s=>`<a class="tile" href="#${s.id}" style="--c:${s.color}"><span style="font-size:30px">${s.icon}</span><b>${Hub.esc(s.title)}</b>${Hub.esc(s.blurb||'')}</a>`).join('');
  root.innerHTML=`<section class="hero"><h1>Karibu. Nobody here goes it alone.</h1>
  <p class="lead">Ask for help, join a chama, talk it out, or clean up the street with neighbours.</p>
  <a class="btn" href="#services">I need something done</a> <a class="btn" href="#volunteer" style="--c:#2f8f5b">I can volunteer</a></section>
  <p class="meta" style="color:var(--mut)">${n('services:requests')} requests posted · ${n('chamas')} chamas · ${n('volunteer:events')} clean-ups planned</p>
  <div class="grid">${tiles}</div>`;
}});
