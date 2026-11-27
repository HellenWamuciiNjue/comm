/* VOLUNTEER – community clean-ups and giving time. Owner: volunteer dev. */
(()=>{
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const SEED=()=>[{id:'v1',title:'Estate clean-up and drain clearing',where:'Main gate, Kasarani',date:day(3),goal:25,people:['Wanjiru']},
 {id:'v2',title:'Plant trees at the school fence',where:'Roysambu Primary',date:day(10),goal:15,people:[]}];
Hub.register({id:'volunteer',icon:'🌱',title:'Volunteer',color:'#2f8f5b',blurb:'Clean up, plant, mentor. Show up for your street.',render(root){
  let ev=Hub.store.get('volunteer:events',null);if(!ev){ev=SEED();Hub.store.set('volunteer:events',ev)}
  const save=()=>Hub.store.set('volunteer:events',ev);
  const draw=()=>{const n=Hub.store.get('me','');
    root.innerHTML=`<h2>Volunteer</h2><p class="lead">Many hands make a clean street. Join an event or start one.</p>
    ${ev.sort((a,b)=>a.date.localeCompare(b.date)).map(v=>{const joined=v.people.includes(n),pct=Math.min(100,v.people.length/v.goal*100);
      return `<article class="card"><h3>${Hub.esc(v.title)}</h3><div class="meta">${v.date} · ${Hub.esc(v.where)}</div>
      <div class="bar"><i style="width:${pct}%"></i></div><div class="row"><span>${v.people.length} of ${v.goal} volunteers</span>
      <button class="${joined?'ghost on':''}" data-join="${v.id}">${joined?'You are in ✔ (tap to leave)':'Count me in'}</button></div></article>`}).join('')}
    <form class="card stack" data-f="ev"><b>Start an event</b><input name="title" required placeholder="What are we doing?">
      <input name="where" required placeholder="Where to meet"><input type="date" name="date" required min="${day(0)}">
      <input type="number" name="goal" min="2" value="10" aria-label="Volunteers needed"><button>Post event</button></form>`;
  };
  root.onclick=e=>{const b=e.target.closest('[data-join]');if(!b)return;const n=Hub.me();if(!n)return;
    const v=ev.find(x=>x.id===b.dataset.join);v.people=v.people.includes(n)?v.people.filter(p=>p!==n):[...v.people,n];save();draw()};
  root.onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),n=Hub.me();if(!n)return;
    ev.push({id:'v'+Date.now(),title:d.get('title').trim(),where:d.get('where').trim(),date:d.get('date'),goal:+d.get('goal')||10,people:[n]});save();draw();Hub.toast('Event posted')};
  draw();
}});
})();
