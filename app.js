(() => {
 const cfg=window.HM_CONFIG||{}, ready=cfg.SUPABASE_URL?.startsWith("https://")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes("PEGA_AQUI");
 const $=s=>document.querySelector(s);
 $("#year").textContent=new Date().getFullYear();
 const contact=window.HM_CONTACT||{};
 if(contact.WHATSAPP) $("#whatsapp").href="https://wa.me/"+contact.WHATSAPP;
 if(contact.FACEBOOK) $("#facebook").href=contact.FACEBOOK;
 if(contact.INSTAGRAM) $("#instagram").href=contact.INSTAGRAM;
 if(!ready){$("#gallery").innerHTML='<div class="empty-state"><span>✳</span><h3>Galería en preparación</h3><p>Pronto podrás ver aquí nuestras impresiones 3D.</p></div>';return;}
 const db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
 async function load(){
  const {data,error}=await db.from("gallery").select("*").eq("published",true).order("created_at",{ascending:false});
  if(error){$("#gallery").innerHTML='<p class="muted">No fue posible cargar la galería. Revisa la configuración.</p>';return;}
  if(!data?.length){$("#gallery").innerHTML='<div class="empty-state"><span>✳</span><h3>Próximamente, nuevas creaciones</h3><p>Estamos preparando la galería de Huehue Maker.</p></div>';return;}
  $("#gallery").innerHTML=data.map(item=>`<article class="work-card"><div class="media-frame">${item.media_type==="video"?`<video controls preload="metadata" src="${safe(item.public_url)}"></video>`:`<img loading="lazy" src="${safe(item.public_url)}" alt="${safe(item.title)}">`}</div><div class="work-info"><h3>${safe(item.title)}</h3><p>${safe(item.description||"")}</p></div></article>`).join("");
 }
 function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 load();
})();