/* Personaliza únicamente NOMBRE y ANIO. Los textos de MENSAJES se mantienen separados para que puedas editarlos. */
const NOMBRE = "Mamors";
const ANIO = 2026;
const MENSAJES = {         // escribe tu mensaje para cada día (puedes usar saltos de línea con \n)
 1: {
  texto: "Primero de diciembre amor, espero que la pases muy lindo este ultimo mes del año. Falta poco para vernos y ya no aguanto las ganas de verte, te amo <3.\nQue el año proximo sea de total felicidad para nosotros y sigamos siendo nosotros, amandonos como sabemos y sigamos compartiendo tan lindos momentos.\nSiempre me acuerdo de cuando nos dimos ese primer beso y mi vida cambio.\nSoy realmente aortunado de tenerte mi amor, gracias por cambiar mi vida y hacela un millon de veces mejooor <3 Te amo con todo mi ser y siempre vas a ser mi MAMOR",
  audio: "media/dia1.mp3"
},
 2:{
  texto: "Hola mi amor, quiero que sepas que siempre voy a estar para vo, en las buenas y en las malas. Odio la distancia pero te amo a vos y eso es lo mas importante. Te amo, en todos los idiomas y partes del mundo. Sos todo lo que busco y mucho más <3\nEscucha el temita: ",
  audio: "media/dia2.mp3"
 },
 3:{
   texto: "Ya te quiero ver amor, no soporto mas tenerte lejos :( espero que pase rapidito este tiempo asi poder verte otra vez. Te amo y extraño mucho\nTe debo un healdito cuando vaya jsjsjs de cholatem",
   audio: "media/dia3.mp3"
  },
 4:{
  texto: "AMOOOOOR ¿Como estás? te amu y extraño  muchoo faltan 18 dias para vernos. No te veo todos los días, pero todos los dias te siento a mi lado. Siempre estas ahi para hablar conmigo mi amor, te lo agradezco de corazón <3\nSi supieras que hay veces que se me ponen llorosos los ojos y se me quiebra la garganta por pensarte, exrañandote.\nPronto nos vamos a ver mi amor. Te amu <3",
  imagen: "media/foto4.jpg"
 },
 5:{
  texto: "Entre todo lo malo que habia en mi vida apareciste vo y todo el desorden se calmó, el dolor dejó de doler y todo empezó a tener sentido en mi vida <3. Hay cosas que uno no quiere escuchar y se niega a aceptar. Mi amor, estoy haciendo todo lo que puedo para vernos de nuevo, porque de verdad te amoo con mi alma y todo mi ser, sos mis motivos para mantener la calma y sos mis ganas de seguir adelante. Muero por abrazarte, besarte y creo que cuando estemos de frente no voy a poder contener mis lagrima despues de tanto que nos pasa por encima. Por favor, seguí siendo ese motorcito que me empuja a ser mejor cada día mamors <3 te amo corazón",
  audio: "media/dia5.mp3"
 },
 6:"Mi lugar favorito siempre va a ser donde vos estes amor, te quiero al lado mio siempre mi vida. Para toda la vida, amo todo de vos y gracias por vos amarme a mii. Si algún día me faltaras vos no sabría que hacer, te amo por bancarme siempre y tener un corazón enorme mi amor, sos todo lo que está bien <3 Te amu mi vida, sos mi cielo y mi mundo",
 7:"Holam, Estoy enamorado de hasta las letras de tu nombre, tus ojos, tu risa, tu voz. No puedo ofrecerte mucho yo, pero gracias por tambien escogerme mi mamors, me haces el hombre más feliz del mundo jsjs <3 ",
 8:{
  texto: "Feriadom y dia de armar el arbolito mamors jsjs, si arman uno mandame fotom, yo nu tengo JASJAJS, sueño con algun dia armemos nuestro arbolito en nuestra casam <3 con la familia que vamos a crear, te amu muchom mamors falta pocom jsjs",
  audio: "media/dia8.mp3"
 },
 9:"Avces abro la galeria de mi celular para ver fotitos nuestras y hay veces que solo le sonrio al celular y otras en las que se me aguán los ojos recordando lindos momentos y extrañandote mi amors, esta distancia me hace extrañarte tanto que aveces me hace llorar :(",
 10:{
  texto: "Seremos jovenes todavia, pero yo ya me decidí que vos seas la mujer de mi vida y con la que quiero pasar el resto de mi existencia, cada día te pienso y extraño mucho. Habre cometido muchos errores en mi vida, pero vos me haces olvidar de todos ellos y de todo lo malo mi amor.\nQuiero que me acompañes en este largo viaje que se llama vida y pasarlo a tu lado.\nVos me haces mejor persona y muy feliz <3 por eso te amo muchooooo",
  audio: "media/dia10.mp3"
 },
 11:"Me encanta todo de vo, tu humor, risa, pelo, caracter, cuerpo, tus besos, tus abrazos, tu forma de hablar. Todo de vos me encanta <3.\nTantos momentos lindos vividos a tu lado, no cambiaria ninguno de ellos por nada, vos lo sos todo en mi vida <3",
 12:"Este mensaje originalmente decia que faltaban 10 dias para vernos jsjsjs. Pero ahoram, HOY NOS VEMOOOOOS DE NUEVOOOOOO AMOORRRR <3\nTe espero con ansias mi vida, te extrañe muchom, nos vemos hoy, te espero con abacho y becho",
 13:"Seguro reconoces estra frase:\n\"Ahora ya no necesito de una galaxia porque encuentro un universo entero en vos\"",
 14:"Te amo, espero estes disfrutando de estas frases que te dedico jsjsjs. Mandame foto de lo que tes haciendo cuando leas estoom",
 15:"Mitad de mes yam amor, como la estas pasando? Yo contando los dias para verte que por cierto ya falta una semanaaaaaa, me mata la ansiedad de verte amoooooooooooor",
 16:{
  texto: "16 de diciembre mi vidaaaaaaaaaaaaaaaa, falta muy poco para vernooos y ya tengo demasiada ansieda jsjsjsjs. Te dedico este temita: ",
  audio: "media/dia16.mp3"
 },
 17:{
  texto: "Lo unico que quiero en este mundo es hacerte feliz y hacerte sentir la persona mas especial del mundo <3 te amooooo"
 },
 18:{
  texto: "AMOOOOOOOOOR\nfelices 2 años y 5 meseeeeees <3 gracias de corazón por bancarme siempre mi vida\nTe amo tantisimo que no hay palabras que describan todo lo que siento por voo\n te amuuuuuuu <3",
  imagen: "media/foto18.jpg",
  audio: "media/dia18.mp3"
 },
 19:"Con vos siento que estoy soñando, un sueño que no quisiera despertar nunca por el miedo a perderte amor.\nTe vi, te conocí, me gustaste, me enamoré, te enamoré y nos enamoramos, siento que todo me salió perfecto.\nTe amo con mi vida mi corazón<3",
 20:{
  pie: "Amoooooor, faltan 2 dias para vernoooos, pero tambien te quiero recordar que ya paso un año de esta fotoom\n",
  imagen: "media/foto20.jpg"
 },
 21:"Espero que estés igual de emocionada y ansiosa como lo estoy yooooooo, porque mañana nos vemooooooooooos.\nMañana se acaba la espera despues de 4 meses sin vernooos. Nos vemos mañanaaa amooooooooooooor",
 22:"Es hooooooooooooooooooooooooy, hoy nos vemos de nuevo mi vidaaaaaa, es raro que algo que deberia ser totalmente normal como vernos sea tan emocionanteeee.\nNo se si vas a leer esto mientras yo esté en el colectivo, esperando en la terminal o cuando ya haya llegado jsjs.\nTe amu y nos vemooooos hooooooy en un ratoooooo",
 23:{
  texto: "Seguramente vas a esta leyendo esto mientras estes al lado miooo jsjsjs, espero que estemos abrazaditos mientras lees esto a escondidas mia jsjs.\nCapaz ya te lo dije 1000 veces ahi en persona pero 1001 veces no hace daño:\nTE AMOO<3",
  audio: "media/dia23.mp3"
 },
 24:"Hoy es noche buena amoooooooooor, muy feliz de pasar otra navidad con vo y de estar a tu lado.\nOjalam todos nuestros deseos se hagan realidad hoy, mañana y siempre <3 a las 00:00 tenemos que brindar por todas las cosas buenas que nos van a llegar jsjs",
 25:{
  texto: "FELIZ NAVIDAD AMOOOOOOOR\nOtra navidad a tu lado en la que soy realmente feliz y agradecido de estar junto a vos, nuestra tercer navidad juntos mi vida y nos quedan muchisimas maas <3\nVoy a disfrutar de este momento a tu lado siempre ya que me hace feliz tu compañia <3",
  imagen: "media/foto25.jpg",
  audio: "media/dia25.mp3"
 },
 26:{
  texto: "\"Si algún día de estos se hace gris tu cielo\nLo pintarás mirando un río\nLas lágrimas y el frío te hicieron de hielo\nY daré la piel, pa' servir de abrigo\nY aunque el orgullo a veces ocultó mis miedo'\nTemo a caer y que no estés conmigo\nTe ofrezco amor real de un corazón sincero \nY quemar la llave que abrió el laberinto\"",
  audio: "media/dia26.mp3"
 },
 27:"Holaaaam amooooors, ya tamos llegando a fin de añooo y te sigo amando como desde el primer dia de nuestra relación ya son 3 navidades juntos en nuestros 2 años y 5 meses jsjs, vamos también por los 3 años nuevos juntitos\nTe amo tanto que sos esa curita de amor si la herida me sangra <3",
 28:{
  texto: "Cuando estamos lejos me gusta recordar los lindos recuerdos de nosotros que vivimos y hasta cuando escucho musica te dedico canciones que aunque no sean de tu gusto me hacen acordar mucho a vo\nA lo nuestro\nEstas en mi mente todo el tiempo",
  audio: "media/dia28.mp3"
 },
 29:"Aprendi tantas cosas con vos, que te considero totalmente parte de mi y me siento totalmente dependiente de vos\nEsto lo estoy escribiendo 30/11 mientras me decis que odias la distancia y que por eso queres terminar\nCon lagrimas en los ojos intento convencerte de que no lo hagamos, nosotros podemos contra todo\nCuando leas esto recorda: Te amé ayer, hoy y mañana, para siempre y por siempre.\nNunca te rindas con lo nuestro amor, te amo con mi vida y me pone realmente mal que pienses en la idea de terminar.\nTE AMO<3",
 30:{
  texto: "30 de diciembre mi amor ya se va acabando el año y este calendario que tantas ganas tenia de hacerte y que lo sigas jsjs.\nCreo que la unica frase que me sale decir en este momento es la que más repetí en el calendario:\nTe Amo\nSiempre es duro \"discutir\" y siempre la paso mal cuando pasa.\nNunca te mentí cuando te dije que sin vos no soy nada\nHoy mientras escribo esto, estoy un poco desanimado, pero estoy totalmente convencido que voy a estar ahi con vos mientras lees esto y la voy a estar pasando muy feliz porque voy a estar a tu lado\nSi me tenes cerca mientras lees esto o cuando te acuerdes, dame un abrazo porfas lo necesito. Te amo<3",
  audio: "media/dia30.mp3"
 },
 31:{
  texto: "Ultimo dia del año amooor, un año en el que hubo distancia, días buenos, días malos, días de todo tipo, pero siempre pude hablar con vo y hacerme sentir seguro.\nEste año tambien te pude ver, dormir con vos, salir con vo, ESTAR CON VO. Siempre voy a considerar que un año es muy bueno si te tengo a vos y te puedo ver <3\nGracias por acompañarme este año que dentro de tantas cosas vos fuiste siempre la mas importante.\nEspero venga un año hermoso juntos <3\nMuy feliz año nuevo y si me permitis, quiero vivirlo 100% con vo, te amo muchisimo mi vida",
  imagen: "media/foto31.jpg",
  audio: "media/dia31.mp3"
 }
};

const $ = id => document.getElementById(id);
$("titulo").textContent = "Para vo, " + NOMBRE;

const preview = location.hash === "#preview";
const now = new Date();
let hasta = 0;
if (preview || now.getFullYear() > ANIO) hasta = 31;
else if (now.getFullYear() === ANIO && now.getMonth() === 11) hasta = now.getDate();
const hoy = (now.getFullYear() === ANIO && now.getMonth() === 11) ? now.getDate() : 0;

if (hasta === 0) {
  const falta = Math.ceil((new Date(ANIO,11,1) - new Date(now.getFullYear(),now.getMonth(),now.getDate())) / 864e5);
  $("sub").textContent = "Falta" + (falta===1?"":"n") + " " + falta + " día" + (falta===1?"":"s") + " para que arranque diciembre. Cada día vas a abrir una sorpresa <3.";
} else {
  $("sub").textContent = "Cada día de diciembre se abre una sorpresa nueva, escrita solo para vos.";
}

let leidos = [];
try { leidos = JSON.parse(localStorage.getItem("cal-leidos") || "[]"); } catch(e) {}
function guardar() { try { localStorage.setItem("cal-leidos", JSON.stringify(leidos)); } catch(e) {} }

const cols = ["#e8506a","#f2d28b","#6fd39a","#fff6e5"];
for (let i=0;i<20;i++) {
  const b = document.createElement("i");
  b.style.setProperty("--c", cols[i%4]);
  b.style.setProperty("--d", (i*0.22)+"s");
  $("lights").appendChild(b);
}

const grid = $("grid");
for (let d=1; d<=31; d++) {
  const b = document.createElement("button");
  const abierto = d <= hasta;
  b.className = "day " + (abierto ? "open" : "locked") + (d===hoy?" today":"") + (leidos.includes(d)?" read":"");
  b.textContent = d;
  b.setAttribute("aria-label", "Día " + d + (abierto ? "" : ", bloqueado"));
  if (!abierto) {
    const l = document.createElement("span");
    l.className="lock"; l.textContent="✦";
    l.setAttribute("aria-hidden","true");
    b.appendChild(l);
  }
  b.addEventListener("click", () => abierto ? abrir(d,b) : bloqueado(b));
  grid.appendChild(b);
}

let tt;
function bloqueado(b) {
  b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
  const t = $("toast"); t.textContent = "Hoy no es el día, amor 💚";
  t.classList.add("show"); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove("show"), 2200);
}
let ultimo;
function abrir(d,b) {
  ultimo = b;
  $("ov-n").textContent = d;

  // Obtener el contenido del día: texto simple u objeto multimedia.
  const contenido = MENSAJES[d] ?? "Hoy también te amo. 💚";
  const media = $("ov-media");
  const mensaje = $("ov-msg");

  media.replaceChildren();

  const esObjeto = contenido !== null && typeof contenido === "object";
  const texto = esObjeto ? (contenido.texto || "") : String(contenido);
  const tieneImagen = esObjeto && Boolean(contenido.imagen);

  // Con foto, el texto va al pie de la Polaroid; sin foto, queda en el párrafo.
  mensaje.textContent = texto;
  mensaje.hidden = tieneImagen;

  if (esObjeto) {
    if (contenido.imagen) {
      const polaroid = document.createElement("figure");
      polaroid.className = "polaroid";

      const img = document.createElement("img");
      img.src = contenido.imagen;
      img.alt = "Un recuerdo nuestro";
      img.className = "polaroid-image";

      const pie = document.createElement("figcaption");
      pie.className = "polaroid-caption";
      pie.textContent = contenido.pie || contenido.texto || "";

      polaroid.appendChild(img);
      polaroid.appendChild(pie);
      media.appendChild(polaroid);
    }

    if (contenido.audio) {
      const player = document.createElement("div");
      player.className = "vinyl-player";

      const stage = document.createElement("div");
      stage.className = "vinyl-stage";

      const sleeve = document.createElement("div");
      sleeve.className = "vinyl-sleeve";

      const record = document.createElement("div");
      record.className = "vinyl-record";

      const label = document.createElement("span");
      label.className = "vinyl-label";
      record.appendChild(label);

      const audio = document.createElement("audio");
      audio.src = contenido.audio;
      audio.controls = true;
      audio.preload = "metadata";
      audio.className = "vinyl-controls";

      // El vinilo gira solamente mientras se reproduce la canción.
      audio.addEventListener("play", () => player.classList.add("playing"));
      audio.addEventListener("pause", () => player.classList.remove("playing"));
      audio.addEventListener("ended", () => player.classList.remove("playing"));

      stage.appendChild(sleeve);
      stage.appendChild(record);
      player.appendChild(stage);
      player.appendChild(audio);
      media.appendChild(player);
    }
  }

  $("overlay").classList.add("show");
  document.body.classList.add("modal-open");
  $("ov-close").focus();

  if (!leidos.includes(d)) {
    leidos.push(d);
    guardar();
    b.classList.add("read");
  }
}
function cerrar() {
  $("overlay").classList.remove("show");
  document.body.classList.remove("modal-open");
  if (ultimo) ultimo.focus();
}
$("ov-close").addEventListener("click", cerrar);
$("overlay").addEventListener("click", e => { if (e.target.id === "overlay") cerrar(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("overlay").classList.contains("show")) cerrar();
  if (e.key === "Tab" && $("overlay").classList.contains("show")) {
    const close = $("ov-close");
    if (e.shiftKey && document.activeElement === close) { e.preventDefault(); close.focus(); }
  }
});

const cv = $("snow"), cx = cv.getContext("2d");
let W=0, H=0, parts=[], raf=0;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function ajustar() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
  cv.style.width = W+"px"; cv.style.height = H+"px";
  cx.setTransform(dpr,0,0,dpr,0,0);
  const count = W < 600 ? 34 : 68;
  parts = Array.from({length:count},()=>({
    x:Math.random()*W, y:Math.random()*H, r:1+Math.random()*2.2,
    v:.25+Math.random()*.65, s:Math.random()*6, heart:Math.random()<.07
  }));
}
function loop() {
  cx.clearRect(0,0,W,H);
  for (const p of parts) {
    p.y += p.v; p.s += .012; p.x += Math.sin(p.s)*.35;
    if (p.y > H+12) { p.y=-12; p.x=Math.random()*W; }
    if (p.heart) { cx.font=(p.r*4+5)+"px serif"; cx.fillStyle="rgba(232,80,106,.65)"; cx.fillText("♥",p.x,p.y); }
    else { cx.beginPath(); cx.arc(p.x,p.y,p.r,0,Math.PI*2); cx.fillStyle="rgba(255,255,255,.72)"; cx.fill(); }
  }
  raf=requestAnimationFrame(loop);
}
ajustar();
window.addEventListener("resize", ajustar, {passive:true});
if (!reduceMotion) loop();
document.addEventListener("visibilitychange",()=>{
  if (document.hidden) cancelAnimationFrame(raf);
  else if (!reduceMotion) loop();
});


/* 🎄 Árbol decorable: guarda los adornos localmente en este navegador */
(() => {
  const tree=document.getElementById("tree"), layer=document.getElementById("tree-decorations"), choices=[...document.querySelectorAll(".ornament-choice")], undo=document.getElementById("tree-undo"), clear=document.getElementById("tree-clear"), note=document.getElementById("tree-note");
  if(!tree||!layer)return; const KEY="cal-arbol-adornos-v1";let selected="🔴",ornaments=[];
  try{ornaments=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(ornaments))ornaments=[];}catch(_){ornaments=[];}
  const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(ornaments));}catch(_){}};
  function render(){layer.replaceChildren();ornaments.forEach((o,i)=>{const span=document.createElement("span");span.className="tree-decoration";span.textContent=o.emoji;span.style.left=o.x+"%";span.style.top=o.y+"%";span.style.animationDelay=(i*.025)+"s";span.title="Adorno";layer.appendChild(span);});undo.disabled=!ornaments.length;note.textContent=ornaments.length===0?"Elegí un adorno y colocá el primero ♡":`${ornaments.length} ${ornaments.length===1?"adornito":"adornitos"} en nuestro árbol ♡`;}
  choices.forEach(btn=>btn.addEventListener("click",()=>{selected=btn.dataset.ornament;choices.forEach(b=>b.classList.toggle("selected",b===btn));note.textContent=`Elegiste ${selected}. Tocá el árbol para colocarlo ♡`;}));
  function place(e){const rect=tree.getBoundingClientRect(),x=Math.max(12,Math.min(88,((e.clientX-rect.left)/rect.width)*100)),y=Math.max(16,Math.min(79,((e.clientY-rect.top)/rect.height)*100));ornaments.push({emoji:selected,x,y});persist();render();}
  tree.addEventListener("click",place);tree.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();const r=tree.getBoundingClientRect();place({clientX:r.left+r.width*.5,clientY:r.top+r.height*.5});}});
  undo.addEventListener("click",()=>{ornaments.pop();persist();render();});clear.addEventListener("click",()=>{if(!ornaments.length)return;ornaments=[];persist();render();note.textContent="Empezamos de nuevo; todavía hay muchos adornitos ♡";});render();
})();


// Fecha objetivo: 12 de diciembre de 2026
const fechaObjetivo = new Date("2026-12-12T00:00:00");

function actualizarCuenta() {
    const ahora = new Date();
    const diferencia = fechaObjetivo - ahora;

    const elemento = document.getElementById("cuenta");

    if (diferencia <= 0) {
        elemento.textContent = "¡ES HOOOOOOOOY! ❤️";
        return;
    }

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia / 3600000) % 24);
    const minutos = Math.floor((diferencia / 60000) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    elemento.innerHTML = `
        <span>${dias} días</span>
        <span>${horas} horas</span>
        <span>${minutos} minutos</span>
        <span>${segundos} segundos</span>
    `;
}

actualizarCuenta();
setInterval(actualizarCuenta, 1000);