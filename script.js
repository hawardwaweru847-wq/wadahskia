const albumsDiv=document.getElementById('albums');
const player=document.getElementById('player');

async function load(){
 const res=await fetch('/albums');
 const data=await res.json();
 albumsDiv.innerHTML='';
 data.forEach(a=>{
   const d=document.createElement('div');
   d.className='album';
   d.innerText=a.name;
   d.onclick=()=>{
     a.songs.forEach(s=>{
       const btn=document.createElement('div');
       btn.innerText=s;
       btn.onclick=()=>{player.src='/uploads/'+s;player.play();}
       albumsDiv.appendChild(btn);
     });
   }
   albumsDiv.appendChild(d);
 });
}

async function upload(){
 if(document.getElementById('pass').value!=='admin123')return alert('wrong password');
 const form=new FormData();
 form.append('name',document.getElementById('albumName').value);
 form.append('cover',document.getElementById('cover').files[0]);
 for(let f of document.getElementById('songs').files){form.append('songs',f);}
 await fetch('/upload',{method:'POST',body:form});
 load();
}

load();
