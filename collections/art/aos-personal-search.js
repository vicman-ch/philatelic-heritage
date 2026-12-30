(()=>{const form=document.querySelector('form.aos-personal-search');if(!form)return;let entries;const box=document.createElement('section');box.className='search-results';box.hidden=true;box.setAttribute('aria-live','polite');document.querySelector('main').before(box);form.addEventListener('submit',async e=>{e.preventDefault();const q=new FormData(form).get('q').trim();if(!q)return;box.hidden=false;box.replaceChildren();const close=document.createElement('button');close.type='button';close.textContent='Close';close.onclick=()=>{box.hidden=true;form.querySelector('input').focus()};const h=document.createElement('h2');h.textContent='Search: '+q;box.append(close,h);const p=document.createElement('p');p.textContent='Searching…';box.append(p);try{entries=entries||await fetch('aos-search-index.json').then(r=>{if(!r.ok)throw Error();return r.json()});const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();const words=norm(q).split(/\s+/);const hits=entries.map(x=>{const title=norm(x.t),detail=norm(x.d),url=norm(x.u);return {x,score:words.every(w=>(title+' '+detail+' '+url).includes(w))?words.reduce((n,w)=>n+(title.includes(w)?10:1),0):0}}).filter(a=>a.score>0).sort((a,b)=>b.score-a.score);p.textContent=hits.length?hits.length+' matching pages'+(hits.length>50?' · showing the first 50':''):'No matching pages.';const ul=document.createElement('ul');hits.slice(0,50).forEach(({x})=>{const li=document.createElement('li'),a=document.createElement('a'),url=new URL(x.u,document.baseURI);if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))return;a.href=url.href;a.textContent=x.t;li.append(a);ul.append(li)});box.append(ul)}catch(err){p.textContent='The site search index could not be loaded. Please try again.'}box.scrollIntoView({block:'start',behavior:'smooth'})})})();
/* Digital Frame for the personal collection article template.
   Search above is unchanged. Use the same page as the Frame's only source. */
(() => {
  function installCollectionFrame() {
    const nav = document.querySelector('nav.site');
    const collection = document.querySelector('#collection');
    if (!nav || !collection || !collection.querySelector('figure img')) return;
    if (!Array.from(nav.querySelectorAll('a[href]')).some(a => {
      try { return new URL(a.href, location.href).pathname.endsWith('/stampframe.html'); }
      catch (_) { return false; }
    })) {
      const link = document.createElement('a');
      const frameURL = () => {
        const url = new URL('stampframe.html', location.href);
        url.searchParams.set('return', location.href);
        url.searchParams.set('collection', '1');
        return url;
      };
      link.href = frameURL().href;
      link.textContent = 'Digital Frame';
      link.id = 'aos-collection-frame';
      link.addEventListener('click', e => {
        const url = frameURL();
        if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) url.searchParams.set('sameTab', '1');
        link.href = url.href;
      });
      const last = Array.from(nav.querySelectorAll('a[href]')).find(a => a.textContent.trim() === 'Philatelic Heritage');
      if (last) { nav.insertBefore(link, last); nav.insertBefore(document.createTextNode(' · '), last); }
      else { nav.append(document.createTextNode(' · '), link); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installCollectionFrame, {once:true});
  else installCollectionFrame();
})();
