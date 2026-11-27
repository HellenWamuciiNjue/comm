/* CHAMAS – savings groups and merry-go-rounds. Owner: chamas dev.
   NOTE: this tracks contributions only. It never moves real money. */
(()=>{
const SEED=[{id:'c1',name:'Kasarani Mamas Merry-Go-Round',kind:'Merry-go-round',amount:1000,every:'month',members:['Wanjiru','Amina','Mercy'],pot:2000,turn:0},
 {id:'c2',name:'Young Hustlers Table Banking',kind:'Table banking',amount:500,every:'week',members:['Brian','Otieno'],pot:1500,turn:0}];
Hub.register({id:'chamas',icon:'💰',title:'Chamas',color:'#9a6b00',blurb:'Save together. Find a chama or start one.',render(root){
  let list=Hub.store.get('chamas',null);if(!list){list=SEED;Hub.store.set('chamas',list)}
  const save=()=>Hub.store.set('chamas',list),K=n=>'Ksh '+n.toLocaleString();
  const draw=()=>{const n=Hub.store.get('me','');
    root.innerHTML=`<h2>Chamas</h2><p class="lead">Keep every member and every shilling visible. Trust grows when records are open.</p>
    <p class="note">Records only. Send the actual money through your chama's usual way (M-Pesa, bank) and log it here.</p>
    ${list.map(c=>{const mem=c.members.includes(n);return `<article class="card"><h3>${Hub.esc(c.name)}</h3>
      <div class="meta"><span class="chip">${Hub.esc(c.kind)}</span> ${K(c.amount)} every ${Hub.esc(c.every)} · ${c.members.length} members</div>
      <p>Pot now: <b>${K(c.pot)}</b><br>Next to receive: <b>${Hub.esc(c.members[c.turn%c.members.length])}</b></p>
      <div class="row">${mem?`<button data-pay="${c.id}">I contributed ${K(c.amount)}</button>`:`<button data-join="${c.id}">Join this chama</button>`}
      ${n&&n===c.members[0]&&c.pot>0?`<button class="ghost" data-out="${c.id}">Record payout</button>`:''}</div></article>`}).join('')}
    <form class="card stack" data-f="new"><b>Start a chama</b><input name="name" required placeholder="Chama name">
      <select name="kind"><option>Merry-go-round</option><option>Table banking</option><option>Investment group</option><option>Welfare fund</option></select>
      <input type="number" name="amount" min="50" required placeholder="Contribution (Ksh)"><select name="every"><option>week</option><option>month</option></select><button>Create chama</button></form>`;
  };
  root.onclick=e=>{const n=Hub.me();if(!n)return;const g=a=>list.find(c=>c.id===e.target.closest('['+a+']')?.getAttribute(a));
    let c;if(c=g('data-join'))c.members.push(n);else if(c=g('data-pay'))c.pot+=c.amount;else if(c=g('data-out')){c.pot=0;c.turn++}else return;save();draw()};
  root.onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),n=Hub.me();if(!n)return;
    list.push({id:'c'+Date.now(),name:d.get('name').trim(),kind:d.get('kind'),amount:+d.get('amount'),every:d.get('every'),members:[n],pot:0,turn:0});save();draw();Hub.toast('Chama created. You are the first member.')};
  draw();
}});
})();
