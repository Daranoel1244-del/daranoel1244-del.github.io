{
const TAG = "cafemaison-21";
const link = q => "https://www.amazon.fr/dp/" + encodeURIComponent(q) + (TAG ? "?tag=" + encodeURIComponent(TAG) : "");

const CATS = {auto:"Machine à grain", manu:"Expresso manuelle", caps:"Capsules", douce:"Méthode douce", moulin:"Moulin"};

const P = [
 {id:"magnifica", c:"auto", n:"De'Longhi Magnifica S", f:"Pour un premier broyeur automatique simple et éprouvé.", p:["Moulin intégré, grain frais à chaque tasse","Commandes simples","Buse vapeur manuelle"], m:["Mousse de lait à faire soi-même"], q:"B00400OMU0", top:1},
 {id:"philips3200", c:"auto", n:"Philips série 3200 LatteGo", f:"Pour les amateurs de cappuccino qui veulent un seul bouton.", p:["Système lait automatique","Carafe à lait facile à rincer","Écran tactile clair"], m:["Plus encombrante qu'un modèle de base"], q:"B07M8J529L"},
 {id:"jura", c:"auto", n:"Jura E8", f:"Pour un foyer exigeant qui veut le haut de gamme automatique.", p:["Large choix de recettes","Finitions soignées","Nettoyage automatisé"], m:["Budget élevé"], q:"B0CPHQ81QC"},
 {id:"bambino", c:"manu", n:"Sage Bambino Plus", f:"Pour débuter l'expresso manuel avec une machine compacte.", p:["Chauffe très rapide","Texturation du lait automatique","Petit format"], m:["Demande un bon moulin à côté"], q:"B07G1CW1LG", top:1},
 {id:"barista", c:"manu", n:"Sage Barista Express", f:"Pour tout avoir en un : machine et moulin intégré.", p:["Moulin intégré réglable","Manomètre pour apprendre","Buse vapeur puissante"], m:["Courbe d'apprentissage"], q:"B07B2X1VXZ"},
 {id:"gaggia", c:"manu", n:"Gaggia Classic Evo Pro", f:"Pour les passionnés qui aiment bricoler et durer.", p:["Construction robuste","Porte-filtre professionnel 58 mm","Pièces faciles à trouver"], m:["Réglages à apprendre"], q:"B086H42T3V"},
 {id:"vertuo", c:"caps", n:"Nespresso Vertuo Next", f:"Pour des cafés de plusieurs tailles sans effort.", p:["Du petit expresso au grand mug","Crème abondante","Très simple"], m:["Capsules propriétaires"], q:"B08WJPWY8J", top:1},
 {id:"essenza", c:"caps", n:"Nespresso Essenza Mini", f:"Pour un petit espace et un usage occasionnel.", p:["Très compacte","Prix d'entrée bas","Compatible nombreuses capsules"], m:["Pas de grand format"], q:"B07H8ZK1G6"},
 {id:"aeropress", c:"douce", n:"AeroPress", f:"Pour une excellente tasse partout, même en voyage.", p:["Incassable et léger","Nettoyage en 10 secondes","Très polyvalente"], m:["Une ou deux tasses à la fois"], q:"B0047BIWSK", top:1},
 {id:"v60", c:"douce", n:"Hario V60", f:"Pour le café filtre aromatique et le rituel du matin.", p:["Prix très doux","Tasse claire et parfumée","Plusieurs matériaux"], m:["Demande une bouilloire à bec fin"], q:"B000P4D5HG"},
 {id:"bialetti", c:"douce", n:"Bialetti Moka Express", f:"Pour un café corsé à l'italienne, sans électricité.", p:["Durable, culte","Aucun consommable","Plusieurs tailles"], m:["Non compatible induction (modèle alu)"], q:"B00004RFRU"},
 {id:"encore", c:"moulin", n:"Baratza Encore", f:"Pour moudre frais pour le filtre et les méthodes douces.", p:["Mouture régulière","Réglage simple","Réparable"], m:["Pas idéal pour l'expresso fin"], q:"B0CTTRWTZL", top:1}
];

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const btn = (q, cls) => `<a class="btn${cls ? " " + cls : ""}" href="${esc(link(q))}" target="_blank" rel="sponsored nofollow noopener">Voir le prix sur Amazon</a>`;
const card = x => `<div class="card">
  <span class="tag">${esc(CATS[x.c])}</span>
  <h3>${esc(x.n)}</h3>
  <p class="for">${esc(x.f)}</p>
  <ul>${x.p.map(t=>`<li class="p">${esc(t)}</li>`).join("")}${x.m.map(t=>`<li class="m">${esc(t)}</li>`).join("")}</ul>
  ${btn(x.q)}
</div>`;

if ($("top")) $("top").innerHTML = P.filter(x=>x.top).map(card).join("");

if ($("all")) {
  const fEl = $("filters"), all = $("all");
  let cur = "tous";
  const draw = () => {
    fEl.innerHTML = [["tous","Tous"],...Object.entries(CATS)].map(([k,v])=>`<button data-c="${k}" aria-pressed="${k===cur}">${esc(v)}</button>`).join("");
    all.innerHTML = P.filter(x=>cur==="tous"||x.c===cur).map(card).join("");
  };
  fEl.addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; cur = b.dataset.c; draw(); });
  draw();
}

if ($("effort")) {
  const EF = [["Capsules",15],["Machine à grain",30],["Méthode douce",60],["Expresso manuelle",90]];
  $("effort").innerHTML = EF.map(([n,v])=>`<div class="bar"><span>${n}</span><i style="width:${v}%"></i></div>`).join("");
}

if ($("res")) {
  const ans = {boisson:"lait", temps:"zero", budget:"moyen"};
  const pick = () => {
    const {boisson:b, temps:t, budget:g} = ans;
    let id;
    if (b==="filtre") id = g==="petit" ? "v60" : "encore";
    else if (t==="zero") id = g==="petit" ? "essenza" : g==="moyen" ? (b==="lait" ? "vertuo" : "magnifica") : (b==="lait" ? "philips3200" : "jura");
    else id = g==="petit" ? (b==="espresso" ? "bialetti" : "aeropress") : g==="moyen" ? "bambino" : (b==="lait" ? "barista" : "gaggia");
    const x = P.find(p=>p.id===id);
    $("res").innerHTML = `<h3>Notre conseil : ${esc(x.n)}</h3><p>${esc(x.f)}</p>${btn(x.q, "main")}`;
  };
  const opts = document.querySelectorAll(".opts");
  const sync = () => opts.forEach(o => o.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", ans[o.dataset.k]===b.dataset.v)));
  opts.forEach(o => o.addEventListener("click", e => {
    const b = e.target.closest("button"); if(!b) return; ans[o.dataset.k] = b.dataset.v; sync(); pick();
  }));
  sync(); pick();
}
}
