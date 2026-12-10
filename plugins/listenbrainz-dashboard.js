(function () {
'use strict';
window.MusicWavePluginAPI.register({
 id:'nuclear-plugin-listenbrainz-dashboard',
 activate:function(api) {
  var off=api.registerAction('trending',async function(){
   var d=api.openDialog({title:'ListenBrainz',subtitle:'Trending artists'});
   var out=document.createElement('div');out.textContent='Loading…';d.body.append(out);
   try {
    var data=await api.serverFetch('/api/listenbrainz/trending');
    var rows=data.artists||data.payload&&data.payload.artists||[];
    out.replaceChildren();
    rows.slice(0,30).forEach(function(x,i){var p=document.createElement('p');p.textContent=(i+1)+'. '+(x.name||x.artist_name||'Unknown artist');out.append(p);});
   } catch(e){out.textContent=e.message;}
  });
  return function(){off();};
 }
});
})();