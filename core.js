/* CORE – shared tools. Owner: lead dev. Corner files only use window.Hub. */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Storage: localStorage for now. To go live, replace get/set with Firebase/Supabase calls.
const store={
  get(k,d){try{const v=localStorage.getItem('hub:'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('hub:'+k,JSON.stringify(v))}catch(e){}}
};
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const me=()=>{const i=document.getElementById('who');const n=(i?i.value:store.get('me','')).trim().slice(0,30);
  if(!n){toast('Type your name in the box at the top first');if(i)i.focus();return null}store.set('me',n);return n};
let tt;const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3500)};

const sections=[];
const register=s=>sections.push(s); // {id,title,color,blurb,render(root)}

/* Reusable discussion board – used by Girl Talk, Men's Corner, Digital Mums, Kids */
function board(o){
  return root=>{
    const key='board:'+o.id;
    let posts=store.get(key,null);
    if(!posts){posts=o.seed.map((s,i)=>({id:'s'+i,name:s[0],text:s[1],ts:Date.now()-(i+1)*36e5,likes:s[2]||0,replies:[]}));store.set(key,posts)}
    const save=()=>store.set(key,posts);
    const draw=()=>{
      root.innerHTML=`<h2>${esc(o.title)}</h2><p class="lead">${esc(o.blurb)}</p>
      ${o.note?`<p class="note">${esc(o.note)}</p>`:''}
      <form class="card" data-f="post"><textarea name="t" required maxlength="500" placeholder="${esc(o.prompt)}" aria-label="Your post"></textarea>
      <div class="row">${o.anon?'<label><input type="checkbox" name="a" style="width:auto"> Post anonymously</label>':'<span></span>'}<button>Share</button></div></form>
      ${o.extra?`<div id="extra"></div>`:''}
      ${posts.map(p=>`<article class="card"><div class="meta"><b>${esc(p.name)}</b> · ${ago(p.ts)}</div>
        <p>${esc(p.text)}</p><button class="ghost ${p.liked?'on':''}" data-like="${p.id}">❤ ${p.likes}</button>
        ${p.replies.map(r=>`<div class="reply"><b>${esc(r.name)}</b>: ${esc(r.text)}</div>`).join('')}
        <form data-f="reply" data-id="${p.id}" class="row"><input name="t" required maxlength="300" placeholder="Reply kindly" aria-label="Reply" style="flex:1"><button class="ghost">Reply</button></form></article>`).join('')}`;
      if(o.extra)o.extra(root.querySelector('#extra'));
    };
    root.onsubmit=e=>{
      e.preventDefault();const f=e.target,d=new FormData(f),t=String(d.get('t')).trim();if(!t)return;
      if(f.dataset.f==='post'){const name=d.get('a')?'Anonymous':me();if(!name)return;posts.unshift({id:'p'+Date.now(),name,text:t,ts:Date.now(),likes:0,replies:[]})}
      else{const name=me();if(!name)return;posts.find(p=>p.id===f.dataset.id).replies.push({name,text:t})}
      save();draw();
    };
    root.onclick=e=>{const b=e.target.closest('[data-like]');if(!b)return;const p=posts.find(x=>x.id===b.dataset.like);p.likes+=p.liked?-1:1;p.liked=!p.liked;save();draw()};
    draw();
  };
}

function route(){
  const id=location.hash.slice(1)||'home',s=sections.find(x=>x.id===id)||sections[0];
  const v=document.getElementById('view');v.style.setProperty('--c',s.color);
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.id===s.id));
  v.onclick=v.onsubmit=null;v.innerHTML='';s.render(v);window.scrollTo(0,0);
}
addEventListener('DOMContentLoaded',()=>{
  document.getElementById('nav').innerHTML=sections.map(s=>`<a href="#${s.id}" data-id="${s.id}" style="--c:${s.color}">${s.icon} ${esc(s.title)}</a>`).join('');
  const w=document.getElementById('who');w.value=store.get('me','');w.oninput=()=>store.set('me',w.value.trim().slice(0,30));
  addEventListener('hashchange',route);route();
});
window.Hub={esc,store,ago,me,toast,register,board,sections};
})();
