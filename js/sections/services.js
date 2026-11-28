
/* SERVICES – Firebase-powered community requests and helpers */

(()=>{
const CATS=['Plumbing','Electrical','Cleaning','Hair & beauty','Childcare','Tutoring','Transport','Catering','Tech help','Repairs','Errands'];

const SEED=[
  {name:'Wanjiru',skills:['Cleaning','Errands'],area:'Kasarani'},
  {name:'Otieno',skills:['Plumbing','Repairs','Electrical'],area:'Roysambu'},
  {name:'Amina',skills:['Hair & beauty','Catering'],area:'Embakasi'},
  {name:'Brian',skills:['Tech help','Tutoring'],area:'Kilimani'},
  {name:'Mercy',skills:['Childcare','Errands'],area:'Ruaka'}
];

Hub.register({
  id:'services',
  icon:'🛠️',
  title:'Services',
  color:'#1f8a70',
  blurb:'Post a job. Neighbours who can help show up fast.',

  render(root){

    const db=window.db;

    if(!db){
      root.innerHTML='<div class="card"><h2>Firebase connection unavailable</h2><p>Please refresh the page and try again.</p></div>';
      return;
    }

    let reqs=[];
    let pros=SEED;
    let loading=true;

    const requestsRef=db.collection('serviceRequests');
    const providersRef=db.collection('serviceProviders');

    const draw=()=>{

      root.innerHTML=`
        <h2>Services</h2>

        <p class="lead">
          Need a hand? Post it. Neighbours with the right skill
          can see your request and offer help.
        </p>

        <form class="card" data-f="req">
          <div class="stack">

            <select name="cat" aria-label="Service needed">
              ${CATS.map(c=>`<option>${Hub.esc(c)}</option>`).join('')}
            </select>

            <textarea name="t" required maxlength="1000"
              placeholder="What do you need done, and when?"></textarea>

            <input name="area" required maxlength="100"
              placeholder="Your area (e.g. Kasarani)">
          </div>

          <div class="row">
            <label>
              <input type="checkbox" name="u" style="width:auto">
              It is urgent
            </label>
            <button>Post request</button>
          </div>
        </form>

        ${loading?'<p class="note">Loading community requests…</p>':''}

        ${!loading&&!reqs.length?
          '<p class="note">No requests yet. Post the first one above.</p>':''}

        ${reqs.map(r=>`
          <article class="card">

            <span class="chip">${Hub.esc(r.cat)}</span>
            ${r.urgent?'<span class="chip urgent">Urgent</span>':''}

            <p>${Hub.esc(r.t)}</p>

            <div class="meta">
              ${Hub.esc(r.name||'Neighbour')}
              · ${Hub.esc(r.area)}
              · ${Hub.ago(r.ts||Date.now())}
            </div>

            ${r.helpers.map(h=>`
              <div class="reply">
                🤝 <b>${Hub.esc(h)}</b> can help
              </div>
            `).join('')}

            <div class="row">
              ${r.done
                ?'<span>Completed ✔</span>'
                :`
                  <button class="ghost" data-help="${r.id}">
                    I can help
                  </button>

                  <button class="ghost" data-done="${r.id}">
                    Mark done
                  </button>
                `}
            </div>

          </article>
        `).join('')}

        <details class="card">
          <summary><b>Offer your skills</b></summary>

          <form data-f="pro" class="stack" style="margin-top:10px">

            <input name="area" required maxlength="100"
              placeholder="Your area">

            <div>
              ${CATS.map(c=>`
                <label style="margin-right:12px;display:inline-block">
                  <input type="checkbox" name="s" value="${Hub.esc(c)}"
                    style="width:auto">
                  ${Hub.esc(c)}
                </label>
              `).join('')}
            </div>

            <button>Join as a helper</button>
          </form>
        </details>
      `;
    };

    // LIVE REQUESTS FROM FIREBASE
    requestsRef.onSnapshot(snapshot=>{

      reqs=snapshot.docs.map(doc=>({
        id:doc.id,
        ...doc.data()
      }));

      reqs.sort((a,b)=>(b.ts||0)-(a.ts||0));

      loading=false;
      draw();

    },error=>{
      console.error('Requests loading error:',error);
      loading=false;
      draw();
      Hub.toast('Could not load requests. Check Firebase rules.');
    });

    // LIVE HELPER REGISTRATIONS FROM FIREBASE
    providersRef.onSnapshot(snapshot=>{

      pros=snapshot.docs.map(doc=>({
        id:doc.id,
        ...doc.data()
      }));

    },error=>{
      console.error('Helpers loading error:',error);
    });

    // POST REQUEST OR REGISTER AS HELPER
    root.onsubmit=async e=>{

      e.preventDefault();

      const f=e.target;
      const d=new FormData(f);
      const name=Hub.me();

      if(!name)return;

      try{

        if(f.dataset.f==='req'){

          const cat=String(d.get('cat'));
          const description=String(d.get('t')).trim();
          const area=String(d.get('area')).trim();
          const urgent=d.get('u')==='on';

          await requestsRef.add({
            name,
            cat,
            t:description,
            area,
            urgent,
            ts:Date.now(),
            helpers:[],
            done:false
          });

          f.reset();

          Hub.toast('Your request has been shared with the community!');

        }else if(f.dataset.f==='pro'){

          const skills=d.getAll('s');
          const area=String(d.get('area')).trim();

          if(!skills.length){
            Hub.toast('Pick at least one skill');
            return;
          }

          await providersRef.add({
            name,
            skills,
            area,
            ts:Date.now()
          });

          f.reset();

          Hub.toast('You are now registered as a community helper!');

        }

      }catch(error){

        console.error('Firebase save error:',error);

        Hub.toast('Could not save. Check your Firebase Firestore rules.');

      }

    };

    // HELP AND MARK COMPLETED
    root.onclick=async e=>{

      const h=e.target.closest('[data-help]');
      const x=e.target.closest('[data-done]');

      try{

        if(h){

          const name=Hub.me();
          if(!name)return;

          const r=reqs.find(q=>q.id===h.dataset.help);
          if(!r)return;

          if(r.helpers.includes(name)){
            Hub.toast('You have already offered to help.');
            return;
          }

          await requestsRef.doc(r.id).update({
            helpers:firebase.firestore.FieldValue.arrayUnion(name)
          });

          Hub.toast('Your offer to help has been shared!');

        }

        if(x){

          const r=reqs.find(q=>q.id===x.dataset.done);
          if(!r)return;

          await requestsRef.doc(r.id).update({
            done:true
          });

          Hub.toast('Request marked completed!');

        }

      }catch(error){

        console.error('Firebase update error:',error);

        Hub.toast('Could not update. Check Firebase rules.');

      }

    };

    draw();

  }
});

})();
