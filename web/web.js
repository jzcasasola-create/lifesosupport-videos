{const $=(s,r=document)=>[...r.querySelectorAll(s)];
/* cada video aparece en su fecha de estreno */
$('[data-desde]').forEach(e=>{if(Date.now()>=Date.parse(e.dataset.desde))e.hidden=false});$('[data-hasta]').forEach(e=>e.hidden=Date.now()>=Date.parse(e.dataset.hasta));
$('.g2,.g3').forEach(g=>{const n=$('.c',g).filter(c=>!c.hidden).length;g.className=g.className.replace(/ n\d/,' n'+n);const p=g.closest('.gr');if(p&&!n)p.dataset.vacio=1});
let f='';const pinta=()=>$('.gr').forEach(g=>g.hidden=!!g.dataset.vacio||!!f&&g.dataset.g!==f);pinta();
const bs=$('.tabs button');bs.forEach(b=>b.onclick=()=>{f=b.dataset.f;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));pinta()});
$('.lar').forEach(l=>{const v=$('video',l)[0];$('[data-s]',l).forEach(b=>b.onclick=()=>{const ir=()=>{v.currentTime=+b.dataset.s;v.play().catch(()=>{})};if(v.readyState)ir();else{v.addEventListener('loadedmetadata',ir,{once:true});v.load()}v.scrollIntoView({block:'nearest'})})});
$('.rm').forEach(d=>{addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});addEventListener('keydown',e=>{if(e.key==='Escape')d.open=false})});if(location.hash==='#redes')$('.rm').forEach(d=>d.open=true);
/* instalar como app */
const a=$('.ins')[0],velo=$('.velo')[0],ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,mov=ios||/Android/.test(ua),dentro=/Instagram|FBAN|FBAV|TikTok|musical_ly|Twitter/i.test(ua),app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,m=s=>$(s,a)[0];let ev=null,hecha=false;
const lee=()=>{try{return+localStorage.getItem('lifeso-aviso')||0}catch(e){return 0}},franja=v=>$('.fra').forEach(f=>f.hidden=!v),pon=x=>['.i1','.i2','.i3','.i4','.i5'].forEach(q=>m(q).hidden=q!==x);
const abre=()=>{pon('.i1');m('.si').hidden=false;m('.no').textContent='Ahora no';a.hidden=velo.hidden=false},cierra=()=>{a.hidden=velo.hidden=true;try{localStorage.setItem('lifeso-aviso',Date.now())}catch(e){}};
const guia=x=>{pon(x);m('.si').hidden=true;m('.no').textContent='Entendido'},lista=()=>{hecha=true;franja(false);$('.fi').forEach(b=>b.hidden=true)};
const instala=async()=>{if(ev){const e=ev;ev=null;e.prompt();const r=await e.userChoice;r.outcome==='accepted'?(lista(),a.hidden=velo.hidden=false,guia('.i5')):cierra()}else{a.hidden=velo.hidden=false;guia(dentro?'.i4':ios?'.i2':'.i3')}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});addEventListener('appinstalled',lista);
m('.no').onclick=m('.eq').onclick=velo.onclick=cierra;m('.si').onclick=instala;$('.fi,.fi2').forEach(b=>b.onclick=instala);
if(app)lista();else if(mov||self.PREVIA){franja(true);if((self.PREVIA||document.body.dataset.p==='inicio')&&Date.now()-lee()>7*864e5)setTimeout(()=>hecha||abre(),1200)}
if('serviceWorker'in navigator&&!self.PREVIA&&isSecureContext)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}