/* ==========================================================================
   QUIZ "¿No sabés qué perfume elegir?"
   - Una pregunta por pantalla, pasa sola a la siguiente al tocar.
   - Al final recomienda perfumes del catálogo (sin precios ni carrito) y
     lleva al inicio para elegir Mayorista o Minorista.
   - Los aromas (dulce, fresco, etc.) salen solos de la DESCRIPCIÓN de cada
     perfume ("Familia. Notas: ..."). Si cargás un perfume nuevo con buena
     descripción, el quiz ya lo tiene en cuenta.
   - Abajo podés corregir a mano: para quién es (MUJER / UNISEX; el resto se
     toma como hombre) y a qué perfume famoso se parece (PARECIDOS).
     Escribí el nombre igual que en el catálogo.
   ========================================================================== */

const QUIZ_MUJER = [
  "9AM Pour Femme EDP","9PM Pour Femme EDP","Freya EDP","Durrat Al Aros EDP","Sabah Al Ward EDP","Sabah Al Ward Sugar EDP",
  "Sabah Al Ward Valentine EDP","Shagaf Al Ward EDP","Thahaani EDP","Club De Nuit Bling EDP","Club De Nuit Intense Woman EDP",
  "Club De Nuit Lionheart Woman EDP","Club De Nuit Maleka","Club De Nuit Woman EDP","Odyssey Candee EDP","Odyssey Marshmellow EDP",
  "Bharara Niche Femme EDP","Bharara Rose EDP","Mast Rome Extradose Pour Femme EDP","Afeef EDP","Affection EDP",
  "Ajwad Pink To Pink EDP","Ajwad EDP","Ameerat Al Arab EDP","Ameerat Al Arab Prive Rose EDP","Amethyst EDP","Angham EDP",
  "Angham Second Song EDP","Fakhar Gold EDP","Fakhar Rose EDP","Habik Pink EDP","Hayaati Florence EDP","Her Confession EDP",
  "Mayar Cherry EDP","Mayar Intense EDP","Mayar Pink EDP","Noble Blush EDP","Petra EDP","Pisa EDP","Qimmah For Women EDP",
  "Ramz Silver EDP","Rave Now Pink EDP","Remas EDP","Sakeena EDP","Sehr EDP","Sublime EDP","Sutoor EDP","The Kingdom Women EDP",
  "Victoria EDP","Yara Candy EDP","Yara EDP","Yara Elixir EDP","Yara Moi EDP","Yara Tous EDP","Bad Femme EDP","Candid Tonight EDP",
  "Delilah Blanc EDP","Delilah Pour Femme EDP","Glacier Bella EDP","Kismet Women EDP","La Vivacite EDP","La Vivacite Intensa EDP",
  "Leonie EDP","Olivia EDP","Pink Velvet EDP","Reyna EDP","Rose Origami EDP","Rose Seduction EDP","So Candid Pour Femme EDP",
  "Fayora EDP","Minya EDP","Marshmellow Blush EDP","Rifaaqat Adorn EDP","Hawas Diva EDP","Hawas For Her EDP","Hawas Pink EDP",
  "Rayhaan Aura EDP","Rayhaan Ayka EDP","Rayhaan Pacific Aura EDP","Fatima Pink Extrait DP","24 Carat White EDP"
];
const QUIZ_UNISEX = [
  "Thurathi Electric EDP","Thurathi Purple EDP","Thurathi Red EDP","Amber Oud Carbon Edition EDP","Amber Oud Dubai Night Extrait DP",
  "Amber Oud Gold Edition EDP","Amber Oud Ruby Edition EDP","Amber Oud Ultra Violet EDP","Club De Nuit Untold EDP","Club De Nuit Precieux",
  "Club De Nuit Precieux IV Extrait DP","Club De Nuit Oud Parfum","Odyssey Aoud EDP","Odyssey Bahamas EDP","Odyssey Dubai Chocolate EDP",
  "Odyssey Go Mango EDP","Odyssey Limoni EDP","Cocoa Morado EDP","Eclair Affair EDP","Melingue EDP","Divin Aoud EDP","Azzure Aoud EDP",
  "Veneno Bianco EDP","Vulcan Baie EDP","Vulcan Feu EDP","Vulcan Sable EDP","Island Extrait DP","Island Vanilla Dunes Extrait DP",
  "Ameer Al Oudh EDP","Ana Abiyedh EDP","Ana Abiyedh Rouge EDP","Art Of Universe EDP","Eclaire Banoffi EDP","Eclaire EDP",
  "Eclaire Pistache EDP","Give Me Gourmand Berry On Top EDP","Give Me Gourmand Choco Overdose EDP","Give Me Gourmand Cookie Crave EDP",
  "Give Me Gourmand Mallow Madness EDP","Give Me Gourmand Vainilla Freak EDP","Give Me Gourmand Whipped Pleasure EDP",
  "Khamrah Dukhan EDP","Khamrah EDP","Khamrah Qahwa EDP","Khamrah Waha EDP","Dynasty EDP","Eternal Oud EDP","Opulent Dubai EDP",
  "Oud For Glory EDP","Teriaq EDP","Teriaq Intense EDP","Honor y Glory EDP","Nebras EDP","Nebras Elixir EDP","24 Carat Pure Gold EDP",
  "Ajayeb Dubai EDP","Ramz Gold EDP","Musaman White Intense EDP","Rave Now White EDP","Confidential Gold EDP","Al Noble Wazeer EDP",
  "La Collection D'Antiques 1910 EDP","Dark Aoud EDP","La Rouge Baroque EDP","Philos Pura EDP","Philos Shine","Philos Rosso EDP",
  "Philos Opus Noir EDP","Exquisite Club EDP","Sensual Vainilla (EDP)","Smooky Touch EDP","Khair Confection EDP","Khair Fusion EDP",
  "Khair Pistacho EDP","Molten Caramel EDP","Taskeen Lactea EDP","Rifaaqat EDP","Nitro Red EDP","Tiramisu Caramel EDP","Tiramisu Coco EDP",
  "Hawas Tropical EDP","Hawas Malibu EDP","Rayhaan Vibe Tropical EDP","Rayhaan Jungle Vibe EDP","Rayhaan Pharaoh EDP",
  "Rayhaan Obsidian EDP","Momento Extrait DP","Jean Lowe Vibe EDP"
];

/* Perfumes famosos que la persona puede elegir en la pregunta 7.
   g = para quién (H hombre, M mujer, U unisex) · fam = estilo de aroma · clones = perfumes del catálogo que se le parecen (aproximado) */
const QUIZ_FAMOSOS = [
  {n:"Sauvage", m:"Dior", g:"H", fam:["fresco","especiado"], clones:["Club De Nuit Urban Man EDP","Club De Nuit Urban Man Elixir EDP","Salvo EDP","Salvo Intense EDP","Salvo Elixir EDP","Asad EDP"]},
  {n:"Bleu de Chanel", m:"Chanel", g:"H", fam:["fresco","amaderado"], clones:["Club De Nuit Iconic EDP"]},
  {n:"Aventus", m:"Creed", g:"H", fam:["frutal","amaderado"], clones:["Club De Nuit Intense Man EDP","Club De Nuit Intense Overdose Extrait DP","Supremacy Silver EDP"]},
  {n:"Invictus", m:"Paco Rabanne", g:"H", fam:["fresco","dulce"], clones:["Victorioso EDP","Hawas For Him EDP"]},
  {n:"Acqua di Giò", m:"Armani", g:"H", fam:["fresco"], clones:["Jorge Di Profumo EDP","Jorge Di Profumo Deep Blue EDP","Jorge Di Profumo Aqua EDP"]},
  {n:"Ultra Male", m:"Jean Paul Gaultier", g:"H", fam:["dulce","especiado"], clones:["9PM EDP","9PM Elixir Parfum","9PM Night Out Extrait DP"]},
  {n:"Scandal", m:"Jean Paul Gaultier", g:"H", fam:["dulce"], clones:["Odyssey Mandarin Sky EDP","Odyssey Mandarin Sky Elixir EDP","Odyssey Mandarin Sky Vintage EDP"]},
  {n:"Y", m:"Yves Saint Laurent", g:"H", fam:["fresco","amaderado"], clones:["Yeah Man! EDP","Yeah! Parfum","Fakhar Silver EDP"]},
  {n:"Bad Boy", m:"Carolina Herrera", g:"H", fam:["especiado","dulce"], clones:["Bad Homme EDP"]},
  {n:"Good Girl", m:"Carolina Herrera", g:"M", fam:["dulce","floral"], clones:["Bad Femme EDP"]},
  {n:"Coco Mademoiselle", m:"Chanel", g:"M", fam:["floral","fresco"], clones:["Club De Nuit Woman EDP"]},
  {n:"La Vie Est Belle", m:"Lancôme", g:"M", fam:["dulce","floral"], clones:["La Vivacite EDP","La Vivacite Intensa EDP"]},
  {n:"Delina", m:"Parfums de Marly", g:"M", fam:["floral","frutal"], clones:["Delilah Pour Femme EDP","Delilah Blanc EDP"]},
  {n:"Baccarat Rouge 540", m:"Maison Francis Kurkdjian", g:"U", fam:["dulce","amaderado"], clones:["Ana Abiyedh Rouge EDP","Club De Nuit Untold EDP","La Rouge Baroque EDP","Amber Oud Ruby Edition EDP"]},
  {n:"Angels' Share", m:"Kilian", g:"U", fam:["dulce","especiado"], clones:["Khamrah EDP","Khamrah Qahwa EDP"]},
  {n:"Erba Pura", m:"Xerjoff", g:"U", fam:["frutal","dulce"], clones:["Amber Oud Gold Edition EDP"]},
  {n:"Oud for Greatness", m:"Initio", g:"U", fam:["amaderado","especiado"], clones:["Oud For Glory EDP"]},
];

const QUIZ_FAM = {
  dulce:     {t:"Dulce",     i:"🍯", s:"vainilla, caramelo, chocolate", re:/gourmand|vainilla|caramelo|praliné|azúcar|azucar|malvavisco|chocolate|cacao|crema|miel|dátil|datil|tonka|pistacho|galleta|merengue|dulce|leche|manteca|brûlée|algodón/gi},
  fresco:    {t:"Fresco",    i:"🌊", s:"limpio, cítrico, marino", re:/fresco|cítric|citric|limón|limon|bergamota|marin|acuát|acuat|menta|helad|verde|pomelo|aqua|lluvia|solar/gi},
  amaderado: {t:"Amaderado", i:"🌲", s:"maderas, oud, cuero", re:/amaderado|madera|oud|cedro|sándalo|sandalo|vetiver|cuero|pachulí|pachuli|abedul|tabaco|incienso|ahumado|oscuro/gi},
  especiado: {t:"Especiado", i:"🌶️", s:"pimienta, canela, azafrán", re:/especia|pimienta|canela|cardamomo|azafrán|azafran|nuez moscada|jengibre/gi},
  floral:    {t:"Floral",    i:"🌸", s:"rosas, jazmín, flores", re:/floral|rosa\b|rosas|rosado|jazmín|jazmin|flor|peonía|peonia|violeta|iris|orquídea|orquidea|heliotropo|freesia/gi},
  frutal:    {t:"Frutal",    i:"🍓", s:"frutas, frutos rojos, tropical", re:/frutal|fruta|fruto|manzana|ananá|anana|mango|cereza|durazno|lichi|tropical|coco\b|grosella|pera\b|melón|melon|maracuyá|banana|naranja|mandarina/gi},
};

const QUIZ_PREGUNTAS = [
  {k:"g", t:"¿Para quién es el perfume?", o:[["H","🧔","Hombre"],["M","👩","Mujer"],["U","✨","Me da igual","Unisex"]]},
  {k:"est", t:"¿Para qué época del año?", o:[["V","☀️","Verano"],["I","❄️","Invierno"],["T","🍂","Todo el año"]]},
  {k:"mom", t:"¿Para qué momento?", o:[["dia","💼","Día a día","Trabajo, facultad"],["noche","🌙","Salidas de noche"],["cita","💘","Una cita","Ocasión especial"],["todo","🌟","Para todo"]]},
  {k:"like", t:"¿Qué aromas te gustan?", sub:"Podés elegir más de uno", multi:true, fams:true},
  {k:"dislike", t:"¿Hay algún aroma que NO te guste?", sub:"Podés elegir más de uno", multi:true, fams:true, none:"Ninguno, me gustan todos"},
  {k:"int", t:"¿Qué tan fuerte lo querés?", o:[["1","🪶","Suave","Que lo sienta solo yo"],["2","💫","Intermedio"],["3","🔥","Fuerte","Que se sienta y dure todo el día"]]},
  {k:"fam", t:"¿Te gusta algún perfume famoso?", sub:"Muchos árabes se parecen a los famosos", famosos:true},
];

const qNorm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"");
const Q_MUJER = new Set(QUIZ_MUJER.map(qNorm)), Q_UNISEX = new Set(QUIZ_UNISEX.map(qNorm));

/* Perfil de un perfume a partir de su nombre y descripción */
function quizPerfil(p){
  const nombre = String(p.nombre||""), desc = String(p.descripcion||"");
  const [familia, notas=""] = desc.split(/notas?:/i);
  const fam = {};
  for(const k in QUIZ_FAM){
    const a = (familia.match(QUIZ_FAM[k].re)||[]).length, b = (notas.match(QUIZ_FAM[k].re)||[]).length;
    fam[k] = Math.min(a,2)*2 + Math.min(b,3);
  }
  // la vainilla/almizcle están en casi todos: el dulce solo cuenta fuerte si está en la familia o hay varias notas dulces
  if(!/gourmand|dulce|caramelo/i.test(familia) && fam.dulce <= 1) fam.dulce *= .5;
  const n = qNorm(nombre);
  let g = Q_MUJER.has(n) ? "M" : Q_UNISEX.has(n) ? "U" : "";
  if(!g){
    const c = String(p.categoria||"").toLowerCase();
    g = c==="mujer" ? "M" : c==="unisex" ? "U" : c==="hombre" ? "H"
      : /\b(woman|women|femme|her|pink|rose|diva|bella|girl|lady)\b/i.test(nombre) ? "M"
      : /gourmand/i.test(familia) ? "U" : "H";
  }
  const calido = fam.dulce + fam.especiado + fam.amaderado*.8 + (/ámbar|ambar|oud|oriental/i.test(familia)?2:0);
  const frio = fam.fresco*1.3 + (/tropical|acuát|helad|marin|cítric/i.test(desc)?1.5:0);
  const est = frio > calido + 1 ? "V" : calido > frio + 1 ? "I" : "T";
  let int = /extrait|parfum|elixir|intens|overdose|black|noir|dark/i.test(nombre) ? 3
          : /intens|nocturn|oscuro/i.test(familia) ? 3
          : est==="V" ? 1.5 : est==="I" ? 2.5 : 2;
  return {g, fam, est, int};
}

function quizProductos(){
  const list = (typeof porCatalogo!=="undefined" && porCatalogo.mayorista && porCatalogo.mayorista.length) ? porCatalogo.mayorista : [];
  return list.filter(p => secOf(p)==="perfumes" && !/^kits?$/i.test(String(p.marca||"").trim()) && !/^kit\b/i.test(String(p.nombre||"")));
}

function quizRecomendar(r){
  const famoso = QUIZ_FAMOSOS.find(f=>f.n===r.fam);
  const clones = new Set((famoso?.clones||[]).map(qNorm));
  let todos = quizProductos();
  const scored = todos.map(p=>{
    const pf = quizPerfil(p); let s = 0; const why = [];
    // para quién
    if(r.g==="H"){ if(pf.g==="M") return null; if(pf.g==="U") s -= 1 }
    if(r.g==="M"){ if(pf.g==="H") return null; if(pf.g==="U") s -= 1 }
    // aromas
    const like = (r.like||[]).filter(k=>QUIZ_FAM[k]), dis = (r.dislike||[]).filter(k=>QUIZ_FAM[k]);
    for(const k of like){ s += pf.fam[k]*1.6; if(pf.fam[k]>=2) why.push(QUIZ_FAM[k].t) }
    for(const k of dis){ s -= pf.fam[k]*2.2 }
    // época
    if(r.est==="V"){ s += pf.est==="V"?4 : pf.est==="T"?1.5 : -3; if(pf.est==="V") why.push("Ideal para verano") }
    if(r.est==="I"){ s += pf.est==="I"?4 : pf.est==="T"?1.5 : -3; if(pf.est==="I") why.push("Ideal para invierno") }
    if(r.est==="T"){ s += pf.est==="T"?2.5 : 1 }
    // momento
    const f = pf.fam;
    if(r.mom==="dia")   s += f.fresco*.8 + f.floral*.3 - (pf.int>=3?2:0);
    if(r.mom==="noche") s += f.dulce*.5 + f.especiado*.6 + f.amaderado*.5 + (pf.int>=2.5?1.5:0);
    if(r.mom==="cita")  s += f.dulce*.6 + f.floral*.4 + f.especiado*.3;
    // intensidad
    const want = +r.int||2; s -= Math.abs(want - pf.int)*1.6;
    if(want===3 && pf.int>=3) why.push("Intenso y duradero");
    if(want===1 && pf.int<=1.5) why.push("Suave");
    // famoso
    let parecido = "";
    if(clones.has(qNorm(p.nombre))){ s += 14; parecido = famoso.n }
    else if(famoso){ for(const k of famoso.fam) s += pf.fam[k]*.7 }
    if(!p.disponible) s -= 100;
    return {p, s, why:[...new Set(why)].slice(0,3), parecido};
  }).filter(Boolean).sort((a,b)=>b.s-a.s);
  // variedad: no más de 2 de la misma marca entre los primeros
  const out = [], porMarca = {};
  for(const x of scored){
    if(out.length>=5) break;
    if(x.s < -50 && out.length>=3) break;
    const m = x.p.marca; if((porMarca[m]||0)>=2 && !x.parecido) continue;
    porMarca[m]=(porMarca[m]||0)+1; out.push(x);
  }
  return out;
}

/* ------------------------------ Pantalla ------------------------------ */
(function(){
  const css = `
  .choice.quiz{grid-column:1/-1;background:linear-gradient(120deg,#2a1f3d,#1a1430 45%,#2b1d12);border-color:#b99cff88;box-shadow:0 0 30px #9b7bff22 inset}
  .choice.quiz{padding:14px}.choice.quiz .sub{font-size:.75rem}.choice.quiz .q-ico{font-size:1.6rem!important}.choice.quiz b{font-size:clamp(1.3rem,5vw,1.8rem);color:#f3e6ff;text-shadow:0 0 22px #b99cff77;text-transform:none;letter-spacing:.01em}
  .choice.quiz .q-ico{font-size:2rem;animation:qfloat 3s ease-in-out infinite}
  .choice.quiz .go{color:#d9c8ff}
  @keyframes qfloat{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-6px) rotate(6deg)}}
  #quiz{position:fixed;inset:0;z-index:60;background:radial-gradient(ellipse at top,#2a2015 0%,#0f0d0a 70%);overflow-y:auto;display:flex;flex-direction:column}
  #quiz[hidden]{display:none}
  .qz-top{display:flex;align-items:center;gap:12px;padding:14px 16px;position:sticky;top:0;background:#0f0d0acc;backdrop-filter:blur(8px);z-index:2}
  .qz-x,.qz-back{background:none;border:1px solid var(--line);color:var(--muted);border-radius:999px;width:38px;height:38px;flex:none;font-size:1.1rem}
  .qz-back[disabled]{visibility:hidden}
  .qz-bar{flex:1;height:8px;border-radius:999px;background:#2e2720;overflow:hidden}
  .qz-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b88a3a,#f3d98f,#e8cf96);background-size:200% 100%;animation:qshine 2s linear infinite;border-radius:999px;transition:width .5s cubic-bezier(.3,1.4,.5,1)}
  @keyframes qshine{to{background-position:-200% 0}}
  .qz-stage{flex:1;display:flex;flex-direction:column;align-items:center;padding:10px 18px 40px;width:min(640px,100%);margin:0 auto}
  .qz-n{color:var(--gold);font-size:.8rem;letter-spacing:.18em;text-transform:uppercase;margin-top:8px}
  .qz-q{font-family:"Cormorant Garamond",serif;font-size:clamp(2rem,8vw,2.8rem);line-height:1.05;color:var(--gold2);text-align:center;margin:6px 0 4px}
  .qz-sub{color:var(--muted);font-size:.9rem;text-align:center;margin-bottom:6px}
  .qz-opts{display:grid;gap:12px;width:100%;margin-top:16px}
  .qz-opts.two{grid-template-columns:1fr 1fr}
  .qz-o{position:relative;display:flex;align-items:center;gap:14px;text-align:left;padding:16px 18px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(145deg,#1d1813,#14110d);color:var(--text);overflow:hidden;transition:transform .15s,border-color .2s,box-shadow .2s;opacity:0;animation:qin .45s cubic-bezier(.2,.9,.3,1.2) forwards}
  .qz-opts.two .qz-o{flex-direction:column;text-align:center;gap:4px;padding:16px 10px}
  .qz-o:active{transform:scale(.96)}
  .qz-o .e{font-size:1.9rem;line-height:1;flex:none}
  .qz-o b{display:block;font-size:1.05rem}
  .qz-o small{display:block;color:var(--muted);font-size:.8rem;line-height:1.3}
  .qz-o.on{border-color:var(--gold);background:linear-gradient(145deg,#3a2c16,#1d1610);box-shadow:0 0 0 1px var(--gold),0 0 26px #c9a45c44}
  .qz-o.on::after{content:"✓";position:absolute;top:8px;right:12px;color:var(--gold2);font-weight:700}
  .qz-o.pop{animation:qpop .35s ease}
  .qz-o.no.on{border-color:#d66;box-shadow:0 0 0 1px #d66,0 0 22px #d6666633}
  .qz-o.no.on::after{content:"✕";color:#ff9a9a}
  @keyframes qin{from{opacity:0;transform:translateY(22px) scale(.97)}to{opacity:1;transform:none}}
  @keyframes qpop{40%{transform:scale(1.06)}100%{transform:scale(1)}}
  .qz-next{margin-top:18px;width:100%;padding:15px;border-radius:999px;border:0;font-weight:700;font-size:1.05rem;background:linear-gradient(90deg,#b88a3a,#f3d98f,#b88a3a);background-size:200% 100%;animation:qshine 3s linear infinite;color:#1a1209;transition:opacity .3s,transform .3s}
  .qz-next[disabled]{opacity:.3;animation:none}
  .qz-slide{width:100%;display:flex;flex-direction:column;align-items:center}
  .qz-slide.out{animation:qout .28s ease forwards}
  .qz-slide.outr{animation:qoutr .28s ease forwards}
  @keyframes qout{to{opacity:0;transform:translateX(-40px)}}
  @keyframes qoutr{to{opacity:0;transform:translateX(40px)}}
  .qz-spark{position:fixed;pointer-events:none;z-index:70;font-size:14px;color:#f3d98f;animation:qsp .8s ease-out forwards}
  @keyframes qsp{to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.4) rotate(160deg)}}
  .qz-load{display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:18vh;text-align:center}
  .qz-load .b{font-size:4rem;animation:qspin 1.4s ease-in-out infinite}
  .qz-load p{font-family:"Cormorant Garamond",serif;font-size:1.7rem;color:var(--gold2)}
  .qz-load small{color:var(--muted)}
  @keyframes qspin{0%{transform:rotate(-12deg) scale(1)}50%{transform:rotate(12deg) scale(1.15)}100%{transform:rotate(-12deg) scale(1)}}
  .qz-res{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;margin-top:16px}
  .qz-card{position:relative;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden;opacity:0;animation:qin .55s cubic-bezier(.2,.9,.3,1.2) forwards;display:flex;flex-direction:column}
  .qz-card.top{grid-column:1/-1;flex-direction:row;border-color:var(--gold);box-shadow:0 0 30px #c9a45c33}
  .qz-card .im{aspect-ratio:1;background:#14110d;display:grid;place-items:center}
  .qz-card.top .im{width:46%;flex:none}
  .qz-card .im img,.qz-card .im svg{width:100%;height:100%;object-fit:cover}
  .qz-card .tx{padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px}
  .qz-card.top .tx{justify-content:center}
  .qz-card .br{color:var(--gold);font-size:.7rem;letter-spacing:.12em;text-transform:uppercase}
  .qz-card .nm{font-weight:600;line-height:1.25}
  .qz-card.top .nm{font-family:"Cormorant Garamond",serif;font-size:1.5rem;color:var(--gold2)}
  .qz-card .ds{color:var(--muted);font-size:.78rem;line-height:1.35}
  .qz-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
  .qz-tags span{font-size:.68rem;border:1px solid #c9a45c66;color:var(--gold2);border-radius:999px;padding:2px 7px}
  .qz-tags span.par{background:#3a2c16;border-color:var(--gold)}
  .qz-medal{position:absolute;top:8px;left:8px;background:linear-gradient(135deg,#f3d98f,#b88a3a);color:#1a1209;font-weight:800;font-size:.72rem;padding:4px 9px;border-radius:999px;z-index:1;letter-spacing:.04em}
  .qz-cta{margin-top:22px;width:100%;text-align:center;padding:20px 16px;border-radius:20px;border:1px solid var(--gold);background:linear-gradient(145deg,#e8cf96,#b88a3a 60%,#7a5a24);color:#1a1209;opacity:0;animation:qin .6s ease forwards}
  .qz-cta b{display:block;font-family:"Cormorant Garamond",serif;font-size:1.9rem;line-height:1}
  .qz-cta p{font-size:.88rem;margin:6px 0 12px}
  .qz-cta button{background:#1a1209;color:var(--gold2);border:0;border-radius:999px;padding:12px 22px;font-weight:700}
  .qz-again{margin-top:14px;background:none;border:0;color:var(--muted);text-decoration:underline}
  @media(prefers-reduced-motion:reduce){.qz-o,.qz-card,.qz-cta{animation:none;opacity:1}.qz-slide.out,.qz-slide.outr{animation:none}}
  `;
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

  const box = document.createElement("section");
  box.id = "quiz"; box.hidden = true;
  box.innerHTML = `<div class="qz-top"><button class="qz-back" aria-label="Volver">←</button><div class="qz-bar"><i></i></div><button class="qz-x" aria-label="Cerrar">✕</button></div><div class="qz-stage"></div>`;
  document.body.appendChild(box);
  const stage = box.querySelector(".qz-stage"), bar = box.querySelector(".qz-bar i"), back = box.querySelector(".qz-back");

  // Botón en el inicio
  const talk = document.getElementById("talkBtn");
  if(talk){
    talk.insertAdjacentHTML("beforebegin", `<a class="choice quiz" href="#elegir"><span class="q-ico">🔮</span><b>¿No sabés qué perfume elegir?</b><span class="sub">Contestá 7 preguntas rápidas y te decimos cuáles son para vos.</span><span class="go">Empezar →</span></a>`);
  }

  let paso = 0, resp = {}, busy = false;
  const h = s => String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function chispas(x, y){
    const sym = ["✦","✧","•","✨"];
    for(let i=0;i<10;i++){
      const s = document.createElement("span"); s.className="qz-spark"; s.textContent = sym[i%4];
      const a = Math.random()*Math.PI*2, d = 40+Math.random()*50;
      s.style.left = x+"px"; s.style.top = y+"px"; s.style.setProperty("--dx", Math.cos(a)*d+"px"); s.style.setProperty("--dy", Math.sin(a)*d+"px");
      document.body.appendChild(s); setTimeout(()=>s.remove(), 850);
    }
  }

  function opciones(q){
    if(q.fams){
      const o = Object.entries(QUIZ_FAM).map(([k,f])=>[k,f.i,f.t,f.s]);
      if(q.none) o.push(["ninguno","👍",q.none]);
      return o;
    }
    if(q.famosos){
      const g = resp.g||"U";
      const list = QUIZ_FAMOSOS.filter(f => g==="U" || f.g===g || f.g==="U");
      return [...list.map(f=>[f.n,"⭐",f.n,f.m]), ["", "🤷", "No sé / ninguno"]];
    }
    return q.o;
  }

  function pintar(dir){
    const q = QUIZ_PREGUNTAS[paso];
    bar.style.width = (paso/QUIZ_PREGUNTAS.length*100)+"%";
    back.disabled = paso===0;
    const ops = opciones(q);
    const sel = q.multi ? (resp[q.k]||[]) : [resp[q.k]];
    const two = q.fams || q.famosos || ops.length===4;
    stage.innerHTML = `<div class="qz-slide">
      <div class="qz-n">Pregunta ${paso+1} de ${QUIZ_PREGUNTAS.length}</div>
      <h2 class="qz-q">${h(q.t)}</h2>${q.sub?`<p class="qz-sub">${h(q.sub)}</p>`:""}
      <div class="qz-opts ${two?"two":""}">${ops.map(([v,e,t,s],i)=>`<button class="qz-o ${q.k==="dislike"&&v!=="ninguno"?"no":""} ${sel.includes(v)&&resp[q.k]!==undefined?"on":""}" data-v="${h(v)}" style="animation-delay:${i*60}ms"><span class="e">${e}</span><span><b>${h(t)}</b>${s?`<small>${h(s)}</small>`:""}</span></button>`).join("")}</div>
      ${q.multi?`<button class="qz-next" ${sel.length?"":"disabled"}>Siguiente →</button>`:""}
    </div>`;
    stage.scrollIntoView({block:"start"});
    box.scrollTop = 0;
  }

  function avanzar(dir=1){
    const sl = stage.querySelector(".qz-slide");
    busy = true;
    if(sl) sl.classList.add(dir>0?"out":"outr");
    setTimeout(()=>{
      busy = false;
      paso += dir;
      if(paso >= QUIZ_PREGUNTAS.length) return resultado();
      pintar(dir);
    }, 280);
  }

  stage.addEventListener("click", e=>{
    if(busy) return;
    const q = QUIZ_PREGUNTAS[paso];
    const o = e.target.closest(".qz-o");
    if(o && q){
      const v = o.dataset.v, r = o.getBoundingClientRect();
      chispas(r.left + r.width/2, r.top + r.height/2);
      o.classList.remove("pop"); void o.offsetWidth; o.classList.add("pop");
      if(q.multi){
        let a = resp[q.k] || [];
        if(v==="ninguno") a = a.includes("ninguno") ? [] : ["ninguno"];
        else { a = a.filter(x=>x!=="ninguno"); a = a.includes(v) ? a.filter(x=>x!==v) : [...a, v] }
        resp[q.k] = a;
        stage.querySelectorAll(".qz-o").forEach(b=>b.classList.toggle("on", a.includes(b.dataset.v)));
        stage.querySelector(".qz-next").disabled = !a.length;
        // en "lo que NO te gusta" no dejar marcar lo mismo que eligió que le gusta
      } else {
        resp[q.k] = v;
        stage.querySelectorAll(".qz-o").forEach(b=>b.classList.toggle("on", b===o));
        setTimeout(()=>avanzar(1), 380);
      }
      return;
    }
    if(e.target.closest(".qz-next")) avanzar(1);
    if(e.target.closest(".qz-again")) empezar();
    if(e.target.closest(".qz-home")) location.hash = "";
  });
  back.addEventListener("click", ()=>{ if(!busy && paso>0 && paso<=QUIZ_PREGUNTAS.length) { if(paso===QUIZ_PREGUNTAS.length) { paso--; pintar(-1) } else avanzar(-1) } });
  box.querySelector(".qz-x").addEventListener("click", ()=>{ location.hash = "" });

  function cardRes(x, i){
    const p = x.p, top = i===0;
    const pf = quizPerfil(p);
    const tags = [];
    if(x.parecido) tags.push(`<span class="par">Parecido a ${h(x.parecido)}</span>`);
    x.why.forEach(w=>tags.push(`<span>${h(w)}</span>`));
    const fams = Object.entries(pf.fam).sort((a,b)=>b[1]-a[1]).filter(([,v])=>v>=2).slice(0,2).map(([k])=>QUIZ_FAM[k].i+" "+QUIZ_FAM[k].t);
    if(!x.why.length) fams.forEach(f=>tags.push(`<span>${h(f)}</span>`));
    const img = p.imagen ? `<img src="${h(p.imagen)}" alt="${h(p.nombre)}" loading="lazy">` : (typeof bottle==="function"?bottle(p):"");
    return `<div class="qz-card ${top?"top":""}" style="animation-delay:${200+i*140}ms">
      ${top?`<span class="qz-medal">⭐ TU PERFUME IDEAL</span>`:""}
      <div class="im">${img}</div>
      <div class="tx"><span class="br">${h(p.marca)}</span><span class="nm">${h(p.nombre)}</span>
      ${top?`<span class="ds">${h(String(p.descripcion||"").split(/notas?:/i).pop().trim())}</span>`:""}
      <div class="qz-tags">${tags.slice(0,3).join("")}</div></div></div>`;
  }

  function resultado(){
    bar.style.width = "100%"; back.disabled = false;
    stage.innerHTML = `<div class="qz-load"><span class="b">🔮</span><p>Buscando tu perfume ideal…</p><small>Revisando todo el catálogo</small></div>`;
    const go = ()=>{
      const recs = quizRecomendar(resp);
      if(!recs.length){
        stage.innerHTML = `<div class="qz-slide"><h2 class="qz-q">Todavía estamos cargando el catálogo</h2><p class="qz-sub">Probá de nuevo en unos segundos.</p><button class="qz-next qz-again" style="text-decoration:none;color:#1a1209">Intentar de nuevo</button></div>`;
        return;
      }
      stage.innerHTML = `<div class="qz-slide">
        <div class="qz-n">¡Listo!</div>
        <h2 class="qz-q">Estos perfumes son para vos</h2>
        <p class="qz-sub">Anotá el que más te guste y buscalo en el catálogo.</p>
        <div class="qz-res">${recs.map(cardRes).join("")}</div>
        <div class="qz-cta" style="animation-delay:${300+recs.length*140}ms">
          <b>¡Sumalo a tu carrito!</b>
          <p>Volvé al inicio, elegí <strong>Catálogo Mayorista</strong> o <strong>Minorista</strong> y buscalo por su nombre.</p>
          <button class="qz-home">Ir al inicio →</button>
        </div>
        <button class="qz-again">↺ Volver a hacer el test</button>
      </div>`;
      box.scrollTop = 0;
      const r = stage.querySelector(".qz-card.top")?.getBoundingClientRect();
      if(r) setTimeout(()=>{ chispas(r.left+r.width/2, r.top+40); chispas(r.left+40, r.top+r.height/2); chispas(r.right-40, r.top+r.height/2) }, 450);
    };
    setTimeout(go, 1600);
  }

  function empezar(){ paso = 0; resp = {}; pintar(1) }

  function ruta(){
    const on = location.hash === "#elegir";
    if(on && box.hidden){ empezar() }
    box.hidden = !on;
    document.body.style.overflow = on ? "hidden" : "";
    if(!on && location.hash==="" ) setTimeout(()=>{ const c = document.querySelector(".choices"); if(c && window.__qzVolver){ c.scrollIntoView({behavior:"smooth", block:"center"}); window.__qzVolver=false } }, 60);
  }
  box.addEventListener("click", e=>{ if(e.target.closest(".qz-home")) window.__qzVolver = true });
  window.addEventListener("hashchange", ruta);
  ruta();
})();
