(() => {
 const cfg=window.HM_CONFIG||{}, ready=cfg.SUPABASE_URL?.startsWith("https://")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes("PEGA_AQUI");
 const $=s=>document.querySelector(s), login=$("#login-panel"), upload=$("#upload-panel");
 if(!ready){$("#setup-warning").classList.remove("hidden");return;}
 const db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
 const bucket="gallery";
 const msg=(id,t,err=false)=>{const e=$(id);e.textContent=t;e.className="form-message "+(err?"error":"success");};
 async function refresh(){
  const {data,error}=await db.from("gallery").select("*").order("created_at",{ascending:false});
  if(error){$("#admin-list").textContent="No se pudieron cargar las publicaciones.";return;}
  $("#admin-list").innerHTML=data.length?data.map(x=>`<div class="admin-item"><span>${x.media_type==="video"?"▶":"▧"}</span><div><b>${esc(x.title)}</b><small>${new Date(x.created_at).toLocaleDateString("es-GT")}</small></div><button data-id="${x.id}" data-path="${esc(x.storage_path)}" class="delete-button">Eliminar</button></div>`).join(""):"<p class='muted'>Todavía no hay publicaciones.</p>";
  document.querySelectorAll(".delete-button").forEach(b=>b.addEventListener("click",()=>removeItem(b.dataset.id,b.dataset.path)));
 }
 async function state(){
  const {data:{session}}=await db.auth.getSession();
  login.classList.toggle("hidden",!!session);upload.classList.toggle("hidden",!session);
  if(session)refresh();
 }
 $("#login-form").addEventListener("submit",async e=>{e.preventDefault();msg("#login-message","Verificando...");const {error}=await db.auth.signInWithPassword({email:$("#email").value,password:$("#password").value});if(error)msg("#login-message",error.message,true);else{msg("#login-message","Sesión iniciada.");state();}});
 $("#logout").addEventListener("click",async()=>{await db.auth.signOut();state();});
 $("#media-file").addEventListener("change",e=>{const f=e.target.files[0];$("#file-hint").textContent=f?`${f.name} · ${(f.size/1024/1024).toFixed(1)} MB`:"Selecciona una fotografía o video.";});
 $("#upload-form").addEventListener("submit",async e=>{
  e.preventDefault();const file=$("#media-file").files[0];if(!file)return;
  const allowed=["image/jpeg","image/png","image/webp","video/mp4","video/webm"];
  if(!allowed.includes(file.type)){msg("#upload-message","Formato no permitido.",true);return;}
  if(file.size>50*1024*1024){msg("#upload-message","El archivo supera 50 MB. Reduce su tamaño e inténtalo de nuevo.",true);return;}
  const btn=$("#upload-button");btn.disabled=true;btn.textContent="Subiendo...";
  const ext=(file.name.split(".").pop()||"file").toLowerCase().replace(/[^a-z0-9]/g,"");
  const path=`${crypto.randomUUID()}.${ext}`;
  const {error:upErr}=await db.storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false});
  if(upErr){msg("#upload-message","Error al subir: "+upErr.message,true);btn.disabled=false;btn.textContent="Publicar en la galería →";return;}
  const {data:{publicUrl}}=db.storage.from(bucket).getPublicUrl(path);
  const {error:dbErr}=await db.from("gallery").insert({title:$("#title").value.trim(),description:$("#description").value.trim(),media_type:file.type.startsWith("video/")?"video":"image",storage_path:path,public_url:publicUrl,published:true});
  if(dbErr){await db.storage.from(bucket).remove([path]);msg("#upload-message","No se pudo guardar: "+dbErr.message,true);}
  else{msg("#upload-message","¡Publicado correctamente!");$("#upload-form").reset();$("#file-hint").textContent="Selecciona una fotografía o video.";refresh();}
  btn.disabled=false;btn.textContent="Publicar en la galería →";
 });
 async function removeItem(id,path){
  if(!confirm("¿Eliminar esta publicación?"))return;
  const {error:e1}=await db.from("gallery").delete().eq("id",id);
  if(e1){alert("No se pudo eliminar: "+e1.message);return;}
  const {error:e2}=await db.storage.from(bucket).remove([path]);
  if(e2)alert("La publicación se quitó, pero el archivo no pudo borrarse: "+e2.message);
  refresh();
 }
 function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 db.auth.onAuthStateChange(()=>state());state();
})();