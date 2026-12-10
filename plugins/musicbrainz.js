(function () {
'use strict';
window.MusicWavePluginAPI.register({
 id:'nuclear-plugin-musicbrainz',
 activate:function(api) {
  var off=api.registerAction('search',function(){
   var d=api.openDialog({title:'MusicBrainz',subtitle:'Search artists, releases and recordings'});
   var q=document.createElement('input'); q.type='search'; q.placeholder='Artist, album or track'; q.className='mw-plugin-search';
   var type=document.createElement('select');
   ['recording','artist','release'].forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v;type.append(o);});
   var go=document.createElement('button');go.textContent='Search';
   var out=document.createElement('div');d.body.append(q,type,go,out);
   go.onclick=async function(){
    out.textContent='Searching…';
    try {
     var data=await api.serverFetch('/api/musicbrainz/search?q='+encodeURIComponent(q.value)+'&type='+type.value);
     var rows=data.recordings||data.artists||data.releases||[];
     out.replaceChildren();
     rows.slice(0,15).forEach(function(x){var p=document.createElement('p');p.textContent=(x.title||x.name||'Untitled')+(x['artist-credit']?' — '+x['artist-credit'].map(function(a){return a.name||'';}).join(''):'');out.append(p);});
     if(!rows.length)out.textContent='No results.';
    } catch(e){out.textContent=e.message;}
   };
  });
  return function(){off();};
 }
});
})();