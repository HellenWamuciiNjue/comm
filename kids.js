/* KIDS CORNER – parent-supervised fun. Owner: Kids dev.
   Safety: no open chat for children. Parents post on their behalf. */
(()=>{
const RIDDLES=[['What has hands but cannot clap?','A clock'],['What gets wetter the more it dries?','A towel'],['What has a neck but no head?','A bottle']];
Hub.register({id:'kids',icon:'🧸',title:'Kids Corner',color:'#c25e00',blurb:'Riddles, play ideas and playdates. Parents in charge.',
 render:Hub.board({id:'kids',title:'Kids Corner',blurb:'Riddles, play ideas and playdates, supervised by parents.',anon:false,
 prompt:'Parents: share a play idea, a playdate or a story…',note:'Parents only post here. Never share children’s full names, photos or school details.',
 seed:[['Amina','Playdate at the estate park this Saturday, 10am. Bring water and a ball.',7]],
 extra(el){const r=RIDDLES[new Date().getDate()%RIDDLES.length];
  el.innerHTML=`<div class="card"><b>Riddle of the day</b><p>${r[0]}</p><button class="ghost" id="rv">Show answer</button> <span id="ra"></span></div>`;
  el.querySelector('#rv').onclick=()=>el.querySelector('#ra').textContent=r[1]}})});
})();
