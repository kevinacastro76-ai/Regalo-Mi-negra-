// Calendario "31 días contigo" — fechas calculadas en la zona horaria de Ecuador.
const surprises = [
  {title:"Una carta para empezar",type:"text",body:"Mi negro, hoy comienza este pequeño calendario que preparé pensando en ti. Quiero que cada puerta te recuerde lo especial que eres para mí. No hace falta una fecha enorme para celebrar lo bonito que compartimos: a veces basta un detalle, una sonrisa y saber que estamos el uno para el otro. ♡"},
  {title:"Un recuerdo nuestro",type:"photo",file:"assets/fotos/recuerdo-02.jpg",body:"Cada foto guarda un pedacito de nuestra historia. Aquí va uno de esos momentos que quiero conservar siempre."},
  {title:"Escucha mi voz",type:"audio",file:"assets/audio/audio-03.mp3",body:"Preparé este audio especialmente para ti. Dale al play y escucha este pequeño mensaje."},
  {title:"Reto: una sonrisa",type:"text",body:"Tu misión de hoy: piensa en nuestro recuerdo más gracioso y cuéntamelo. Si los dos terminamos riéndonos, el reto está cumplido. ¡Vale repetir la historia con todos sus detalles!"},
  {title:"Nuestra canción",type:"music",file:"assets/musica/cancion-05.mp3",body:"Hay canciones que se convierten en recuerdos. Esta puerta es para escuchar una que tenga un significado especial para nosotros."},
  {title:"Diez motivos para quererte",type:"list",items:["Tu forma de hacerme sonreír.","Los momentos sencillos a tu lado.","Tu manera de ser.","Las conversaciones inesperadas.","Las risas que compartimos.","Los recuerdos que construimos.","Tu compañía.","Las pequeñas cosas que haces.","Todo lo que todavía nos queda por vivir.","Porque eres tú, y eso ya es especial."]},
  {title:"Vale por un abrazo",type:"text",body:"Este vale se puede canjear por un abrazo largo, sin apuros y sin mirar el reloj. No tiene fecha de vencimiento. ♡"},
  {title:"Una foto, mil recuerdos",type:"photo",file:"assets/fotos/recuerdo-08.jpg",body:"Un recuerdo más para nuestra pequeña colección. Ojalá sigamos llenando muchos álbumes de momentos bonitos."},
  {title:"Un mensaje inesperado",type:"text",body:"Por si hoy nadie te lo ha dicho: me encanta compartir mi vida contigo. Espero que hoy encuentres muchas razones para sonreír."},
  {title:"Nuestro mini juego",type:"text",body:"Adivina: ¿cuál fue uno de los primeros momentos en los que pensaste que lo nuestro podía ser algo especial? Después me cuentas tu respuesta. Yo también tengo la mía."},
  {title:"Un videíto para ti",type:"video",file:"assets/fotos/video-11.mp4",body:"Un pequeño vídeo preparado con cariño. Si todavía no has añadido el tuyo, puedes hacerlo siguiendo las instrucciones del archivo LEEME."},
  {title:"Una cena sorpresa",type:"dinner",body:"Quiero invitarte a una cena sorpresa. Esta noche será para nosotros: buena comida, un ambiente bonito y tiempo para disfrutar juntos. La fecha, hora y lugar serán parte de la sorpresa. Solo ven con ganas de pasarla bonito conmigo. ♡"},
  {title:"Una promesa",type:"text",body:"Prometo seguir cuidando los pequeños detalles, celebrar tus alegrías, escucharte y buscar nuevas formas de construir recuerdos bonitos contigo."},
  {title:"Otra canción para nosotros",type:"music",file:"assets/musica/cancion-14.mp3",body:"Una segunda melodía para acompañar este diciembre. Puedes cambiar el archivo por nuestra canción favorita."},
  {title:"Reto de complicidad",type:"text",body:"Hoy toca elegir una película o serie que podamos disfrutar juntos. La regla: nada de mirar el teléfono durante nuestra sesión. ¡Trato hecho!"},
  {title:"Una carta secreta",type:"text",body:"A veces no encuentro las palabras perfectas, pero sí tengo algo claro: agradezco los momentos que compartimos y todo lo que aprendemos juntos. Gracias por formar parte de mi historia."},
  {title:"Nuestro momento favorito",type:"photo",file:"assets/fotos/recuerdo-17.jpg",body:"Esta puerta está reservada para una foto de uno de nuestros momentos favoritos. Quiero que recordemos por qué fue tan especial."},
  {title:"Vale por una cita",type:"text",body:"Canjeable por una cita elegida entre los dos: paseo, postre, película o cualquier plan sencillo que nos haga felices."},
  {title:"Un segundo audio",type:"audio",file:"assets/audio/audio-19.mp3",body:"Otro mensajito con mi voz, porque algunas cosas se sienten todavía más bonitas cuando se escuchan."},
  {title:"Lo que sueño contigo",type:"text",body:"Sueño con seguir sumando experiencias, conocer lugares, superar retos y disfrutar de esos días normales que se vuelven especiales cuando los compartimos."},
  {title:"Una anécdota para reír",type:"text",body:"Hoy toca recordar esa anécdota nuestra que todavía nos hace reír. Si no nos acordamos de la misma, tenemos doble motivo para contar historias."},
  {title:"Un detalle especial",type:"text",body:"Este pequeño detalle es un recordatorio de que no necesitas una ocasión especial para merecer cariño. Hoy también es un buen día para celebrarte."},
  {title:"Mañana es Navidad",type:"text",body:"Mañana llega Navidad. Gracias por abrir cada puertita y dejarme compartir contigo estos pequeños detalles. ♡"},
  {title:"Feliz Navidad, Mi negro",type:"text",body:"Mi negro, hoy es Navidad. Ojalá este calendario te haya regalado sonrisas y te haya recordado cuánto significas para mí. Mi regalo más bonito no cabe en una caja: son los momentos que compartimos y todos los que todavía podemos crear. Feliz Navidad. Con todo mi cariño, Karen. ♡"},
  {title:"Un deseo para ti",type:"text",body:"Hoy deseo que nunca te falten motivos para sonreír, proyectos que te ilusionen y personas que te quieran bonito. Yo espero seguir acompañándote en muchos de esos momentos. ♡"},
  {title:"Un recuerdo que quiero repetir",type:"photo",file:"assets/fotos/recuerdo-25.jpg",body:"Aquí va una foto de un momento que me encantaría volver a vivir contigo. Que vengan muchos más."},
  {title:"Un audio solo para ti",type:"audio",file:"assets/audio/audio-27.mp3",body:"Te dejo otro mensajito grabado con cariño. Escúchalo cuando quieras tener un detalle mío cerca."},
  {title:"Plan para nosotros",type:"text",body:"Elige una actividad que todavía no hayamos hecho juntos y guardémosla como nuestro próximo plan. Lo importante será compartirlo."},
  {title:"Gracias por este año",type:"text",body:"Gracias por cada risa, cada conversación y cada instante compartido. Me quedo con lo bonito y con las ganas de seguir creando recuerdos contigo."},
  {title:"Un último vale",type:"text",body:"Este vale es por una tarde juntos: tú eliges el plan y yo pongo las ganas de disfrutarla contigo. Canjeable cuando quieras."},
  {title:"Cerramos diciembre juntos",type:"text",body:"Mi negro, hoy termina diciembre y también este calendario, pero no los detalles ni las ganas de seguir compartiendo momentos contigo. Gracias por recibir este pequeño regalo. Que el nuevo año nos encuentre con ilusión, cariño y muchos recuerdos por crear. Con cariño, Karen. ♡"}
];

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDay = document.getElementById("modalDay");
const modalContent = document.getElementById("modalContent");

function ecuadorDay(){
  const parts = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Guayaquil",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const get = t => Number(parts.find(p=>p.type===t).value);
  const y=get("year"),m=get("month"),d=get("day");
  if(y<2026 || (y===2026 && m<12)) return 0;
  if(y>2026 || m>12) return 31;
  return Math.min(31,d);
}
function safeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
  const day=ecuadorDay();
  document.getElementById("progressText").textContent=`${day} de 31 puertas disponibles`;
  document.getElementById("todayText").textContent="Diciembre 2026";
  document.getElementById("progressBar").style.width=(day/31*100)+"%";
  surprises.forEach((s,i)=>{
    const n=i+1, unlocked=n<=day;
    const b=document.createElement("button");
    b.className="door "+(unlocked?"opened":"locked");
    b.disabled=!unlocked;
    b.setAttribute("aria-label",unlocked?`Abrir día ${n}`:`Día ${n}, bloqueado`);
    b.innerHTML=`<span class="door-mark">${unlocked?"✦":"🔒"}</span><span class="door-number">${String(n).padStart(2,"0")}</span><span class="door-label">${unlocked?"Abrir sorpresa":"Próximamente"}</span>`;
    if(unlocked)b.addEventListener("click",()=>openDoor(n-1));
    calendar.appendChild(b);
  });
}
function openDoor(i){
  const s=surprises[i],n=i+1;
  modalDay.textContent=`DÍA ${String(n).padStart(2,"0")} · DICIEMBRE`;
  modalTitle.textContent=s.title;
  let content=`<p>${safeText(s.body||"")}</p>`;
  if(s.type==="list") content+=`<ol>${s.items.map(x=>`<li>${safeText(x)}</li>`).join("")}</ol>`;
  if(s.type==="photo"){
    content+=`<img class="surprise-photo" src="${s.file}" alt="Recuerdo del día ${n}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><div class="placeholder-photo" style="display:none">♡<br>Añade tu fotografía en <strong>${s.file}</strong></div>`;
  }
  if(s.type==="audio"||s.type==="music"){
    content+=`<audio class="media-player" controls preload="none" src="${s.file}"></audio><p class="media-hint">Si no aparece el audio, añade tu archivo en la carpeta indicada en LEEME.txt.</p>`;
  }
  if(s.type==="video"){
    content+=`<video class="media-player" controls playsinline preload="metadata" src="${s.file}"></video><p class="media-hint">Puedes reemplazarlo por tu vídeo en formato MP4.</p>`;
  }
  if(s.type==="dinner"){
    content+=`<div class="dinner-card"><strong>Una noche para nosotros ✦</strong>Una cena sorpresa preparada con cariño.<br><br><span>Fecha, hora y lugar: ¡secreto por ahora!</span></div>`;
  }
  modalContent.innerHTML=content;
  modal.classList.add("show");modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeModal(){
  modal.classList.remove("show");modal.setAttribute("aria-hidden","true");
  modalContent.querySelectorAll("audio,video").forEach(m=>m.pause());
  document.body.style.overflow="";
}
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();