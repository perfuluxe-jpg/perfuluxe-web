/* ============================================================
   Animación navideña de bienvenida (Papá Noel + nieve dorada)
   - Se muestra 1 vez por visita (sessionStorage), solo entre
     DESDE y HASTA. Fuera de esas fechas no hace nada.
   - Papá Noel cruza por encima de los botones y desaparece solo.
     No bloquea nada: se puede tocar la página mientras pasa.
   - Para sacarla antes: borrar la línea <script src="navidad.js">
     de index.html (o cambiar ACTIVA a false).
   ============================================================ */
(function(){
  const ACTIVA = true;
  const DESDE = "12-01";   // mes-día
  const HASTA = "01-01";   // mes-día (hasta el 1 de enero)
  const DURACION = 8000;   // ms máximo (seguridad)

  if(!ACTIVA) return;
  const hoy = new Date(), md = String(hoy.getMonth()+1).padStart(2,"0")+"-"+String(hoy.getDate()).padStart(2,"0");
  const enFecha = DESDE <= HASTA ? (md>=DESDE && md<=HASTA) : (md>=DESDE || md<=HASTA);
  const forzar = /[?&]navidad=1/.test(location.search);
  if(!enFecha && !forzar) return;
  try{ if(!forzar && sessionStorage.getItem("pl_navidad")) return; sessionStorage.setItem("pl_navidad","1"); }catch(e){}

  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const quieto = false;

  const css = `
  #xmas{position:fixed;inset:0;z-index:100;pointer-events:none;overflow:hidden}
  #xmas canvas{position:absolute;inset:0;width:100%;height:100%}
  #xmas .x-sleigh{position:absolute;left:0;top:0;width:min(400px,80vw);will-change:transform;
    filter:drop-shadow(0 0 10px rgba(232,207,150,.45)) drop-shadow(0 2px 6px rgba(0,0,0,.6));
    animation:xFly 5.6s .4s cubic-bezier(.4,.1,.6,.9) forwards;transform:translate(-110%,12vh)}
  #xmas .x-sleigh svg{width:100%;height:auto;display:block;animation:xBob 1.1s ease-in-out infinite}
  #xmas .leg{transform-box:fill-box;transform-origin:50% 0;animation:xLeg .5s ease-in-out infinite alternate}
  #xmas .leg.b{animation-delay:-.25s}
  @keyframes xFly{
    0%{transform:translate(-110%,36vh) rotate(6deg)}
    30%{transform:translate(calc(25vw - 50%),48vh) rotate(5deg)}
    65%{transform:translate(calc(70vw - 50%),70vh) rotate(4deg)}
    100%{transform:translate(110vw,84vh) rotate(-6deg)}}
  @keyframes xBob{50%{transform:translateY(-6px)}}
  @keyframes xLeg{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}`;

  /* Reno: cuerpo, cuello, cabeza, astas y patas animadas */
  const reno = (x, y) => `
    <g transform="translate(${x} ${y})">
      <path d="M0 12 C2 4,14 1,30 3 C38 4,42 8,42 13 C42 18,34 20,22 20 C10 20,0 19,0 12Z"/>
      <path d="M36 7 L44 -6 L49 -6 L42 10Z"/>
      <path d="M43 -9 C47 -12,53 -11,56 -7 L57 -4 L50 -3 C47 -3,44 -5,43 -9Z"/>
      <path d="M45 -10 C44 -16,40 -19,36 -22 M44 -14 L39 -14 M47 -11 C49 -17,49 -21,52 -25 M48.5 -17 L53 -19" fill="none" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-1 10 L-7 6 L-2 13Z"/>
      <path class="leg"   d="M6 17 h4 l-1 15 h-3z"/>
      <path class="leg b" d="M13 17 h4 l-1 15 h-3z"/>
      <path class="leg b" d="M30 17 h4 l-1 15 h-3z"/>
      <path class="leg"   d="M37 16 h4 l-1 15 h-3z"/>
    </g>`;

  const svg = `
  <svg viewBox="0 0 460 120" fill="url(#xg)" stroke="url(#xg)" aria-hidden="true">
    <defs><linearGradient id="xg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d98f"/><stop offset=".55" stop-color="#e8cf96"/><stop offset="1" stop-color="#c9a45c"/></linearGradient></defs>
    <!-- riendas -->
    <path d="M150 74 C200 60,250 62,300 60 C340 58,370 50,395 44" fill="none" stroke-width="1.2" opacity=".8"/>
    ${reno(300,52)}${reno(370,38)}
    <!-- trineo -->
    <path d="M18 98 C40 104,120 104,150 98 C162 95,166 86,160 82" fill="none" stroke-width="3" stroke-linecap="round"/>
    <path d="M45 98 L50 88 M120 98 L116 88" fill="none" stroke-width="2.4"/>
    <path d="M28 52 C26 70,34 88,52 89 L132 89 C146 89,152 80,150 70 L148 62 C140 70,128 72,116 70 L70 70 C56 70,48 62,46 50 C40 44,30 44,28 52Z"/>
    <!-- bolsa de regalos -->
    <path d="M36 50 C30 34,40 18,58 20 C72 22,78 34,74 48 C66 54,46 56,36 50Z"/>
    <path d="M52 20 C54 14,60 13,63 17" fill="none" stroke-width="2"/>
    <!-- Papá Noel -->
    <path d="M84 70 C82 56,86 44,98 40 C110 38,118 46,118 58 L118 70Z"/>
    <circle cx="104" cy="31" r="9"/>
    <path d="M96 26 C98 14,110 10,120 16 C124 18,128 22,129 27 C124 24,118 22,112 24 L96 27Z"/>
    <circle cx="131" cy="29" r="3.4"/>
    <path d="M97 34 C99 44,109 46,113 36 C111 40,99 40,97 34Z" opacity=".85"/>
    <path d="M116 52 C124 48,134 46,142 48" fill="none" stroke-width="4" stroke-linecap="round"/>
  </svg>`;

  function abrir(){
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const el = document.createElement("div");
    el.id = "xmas"; el.setAttribute("aria-hidden","true");
    el.innerHTML = `<canvas></canvas><div class="x-sleigh">${svg}</div>`;
    document.body.appendChild(el);

    // Estela del trineo (canvas liviano)
    const cv = el.querySelector("canvas"), ctx = cv.getContext("2d"), sleigh = el.querySelector(".x-sleigh");
    let W, H, dpr = Math.min(2, window.devicePixelRatio||1), vivo = true;
    const size = ()=>{ W = cv.clientWidth; H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    size(); addEventListener("resize", size);
    const chispas = [];
    let t0 = performance.now();
    function cuadro(t){
      if(!vivo) return;
      ctx.clearRect(0,0,W,H);
      // estela de chispas detrás del trineo
      if(!quieto && t - t0 < 5800){
        const b = sleigh.getBoundingClientRect();
        if(b.right > 0 && b.left < W){
          for(let i=0;i<3;i++) chispas.push({x:b.left + b.width*.06 + Math.random()*10, y:b.top + b.height*.8 + Math.random()*14, vx:-.4-Math.random()*.8, vy:.2+Math.random()*.6, life:1});
        }
      }
      for(let i=chispas.length-1;i>=0;i--){
        const s = chispas[i]; s.x += s.vx; s.y += s.vy; s.life -= .018;
        if(s.life <= 0){ chispas.splice(i,1); continue; }
        ctx.globalAlpha = s.life; ctx.fillStyle = "#fff4d6";
        const r = 1.6*s.life+.4; ctx.beginPath();
        ctx.moveTo(s.x, s.y-r*2.2); ctx.lineTo(s.x+r*.6, s.y-r*.6); ctx.lineTo(s.x+r*2.2, s.y); ctx.lineTo(s.x+r*.6, s.y+r*.6);
        ctx.lineTo(s.x, s.y+r*2.2); ctx.lineTo(s.x-r*.6, s.y+r*.6); ctx.lineTo(s.x-r*2.2, s.y); ctx.lineTo(s.x-r*.6, s.y-r*.6); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);

    let cerrado = false;
    function cerrar(){
      if(cerrado) return; cerrado = true;
      vivo = false; removeEventListener("resize", size); el.remove(); st.remove();
    }
    sleigh.addEventListener("animationend", e=>{ if(e.animationName==="xFly") setTimeout(cerrar, 1200); });
    setTimeout(cerrar, DURACION);
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", abrir); else abrir();
})();
