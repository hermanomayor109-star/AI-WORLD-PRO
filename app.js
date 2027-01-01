const tools = [
  {id:"chatgpt",name:"ChatGPT",maker:"OpenAI",category:"Chat",desc:"Assistant polyvalent pour apprendre, écrire, réfléchir et programmer.",url:"https://chatgpt.com/",letter:"C",color:"#78dfb4"},
  {id:"gemini",name:"Gemini",maker:"Google",category:"Chat",desc:"Assistant IA de Google pour discuter, comprendre et créer.",url:"https://gemini.google.com/",letter:"G",color:"#8ac8ff"},
  {id:"claude",name:"Claude",maker:"Anthropic",category:"Chat",desc:"Assistant utile pour rédiger, analyser et travailler sur des idées.",url:"https://claude.ai/",letter:"A",color:"#e9b58e"},
  {id:"deepseek",name:"DeepSeek",maker:"DeepSeek",category:"Chat",desc:"Assistant conversationnel orienté raisonnement et programmation.",url:"https://chat.deepseek.com/",letter:"D",color:"#9b9aff"},
  {id:"copilot",name:"Copilot",maker:"Microsoft",category:"Chat",desc:"Assistant de Microsoft pour les questions, la recherche et la création.",url:"https://copilot.microsoft.com/",letter:"M",color:"#83d6ec"},
  {id:"mistral",name:"Le Chat",maker:"Mistral AI",category:"Chat",desc:"Assistant conversationnel développé par Mistral AI.",url:"https://chat.mistral.ai/",letter:"✦",color:"#ffbd78"},
  {id:"perplexity",name:"Perplexity",maker:"Perplexity AI",category:"Recherche",desc:"Moteur de réponse qui aide à explorer le Web avec des sources.",url:"https://www.perplexity.ai/",letter:"P",color:"#72d9d0"},
  {id:"huggingchat",name:"HuggingChat",maker:"Hugging Face",category:"Chat",desc:"Interface pour découvrir et essayer des modèles ouverts.",url:"https://huggingface.co/chat/",letter:"H",color:"#f4ce72"},
  {id:"designer",name:"Image Creator",maker:"Microsoft",category:"Images",desc:"Crée des images à partir d'une description textuelle.",url:"https://www.microsoft.com/en-us/microsoft-365/microsoft-designer",letter:"I",color:"#a99bff"},
  {id:"firefly",name:"Adobe Firefly",maker:"Adobe",category:"Images",desc:"Outils de création et de retouche d'images par IA.",url:"https://firefly.adobe.com/",letter:"F",color:"#f39a9a"},
  {id:"ideogram",name:"Ideogram",maker:"Ideogram",category:"Images",desc:"Génération d'images, affiches et visuels avec du texte.",url:"https://ideogram.ai/",letter:"I",color:"#8bd5ff"},
  {id:"canva",name:"Canva",maker:"Canva",category:"Images",desc:"Conception graphique avec des fonctions IA selon le forfait.",url:"https://www.canva.com/",letter:"C",color:"#83d8ce"},
  {id:"pika",name:"Pika",maker:"Pika",category:"Vidéo",desc:"Outils de génération et de transformation vidéo par IA.",url:"https://pika.art/",letter:"P",color:"#f5a2cf"},
  {id:"runway",name:"Runway",maker:"Runway",category:"Vidéo",desc:"Création et édition vidéo assistées par intelligence artificielle.",url:"https://runwayml.com/",letter:"R",color:"#b4a2ff"},
  {id:"suno",name:"Suno",maker:"Suno",category:"Audio",desc:"Génère des chansons à partir d'une description ou d'un texte.",url:"https://suno.com/",letter:"S",color:"#f4a8a8"},
  {id:"udio",name:"Udio",maker:"Udio",category:"Audio",desc:"Création musicale assistée par IA.",url:"https://www.udio.com/",letter:"U",color:"#f6c078"},
  {id:"githubcopilot",name:"GitHub Copilot",maker:"GitHub",category:"Code",desc:"Assistant de programmation avec une formule gratuite limitée.",url:"https://github.com/features/copilot",letter:"⌘",color:"#b5c3d7"},
  {id:"replit",name:"Replit",maker:"Replit",category:"Code",desc:"Éditeur de code en ligne avec des outils IA.",url:"https://replit.com/",letter:"R",color:"#f0a36c"}
];

const grid = document.getElementById("toolsGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const title = document.getElementById("listTitle");
const eyebrow = document.getElementById("listEyebrow");
const toast = document.getElementById("toast");
let category = "Toutes";
let view = "home";
let favorites = new Set(JSON.parse(localStorage.getItem("aiwp-favorites") || "[]"));

function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(()=>toast.classList.remove("show"),2200);
}
function saveFavorites(){
  localStorage.setItem("aiwp-favorites",JSON.stringify([...favorites]));
}
function render(){
  const q = search.value.trim().toLocaleLowerCase("fr");
  let list = tools.filter(t => {
    const matchesCategory = category === "Toutes" || t.category === category;
    const matchesView = view !== "favorites" || favorites.has(t.id);
    const matchesSearch = !q || [t.name,t.maker,t.category,t.desc].join(" ").toLocaleLowerCase("fr").includes(q);
    return matchesCategory && matchesView && matchesSearch;
  });
  if(view==="home" && category==="Toutes" && !q) list=list.slice(0,9);
  grid.innerHTML = list.map(t=>`
    <article class="tool-card">
      <div class="tool-top">
        <span class="tool-logo" style="background:${t.color}">${escapeHtml(t.letter)}</span>
        <div><div class="tool-name">${escapeHtml(t.name)}</div><div class="tool-maker">${escapeHtml(t.maker)} · ${escapeHtml(t.category)}</div></div>
        <button class="favorite ${favorites.has(t.id)?"on":""}" data-favorite="${t.id}" aria-label="${favorites.has(t.id)?"Retirer des":"Ajouter aux"} favoris">${favorites.has(t.id)?"★":"☆"}</button>
      </div>
      <p class="tool-desc">${escapeHtml(t.desc)}</p>
      <div class="tool-bottom"><span class="free-tag">ACCÈS GRATUIT*</span><a class="open-link" href="${t.url}" target="_blank" rel="noopener noreferrer">Ouvrir le service ↗</a></div>
    </article>`).join("");
  count.textContent = `${list.length} outil${list.length>1?"s":""}`;
  empty.classList.toggle("hidden",list.length!==0);
  grid.classList.toggle("hidden",list.length===0);
  title.textContent = view==="favorites"?"Mes favoris":category==="Toutes"?"Les IA à découvrir":category;
  eyebrow.textContent = view==="favorites"?"TA SÉLECTION":category==="Toutes"?"SÉLECTION AI WORLD PRO":"CATÉGORIE";
}
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
document.addEventListener("click",e=>{
  const fav=e.target.closest("[data-favorite]");
  if(fav){
    const id=fav.dataset.favorite;
    favorites.has(id)?favorites.delete(id):favorites.add(id);
    saveFavorites();render();notify(favorites.has(id)?"Ajouté aux favoris":"Retiré des favoris");return;
  }
  const cat=e.target.closest("[data-category]");
  if(cat){
    category=cat.dataset.category;view="all";
    document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("selected",x===cat));
    document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.view==="all"));
    render();return;
  }
  const nav=e.target.closest("[data-view]");
  if(nav){
    view=nav.dataset.view;category="Toutes";
    document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("selected",x.dataset.category==="Toutes"));
    document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===nav));
    document.getElementById("sidebar").classList.remove("open");
    render();
  }
});
search.addEventListener("input",render);
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.addEventListener("keydown",e=>{
  if(e.key==="/" && document.activeElement!==search && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}
  if(e.key==="Escape"){search.value="";search.blur();render();document.getElementById("sidebar").classList.remove("open");}
});
if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
render();
