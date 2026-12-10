(function () {
'use strict';
window.MusicWavePluginAPI.register({
 id:'nuclear-plugin-deezer-dashboard',
 activate:function(api) {
  var off=api.registerAction('charts',async function(){
   var d=api.openDialog({title:'Deezer charts',subtitle:'Popular tracks'});
   var out=document.createElement('div');out.textContent='Loading…';d.body.append(out);
   try {
    var data=await api.serverFetch('/api/deezer/charts');out.replaceChildren();
    (data.data||[]).slice(0,20).forEach(function(t){
     var row=document.createElement('p');row.textContent=t.title+' — '+(t.artist&&t.artist.name||'');
     if(t.preview){var a=document.createElement('audio');a.controls=true;a.src=t.preview;row.append(document.createElement('br'),a);}
     out.append(row);
    });
   } catch(e){out.textContent=e.message;}
  });
  return function(){off();};
 }
});
})();