(function () {
'use strict';
window.MusicWavePluginAPI.register({
 id:'nuclear-plugin-discogs',
 activate:function(api) {
  var off=api.registerAction('search',function(){
   var d=api.openDialog({title:'Discogs',subtitle:'Search music releases'});
   var q=document.createElement('input');q.type='search';q.placeholder='Artist or release';q.className='mw-plugin-search';
   var go=document.createElement('button');go.textContent='Search';
   var out=document.createElement('div');d.body.append(q,go,out);
   go.onclick=async function(){
    out.textContent='Searching…';
    try {
     var data=await api.serverFetch('/api/discogs/search?q='+encodeURIComponent(q.value));
     out.replaceChildren();
     (data.results||[]).slice(0,15).forEach(function(x){var p=document.createElement('p');p.textContent=(x.title||'Untitled')+' ('+(x.year||'year unknown')+')';out.append(p);});
    } catch(e){out.textContent=e.message;}
   };
  });
  return function(){off();};
 }
});
})();