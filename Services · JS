/* SERVICES – post a job, neighbours respond. Owner: services dev. */
(()=>{
const CATS=['Plumbing','Electrical','Cleaning','Hair & beauty','Childcare','Tutoring','Transport','Catering','Tech help','Repairs','Errands'];
const SEED=[{name:'Wanjiru',skills:['Cleaning','Errands'],area:'Kasarani'},{name:'Otieno',skills:['Plumbing','Repairs','Electrical'],area:'Roysambu'},
 {name:'Amina',skills:['Hair & beauty','Catering'],area:'Embakasi'},{name:'Brian',skills:['Tech help','Tutoring'],area:'Kilimani'},{name:'Mercy',skills:['Childcare','Errands'],area:'Ruaka'}];
Hub.register({id:'services',icon:'🛠️',title:'Services',color:'#1f8a70',blurb:'Post a job. Neighbours who can help show up fast.',render(root){
  const S=Hub.store;let reqs=S.get('services:requests',[]),pros=S.get('services:providers',SEED);
  const save=()=>{S.set('services:requests',reqs);S.set('services:providers',pros)};
  const draw=()=>{
    root.innerHTML=`<h2>Services</h2><p class="lead">Need a hand? Post it. Neighbours with the right skill are alerted straight away.</p>
    <form class="card" data-f="req"><div class="stack">
      <select name="cat" aria-label="Service needed">${CATS.map(c=>`<option>${c}</option>`).join('')}</select>
      <textarea name="t" required placeholder="What do you need done, and when?"></textarea>
      <input name="area" required placeholder="Your area (e.g. Kasarani)"></div>
      <div class="row"><label><input type="checkbox" name="u" style="width:auto"> It is urgent</label><button>Post request</button></div></form>
    ${reqs.length?'':'<p class="note">No requests yet. Post the first one above.</p>'}
    ${reqs.map(r=>`<article class="card"><span class="chip">${Hub.esc(r.cat)}</span> ${r.urgent?'<span class="chip urgent">Urgent</span>':''}
      <p>${Hub.esc(r.t)}</p><div class="meta">${Hub.esc(r.name)} · ${Hub.esc(r.area)} · ${Hub.ago(r.ts)}</div>
      ${r.helpers.map(h=>`<div class="reply">✅ <b>${Hub.esc(h)}</b> can help</div>`).join('')}
      <div class="row"><button class="ghost" data-help="${r.id}">I can help</button>${r.done?'<span>Done ✔</span>':`<button class="ghost" data-done="${r.id}">Mark done</button>`}</div></article>`).join('')}
    <details class="card"><summary><b>Offer your skills</b> (get alerted for matching requests)</summary>
    <form data-f="pro" class="stack" style="margin-top:10px"><input name="area" required placeholder="Your area">
    <div>${CATS.map(c=>`<label style="margin-right:12px;display:inline-block"><input type="checkbox" name="s" value="${c}" style="width:auto"> ${c}</label>`).join('')}</div>
    <button>Join as a helper</button></form></details>`;
  };
  root.onsubmit=e=>{e.preventDefault();const f=e.target,d=new FormData(f),name=Hub.me();if(!name)return;
    if(f.dataset.f==='req'){
      const cat=d.get('cat'),m=pros.filter(p=>p.skills.includes(cat));
      const r={id:'r'+Date.now(),name,cat,t:String(d.get('t')).trim(),area:String(d.get('area')).trim(),urgent:!!d.get('u'),ts:Date.now(),helpers:[],done:false};
      reqs.unshift(r);save();draw();Hub.toast(m.length?`Alerting ${m.length} neighbour${m.length>1?'s':''} who do ${cat}…`:'Posted. We will alert helpers as they join.');
      // Demo only: simulates an instant reply. Replace with real push/SMS notifications.
      if(m.length)setTimeout(()=>{r.helpers.push(m[0].name+' ('+m[0].area+')');save();if(location.hash==='#services')draw();Hub.toast(m[0].name+' replied to your request')},1800);
    }else{const s=d.getAll('s');if(!s.length)return Hub.toast('Pick at least one skill');pros.push({name,skills:s,area:String(d.get('area')).trim()});save();draw();Hub.toast('You are now a helper. Thank you!')}
  };
  root.onclick=e=>{const h=e.target.closest('[data-help]'),x=e.target.closest('[data-done]');
    if(h){const n=Hub.me();const r=reqs.find(q=>q.id===h.dataset.help);if(n&&!r.helpers.includes(n)){r.helpers.push(n);save();draw()}}
    if(x){reqs.find(q=>q.id===x.dataset.done).done=true;save();draw()}};
  draw();
}});
})();
