/* ============================================================
   Decoración navideña de la tienda (temporal)
   - Se activa sola hasta el 1 de enero inclusive (HASTA).
     Desde el 2 de enero la página queda exactamente como antes,
     sin tocar nada.
   - Logo navideño en el inicio, guirnalda de lucecitas bajo el
     encabezado, gorrito en el logo chico y nieve dorada suave.
   - ?navidad=1 la fuerza (para probar fuera de fecha).
   - Para sacarla antes: borrar <script src="navidad-deco.js">.
   ============================================================ */
(function(){
  const DESDE = new Date("2026-12-01T00:00:00-03:00");
  const HASTA = new Date("2027-01-02T00:00:00-03:00");   // fin del 1 de enero (hora Argentina)
  const ahora = new Date();
  const forzar = /[?&]navidad=1/.test(location.search);
  if(!forzar && (ahora < DESDE || ahora >= HASTA)) return;

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const css = `
  /* Logo navideño en el inicio */
  .home-logo.xm{mix-blend-mode:normal;width:clamp(150px,42vw,210px);border-radius:50%;
    -webkit-mask-image:radial-gradient(circle,#000 52%,transparent 71%);mask-image:radial-gradient(circle,#000 52%,transparent 71%);
    margin:-14px -10px}
  .home{background-image:radial-gradient(ellipse at top,#2a1512 0%,transparent 60%),radial-gradient(ellipse at 15% 100%,#12241866 0%,transparent 55%),radial-gradient(ellipse at 85% 100%,#3a121266 0%,transparent 55%)!important}
  /* Lucecitas bajo el encabezado */
  .xm-luces{position:absolute;left:0;right:0;bottom:-9px;height:16px;pointer-events:none;overflow:hidden}
  .xm-luces svg{width:100%;height:16px;display:block}
  .xm-luces .bulb{animation:xmBlink 2.4s ease-in-out infinite}
  .xm-luces .bulb:nth-child(3n+1){animation-delay:-.8s}
  .xm-luces .bulb:nth-child(3n+2){animation-delay:-1.6s}
  @keyframes xmBlink{0%,100%{opacity:1}50%{opacity:.35}}
  /* Gorrito en el logo chico del encabezado */
  #storeName{position:relative}
  .xm-gorro{position:absolute;left:18px;top:-9px;width:30px;transform:rotate(18deg);pointer-events:none;filter:drop-shadow(0 1px 2px #0008)}
  /* Nieve */
  #xmNieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15}
  /* Moño rojo en los botones de catálogo */
  .xm-mono{position:absolute;top:6px;right:10px;width:30px;z-index:2;pointer-events:none;filter:drop-shadow(0 2px 3px #0009)}
  @media(prefers-reduced-motion:reduce){.xm-luces .bulb{animation:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function poner(){
    // Logo del inicio
    const hl = document.querySelector(".home-logo");
    if(hl){ hl.src = "logo-navidad.jpg"; hl.classList.add("xm"); hl.width = 210; hl.height = 210; }

    // Gorrito
    const sn = document.getElementById("storeName");
    if(sn) sn.insertAdjacentHTML("beforeend", `<svg class="xm-gorro" viewBox="0 0 40 34" aria-hidden="true">
      <path d="M5 26 C8 12,18 3,30 6 C34 7,37 12,36 18 C33 14,29 13,26 14 C28 18,28 22,27 26Z" fill="#c8102e"/>
      <path d="M8 18 C14 14,22 14,28 18" fill="none" stroke="#a00d25" stroke-width="1.2" opacity=".6"/>
      <rect x="2" y="24" width="28" height="7" rx="3.5" fill="#f4f1ea"/>
      <circle cx="36" cy="19" r="4" fill="#f4f1ea"/></svg>`);

    // Lucecitas
    const hdr = document.querySelector("header");
    if(hdr){
      const n = 26, w = 1000, cols = ["#e63946","#f3d98f","#2bb673","#f3d98f"];
      let bulbs = "";
      for(let i=0;i<n;i++){
        const x = (i+.5)*w/n, y = 4 + 3.2*Math.sin(i*Math.PI/2+1) + 3;
        bulbs += `<g class="bulb"><circle cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" r="4.2" fill="${cols[i%4]}" opacity=".35"/><ellipse cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" rx="2.2" ry="3" fill="${cols[i%4]}"/></g>`;
      }
      const wire = Array.from({length:n+1},(_,i)=>`${(i*w/n).toFixed(1)} ${(4+3.2*Math.sin((i-.5)*Math.PI/2+1)).toFixed(1)}`).join(" L ");
      hdr.insertAdjacentHTML("beforeend", `<div class="xm-luces" aria-hidden="true"><svg viewBox="0 0 ${w} 16" preserveAspectRatio="none"><path d="M ${wire}" fill="none" stroke="#2a3a2a" stroke-width="1"/>${bulbs}</svg></div>`);
    }

    // Moños rojos en Mayorista / Minorista
    const mono = `<svg class="xm-mono" viewBox="0 0 40 36" aria-hidden="true">
      <path d="M20 14 C12 2,2 4,4 12 C5 17,14 17,20 14Z" fill="#c8102e"/><path d="M20 14 C28 2,38 4,36 12 C35 17,26 17,20 14Z" fill="#c8102e"/>
      <path d="M20 14 L12 32 L16 30 L18 33 L20 16Z M20 14 L28 32 L24 30 L22 33 L20 16Z" fill="#a00d25"/>
      <circle cx="20" cy="14" r="4" fill="#e8243c"/><path d="M8 9 C11 8,15 10,17 13 M32 9 C29 8,25 10,23 13" stroke="#ff6b7d" stroke-width="1" fill="none" opacity=".7"/></svg>`;
    document.querySelectorAll(".choice.may,.choice.min").forEach(c=>c.insertAdjacentHTML("beforeend", mono));

    // Nieve dorada suave
    if(quieto) return;
    const cv = document.createElement("canvas"); cv.id = "xmNieve"; document.body.appendChild(cv);
    const ctx = cv.getContext("2d"); let W, H, dpr;
    const copos = [];
    function tam(){ dpr = Math.min(devicePixelRatio||1, 2); W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
    tam(); addEventListener("resize", tam);
    const cant = Math.round(Math.min(45, W*H/16000));
    for(let i=0;i<cant;i++) copos.push({x:Math.random()*W, y:Math.random()*H, r:.8+Math.random()*2.2, v:.25+Math.random()*.6, f:Math.random()*6.28, o:.25+Math.random()*.5, oro:Math.random()<.45});
    let ult = 0;
    function cuadro(t){
      if(document.hidden){ requestAnimationFrame(cuadro); return; }
      const dt = Math.min(50, t-ult||16)/16; ult = t;
      ctx.clearRect(0,0,W,H);
      for(const c of copos){
        c.y += c.v*dt; c.f += .012*dt; c.x += Math.sin(c.f)*.35*dt;
        if(c.y > H+5){ c.y = -5; c.x = Math.random()*W; }
        ctx.globalAlpha = c.o; ctx.fillStyle = c.oro ? "#f3d98f" : "#fffaf0";
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
})();
