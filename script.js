/* ===== CONFIGURE AQUI ===== */
var MANICURE = "Lis";
var WHATSAPP = "5571991792949"; // DDI + DDD + número, só dígitos (ex.: 5511999999999)
var ENDERECO = "Dias d’Ávila, BA";
// Fotos do carrossel: ficam na pasta img/. Para trocar, substitua o arquivo (mesmo nome) ou altere o caminho abaixo.
var SLIDES = [
  {img:"img/foto1.jpg",t:"Floral com detalhes dourados"},
  {img:"img/foto2.jpg",t:"Francesinha com olho de gato"},
  {img:"img/foto3.jpg",t:"Francesinha amarela com florzinhas"},
  {img:"img/foto4.jpg",t:"Francesinha do Brasil"},
  {img:"img/foto5.jpg",t:"Marrom com glitter e marmorizado"},
  {img:"img/foto6.jpg",t:"Rosé com glitter"}
];
/* ========================== */
var $=function(i){return document.getElementById(i)};
$("addrt").textContent="Atendimento em "+ENDERECO;
$("maps").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(ENDERECO);

var track=$("track"),dots=$("dots");
SLIDES.forEach(function(s,i){
  var d=document.createElement("div");d.className="slide";
  if(s.img){d.innerHTML='<img src="'+s.img+'" alt="'+s.t+'">'}
  else{
    var n="";[0,1,2,3,4].forEach(function(k){
      var x=40+k*55,h=[120,150,165,150,110][k]+(k%2?10:0);
      n+='<rect x="'+x+'" y="'+(250-h)+'" width="42" height="'+h+'" rx="21" fill="rgba(255,255,255,.55)"/><rect x="'+(x+3)+'" y="'+(253-h)+'" width="36" height="'+(h-30)+'" rx="18" fill="url(#g'+i+')" />'});
    d.innerHTML='<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+s.c[0]+'"/><stop offset="1" stop-color="'+s.c[1]+'"/></linearGradient><linearGradient id="b'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s.c[0]+'"/><stop offset="1" stop-color="'+s.c[1]+'"/></linearGradient></defs><rect width="320" height="400" fill="url(#b'+i+')"/><g transform="translate(0,40)">'+n+'</g></svg>';
  }
  d.insertAdjacentHTML("beforeend","<span>"+s.t+"</span>");
  track.appendChild(d);
  var dt=document.createElement("i");dots.appendChild(dt);
});
var cur=0;
function go(i){cur=(i+SLIDES.length)%SLIDES.length;track.scrollTo({left:cur*track.clientWidth,behavior:"smooth"})}
function mark(){var i=Math.round(track.scrollLeft/track.clientWidth);cur=i;[].forEach.call(dots.children,function(e,k){e.className=k===i?"on":""})}
track.addEventListener("scroll",mark);mark();
var timer=setInterval(function(){go(cur+1)},3500);
track.addEventListener("touchstart",function(){clearInterval(timer)},{passive:true});

var dlg=$("dlg");
var hoje=new Date();hoje.setMinutes(hoje.getMinutes()-hoje.getTimezoneOffset());
$("data").min=hoje.toISOString().slice(0,10);
function reset(){$("formWrap").style.display="block";$("ok").style.display="none";$("err").style.display="none"}
$("open").onclick=function(){reset();dlg.showModal()};
$("close").onclick=function(){dlg.close()};
$("again").onclick=function(e){e.preventDefault();dlg.close()};
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
$("foto").onchange=function(){
  var f=this.files[0],p=$("prev");
  if(f){p.src=URL.createObjectURL(f);p.style.display="block"}else p.style.display="none";
};
$("send").onclick=function(){
  var nome=$("nome").value.trim(),data=$("data").value,hora=$("hora").value,desc=$("desc").value.trim(),temFoto=$("foto").files.length>0;
  var err=$("err");
  if(!nome||!data||!hora){err.textContent="Preencha seu nome, a data e o horário.";err.style.display="block";return}
  if(!desc&&!temFoto){err.textContent="Descreva o modelo da unha ou anexe uma foto.";err.style.display="block";return}
  var p=data.split("-"),dataBR=p[2]+"/"+p[1]+"/"+p[0];
  var msg="Olá, "+MANICURE+"! Meu nome é "+nome+" e gostaria de agendar um horário.\n\n"+
    "Data: "+dataBR+"\nHorário: "+hora+"\nModelo: "+(desc||"vou enviar uma foto de referência")+
    (temFoto?"\nVou enviar a foto de referência aqui na conversa.":"");
  var url="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg);
  $("formWrap").style.display="none";
  $("okmsg").textContent="Seu agendamento está em processo de avaliação e disponibilidade, "+MANICURE+" entrará em contato assim que possível!";
  $("okphoto").style.display=temFoto?"block":"none";
  $("ok").style.display="block";
  window.open(url,"_blank","noopener");
};
