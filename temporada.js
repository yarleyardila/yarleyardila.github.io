{
const $=i=>document.getElementById(i),F=n=>(n<0?'− ':'')+Math.abs(n).toLocaleString('es-CO'),es=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),R=document.documentElement;
const cuento=t=>window.goatcounter?.count?.({path:t,title:t,event:true});
const URLP='https://yarleyardila.github.io/';
const compartir=(t,h)=>{const u=URLP+h;if(navigator.share)navigator.share({text:t,url:u}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(t+' '+u),'_blank','noopener')};

/* ===== 1. ¿En qué temporada estamos? (hora de Colombia) ===== */
let otra='';
const hoy=()=>(otra||new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota'}).format(new Date())).split('-').map(Number);
// desde (mes y día), adorno, imagen, saludo, texto, juego
const TE=[
[101,'estrella','cierre','¡Feliz {A}!','El año está nuevecito. ¿Qué quieres hacer con él?',''],
[121,'lapiz','calculadora','Vuelven las clases','Uniformes, útiles y matrícula. ¿Te alcanza?','clases'],
[208,'corazon','torta','Feliz San Valentín','En Colombia no se celebra tanto, pero querer se vale todo el año. ¿Jugamos?','valentin'],
[215,'lapiz','calculadora','Vuelven las clases','Uniformes, útiles y matrícula. ¿Te alcanza?','clases'],
[301,'estrella','cierre','¿Cómo va tu {A}?','Todavía estás a tiempo de ponerle fecha a lo que quieres.',''],
[601,'luz','monedas','Llega la prima de mitad de año','¿Cuánto te va a durar?','prima'],
[801,'estrella','cierre','Todavía queda {A}','Escoge una meta y termínala antes de diciembre.',''],
[901,'corazon','torta','Amor y amistad','Querer mucho no tiene que costar mucho. ¿Jugamos?','amor'],
[1001,'calabaza','caja','Llega Halloween','¿Disfraz nuevo o inventado en casa? Mira cuánto te cuesta el susto.','halloween'],
[1101,'etiqueta','catalogo','Llegan los descuentos','¿Oferta o trampa? Mira cuánto te queda.','ofertas'],
[1201,'luz','monedas','¡Te deseo una feliz Navidad!','¿Tu prima llega viva a enero? Juega y mira.','navidad'],
[1226,'luz','monedas','Pasó la Navidad. ¿Y tu prima?','{F} Mira en qué se te fue la plata y planea lo que viene.','navidad']];
// Semana Santa cambia cada año: se calcula el Domingo de Resurrección y se muestra desde 14 días antes
const pascua=y=>{const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,n=h+l-7*((a+11*h+22*l)/451|0)+114;return Date.UTC(y,(n/31|0)-1,n%31+1)};
const SA=[0,'hoja','maletin','Llega Semana Santa','¿Paseo, descanso o familia? Mira cuánto te cuesta tu plan.','santa'];
const temp=()=>{const[a,m,d]=hoy(),fp=(pascua(a)-Date.UTC(a,m-1,d))/864e5,x=fp>=0&&fp<=14?SA:TE.filter(t=>t[0]<=m*100+d).pop(),f=Math.round((Date.UTC(a+1,0,1)-Date.UTC(a,m-1,d))/864e5);
 const P=m>9?a+1:a;return{P,m:P>a?0:m,ad:x[1],im:x[2],t:x[3].replace('{A}',a),s:x[4].replace('{F}',f===1?'Mañana empieza '+(a+1)+'.':'Faltan '+f+' días para '+(a+1)+'.'),j:x[5]||'navidad',hay:!!x[5]}};
const FO={calabaza:'<path d="M-1-9h3v4h-3z" fill="#5fe0a0"/><ellipse cy="2" rx="9" ry="7"/><path d="M-5 0-3-3-1 0zM1 0 3-3 5 0zM-5 3Q0 8 5 3z" fill="#0a1450"/>',hoja:'<path d="M0-9C8-3 7 5 0 10-7 5-8-3 0-9z"/><path d="M0-7V13M0-1 4-4M0-1-4-4M0 4 4 1M0 4-4 1" stroke="#0a1450" stroke-width="1.200" fill="none"/>',luz:'<path d="M-3-7h6v4h-6z" fill="#c8d4ff"/><ellipse cy="4" rx="5.500" ry="8"/>',estrella:'<path d="M0-9 2.600-3 9-2.600 4 1.600 5.700 8 0 4.500-5.700 8-4 1.600-9-2.600-2.600-3z"/>',corazon:'<path d="M0 9C-12 0-8-8-3.500-7-1-6.500 0-4 0-3 0-4 1-6.500 3.500-7 8-8 12 0 0 9z"/>',lapiz:'<path d="M-3-9h6V4L0 10-3 4z"/>',etiqueta:'<path d="M0-9 6-3V9H-6V-3z"/><circle cy="-3" r="1.600" fill="#0a1450"/>'};
const guir=ad=>{const c=['#ffcf6b','#35e0ff','#ff7da6','#b48bff'],p=[[12,11],[50,20],[88,20],[128,12]];if(ad==='calabaza')c.splice(0,4,'#ff9d3c','#b48bff','#ff9d3c','#b48bff');if(ad==='hoja')c.splice(0,4,'#5fe0a0','#a6e86b','#35c98a','#d7ec7a');return'url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 40"><path d="M0 7Q75 27 150 7" fill="none" stroke="#9fb6ff" stroke-width="1.500"/>${p.map((q,i)=>`<g transform="translate(${q[0]} ${q[1]+8})" fill="${c[i]}">${FO[ad]}</g>`).join('')}</svg>`)+'")'};
let T,listo=false;
const viste=()=>{T=temp();document.querySelectorAll('.guir').forEach(g=>g.style.backgroundImage=guir(T.ad));
 $('temp').innerHTML=`<img src="${T.im}.webp" alt=""><div><h2>${T.t}</h2><p>${T.s}</p></div><p class="par2">${T.hay?'<a class="btn" href="#juego">Jugar</a>':''}<a class="btn${T.hay?' b':''}" href="#planea">Mi mapa de sueños ${T.P}</a></p>`;
 document.querySelectorAll('.anio').forEach(x=>x.textContent=T.P);
 if(T.P!==2027)document.querySelectorAll('#barra a[href="#planea"],.ops8 a[href="#planea"]').forEach(a=>a.lastChild.textContent='Tu '+T.P);
 const n=document.querySelector('#mi2027 .num');if(n)n.textContent=T.P;
 jIni();pIni();if(listo)guia()};

/* ===== 2. El juego: ¿cuánta plata te queda? ===== */
const J={
navidad:['¿En qué se te fue <em>la Navidad?</em>','una prima',1e6,[
 ['cartera','Los regalos. ¿A quién le diste?',[['A todos, hasta al vecino',380000,'El vecino sigue sorprendido.'],['Solo a los niños',180000,'Los grandes entendieron. Casi todos.'],['Una carta y un abrazo',10000,'Y fue lo que más recordaron.']],'Regalos'],
 ['torta','La cena del 24. ¿Quién la puso?',[['Yo puse todo',260000,'Hubo recalentado hasta el 28.'],['Cada uno llevó algo',70000,'Tres llevaron arroz, pero alcanzó.'],['Llegué con hambre y una bolsa de hielo',8000,'El hielo también es un aporte.']],'La cena'],
 ['maletin','¿Y el estrén?',[['Uno para el 24 y otro para el 31',320000,'Las fotos salieron divinas.'],['Uno solo, y lo repetí',140000,'Nadie se dio cuenta.'],['Lo del año pasado, bien planchado',0,'Sigue quedando perfecto.']],'La ropa'],
 ['caja','El amigo secreto tenía un tope de 50.000 pesos.',[['Me pasé del tope',120000,'Y a ti te dieron un pocillo.'],['Cumplí el tope',50000,'Para eso era el tope.'],['Ese día me enfermé',0,'Qué casualidad.']],'Amigo secreto'],
 ['catalogo','Última hora: 40 % de descuento en algo que no buscabas.',[['Llevé dos, por si acaso',240000,'¿Por si acaso qué?'],['Llevé uno',120000,'Todavía está en la caja.'],['Cerré la página',0,'Ahorraste el 100 %.']],'Descuentos'],
 ['monedas','Te invitan a un paseo el 30.',[['Voy y pago lo que sea',300000,'La pasaste rico. El bolsillo, no tanto.'],['Voy si dividimos gastos',110000,'Mismo paseo, menos susto.'],['Me quedo en casa',0,'Película y natilla. Nada mal.']],'El paseo']]],
clases:['¿Te alcanza para <em>volver a clases?</em>','un presupuesto',8e5,[
 ['calculadora','La lista de útiles tiene 32 cosas.',[['Compro todo nuevo',320000,'Hasta las tijeras que ya tenías.'],['Reviso en casa y compro lo que falta',150000,'Aparecieron doce colores en un cajón.'],['Pregunto qué se usa primero',90000,'Lo demás puede esperar a marzo.']],'Útiles'],
 ['maletin','El morral del año pasado sigue bueno.',[['Uno nuevo, el de moda',220000,'En mayo ya no estará de moda.'],['Uno nuevo, pero sencillo',90000,'Carga los mismos cuadernos.'],['Lo lavo y listo',0,'Quedó como nuevo.']],'Morral'],
 ['caja','Los uniformes.',[['Tres juegos completos',330000,'Va a crecer en junio.'],['Uno nuevo y uno heredado',130000,'Los primos también sirven para eso.'],['Le suelto el dobladillo al que tiene',20000,'Diez minutos con aguja e hilo.']],'Uniformes'],
 ['torta','La lonchera de cada día.',[['Que compre en la tienda',200000,'Todos los días suma.'],['Mitad casa, mitad tienda',110000,'Un buen acuerdo.'],['Se la preparo en casa',70000,'Y sabes qué come.']],'Lonchera']]],
prima:['¿Cuánto te dura <em>la prima?</em>','una prima',1e6,[
 ['torta','Llegó la prima. ¿Qué haces ese viernes?',[['Invito a todos a comer',280000,'Te quieren mucho. Los viernes, más.'],['Me doy un gusto pequeño',60000,'También se vale celebrar.'],['Nada, me voy a dormir',0,'La plata amaneció completa.']],'El viernes'],
 ['cartera','Tienes una deuda pequeña.',[['Después la miro',90000,'Los intereses no esperan.'],['Pago una parte',200000,'Ya debes menos.'],['La pago completa',350000,'No es plata perdida: es una cuota menos cada mes.']],'La deuda'],
 ['app','Tu celular todavía sirve.',[['Lo cambio ya',600000,'Hace lo mismo, pero brilla.'],['Le cambio la batería',110000,'Un año más de vida.'],['Lo dejo así',0,'Suena, llama y toma fotos.']],'Celular'],
 ['monedas','Un familiar te pide prestado.',[['Le presto todo lo que pide',300000,'¿Y para cuándo quedaron?'],['Le presto lo que puedo perder',80000,'Así duermes tranquilo.'],['Hoy le digo que no',0,'Decir que no también es cuidar.']],'Préstamo']]],
amor:['¿Cuánto cuesta <em>querer?</em>','un presupuesto',4e5,[
 ['cartera','El regalo.',[['El más caro, para que se note',220000,'Quería que lo escucharas.'],['Algo que mencionó hace meses',80000,'Eso vale más de lo que cuesta.'],['Una carta escrita a mano',5000,'Va a guardarla años.']],'El regalo'],
 ['torta','La salida.',[['Restaurante con fila de dos horas',180000,'Dos horas de conversación, eso sí.'],['Almuerzo otro día, sin fila',80000,'Misma comida, menos afán.'],['Cocinamos en casa',45000,'Se quemó un poquito. Nadie se quejó.']],'La salida'],
 ['caja','El amigo secreto de la oficina.',[['Dulces toda la semana y regalo',110000,'Eres leyenda en la oficina.'],['Solo el regalo, dentro del tope',40000,'Cumpliste.'],['Este año paso',0,'Alguien tenía que decirlo.']],'Amigo secreto'],
 ['catalogo','Ves un combo de osos y globos.',[['Me lo llevo',90000,'Los globos duraron un día.'],['Solo una flor',10000,'Sencillo y bonito.'],['Sigo derecho',0,'El oso sigue feliz en la vitrina.']],'El combo']]],
valentin:['¿Cuánto cuesta <em>un detalle?</em>','un presupuesto',3e5,[
 ['cartera','El 14 de febrero cae y tú no tienes nada listo.',[['Compro lo primero que vea',130000,'La prisa siempre cobra.'],['Unas flores pequeñas',30000,'Bonitas y a tiempo.'],['Una nota en la nevera',0,'La primera sonrisa del día.']],'El detalle'],
 ['torta','La comida.',[['El menú especial de esa noche',160000,'Lo especial era el precio.'],['Salimos otro día',70000,'Mismo sitio, sin fila.'],['Cocinamos juntos',35000,'Quedó salado. Volverían a hacerlo.']],'La comida'],
 ['app','Quieres mandar chocolates a domicilio.',[['Los pido ese mismo día',85000,'El domicilio valió casi lo mismo.'],['Los compro antes y los llevo yo',35000,'Llegaron con abrazo incluido.'],['Mando un audio bien bonito',0,'Lo escuchó tres veces.']],'Los chocolates'],
 ['monedas','¿Y para ti?',[['Me compro algo caro porque sí',120000,'Quererse también lleva presupuesto.'],['Un antojito',15000,'Bien merecido.'],['Una tarde sin hacer nada',0,'Hacía cuánto no pasaba.']],'Para ti']]],
santa:['¿Cuánto cuesta <em>tu Semana Santa?</em>','un presupuesto',9e5,[
 ['maletin','¿Cuál es el plan?',[['Paseo, y lo reservo a última hora',450000,'A última hora todo sube.'],['Paseo, reservado con tiempo',280000,'Mismo lugar, mejor precio.'],['Me quedo y descanso',0,'Dormir también es un plan.']],'El plan'],
 ['caja','¿Cómo te mueves?',[['Carro con gasolina y peajes, yo solo',220000,'Los peajes no perdonan.'],['Carro, y dividimos entre todos',80000,'Y con mejor música.'],['Por aquí cerca, a pie',0,'Conociste algo de tu propio barrio.']],'El transporte'],
 ['torta','La comida de esos días.',[['Pescado en restaurante toda la semana',260000,'El pescado sabe que es temporada.'],['Pescado en casa, comprado antes',110000,'Rindió para todos.'],['Cada familia lleva un plato',50000,'Sobró dulce para una semana.']],'La comida'],
 ['catalogo','Pasas por un puesto de recuerdos.',[['Uno para cada persona que conozco',140000,'Trece llaveros iguales.'],['Uno, para la casa',25000,'Quedó en la nevera.'],['Tomo fotos',0,'Esas sí se guardan.']],'Los recuerdos']]],
halloween:['¿Cuánto cuesta <em>el susto?</em>','un presupuesto',4e5,[
 ['maletin','El disfraz.',[['Comprado, de los caros',180000,'Se usa una noche.'],['Alquilado',60000,'Y no ocupa espacio en el clóset.'],['Inventado con lo que hay en casa',10000,'Fue el que más fotos tuvo.']],'El disfraz'],
 ['caja','Los dulces.',[['Cinco bolsas, por si vienen muchos',110000,'Vinieron ocho niños.'],['Una bolsa grande',35000,'Alcanzó justo.'],['Apago la luz y no abro',0,'Se dieron cuenta.']],'Los dulces'],
 ['base','La decoración de la casa.',[['Humo, telarañas y esqueleto',130000,'El esqueleto sigue en la sala.'],['Una calabaza y luces que ya tenía',20000,'Da susto del bueno.'],['Este año no decoro',0,'También vale.']],'La decoración'],
 ['torta','Te invitan a una fiesta.',[['Entrada, comida y transporte',150000,'El lunes sí dio miedo: llegó la cuenta.'],['Fiesta en casa de amigos',40000,'Cada uno llevó algo.'],['Película de terror en casa',5000,'Dormiste con la luz prendida.']],'La fiesta']]],
ofertas:['¿Oferta <em>o trampa?</em>','un presupuesto',7e5,[
 ['catalogo','«Solo por hoy: 50 % de descuento».',[['Compro antes de que se acabe',250000,'Mañana también decía «solo por hoy».'],['Miro el precio de la semana pasada',120000,'Era el mismo precio. Compraste lo justo.'],['Lo dejo en el carrito un día',0,'Al otro día ya no lo querías.']],'Solo por hoy'],
 ['facturacion','Envío gratis si completas 200.000 pesos.',[['Agrego cosas hasta llegar',200000,'El envío valía 12.000.'],['Pago el envío',72000,'Salió más barato.'],['Lo recojo yo',60000,'Y caminaste un rato.']],'Envío gratis'],
 ['app','El computador, en 24 cuotas sin mirar el interés.',[['Firmo de una',280000,'Y faltan 23 cuotas.'],['Pregunto cuánto pago en total',130000,'Con esa pregunta escogiste mejor.'],['Ahorro y compro después',0,'Sin cuotas ni sustos.']],'Las cuotas'],
 ['torta','Te llega un mensaje con un premio y un enlace.',[['Lo abro, por si es verdad',150000,'No era verdad. Nunca lo es.'],['Llamo a la empresa a preguntar',0,'No había ningún premio. Bien hecho.'],['Lo borro',0,'La mejor compra del día.']],'El premio']]]};
let ji,jr,jd;
const jIni=()=>{ji=0;jr=[];jd='';jVer(true)};
const jVer=q=>{const[t,n,b,ro]=J[T.j],g=jr.reduce((a,x)=>a+x[1],0),r=b-g,k=Math.max(0,Math.ceil(r/b*10));$('jt').innerHTML=t;
 $('jl').innerHTML=`<p class="gn">${r<0?'Quedaste debiendo':'Te queda'}<b>${F(Math.abs(r))}</b>pesos, de ${n} de ${F(b)}.</p><div class="bil" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<k?'':'no'}"></i>`).join('')}</div>`;
 if(ji<ro.length){const[im,p,o]=ro[ji];$('jp').innerHTML=`<div class="preg"><img src="${im}.webp" alt=""><div><p>${ji+1} de ${ro.length}</p><h3 tabindex="-1" id="jh">${p}</h3></div></div>${o.map((x,i)=>`<button class="op" data-i="${i}">${x[0]}<span>${x[1]?F(x[1]):'gratis'}</span></button>`).join('')}<p class="jdi">${jd}</p>`}
 else{const z=r/b,may=jr.map((x,i)=>[ro[i][3],x[1]]).sort((a,c)=>c[1]-a[1]),m=z<0?['Se te fue todo, y un poquito más','Le quedaste debiendo a la tarjeta. Pasa mucho, y tiene arreglo.']:z<.25?['Sobrevivió de milagro','Llegó algo, pero sin aire.']:z<.6?['Gozaste y te sobró','Ese es el punto: disfrutar sin quedar en ceros.']:['Eres guardián de la plata','Nadie toca ese bolsillo. ¿Te diste algún gusto?'];
  $('jp').innerHTML=`<h3 tabindex="-1" id="jh" style="font-size:28px">${m[0]}</h3><p style="margin-top:8px">${m[1]}</p><ul class="fug">${may.filter(x=>x[1]).slice(0,3).map(x=>`<li>${x[0]}<b>${F(x[1])} pesos</b></li>`).join('')}</ul><p class="jdi">${may[0][1]?'Lo que más pesó: '+may[0][0].toLowerCase()+'. Ponle un tope antes de la próxima vez.':'No gastaste nada. Ahora ponle un destino a esa plata.'}</p><p class="par2"><a class="btn" href="#planea">Planear mi ${T.P}</a><button class="btn b" id="jre">Retar a un amigo</button><button class="btn b" id="jot">Jugar otra vez</button></p>`;
  $('jre').onclick=()=>compartir('Jugué con '+n+' de '+F(b)+' pesos y '+(r<0?'quedé debiendo '+F(-r):'me quedaron '+F(r))+'. ¿A ti cuánto te queda?','#juego');$('jot').onclick=()=>{jIni();$('jh').focus()};if(!q)cuento('Juego: terminado')}
 if(!q){$('jh').focus({preventScroll:true});$('jp').scrollIntoView({block:'nearest'});if(pr.voz){const g=$('jp').querySelector('.jdi');dice(ji<ro.length?[[jd],[$('jh').textContent]]:[[$('jh').textContent+'.'],[$('jh').nextElementSibling.textContent],[g.textContent]])}}};
$('jp').onclick=e=>{const x=e.target.closest('.op');if(!x)return;const o=J[T.j][3][ji][2][x.dataset.i];jr.push(o);jd=es(o[2]);ji++;jVer()};

const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let dic=null;const hayMic=()=>!!(dic||SR);
/* ===== 3. Tu mapa de sueños, paso a paso: Yarley pregunta, recomienda y ayuda ===== */
const ME=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre','Más adelante'];
// sueño: [palabras para la voz, consejo al escogerlo, consejo del mes, consejo del costo, primer paso, dibujo]
const DE={
'Viajar':['viaj|paseo|conocer','Qué rico. Te recomiendo mirar primero los pasajes: son lo que más sube.','Mayo, agosto y noviembre suelen ser más tranquilos y baratos.','Suma pasajes, hospedaje, comida y un poquito para imprevistos.','Averiguar cuánto cuestan los pasajes','<g transform="rotate(45 50 46) translate(4 0) scale(3.8)"><path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z" fill="#fff"/></g><path d="M12 92q38-14 76 0" stroke="#35e0ff" stroke-width="5" fill="none" stroke-linecap="round"/>'],
'Ahorrar':['ahorr|guardar','Te recomiendo separarlo el mismo día que te paguen. Lo que se deja para después, se gasta.','Escoge el mes en que quieres ver esa plata completa.','Piensa en un mes de tus gastos básicos. Es un buen primer colchón.','Separar algo el próximo día de pago','<ellipse cx="50" cy="74" rx="28" ry="10" fill="#c98a12"/><ellipse cx="50" cy="62" rx="28" ry="10" fill="#ffcf6b"/><ellipse cx="50" cy="50" rx="28" ry="10" fill="#c98a12"/><ellipse cx="50" cy="38" rx="28" ry="10" fill="#ffe08f"/><path d="M50 32v12M44 38h12" stroke="#a06a00" stroke-width="4"/>'],
'Salir de una deuda':['deuda|debo','¡Bien por ti! Te recomiendo empezar por la que cobra más interés.','Pon un mes que puedas cumplir con calma.','Pregunta cuánto te falta de verdad, con intereses.','Pedir el saldo total de la deuda','<g fill="none" stroke-width="9" stroke-linecap="round"><path d="M42 40 30 52a13 13 0 0 0 18 18l6-6" stroke="#fff"/><path d="M58 60l12-12a13 13 0 0 0-18-18l-6 6" stroke="#35e0ff"/><path d="M28 24l5 8M18 34l8 4M72 76l-5-8M82 66l-8-4" stroke="#ffcf6b" stroke-width="5"/></g>'],
'Estudiar':['estudi|carrera|curso','Te recomiendo un solo curso a la vez. Terminar uno vale más que empezar tres.','Mira cuándo abren inscripciones y ponlo un mes antes.','Suma matrícula, materiales y transporte.','Averiguar la fecha de inscripción','<path d="M50 24 92 42 50 60 8 42z" fill="#fff"/><path d="M26 52v18q24 14 48 0V52L50 63z" fill="#8fb4ff"/><path d="M86 44v24" stroke="#ffcf6b" stroke-width="5" stroke-linecap="round"/><circle cx="86" cy="72" r="5" fill="#ffcf6b"/>'],
'Un mejor trabajo':['trabajo|empleo','Te recomiendo empezar por la hoja de vida, y que muestre resultados.','Dale tiempo: buscar trabajo suele tomar unos meses.','Puede que no cueste nada. O quizá un curso.','Actualizar tu hoja de vida','<rect x="14" y="36" width="72" height="46" rx="8" fill="#fff"/><path d="M36 36v-8h28v8" stroke="#fff" stroke-width="7" fill="none"/><path d="M14 56h72" stroke="#8a63ff" stroke-width="5"/><rect x="43" y="50" width="14" height="12" rx="3" fill="#ffcf6b"/>'],
'Mi propio negocio':['negocio|empresa|emprend','Te recomiendo vender poquito primero, antes de gastar mucho.','Escoge el mes en que quieres hacer la primera venta.','Suma lo mínimo para empezar. Y no la mezcles con la plata de tu casa.','Contarle la idea a alguien que te compraría','<path d="M18 48h64v36H18z" fill="#fff"/><path d="M12 28h76l6 20H6z" fill="#ff7da6"/><path d="M28 28l-3 20h15l2-20zM58 28l2 20h15l-3-20z" fill="#fff"/><path d="M56 84V60h16v24z" fill="#1a66f0"/><path d="M26 58h20v14H26z" fill="#35e0ff"/>'],
'Arreglar mi casa':['casa|arregl|apartamento|vivienda','Te recomiendo escoger un solo rincón. Uno terminado anima más que cuatro a medias.','Deja un mes de aire: los arreglos casi siempre se demoran.','Pide dos cotizaciones y guarda algo para sorpresas.','Escoger el rincón y tomarle una foto','<path d="M50 18 90 52H10z" fill="#ffcf6b"/><path d="M20 50h60v34H20z" fill="#fff"/><path d="M43 84V62h14v22z" fill="#8a63ff"/>'],
'Más tiempo con mi gente':['familia|gente|hijo|amigos|tiempo','Qué bonito. Te recomiendo ponerlo en el calendario como si fuera una cita.','Escoge un cumpleaños o una fecha de ustedes.','Muchas veces no cuesta plata: un almuerzo en casa sirve.','Escribirles hoy y poner la fecha','<g><circle cx="30" cy="38" r="12" fill="#ffcf6b"/><path d="M10 82q0-28 20-28t20 28z" fill="#ffcf6b"/><circle cx="70" cy="38" r="12" fill="#35e0ff"/><path d="M50 82q0-28 20-28t20 28z" fill="#35e0ff"/><circle cx="50" cy="56" r="9" fill="#fff"/><path d="M35 86q0-19 15-19t15 19z" fill="#fff"/></g>'],
'Cuidarme':['cuidar|salud|descans','Te recomiendo empezar con algo pequeño que puedas repetir.','No esperes mucho. Entre más cerca, mejor.','Si es una cita o una clase, pregunta el valor completo.','Pedir esa cita que vienes aplazando','<path d="M50 84C6 56 14 22 36 24c8 1 14 10 14 14 0-4 6-13 14-14 22-2 30 32-14 60z" fill="#ff7da6"/><path d="M18 54h18l6-12 10 24 7-12h22" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>']};
const DX=['','Me gusta. Te recomiendo escribirlo así de claro en un lugar que veas todos los días.','Escoge un mes que puedas cumplir.','Pon un aproximado. Después lo ajustas.','Escribir el primer paso, aunque sea pequeño','<path d="M50 12 61 40l30 2-23 19 8 29-26-16-26 16 8-29L9 42l30-2z" fill="#ffcf6b"/>'];
// lo que se deja: [texto, palabras, consejo, si todavía cuesta]
const AD=[['Comprar por impulso','impulso|comprar','Te recomiendo esperar un día antes de comprar. Si mañana todavía lo quieres, lo piensas con calma.','Entonces empieza por algo pequeño: borra la tarjeta guardada en una sola tienda.'],
['Decir «después lo miro»','despues|aplazar|dejar para','Te recomiendo diez minutos a la semana para tus cuentas, siempre el mismo día.','Entonces solo pon la alarma. El resto viene después.'],
['Pagar cosas que no uso','no uso|suscripcion|pagar cosas','Te recomiendo mirar tu extracto y cancelar una sola suscripción esta semana.','Entonces solo haz la lista. Decidir viene después.'],
['Prestar plata sin fecha','prest','Te recomiendo escribir cuánto prestas y para cuándo, también con la familia.','Entonces presta solo lo que puedas perder sin pelear.'],
['Compararme con los demás','compar','Te recomiendo mirar cuánto has avanzado tú, no el vecino.','Entonces silencia una sola cuenta que te haga sentir mal.']];
const EM=['Hoy mismo','Este fin de semana','El lunes'];
const TRA='Conseguir trabajo',MEJ='Un mejor trabajo';
DE[TRA]=['trabajo|empleo','Eso va de primero: de ahí sale la plata para lo demás.','Te recomiendo lo antes posible. Buscar toma tiempo, así que se empieza ya.','','Actualizar tu hoja de vida y mandarla a tres vacantes',DE[MEJ][5]];
DE[MEJ][1]='Te recomiendo buscar sin soltar el que tienes hoy.';DE[MEJ][2]='Buscar suele tomar unos meses. Mientras más pronto empieces, mejor.';
// Un sueño escrito por la persona también puede ser trabajo, deuda o salud: esos nunca se aplazan
const cla=k=>DE[k]?k:/trabaj|emple|ingreso/i.test(k)?TRA:/deuda|debo|pagar/i.test(k)?'Salir de una deuda':/salud|m[eé]dic|operaci|terapia|cita/i.test(k)?'Cuidarme':'';
const esT=k=>[TRA,MEJ].includes(cla(k)),fija=k=>['Salir de una deuda','Cuidarme','Mi propio negocio','Más tiempo con mi gente'].includes(cla(k))||esT(k);
const de=k=>DE[k]||(esT(k)?DE[TRA]:DX),pri=k=>esT(k)?0:cla(k)==='Salir de una deuda'?1:cla(k)==='Cuidarme'?2:3;
// Cómo se dice cada uno: [para qué mes quieres…, pregunta del costo, nombre corto]
const DI={'Viajar':['viajar','¿Cuánto cuesta el viaje, más o menos?','el viaje'],'Ahorrar':['tener esa plata','¿Cuánto quieres ahorrar?','el ahorro'],'Salir de una deuda':['salir de la deuda','¿Cuánto debes en total?','la deuda'],'Estudiar':['empezar a estudiar','¿Cuánto cuesta el estudio, más o menos?','el estudio'],'Mi propio negocio':['arrancar tu negocio','¿Cuánto necesitas para arrancar?','el negocio'],'Arreglar mi casa':['arreglar tu casa','¿Cuánto cuesta el arreglo, más o menos?','el arreglo de la casa'],'Más tiempo con mi gente':['hacer ese plan con tu gente','¿Cuánto cuesta ese plan, más o menos?','el plan con tu gente'],'Cuidarme':['empezar a cuidarte','¿Cuánto cuesta, más o menos?','cuidarte']};
const di=k=>DI[k]||['cumplir «'+k+'»','¿Cuánto cuesta «'+k+'», más o menos?','«'+k+'»'];
const SI=['Tengo un ingreso fijo','Me entra plata, pero cambia','Hoy no tengo trabajo'];
let pd,pa,paOk,pe,plib,pi,pm,ps,al,modo;   // pd: [sueño, mes, costo o null] · ps: cómo está hoy · al: alerta con opciones
const F0=n=>F(n)+' pesos',R0=n=>n>=20000?Math.round(n/1000)*1000:Math.round(n),FA=n=>'unos '+F0(R0(n)),mil=v=>{const n=+String(v).replace(/\D/g,'').slice(0,11);return n?F(n):''};
const MAX=12,pasos=()=>['inicio','situ','metas',...(modo==='lista'?['lista']:pd.flatMap((x,i)=>esT(x[0])?['cuando'+i]:['cuando'+i,'cuanto'+i])),...(pd.some(x=>x[2]&&x[1]<12)?['cuentas']:[]),'dejar','empezar','fotos','mapa'];
const act0=()=>pasos()[pi],cual=()=>pd[+act0().slice(6)];
const mesT=()=>{const x=ps===2&&pd.find(x=>esT(x[0]));return x&&x[1]>=0?x[1]:-1};
// meses para ahorrar: desde hoy, o desde que empiece a trabajar
const faltan=j=>{const[a,m]=hoy();return Math.max(1,(T.P-a)*12+j-m+1)},meses=j=>mesT()>=0?Math.max(1,j-mesT()):faltan(j);
const alMes=x=>x[2]&&x[1]<12?Math.ceil(x[2]/meses(x[1])):0,total=()=>pd.reduce((a,x)=>a+alMes(x),0),prim=()=>T.m?T.m-1:0;
const mn=j=>ME[j].toLowerCase(),ALTA=[0,5,6,11];
const pIni=()=>{pd=[];pa=null;paOk=0;pe='';plib=null;pi=0;pm='';ps=null;al=null;modo=null;pVer()};
const QM='Es una imagen con lo que quieres lograr, para verla todos los días. Aquí la hacemos con fechas y con cuentas, para que sí se cumpla. ¿Empezamos?';
const frase=()=>{const p=act0(),x=/^cua/.test(p)?cual():null;
 if(p==='inicio')return'Yo te ayudo. Armamos tu mapa de sueños y revisamos gastos, costos y proyectos. Todo queda entre tú y yo: cuando salgas, se borra. Al final lo puedes descargar, y si quieres le pones tus fotos. ¿Empezamos?';
 if(p==='situ')return'Primero cuéntame: ¿cómo estás hoy con la plata? Así te aconsejo mejor.';
 if(p==='metas')return'¿Qué quieres lograr en tu '+T.P+'? Escoge todo lo que sueñas, no hay límite.';
 if(p==='lista')return'Los acomodé por orden: primero lo que te da tranquilidad, y después lo que más cuesta. Cambia el mes que quieras y ponle el costo a los que cuesten.';
 if(p.startsWith('cuando'))return esT(x[0])?`¿Para cuándo quieres ${x[0]===TRA?'empezar a trabajar':'ese mejor trabajo'}? ${de(x[0])[2]}`:`¿Para qué mes quieres ${di(x[0])[0]}? ${de(x[0])[2]}`;
 if(p.startsWith('cuanto'))return`${di(x[0])[1]} ${de(x[0])[3]}`;
 if(p==='cuentas')return`Revisemos las cuentas. Tus sueños piden ${FA(total())} al mes`+(ps===2?', desde que te entre plata. ¿Cuánto crees que podrías separar cuando trabajes?':ps===1?'. ¿Cuánto podrías separar en tu mes más flojo?':'. ¿Cuánto te queda libre cada mes?');
 if(p==='dejar')return'Para que quepa lo nuevo, algo se tiene que ir. ¿Qué quieres dejar atrás?';
 if(p==='empezar')return`Ya casi. Lo primero es: ${de(pd[0][0])[4].toLowerCase()}. ¿Cuándo empiezas?`;
 if(p==='fotos')return'¿Quieres ponerle fotos? Una por cada sueño, para que lo sientas tuyo. No salen de tu celular ni de tu computador.';
 return`¡Listo! Este es tu mapa de sueños ${T.P}. Recuerda: cuando salgas, se borra. Si lo quieres guardar, descárgalo aquí.`};
const bot=(t,a,b)=>`<button class="btn ${b||''}" data-a="${a}">${t}</button>`;
// x[3] = foto que puso la persona
const cuadro=x=>x[3]?`<img class="fot" src="${x[3]}" alt="Tu foto">`:`<svg viewBox="0 0 100 100" aria-hidden="true">${de(x[0])[5]}</svg>`;
const mapa=()=>`<div class="map"><p class="mti">Mi mapa de sueños <b>${T.P}</b></p><div class="mcs">${[...pd].sort((a,b)=>a[1]-b[1]).map(x=>`<div>${cuadro(x)}<p><span>${ME[x[1]]}</span><b>${es(x[0])}</b>${esT(x[0])?(ps===2?'Esto va de primero':'Sin soltar el de hoy'):x[1]>11?'También va a llegar':x[2]?FA(alMes(x))+' al mes':x[2]===0?'No cuesta plata':'Falta averiguar el costo'}</p></div>`).join('')}</div><div class="mpi">${pa!==null?`<p><span>${paOk===2?'Voy a ir soltando':'Dejo atrás'}</span>${AD[pa][0]}</p>`:''}<p><span>Empiezo ${(pe||EM[0]).toLowerCase()}</span>${de(pd[0][0])[4]}</p></div></div>`;
const pVer=foco=>{const P=pasos(),p=P[pi],x=/^cua/.test(p)?cual():null;let h='',b='';
 if(al)h=`<div class="aler"><h3>Piénsalo antes de seguir</h3><p>${es(al.t)}</p><div class="par2">${al.o.map((o,k)=>bot(es(o[0]),'o'+k,k?'b':'')).join('')}</div></div>`;
 else if(p==='inicio')b=bot('Sí, ayúdame','sig')+bot('¿Qué es un mapa de sueños?','que','b');
 else if(p==='situ')b=SI.map((s,k)=>bot(s,'s'+k,'b')).join('');
 else if(p==='metas'){h=`<div class="fil" role="group" aria-label="Lo que quieres lograr">${[...(ps===2?[TRA]:[]),...Object.keys(DE).filter(k=>k!==TRA&&!(ps===2&&k===MEJ)),...pd.map(y=>y[0]).filter(k=>!DE[k])].map(k=>`<button data-m="${es(k)}" aria-pressed="${pd.some(y=>y[0]===k)}">${es(k)}</button>`).join('')}</div><form class="otm" data-f="otra"><label for="pot">¿Es otra cosa? Escríbela<input id="pot" maxlength="40" autocomplete="off"></label><button class="btn b">Agregar</button></form>`;b=pd.length?bot('Seguir','sig'):''}
 else if(p==='lista'){h=`<div class="lis">${pd.map((y,k)=>`<div><b id="ln${k}">${es(y[0])}</b><label>Mes<select data-lm="${k}" aria-describedby="ln${k}">${ME.map((m,j)=>`<option value="${j}" ${j===y[1]?'selected':''} ${j<prim()?'disabled':''}>${m}</option>`).join('')}</select></label>${esT(y[0])?'<span class="sco">No lleva costo</span>':`<label>Costo total<input data-lc="${k}" inputmode="numeric" autocomplete="off" placeholder="No sé" aria-describedby="ln${k}" value="${y[2]===null?'':F(y[2])}"></label>`}<small id="lp${k}">${pista(y)}</small></div>`).join('')}</div>`;b=bot('Seguir','sig')}
 else if(p.startsWith('cuando')){h=`<div class="ano" role="group" aria-label="Mes">${ME.slice(0,12).map((m,j)=>`<button data-j="${j}" aria-pressed="${x[1]===j}" ${j<prim()?'disabled':''}><b>${m}</b>${pd.filter(y=>y!==x&&y[1]===j).map(y=>es(y[0])).join(', ')}</button>`).join('')}</div>`;b=x[1]>=0?bot('Lo dejo en '+mn(x[1]),'sig'):''}
 else if(p.startsWith('cuanto')){h=`<form class="otm" data-f="costo"><label for="pco">Costo total, en pesos<input id="pco" inputmode="numeric" autocomplete="off" placeholder="1.200.000" value="${x[2]?F(x[2]):''}"></label><button class="btn">${x[2]?'Cambiar':'Hacer la cuenta'}</button></form>`;b=x[2]?bot('Seguir','sig'):bot('No sé todavía','nose','b')+bot('No cuesta plata','cero','b')}
 else if(p==='cuentas'){h=`<ul class="fug">${pd.filter(y=>y[2]&&y[1]<12).map(y=>`<li><span>${es(y[0])}, para ${mn(y[1])}</span><b>${F(R0(alMes(y)))} al mes</b></li>`).join('')}</ul><form class="otm" data-f="libre"><label for="pli">${ps===2?'Lo que podría separar al mes':'Lo que me queda libre al mes'}<input id="pli" inputmode="numeric" autocomplete="off" value="${plib===null?'':F(plib)}"></label><button class="btn">${plib===null?'Revisar':'Revisar otra vez'}</button></form>`;b=plib===null?bot('No sé, sigamos','sig','b'):bot('Seguir','sig')}
 else if(p==='dejar'){h=`<div class="fil" role="group" aria-label="Lo que quieres dejar atrás">${AD.map((y,k)=>`<button data-d="${k}" aria-pressed="${pa===k}">${y[0]}</button>`).join('')}</div>`;b=pa===null?bot('Por ahora nada','sig','b'):paOk?bot('Seguir','sig'):bot('Sí, lo dejo','deja')+bot('Todavía me cuesta','cuesta','b')}
 else if(p==='empezar')b=EM.map((e,k)=>bot(e,'em'+k,k?'b':'')).join('');
 else if(p==='fotos'){h=`<div class="mcs fts">${pd.map((y,k)=>`<div>${cuadro(y)}<p><b>${es(y[0])}</b></p>${bot(y[3]?'Cambiar foto':'Poner una foto','f'+k,'b')}${y[3]?bot('Quitar','q'+k,'b'):''}</div>`).join('')}</div>`;b=bot(pd.some(y=>y[3])?'Ver mi mapa':'Seguir sin fotos','sig')}
 else{h=mapa()+'<div id="pim"></div>';h=h.replace('<div id="pim">','<div class="seb"><h3>Esto queda entre tú y yo</h3><p>Aquí no se guarda nada: cuando salgas, se borra. Si lo quieres guardar, descárgalo.</p><div class="par2">'+bot('Descargar en PDF','pdf')+bot('Descargar como imagen','img','b')+bot('Imprimir','impr','b')+'</div><p id="pgd" role="status"></p></div><div id="pim">');b=bot('Compartir','comp','b')+bot('Copiar','copi','b')+bot('Empezar de nuevo','cero0','b')}
 $('pgu').innerHTML=`<div class="gba" aria-hidden="true"><i style="width:${pi/(P.length-1)*100}%"></i></div><div class="profe"><i class="cara c-chat" aria-hidden="true"></i><p id="pfr" tabindex="-1" role="status"></p></div>${hayMic()&&p!=='mapa'?`<div class="pvo"><button class="btn b" id="pmi">Contestar hablando</button><span id="pno" role="status"></span></div>`:''}<div class="pcu">${h}</div><div class="par2 pbo">${b}${pi&&!al?bot('Atrás','atr','b'):''}</div>`;
 $('pfr').textContent=al?'Espera, mira esto:':pm||frase();for(const k of['pco','pli'])if($(k))$(k).oninput=e=>e.target.value=mil(e.target.value);if($('pmi'))$('pmi').onclick=()=>{if(rc){conv=false;rc.stop();return}conv=true;pOye()};
 if(foco){$('pfr').focus({preventScroll:true});ve()}};
const ve=()=>{const r=$('pfr').getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-160)$('pgu').scrollIntoView({block:'start'})};
// Dice la frase y, si la persona viene hablando, vuelve a escuchar
let conv=false,rc=null;
const pDi=pre=>{if(act0()==='mapa')conv=false;const t=al?al.t+' Puedes escoger: '+al.o.map(o=>o[0]).join('. O: ')+'.':$('pfr').textContent;if(pr.voz)dice([[((pre?pre+' ':'')+t).replace(/[«»]/g,'')]],()=>{if(conv)pOye()});else if(conv)pOye()};
let enCu=false;
const pasa=(n,m)=>{al=null;pi=Math.max(0,Math.min(pasos().length-1,pi+n));pm=m||'';enCu=act0()==='cuentas';pVer(true);pDi();if(act0()==='mapa')cuento('Mapa de sueños: listo')};
const opina=m=>{al=null;if(enCu&&!pasos().includes('cuentas')){enCu=false;return pasa(0,m.replace(/ ¿Seguimos\?$/,'')+' Ahora, ¿qué quieres dejar atrás?')}pm=m;pVer();ve();pDi()};
// Alerta: explica y deja que la persona decida. o = [[texto del botón, qué hace]…]
const alerta=(t,o)=>{al={t,o};pVer(true);pDi()};
const CRI=/suicid|matarme|quitarme la vida|no quiero vivir|hacerme da[nñ]o|quiero morir/i;
const meta=(...ks)=>{const n0=pd.length;for(const k of ks){if(CRI.test(k))return opina(IN[0][1]);const i=pd.findIndex(x=>x[0]===k);if(i>=0){if(ks.length===1)pd.splice(i,1)}else if(pd.length<MAX)pd.push([k,-1,null]);else return opina('Ya tienes doce, que es bastante. Si quieres este, quita uno.')}modo=null;
 if(pd.length<n0)return opina(pd.length?'Listo, lo quité. ¿Escoges otro o seguimos?':'Listo, lo quité. ¿Qué te gustaría lograr?');opina(de(ks[ks.length-1])[1]+' ¿Escoges otro o seguimos?')};
const situ=k=>{ps=k;pd=pd.filter(x=>x[0]!==TRA&&x[0]!==MEJ);modo=null;if(k===2)pd=[[TRA,-1,null],...pd];const q=` ¿Qué quieres lograr en tu ${T.P}? Escoge todo lo que sueñas, no hay límite.`;
 pasa(1,k===2?'Gracias por contarme. Entonces lo primero es que te entre plata: ya puse «Conseguir trabajo» de primero. ¿Qué más quieres lograr?':k===1?'Entonces haremos las cuentas con tu mes más flojo, para no quedar mal.'+q:'Bien, así es más fácil hacer cuentas.'+q)};
const salir=()=>{pd.sort((a,b)=>pri(a[0])-pri(b[0]));const hay=t=>pd.some(x=>cla(x[0])===t);
 const dos=()=>hay('Salir de una deuda')&&hay('Viajar')&&modo===null?alerta('Escogiste salir de una deuda y también viajar. Te recomiendo pagar primero la deuda, porque los intereses siguen corriendo. El viaje se disfruta más sin eso encima.',[['Primero la deuda',tres],['Quiero las dos a la vez',tres]]):tres();
 const tres=()=>{if(pd.length<4){modo='uno';return pasa(1)}if(modo){if(modo==='lista')acomoda();return pasa(1)}alerta(`¡Qué buen mapa! Son ${pd.length} sueños. ¿Los acomodo yo por orden y tú cambias lo que quieras, o vamos uno por uno?`,[['Acomódalos tú',()=>{modo='lista';acomoda();pasa(1)}],['Vamos uno por uno',()=>{modo='uno';pasa(1)}]])};
 if(ps===2&&!pd.some(x=>esT(x[0])))return alerta('Hoy no tienes trabajo y no está en tu mapa. Te recomiendo ponerlo de primero: de ahí sale la plata para lo demás.',[['Ponerlo de primero',()=>{pd=[[TRA,-1,null],...pd];dos()}],['Seguir sin ponerlo',dos]]);dos()};
// Reparte los sueños en el año: trabajo y salud pronto, deuda antes que viaje y arreglos
const BA={'Cuidarme':1,'Más tiempo con mi gente':4,'Estudiar':6,'Salir de una deuda':8,'Mi propio negocio':9,'Viajar':10,'Arreglar mi casa':11,'Ahorrar':11};
const acomoda=()=>{for(const x of pd){if(x[1]>=0)continue;const k=cla(x[0]);if(esT(k)){x[1]=Math.min(11,prim()+(ps===2?1:5));continue}const jt=mesT();x[1]=Math.min(11,Math.max(BA[k]??7,jt>=0&&!['Cuidarme','Más tiempo con mi gente'].includes(k)?jt+1:prim()))}};
// Consejo corto al lado de cada uno
const pista=x=>{const k=cla(x[0]),j=x[1],jt=mesT();if(j>11)return'Queda en tu mapa, sin fecha todavía.';if(esT(x[0]))return ps===2?(faltan(j)>3?'Te recomiendo ponerlo más cerca: hoy no tienes ingresos.':'Va de primero. Empieza a buscar esta semana.'):'No sueltes el de hoy hasta firmar el nuevo.';if(jt>=0&&j<=jt&&!fija(x[0]))return'Ojo: para ese mes todavía no tendrías la plata.';if(k==='Viajar'&&ALTA.includes(j))return'Ojo: suele ser temporada alta y casi todo sube.';if(k==='Cuidarme'&&faltan(j)>3)return'Si es algo de salud, no lo dejes para después.';return x[2]?`Son ${FA(alMes(x))} al mes.`:''};
const pon3=(x,j)=>()=>{x[1]=j;pasa(1)};
const mes=j=>{const x=cual(),k=x[0],m=mn(j),deja=['Dejarlo en '+m,pon3(x,j)];x[1]=j;
 if(esT(k)){const n=faltan(j);if(ps===2){const c=Math.min(11,Math.max(prim(),0)+1);if(n>3&&j>c)return alerta(`Para ${m} faltan ${n} meses, y sin ingresos es mucho tiempo. Te recomiendo empezar a buscar ya y ponerte la meta de ${mn(c)}.`,[['Pasarlo a '+mn(c),pon3(x,c)],deja]);return opina(`Bien, ${m}. Buscar trabajo toma tiempo, así que empieza esta semana. Lo demás lo ponemos después de eso. ¿Lo dejas ahí?`)}
  return opina(`Bien, ${m}. Busca con calma y no sueltes el que tienes hasta firmar el nuevo. ¿Lo dejas ahí?`)}
 const jt=mesT();if(jt>=0&&j<=jt&&jt<11&&!fija(k)){let c=Math.min(11,jt+3);if(cla(k)==='Viajar')while(ALTA.includes(c)&&c<10)c++;return alerta(`Quieres empezar a trabajar en ${mn(jt)}. Para ${m} todavía no tendrías la plata para ${di(k)[2]}. Te recomiendo ponerlo después.`,[['Pasarlo a '+mn(c),pon3(x,c)],deja])}
 if(cla(k)==='Viajar'&&ALTA.includes(j)){const c=[4,7,10].find(c=>c>=prim()&&c>jt);if(c!==undefined)return alerta(`${ME[j]} suele ser temporada alta: hay más gente y casi todo sube. Te recomiendo ${mn(c)}.`,[['Pasarlo a '+mn(c),pon3(x,c)],deja])}
 const n=faltan(j);opina(cla(k)==='Cuidarme'&&n>3?`${ME[j]} está un poco lejos. Si es algo de salud, no lo dejes para después. ¿Lo dejas ahí?`:n<2?`${ME[j]} está cerquita. ¿Te alcanza el tiempo? Si dudas, dale un mes más.`:`${ME[j]} me parece bien. ${jt>=0&&j>jt?`Desde que empieces a trabajar te ${meses(j)<2?'queda 1 mes':'quedan '+meses(j)+' meses'}`:`Tienes ${n} meses`} para prepararte. ¿Lo dejas ahí?`)};
// ¿Escribió 2.500 queriendo decir 2.500.000?
const segura=(v,f)=>v<10000?alerta(`¿Son ${F0(v)}, o quisiste decir ${F0(v*1000)}?`,[[F0(v*1000),()=>f(v*1000)],[F0(v),()=>f(v)]]):f(v);
const costo=v=>{const x=cual();if(!v){x[2]=0;return pasa(1)}segura(v,v=>{x[2]=v;plib=null;const n=meses(x[1]);opina(`Son ${FA(alMes(x))} al mes${n>1?', durante '+n+' meses':''}`+(ps===2?', desde que empieces a trabajar. Mientras tanto, no te comprometas con esa plata. ¿Seguimos?':'. Te recomiendo separarlos el mismo día que recibas la plata. ¿Seguimos?'))})};
const prueba=(x,j)=>{const a=x[1];x[1]=j;const t=total();x[1]=a;return t};
const revisa=pre=>{const t=total(),P0=pre?pre+' ':'';if(t<=plib)return opina(P0+(plib-t<1000?'Te alcanza justo. Te recomiendo dejar un poquito para imprevistos. ¿Seguimos?':`Te alcanza, y te quedan ${FA(plib-t)} libres al mes. ¿Seguimos?`));
 const o=[],fl=pd.filter(x=>x[2]&&x[1]<12&&!fija(x[0])).sort((a,b)=>alMes(b)-alMes(a)),x=fl[0];
 if(!plib)o.push(['Mirar mis gastos',()=>{al=null;pm='';va('#finanzas')}]);
 const dd=pd.find(x=>x[2]&&x[1]<11&&cla(x[0])==='Salir de una deuda');if(dd&&prueba(dd,11)<t){const a=dd[1];dd[1]=11;const c=alMes(dd);dd[1]=a;o.push([`Pagar la deuda hasta diciembre, ${FA(c)} al mes`,()=>{dd[1]=11;revisa('Listo, la deuda queda en más cuotas. Pregunta si los intereses suben.')}])}
 for(const x of fl.slice(0,2))for(let j=x[1]+1;j<12;j++)if(!(cla(x[0])==='Viajar'&&ALTA.includes(j)&&j<11)&&prueba(x,j)<=plib){o.push([`Pasar ${di(x[0])[2]} a ${mn(j)}`,()=>{x[1]=j;revisa(`Listo, ${di(x[0])[2]} quedó para ${mn(j)}.`)}]);break}
 if(x){const d=plib-(t-alMes(x)),c=Math.floor(d*meses(x[1])/1e4)*1e4;if(c>=x[2]*.25&&c<x[2])o.push([`Bajar ${di(x[0])[2]} a ${F0(c)}`,()=>{x[2]=c;revisa(`Listo, ${di(x[0])[2]} quedó en ${F0(c)}.`)}]);
  const sin=()=>{const q=[];let u=t;for(const y of fl){if(u<=plib)break;u-=alMes(y);q.push(y)}return q},q=sin();
  if(q.length>1)o.push(['Primero lo que cabe, lo demás después',()=>{q.forEach(y=>y[1]=12);revisa('Listo. Los otros siguen en tu mapa, para más adelante.')}]);
  if(o.length<4)o.push([`Dejar ${di(x[0])[2]} para más adelante`,()=>{x[1]=12;revisa(`Listo, ${di(x[0])[2]} sigue en tu mapa, para más adelante.`)}])}
 o.push(['Dejarlo así por ahora',()=>opina('Está bien. Ya sabes cuánto falta, y eso es lo importante. ¿Seguimos?')]);
 const du=pd.some(x=>x[2]&&x[1]<12&&cla(x[0])==='Salir de una deuda');
 alerta(P0+(plib?`Todavía no alcanza: tus sueños piden ${FA(t)} al mes y puedes separar ${F0(plib)}.`:'Hoy no te queda nada libre. Te recomiendo mirar primero en qué se te va la plata.')+(du?' La deuda no la aplaces: pregunta si te la dejan en cuotas más pequeñas.':'')+' ¿Qué prefieres hacer?',o)};
const act=a=>{const p=act0();
 if(a[0]==='o'&&al)return al.o[+a[1]][1]();
 if(a==='sig'){if(p==='metas')return pd.length?salir():opina('Escoge por lo menos una cosa y seguimos.');if(p.startsWith('cuando')&&cual()[1]<0)return opina('Escoge un mes y seguimos.');pasa(1)}
 else if(a==='atr')pasa(-1);else if(a==='que')opina(QM);else if(/^s\d$/.test(a))situ(+a[1]);else if(a==='nose'){cual()[2]=null;pasa(1)}else if(a==='cero')costo(0);
 else if(a==='deja'){paOk=1;opina('¡Bien! ¿Seguimos?')}else if(a==='cuesta'){paOk=2;opina('Está bien, no tiene que ser de un golpe. '+AD[pa][3]+' ¿Seguimos?')}
 else if(a.startsWith('em')){pe=EM[+a[2]];pasa(1)}else if(a==='cero0'){conv=false;pIni();pVer(true);pDi()}
 else if(/^f\d+$/.test(a))ponFoto(+a.slice(1));else if(/^q\d+$/.test(a)){pd[+a.slice(1)][3]='';opina('Listo, la quité.')}else if(a==='pdf')descarga(true);else if(a==='img')descarga(false);else if(a==='impr')imprime();else if(a==='comp')compartir(ptx()+'\n\n¿Ya hiciste el tuyo?','#planea');
 else if(a==='copi'){const b=$('pgu').querySelector('[data-a=copi]');Promise.resolve().then(()=>navigator.clipboard.writeText(ptx())).then(()=>b.textContent='Copiado',()=>b.textContent='No se pudo copiar aquí')}};
const deja=k=>{pa=k;paOk=0;opina(AD[k][2]+' ¿Te animas a dejarlo?')};
$('pgu').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||b.type==='submit'&&b.form)return;const d=b.dataset;if(d.a)act(d.a);else if(d.m!==undefined)meta(d.m);else if(d.j)mes(+d.j);else if(d.d)deja(+d.d);else return;
 const q=al?'':d.m!==undefined?`[data-m="${CSS.escape(d.m)}"]`:d.j?`[data-j="${d.j}"]`:d.d?`[data-d="${d.d}"]`:'';if(q)$('pgu').querySelector(q)?.focus({preventScroll:true})};
$('pgu').onchange=e=>{const d=e.target.dataset,k=d.lm??d.lc;if(k===undefined)return;const x=pd[+k];if(d.lm)x[1]=+e.target.value;else{const v=e.target.value.replace(/\D/g,'');x[2]=v===''?null:+v;plib=null}pd.forEach((y,i)=>{const c=$('lp'+i);if(c)c.textContent=pista(y)});if(pr.voz&&$('lp'+k).textContent)dice([[$('lp'+k).textContent]])};
$('pgu').oninput=e=>{if(e.target.dataset.lc)e.target.value=mil(e.target.value)};
$('pgu').onsubmit=e=>{e.preventDefault();const f=e.target.dataset.f,v=e.target.querySelector('input').value.trim();if(f==='otra'){if(v)meta(v)}else{const n=+v.replace(/\D/g,'');if(f==='costo'){if(n)costo(n);else e.target.querySelector('input').focus()}else if(v){if(n)segura(n,v=>{plib=v;revisa()});else{plib=0;revisa()}}}};
const ptx=()=>'Mi mapa de sueños '+T.P+':\n'+[...pd].sort((a,b)=>a[1]-b[1]).map(x=>'- '+ME[x[1]]+': '+x[0]+(x[2]?' ('+FA(alMes(x))+' al mes)':'')).join('\n')+(pa!==null?'\nDejo atrás: '+AD[pa][0].toLowerCase():'')+'\nEmpiezo '+(pe||EM[0]).toLowerCase()+': '+de(pd[0][0])[4].toLowerCase();
// La foto se achica y se queda en el aparato de la persona
const ponFoto=k=>{const f=document.createElement('input');f.type='file';f.accept='image/*';f.id='pfoto';f.hidden=true;$('pfoto')?.remove();document.body.append(f);
 f.onchange=async()=>{const a=f.files[0];f.remove();if(!a)return;const u=URL.createObjectURL(a),i=new Image;i.src=u;try{await i.decode();const c=document.createElement('canvas');c.width=c.height=720;const m=Math.min(i.naturalWidth,i.naturalHeight),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,720,720);x.drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,720,720);pd[k][3]=c.toDataURL('image/jpeg',.88);opina(pd.every(y=>y[3])?'¡Qué bonito quedó! ¿Vemos tu mapa?':'¡Qué bonito! ¿Le pones foto a otro, o vemos tu mapa?')}catch{opina('Esa foto no la pude abrir. Prueba con otra, en formato JPG o PNG.')}finally{URL.revokeObjectURL(u)}};
 f.click()};
// Dibuja el mapa. claro = fondo blanco y tamaño carta, para PDF e impresora
const dibuja=async claro=>{await document.fonts?.ready;const H=claro?1398:1440,c=document.createElement('canvas'),x=c.getContext('2d'),e=claro?2:1;c.width=1080*e;c.height=H*e;x.scale(e,e);
 const g=x.createLinearGradient(0,0,1080,H);g.addColorStop(0,'#2350e0');g.addColorStop(.5,'#0c1763');g.addColorStop(1,'#6a2bf0');x.fillStyle=claro?'#fff':g;x.fillRect(0,0,1080,H);
 const tx=claro?'#08103d':'#fff',az=claro?'#1a55d0':'#35e0ff',cj=(X,Y,W,A,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(X,Y,W,A,36);x.fill()},w=(t,X,y,a,h)=>{let l='';for(const p of t.split(' ')){if(l&&x.measureText(l+' '+p).width>a){x.fillText(l,X,y);y+=h;l=p}else l=l?l+' '+p:p}x.fillText(l,X,y);return y+h};
 x.fillStyle=tx;x.font='600 58px Poppins,sans-serif';x.fillText('Mi mapa de sueños',60,110);x.fillStyle=claro?'#6a2bf0':'#ffcf6b';x.font='700 130px Poppins,sans-serif';x.fillText(T.P,60,238);let y=280;
 if(pd.length>3){const f=Math.ceil(pd.length/2),h=Math.min(230,Math.floor(760/f)-16),q=Math.min(h,150),cabe=(t,X,Y,a,z,l)=>{do x.font=l.replace('#',z);while(x.measureText(t).width>a&&--z>16);x.fillText(t,X,Y)};let k=0;for(const m of[...pd].sort((a,b)=>a[1]-b[1])){const X=60+(k%2)*490,Y=280+(k>>1)*(h+16),W=470,im=new Image;k++;cj(X,Y,W,h,claro?'#1b2f8f':'#ffffff21');im.src=m[3]||'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">${de(m[0])[5]}</svg>`);try{await im.decode();const yy=Y+(h-q)/2;if(m[3]){x.save();x.beginPath();x.roundRect(X+(h>q?14:0),yy,q,q,24);x.clip();x.drawImage(im,X+(h>q?14:0),yy,q,q);x.restore()}else x.drawImage(im,X+18,yy+q*.12,q*.76,q*.76)}catch{}
   const tX=X+q+26,a=W-q-44,c=Y+h/2,$2=alMes(m)?FA(alMes(m))+' al mes':'';x.font='600 27px Poppins,sans-serif';const lg=x.measureText(m[0]).width>a&&m[0].includes(' ');let r=[m[0]];if(lg){const p=m[0].split(' ');let mj=1e9;for(let i=1;i<p.length;i++){const u=[p.slice(0,i).join(' '),p.slice(i).join(' ')],z=Math.max(...u.map(t=>x.measureText(t).width));if(z<mj){mj=z;r=u}}}
   const ln=[[ME[m[1]],27,'700 #px "DM Sans",sans-serif','#35e0ff'],...r.map(t=>[t,lg?27:34,'600 #px Poppins,sans-serif','#fff']),...($2?[[$2,24,'500 #px "DM Sans",sans-serif','#d5ddff']]:[])],al=ln.map(l=>l[1]+5);let yy2=c-al.reduce((a,b)=>a+b)/2;ln.forEach((l,i)=>{yy2+=al[i];x.fillStyle=l[3];cabe(l[0],tX,yy2-6,a,l[1],l[2])})}y=1040}
 else for(const m of[...pd].sort((a,b)=>a[1]-b[1])){cj(60,y,960,230,claro?'#1b2f8f':'#ffffff21');const im=new Image,ft=m[3];im.src=ft||'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 100 100">${de(m[0])[5]}</svg>`);try{await im.decode();if(ft){x.save();x.beginPath();x.roundRect(60,y,230,230,36);x.clip();x.drawImage(im,60,y,230,230);x.restore()}else x.drawImage(im,90,y+25,180,180)}catch{}
  x.fillStyle='#35e0ff';x.font='700 36px "DM Sans",sans-serif';x.fillText(ME[m[1]]+(m[2]?' · '+FA(alMes(m))+' al mes':''),320,y+72);x.fillStyle='#fff';x.font='600 50px Poppins,sans-serif';w(m[0],320,y+138,680,58);y+=250}
 y=Math.max(y,1040);const L=[...(pa!==null?[[paOk===2?'Voy a ir soltando':'Dejo atrás',AD[pa][0]]]:[]),['Empiezo '+(pe||EM[0]).toLowerCase(),de(pd[0][0])[4]]];for(const[a,t]of L){x.fillStyle=az;x.font='700 32px "DM Sans",sans-serif';x.fillText(a,60,y+28);x.fillStyle=tx;x.font='500 40px "DM Sans",sans-serif';y=w(t,60,y+76,960,46)+22}
 x.fillStyle=claro?'#4a5580':'#d5ddff';x.font='500 30px "DM Sans",sans-serif';x.fillText('yarleyardila.github.io',60,H-38);return c};
// PDF de una hoja carta con el mapa adentro, hecho aquí mismo, sin enviar nada
const hazPdf=c=>{const j=atob(c.toDataURL('image/jpeg',.93).split(',')[1]),k='q 612 0 0 792 0 0 cm /I Do Q',o=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>',`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n${j}\nendstream`,`<</Length ${k.length}>>\nstream\n${k}\nendstream`];
 let s='%PDF-1.4\n';const p=o.map((t,i)=>{const n=s.length;s+=`${i+1} 0 obj\n${t}\nendobj\n`;return n}),q=s.length;s+=`xref\n0 6\n0000000000 65535 f \n${p.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${q}\n%%EOF`;return new Blob([Uint8Array.from(s,x=>x.charCodeAt(0))],{type:'application/pdf'})};
let baja=null;if(window.PRUEBA&&window.claude?.use)claude.use('downloads').then(d=>baja=d).catch(()=>{});
const guarda=async(blob,ext)=>{const n='mapa-de-suenos-'+T.P+'.'+ext;if(window.PRUEBA&&window.claude?.use){if(!baja)throw 0;await baja.save({filename:n,data:blob});return}const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)};
const dilo=t=>{const p=$('pgd');if(p)p.textContent=t;if(pr.voz)dice([[t]])};
const muestra=async()=>{const c=await dibuja();$('pim').innerHTML=`<img alt="${es(ptx())}" src="${c.toDataURL('image/png')}"><p class="nota">En el celular, deja el dedo sobre la imagen para guardarla.</p>`;$('pim').scrollIntoView({block:'nearest'})};
const descarga=async pdf=>{cuento('Mapa de sueños: '+(pdf?'PDF':'imagen'));try{const c=await dibuja(pdf);await guarda(pdf?hazPdf(c):await new Promise(r=>c.toBlob(r,'image/png')),pdf?'pdf':'png');dilo('Listo, ya lo tienes. Búscalo en tus descargas.')}catch{await muestra();dilo('No se pudo descargar aquí. Te dejo la imagen para que la guardes.')}};
const imprime=async()=>{cuento('Mapa de sueños: imprimir');if(window.PRUEBA)return dilo('En la vista previa no se puede imprimir. En la página publicada se abre la impresora.');let i=$('impi');if(!i){i=new Image;i.id='impi';i.alt='';document.body.append(i)}i.src=(await dibuja(true)).toDataURL('image/jpeg',.93);await i.decode().catch(()=>{});calla();print()};
// Entiende lo que la persona contesta hablando
const NU={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,quince:15,veinte:20,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500,seiscientos:600,setecientos:700,ochocientos:800,novecientos:900,medio:.5};
const cifra=t=>{let s=0,c=0,ok=false;for(const w of t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)[.,](?=\d{3})/g,'$1').replace(',','.').split(/[^a-z0-9.]+/)){if(/^\d/.test(w)){c+=parseFloat(w);ok=true}else if(NU[w]){c+=NU[w];ok=true}else if(w==='mil'){s+=(c||1)*1e3;c=0;ok=true}else if(/^millon/.test(w)){s=(s+(c||1))*1e6;c=0;ok=true}}if(s>=1e6&&s%1e6===0&&c)c*=c<1?1e6:c<10?1e5:c<1000?1e3:1;return ok?Math.round(s+c):null};
const oirPlan=t=>{const n=nor(t),p=act0(),si=/^(si|seguir|sigamos|seguimos|siguiente|dale|claro|listo|bueno|bien|vamos|empecemos|empezamos|ok|ayudame|lo dejo|dejalo|dejarlo)( |$)/.test(n);
 if(CRI.test(n))return opina(IN[0][1]);if(/^(parar|para|callate|silencio|detente)$/.test(n)){conv=false;return calla()}
 if(al){const o=al.o,cl=x=>nor(x).split(' ').filter(w=>w.length>3||/^\d/.test(w)),v=o.map(x=>cl(x[0]).filter(w=>n.includes(w)).length),m=Math.max(...v),c=cifra(t);let k=o.findIndex(x=>/^\d/.test(x[0])&&c&&+x[0].replace(/\D/g,'')===c);
  if(k<0)k=/primer/.test(n)?0:/segund/.test(n)?1:/tercer/.test(n)?2:/asi|dejalo|dejarlo|lo dejo|^no( |$)/.test(n)?o.length-1:m?v.indexOf(m):si?0:-1;return o[k]?o[k][1]():(()=>{pDi('No te entendí bien.')})()}
 if(/^(atras|volver|devuelvete)/.test(n))return act('atr');
 if(p==='inicio')return/que es/.test(n)?act('que'):si?act('sig'):repite('Di: sí, ayúdame.');
 if(p==='situ'){const k=/no tengo|sin trabajo|desemple|buscando|no trabajo|sin empleo/.test(n)?2:/cambia|independ|variable|a veces|por dias|por horas|negocio/.test(n)?1:/fijo|sueldo|empleo|trabajo|tengo|si/.test(n)?0:-1;return k>=0?situ(k):repite('Di: tengo un ingreso fijo, me cambia, o no tengo trabajo.')}
 if(p==='metas'){const ks=Object.keys(DE).filter(k=>k!==(ps===2?MEJ:TRA)&&new RegExp('(^| )('+DE[k][0]+')').test(n)),nu=ks.filter(k=>!pd.some(x=>x[0]===k));if(nu.length)return meta(...nu);if(si||ks.length||/nada mas|ya|eso es todo/.test(n))return act('sig');if(n.length>3)return meta(t.trim().replace(/^((tambi[eé]n|yo|quiero|me gustar[ií]a|y) )+/i,'').slice(0,40).replace(/^./,c=>c.toUpperCase()));return repite('Dime algo que quieras lograr, o di: seguir.')}
 if(p==='lista'){const k=pd.findIndex(x=>new RegExp('(^| )('+(DE[x[0]]?DE[x[0]][0]:nor(x[0]))+')').test(n)),j=/mas adelante/.test(n)?12:ME.findIndex(m=>n.includes(nor(m))),v=cifra(t);if(k>=0&&(j>=prim()||v>9999)){if(j>=prim())pd[k][1]=j;if(v>9999)pd[k][2]=v;return opina(`Listo, ${di(pd[k][0])[2]}: ${mn(pd[k][1])}${v>9999?', con '+F0(v):''}. ${pista(pd[k])} ¿Cambias otro o seguimos?`)}return si||/ya|eso es todo|asi/.test(n)?act('sig'):repite('Di, por ejemplo: viajar en agosto. O di: seguimos.')}
 if(p.startsWith('cuando')){const j=/ya mismo|lo antes|pronto|de una/.test(n)?prim():ME.slice(0,12).findIndex(m=>n.includes(nor(m)));if(j>=prim()&&j!==cual()[1])return mes(j);return si||j>=0?act('sig'):repite('Dime un mes, o di: lo dejo ahí.')}
 if(p.startsWith('cuanto')){if(/no se|ni idea/.test(n))return act('nose');if(/no cuesta|nada|gratis/.test(n))return act('cero');const v=cifra(t);return v?costo(v):si&&cual()[2]?act('sig'):repite('Dime un valor, por ejemplo: un millón doscientos mil. O di: no sé.')}
 if(p==='cuentas'){if(/no me queda|nada|cero/.test(n)){plib=0;return revisa()}const v=cifra(t);if(v)return segura(v,v=>{plib=v;revisa()});return si||/no se/.test(n)?act('sig'):repite('Dime un valor, o di: no sé.')}
 if(p==='dejar'){const k=AD.findIndex(a=>new RegExp(a[1]).test(n));if(k>=0&&k!==pa)return deja(k);if(pa!==null&&!paOk)return si?act('deja'):/no|cuesta|todavia/.test(n)?act('cuesta'):repite('Di: sí, lo dejo. O di: todavía me cuesta.');return si||/nada/.test(n)?act('sig'):repite('Dime cuál quieres dejar, o di: nada.')}
 if(p==='fotos')return si||/sin|no|ver|mapa|foto/.test(n)&&!/poner/.test(n)?act('sig'):repite('Para poner una foto, toca el botón. O di: seguir.');
 if(p==='empezar'){const k=/hoy|ya/.test(n)?0:/fin|sabado|domingo/.test(n)?1:/lunes/.test(n)?2:-1;return k>=0?act('em'+k):repite('Di: hoy, el fin de semana o el lunes.')}
 conv=false};
const repite=t=>opina('No te entendí bien. '+t);
const pOye=()=>{if(!hayMic()||rc||vista().id!=='v-planea')return;const b=$('pmi');b.textContent='Te escucho…';b.classList.add('oye');$('pno').textContent='';escucha(t=>{$('pno').textContent=t},t=>{if($('pmi')){$('pmi').textContent='Contestar hablando';$('pmi').classList.remove('oye')}if(t)oirPlan(t);else conv=false},m=>{conv=false;if($('pno'))$('pno').textContent=m})};

/* ===== 4. Voz ===== */
const SY=window.speechSynthesis,pr={grande:false,contr:false,quieta:false,lee:false,voz:!!SY};
try{Object.assign(pr,JSON.parse(localStorage.getItem('yarley-ver')||'{}'))}catch{}
if(!SY)pr.voz=pr.lee=false;
const voz=()=>{const v=SY.getVoices().filter(x=>/^es/i.test(x.lang)),q=x=>(/CO/.test(x.lang)?8:/MX|US|419/.test(x.lang)?5:0)+(/salom|sabina|paulina|dalia|m[oó]nica|female|google/i.test(x.name)?3:0);return v.sort((a,b)=>q(b)-q(a))[0]};
let turno=0;
const calla=()=>{turno++;SY?.cancel();document.querySelectorAll('.lee').forEach(x=>x.classList.remove('lee'));$('stop').hidden=true};
// Lee una lista de [texto, elemento]: marca en pantalla lo que va leyendo
const dice=(l,fin)=>{if(!SY){fin?.();return}calla();const m=turno,v=voz();l=l.flatMap(([t,e])=>(t.replace(/(\d)\.(?=\d{3})/g,'$1').replace(/([ap])\. ?m\./g,'$1 m').replace(/([.!?])\.+/g,'$1').match(/[^.!?]+[.!?]*/g)||[]).map(s=>[s.trim(),e])).filter(x=>x[0]);let i=0;
 const s=()=>{if(m!==turno)return;document.querySelectorAll('.lee').forEach(x=>x.classList.remove('lee'));if(i>=l.length){$('stop').hidden=true;fin?.();return}const[t,e]=l[i++],u=new SpeechSynthesisUtterance(t);u.lang=v?.lang||'es-CO';if(v)u.voice=v;u.rate=.97;u.onend=s;u.onerror=()=>{if(m===turno)calla()};if(e&&e.isConnected){e.classList.add('lee');e.scrollIntoView({block:'center'})}SY.speak(u)};
 $('stop').hidden=false;s()};
const SEL='h1,h2,h3,p,li,label,summary,button,a,td,th,dt,dd';
const txt=e=>(e.getAttribute('aria-label')||[...e.childNodes].map(n=>n.nodeType===3?n.data:n.nodeType===1&&n.getAttribute('aria-hidden')!=='true'?n.innerText||n.textContent:'').join(' ')).replace(/\s+/g,' ').trim();
const leer=(r,corto)=>dice([...r.querySelectorAll(corto?'h1,h2,h3,p,li,dd':SEL)].filter(e=>!(corto&&e.closest('.par2,.gui2,form,[role=tablist]'))&&e.getClientRects().length&&!e.parentElement.closest('button,a,summary,label,h1,h2,h3,p,li')).map(e=>[(e.matches('button,a')&&!e.matches('p a')?'Opción: ':'')+txt(e)+'.',e]).filter(x=>x[0].length>2));
const llega=()=>{if(vista().id==='v-planea'){conv=hayMic();pDi('Vamos a planear tu '+T.P+'.')}else leer(vista(),true)};
const vista=()=>[...document.querySelectorAll('#cont>main,#cont>.vista')].find(x=>!x.hidden);
$('stop').onclick=calla;addEventListener('pagehide',()=>SY?.cancel());addEventListener('hashchange',()=>{conv=false;rc?.abort();calla()});

/* ===== 5. Ver y oír a tu manera ===== */
const OP=[['grande','Letra más grande'],['contr','Más contraste'],['quieta','Sin movimiento'],['lee','Leer lo que toco']];
const pon2=()=>{for(const k of['grande','contr','quieta'])R.classList.toggle(k,!!pr[k]);$('hop').innerHTML=OP.filter(o=>o[0]!=='lee'||SY).map(o=>`<button data-k="${o[0]}" aria-pressed="${!!pr[o[0]]}">${o[1]}</button>`).join('');$('hvo').hidden=$('hle').hidden=!SY;$('hvo').setAttribute('aria-pressed',!!pr.voz);$('hvo').textContent=pr.voz?'Voz encendida':'Voz apagada';$('hlo').setAttribute('aria-live',pr.voz?'off':'polite');try{localStorage.setItem('yarley-ver',JSON.stringify(pr))}catch{}};
$('hop').onclick=e=>{const x=e.target.closest('button');if(!x)return;const i=[...$('hop').children].indexOf(x),k=x.dataset.k;pr[k]=!pr[k];pon2();$('hop').children[i].focus();if(k==='lee'&&pr.lee)dice([['Listo. Toca cualquier texto o botón y te lo leo.']])};
$('hvo').onclick=()=>{pr.voz=!pr.voz;if(!pr.voz)calla();pon2()};
$('hle').onclick=()=>{$('hc').close();leer(vista())};
const alt=e=>{if(!pr.lee)return;const x=e.target.closest?.(SEL);if(x&&!x.closest('#jp,#stop,#hop'))dice([[txt(x)+'.',null]])};
document.addEventListener('click',alt);document.addEventListener('focusin',e=>{if(e.target.matches?.(':focus-visible'))alt(e)});

/* ===== 6. Habla conmigo: respuestas que Yarley dejó escritas ===== */
// [palabras, respuesta, enlace, texto del botón]
const CV='https://drive.google.com/file/d/13gore7iJSWZCul4mipluSop2mGtZkxe_/view';
const IN=[
['suicid|matarme|quitarme la vida|no quiero vivir|hacerme dano|quiero morir','Siento mucho que estés pasando por esto. Yo soy una página y no te puedo ayudar como mereces. Por favor habla ya con alguien de confianza o llama al 123, la línea de emergencias en Colombia.'],
['hola|buenas |buenas$|buenos dias|que mas|quiubo','¡Hola! Qué bueno que viniste. ¿Quieres jugar, planear tu año o saber de mi trabajo?'],
['saber de ti|conocerte|quien eres|quien es|yarley|presentate|sobre ti','Soy Yarley Ardila Caceres, asistente contable y financiera. Reviso que el banco, la caja y el sistema digan lo mismo, y te lo explico sin palabras raras.','#experiencia','Ver mi historia'],
['robot|virtual|inteligencia artificial|eres real|persona real|una ia','Soy la Yarley virtual. No soy una persona en vivo: contesto lo que Yarley dejó escrito. Si quieres hablar con ella, escríbele.','#quiero-aprender','Escribirle a Yarley'],
['que haces|servicio|a que te dedicas|en que trabajas|tu trabajo','Hago conciliaciones bancarias, cuentas por pagar, tesorería y cierres mensuales. Así la gerencia ve en qué se va la plata.','#servicios','Ver qué hago'],
['experiencia|donde has trabajado|historia|empresas has','Empecé en 2019 en Bucaramanga. Después trabajé en una empresa textil en Medellín, y hoy llevo el análisis de un supermercado y una distribuidora, de forma remota.','#experiencia','Ver mi historia'],
['logro|resultado|has logrado','Tres resultados: hasta mil facturas en un día, cierres de mes en dos a cuatro días, y cerca de 30 % menos gastos en un supermercado.','#logros','Ver mis resultados'],
['reclutador|vacante|contratar|disponible|disponibilidad|remoto|hibrido|empleo para ti|entrevista','Busco trabajo remoto, o híbrido en Medellín, como asistente contable y financiera.','#reclutador','Soy reclutador'],
['hoja de vida|curriculum|cv|descargar','Aquí está mi hoja de vida.',CV,'Ver mi hoja de vida'],
['ingles|idioma','Hoy trabajo en español. Todavía no trabajo en inglés.'],
['impuesto|declaracion|renta|dian','Yo preparo y concilio la información, pero no elaboro ni firmo declaraciones de impuestos. Eso lo hace un contador.'],
['salario|sueldo esperas|aspiracion|cuanto cobras|precio|cuanto vale','Eso lo hablamos directo, según lo que necesites. Escríbeme y cuéntame.','#contacto','Contactarme'],
['contacto|contactar|escribir|whatsapp|correo|telefono|llamar|comunicar','Puedes escribirme por WhatsApp o al correo gibbrycaceres@gmail.com. Si no oyes o prefieres no hablar, todo lo hacemos por escrito.','#contacto','Contactarme'],
['juego|jugar|juguemos|navidad|semana santa|san valentin|14 de febrero|amor y amistad|halloween|disfraz|divert','¡Juguemos! Te doy una plata de ejemplo y tú decides. Al final vemos cuánta te queda.','#juego','Jugar'],
['mapa de suenos|sueno|planear|planea|plan|meta|2027|ano nuevo|proposito|lograr','Hagamos tu mapa de sueños. Yo te pregunto, te recomiendo y revisamos juntos gastos, costos y proyectos.','#planea','Hacer mi mapa de sueños'],
['cuanto separar|cuanto debo ahorrar|cuanto ahorrar','Dime cuánto cuesta tu meta y en cuántos meses la quieres. Yo te digo cuánto separar.','#mi2027','Hacer la cuenta'],
['ahorr|guardar plata','Empieza pequeño y sepáralo el mismo día que te pagan. Si esperas a lo que sobre, casi nunca sobra.','#finanzas','Hacer mi simulacro'],
['deuda|debo plata|tarjeta de credito|intereses|endeudad','Primero haz la lista completa: a quién le debes, cuánto y qué interés cobra. Con eso a la vista se decide mejor. En el simulacro ves cuánto te pesan las cuotas.','#finanzas','Hacer mi simulacro'],
['prima|aguinaldo','La prima es un pago adicional para empleados con contrato laboral. En Colombia llega en dos partes: a más tardar el 30 de junio y el 20 de diciembre. Dale un destino antes de que llegue.','#juego','Jugar con una prima'],
['finanza|plata|gasto|quincena|sueldo|presupuesto|no me alcanza|dinero','Hagamos el simulacro de tu mes. Son nueve preguntas y al final ves si vas bien o te estás desviando. Tus números no se guardan.','#finanzas','Hacer mi simulacro'],
['concilia|banco|extracto|aprender|ensename|clase|contabilidad','Conciliar es comparar lo que dice el banco con lo que dicen tus libros, y encontrar por qué no dan igual. Te dejé una clase corta y gratis.','#aprende','Ir a la clase'],
['mi empresa|mi negocio|negocio|ordenar|automatiz','Cuéntame qué te quita tiempo y miramos cómo ordenarlo.','#empresas','Tengo una empresa'],
['app|aplicacion|programa','Hice una app para que cada área de una empresa registre lo suyo y se sepa qué falta.','#app','Ver la app'],
['catalogo|pedido|ventas','El cliente arma su pedido desde el celular y llega completo.','#catalogo','Ver el catálogo'],
['promes|firma','Promes.AI prepara promesas de compraventa y se firman desde el celular. Yo no la creé: soy aliada comercial.','#promesai','Ver Promes.AI'],
['privad|quien ve|se guarda|mis datos|seguro','Lo que escribes en el simulacro y en tu mapa de sueños no se guarda ni le llega a nadie. Cuando sales, se borra.'],
['ciego|no veo|sordo|no oigo|no escucho|discapacidad|accesib|letra|contraste','Esta página es para todos. Aquí abajo puedes agrandar la letra, subir el contraste, quitar el movimiento o pedir que te lea en voz alta. Y todo lo que digo también queda escrito.'],
['inicio|empezar|portada','Volvamos al comienzo.','#inicio','Ir al inicio'],
['gracias|chao|adios|hasta luego','¡Gracias a ti por pasar! Vuelve cuando quieras.'],
['ayuda|que puedo|opciones|que sabes','Puedes decirme: juguemos, planear mi año, en qué se me va la plata, soy reclutador, enséñame a conciliar o quiero escribirte.']];
const nor=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ').trim();
const busca=q=>{const n=nor(q);let b=null,m=0;IN.forEach((x,i)=>{const s=x[0].split('|').reduce((a,k)=>a+(new RegExp('(^| )'+k).test(n)?k.length+(i?0:99):0),0);if(s>m){m=s;b=x}});return b};
const glo=(c,t)=>{const p=document.createElement('p');p.className=c;p.textContent=t;$('hlo').append(p);return p};
let muda=false,bienv=false;
const va=h=>{$('hc').close();if(location.hash===h)scrollTo(0,0);else location.hash=h};
const pregunta=(q,oral)=>{q=q.trim().slice(0,300);if(!q)return;glo('t',q);
 if(/^(para|parar|callate|silencio|detente|stop)$/.test(nor(q))){calla();return}
 if(/^(lee|leeme|leer)( |$)/.test(nor(q))&&SY){$('hc').close();leer(vista());return}
 const x=busca(q);if(!x){const t='Eso no lo dejé escrito. Mándamelo por WhatsApp y te contesto yo misma.';glo('y',t);const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';a.textContent='Enviar esta pregunta';a.href='https://wa.me/573011129454?text='+encodeURIComponent('Hola, Yarley: '+q);$('hlo').append(a);cuento('Hablar: sin respuesta');if(pr.voz)dice([[t]],oral&&sigue)}
 else{const[,t,h,b]=x;glo('y',t);if(h){const a=document.createElement('a');a.className='btn';a.textContent=b;a.href=h;if(h[0]==='#')a.onclick=e=>{e.preventDefault();va(h)};else{a.target='_blank';a.rel='noopener'}$('hlo').append(a)}
  // «Llévame a…», «abre…»: va de una vez y, si habló, le lee la sección
  if(h&&h[0]==='#'&&(oral&&bienv||oral&&/^(quiero|soy|tengo|si |entender|planear|saber|aprender)/.test(nor(q))||/^(abre|abrir|llevame|ve |ir |vamos|quiero ir|quiero jugar|juguemos|muestrame)/.test(nor(q)))){muda=true;bienv=false;va(h);if(oral&&SY)setTimeout(llega,500);return}
  if(pr.voz)dice([[t+(h&&oral?' Para abrirlo, di: llévame.':'')]],oral&&sigue);ult=h}
 $('hlo').scrollTop=1e6};
let ult='';
const oido=q=>{if(ult&&ult[0]==='#'&&/^(llevame|si|abrelo|abre|dale|vamos|listo)( |$)/.test(nor(q))){const h=ult;ult='';muda=true;va(h);if(SY)setTimeout(llega,500)}else pregunta(q,true)};
$('hfo').onsubmit=e=>{e.preventDefault();const q=$('hin').value;$('hin').value='';pregunta(q)};
const SU=['Juguemos','Mi mapa de sueños','¿En qué se me va la plata?','¿Quién eres?','Tengo una vacante'];
$('hsu').innerHTML=SU.map(s=>`<button type="button">${s}</button>`).join('');$('hsu').onclick=e=>{const x=e.target.closest('button');if(x)pregunta(x.textContent)};
// Micrófono: Chrome, Edge y Safari. En los demás queda escribir.
const mic=$('mic');
let oy=null;
const dictado=()=>{dic.onPartial(({text})=>oy&&oy.va(oy.f+' '+text));dic.onFinal(({text})=>{if(!oy)return;oy.f=(oy.f+' '+text).trim();oy.va(oy.f);clearTimeout(oy.t);oy.t=setTimeout(()=>dic.stop().catch(()=>{}),1100)});dic.onState(({state})=>{if(state==='idle'&&oy){const o=oy;oy=null;clearTimeout(o.t);rc=null;o.fin(o.f)}})};
const escucha=(va1,fin,mal)=>{calla();
 if(dic){const o=oy={va:va1,fin,f:'',t:0};rc={stop:()=>dic.stop().catch(()=>{}),abort(){oy=null;rc=null;dic.stop().catch(()=>{})}};dic.start().catch(e=>{if(oy!==o)return;oy=null;rc=null;fin('');mal(e?.code==='not_granted'||e?.message==='not_granted'?'El micrófono quedó sin permiso. Puedes tocar los botones o escribir.':'Toca el botón y háblame.')});return}
 rc=new SR;rc.lang='es-CO';rc.interimResults=true;let f='';
 rc.onresult=e=>{const t=[...e.results].map(r=>r[0].transcript).join(' ');va1(t);if(e.results[e.results.length-1].isFinal)f=t};
 rc.onerror=e=>mal(/not-allowed|service|audio/.test(e.error)?'No tengo permiso para usar el micrófono. Puedes escribir o tocar los botones.':'No te alcancé a oír. Toca e inténtalo otra vez.');
 rc.onend=()=>{rc=null;fin(f)};try{rc.start()}catch{rc=null;fin('')}};
if(!SR)setTimeout(()=>{if(dic)return;mic.hidden=true;$('hno').textContent='Este navegador no deja hablarle a la página. Escribe, o usa el micrófono de tu teclado.'},50);
if(window.PRUEBA&&window.claude?.use)claude.use('dictation').then(d=>{if(!d)return;dic=d;dictado();mic.hidden=false;$('hno').textContent='';if(!$('pmi')&&T)pVer()}).catch(()=>{});
const oye=()=>{mic.classList.add('oye');mic.textContent='Te escucho…';escucha(t=>$('hin').value=t,f=>{mic.classList.remove('oye');mic.textContent='Tocar y hablar';if(f){$('hin').value='';oido(f)}},m=>$('hno').textContent=m)};
mic.onclick=()=>rc?rc.stop():oye();
// Después de contestar en voz alta vuelve a escuchar, mientras la ventana siga abierta
function sigue(){if(hayMic()&&!rc&&$('hc').open)oye()}
$('hbt').onclick=()=>{if(!$('hlo').children.length)glo('y','¡Hola! Soy la Yarley virtual. Pregúntame hablando o escribiendo.');$('hc').showModal();if(pr.voz)dice([['¡Hola! Soy la Yarley virtual. '+(SR?'Toca el botón y háblame, o escríbeme.':'Escríbeme y te contesto en voz alta.')]]);$('hlo').scrollTop=1e6;cuento('Hablar: abrir')};
$('hcx').onclick=()=>$('hc').close();$('hc').addEventListener('close',()=>{rc?.abort();if(!$('stop').hidden)calla()});$('hc').onclick=e=>{if(e.target===$('hc'))$('hc').close()};
$('salt').onclick=()=>{const c=$('cont');c.tabIndex=-1;c.focus()};

if(window.PRUEBA){const d=document.createElement('div');d.className='prv';d.innerHTML='<label for="prv">Vista previa. Mira cómo cambia sola en cada fecha:</label><select id="prv">'+[['2026-12-26','Hoy, 26 de diciembre'],['2027-01-02','2 de enero de 2027'],['2027-02-01','Febrero: vuelven las clases'],['2027-02-14','14 de febrero: San Valentín'],['2027-03-25','Marzo: Semana Santa'],['2027-04-10','Abril'],['2027-06-20','Junio: prima'],['2027-09-10','Septiembre: amor y amistad'],['2027-10-20','Octubre: Halloween'],['2027-11-20','Noviembre: descuentos'],['2027-12-10','Diciembre de 2027']].map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')+'</select>';document.body.prepend(d);otra='2026-12-26';$('prv').onchange=e=>{otra=e.target.value;viste();if(!$('inicio').hidden)recibe()}}

/* ===== 7. Yarley recibe y guía: cada parte tiene su frase (escrita y hablada) y qué sigue ===== */
const GJ={navidad:'¿En qué se te fue la plata en Navidad? Ven, lo miramos.',clases:'Vuelven las clases. ¿Te alcanza? Ven, hacemos la cuenta.',valentin:'¿Qué vas a hacer el 14 de febrero? Ven, miramos cuánto cuesta.',santa:'¿Qué vas a hacer en Semana Santa? Ven, miramos cuánto cuesta.',prima:'Llega la prima de junio. ¿Qué vas a hacer con ella?',amor:'¿Qué vas a dar en amor y amistad? Ven, lo miramos.',halloween:'¿Qué vas a hacer en Halloween? Ven, miramos cuánto cuesta.',ofertas:'Llegan los descuentos. ¿Oferta o trampa? Ven, jugamos.'};
const BJ={navidad:'Ver en qué se me fue la Navidad',clases:'Prepararme para las clases',valentin:'Pensar mi 14 de febrero',santa:'Pensar mi Semana Santa',prima:'Decidir qué hago con la prima',amor:'Pensar qué voy a dar',halloween:'Pensar mi Halloween',ofertas:'Cuidarme de los descuentos'};
// vista: [frase, [qué sigue, enlace]…]
const GU={
'v-experiencia':['¿Quieres saber de mí? Ven, te cuento cómo llegué hasta aquí.',['Ver tus resultados','#logros'],['Ver qué haces','#servicios'],['Escribirte','#contacto']],
'v-reclutador':['¿Buscas a alguien para tu equipo? Ven, te cuento quién soy.',['¿Cumples lo que pide mi vacante?','equipo'],['Conocer tu historia','#experiencia'],['Contarte mi vacante','#quiero-vacante']],
'v-empresas':['¿Qué te quita tiempo en tu empresa? Ven, miramos cómo ordenarlo.',['Ver la app','#app'],['Ver el catálogo','#catalogo'],['Pedir un análisis','#quiero-analisis']],
'v-servicios':['¿Quieres saber qué hago? Toca un ícono y te cuento.',['Ver tus resultados','logros'],['Tengo una empresa','#empresas']],
'v-proyectos':['Convierto tareas repetidas en herramientas. Ven, tócalas.',['Quiero algo así','#quiero-app'],['Conocer tu historia','#experiencia']],
'v-mi2027':['¿Ya hiciste tu mapa de sueños? Si ya tienes la meta, aquí sacamos la cuenta.',['Hacer mi mapa de sueños','#planea'],['Mirar mis cuentas','#finanzas']],
'v-planea':['Vamos a planear tu {P}. ¿Necesitas ayuda?',['Solo quiero sacar una cuenta','#mi2027'],['Mirar mis gastos primero','#finanzas']],
'v-finanzas':['¿En qué se te va la plata? Yo te pregunto y tú respondes.',['Jugar un rato','#juego'],['Planear mi {P}','#planea']],
'v-undia':['Vivamos un día con la plata. Tú decides y yo hago la cuenta.',['Mirar mi mes de verdad','#finanzas']],
'v-aprende':['¿Quieres aprender? Primero juegas y después te doy la clase.',['Ir a la clase','aprende'],['Hacerte una pregunta','#quiero-aprender']],
'v-juego':['',['Planear mi {P}','#planea'],['Mirar mi mes de verdad','#finanzas']],
'v-contacto':['¿En qué te ayudo? Toca lo que necesitas y te dejo el mensaje casi listo.']};
const lle=t=>t.replace('{P}',T.P);
const guia=hablar=>{const v=vista();if(!v||!GU[v.id])return;const[f0,...o]=GU[v.id],f=v.id==='v-juego'?GJ[T.j]:lle(f0),b=v.querySelector('.ban');
 if(b){b.querySelector('.glo').textContent=f;let g=v.querySelector('.gui2');if(!g){g=document.createElement('div');g.className='fil gui2';g.setAttribute('role','group');g.setAttribute('aria-label','¿Qué quieres hacer?');b.after(g);g.onclick=e=>{const x=e.target.closest('button');if(!x)return;const h=x.dataset.h;if(!h)recibe(true);else if(h[0]==='#')va(h);else $(h).scrollIntoView({behavior:'smooth'})}}
  g.innerHTML=o.map(x=>`<button data-h="${x[1]}">${lle(x[0])}</button>`).join('')+'<button data-h="">Ver otra cosa</button>'}
 if(hablar&&pr.voz&&!muda){if(v.id==='v-planea')pDi(f);else dice([[f]])}muda=false};
addEventListener('hashchange',()=>guia(true));
const opc=()=>[['Saber de ti','maletin','#experiencia'],...(T.hay?[[BJ[T.j],T.im,'#juego']]:[]),['Hacer mi mapa de sueños '+T.P,'cierre','#planea'],['Entender en qué se me va la plata','torta','#finanzas'],['Soy reclutador','base','#reclutador'],['Tengo una empresa','tablero','#empresas'],...(T.hay?[]:[['Aprender contigo','conciliacion','#aprende']])];
const saludo=()=>{const h=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Bogota',hour:'numeric',hourCycle:'h23'}).format(new Date());return h<5||h>18?'¡Buenas noches!':h<12?'¡Buenos días!':'¡Buenas tardes!'};
const decirMenu=()=>[...$('bti').textContent.split(/(?<=[!?.]) /),'Puedes escoger:',...opc().map(x=>x[0]+'.')].map(t=>[t]);
const recibe=otraVez=>{$('bti').textContent=otraVez?'¿Qué más quieres ver?':saludo()+' Te doy la bienvenida a mi página. ¿Qué quieres hacer hoy?';
 $('bop').innerHTML=opc().map(x=>`<button data-h="${x[2]}"><img src="${x[1]}.webp" alt="">${x[0]}</button>`).join('');
 $('bso').hidden=!SY;bvo();if(!$('bv').open)$('bv').showModal();$('bti').focus();if(pr.voz&&(otraVez||navigator.userActivation?.hasBeenActive))dice([[$('bti').textContent]])};
const bvo=()=>{$('bso').textContent=pr.voz?'Apagar la voz':'Encender la voz';$('bha').textContent=hayMic()?'Salúdame y hablemos':'Oír el saludo';$('bha').hidden=!SY};
$('bop').onclick=e=>{const x=e.target.closest('button');if(!x)return;$('bv').close();const h=x.dataset.h;cuento('Bienvenida: '+x.textContent);if(location.hash===h){scrollTo(0,0);guia(true)}else location.hash=h};
$('bso').onclick=()=>{pr.voz=!pr.voz;if(!pr.voz)calla();pon2();bvo();if(pr.voz)dice([[$('bti').textContent]])};
// Saluda, dice las opciones y se queda escuchando la respuesta
$('bha').onclick=()=>{bienv=true;pr.voz=true;pon2();bvo();const m=decirMenu();if(!hayMic()){dice(m);return}$('bv').close();if(!$('hlo').children.length)glo('y',$('bti').textContent);$('hc').showModal();dice(m,sigue)};
$('bcx').onclick=()=>$('bv').close();
// El simulacro y «Un día con la plata»: dice cada pregunta cuando aparece
for(const[id,q]of[['xgu','.hora span,label'],['dia','.dijo,.hora,.gn']]){let ant='',t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{const c=$(id);if(!pr.voz||c.hidden||!c.getClientRects().length)return;const x=[...c.querySelectorAll(q)].map(txt).join('. ');if(x&&x!==ant&&navigator.userActivation?.hasBeenActive!==false){ant=x;dice([[x]])}},120)}).observe($(id),{childList:true,subtree:true})}
pon2();viste();listo=true;guia();SY?.getVoices();
{let ya=false;try{ya=sessionStorage.getItem('yarley-hola');sessionStorage.setItem('yarley-hola','1')}catch{}if((!ya||window.PRUEBA)&&(!location.hash||location.hash==='#inicio'))recibe()}
}
