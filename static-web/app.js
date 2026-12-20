const S=[["🌟","El Reino de los Sueños","Donde los sueños cobran vida","kids","Lumi, Tobías, Nébula, Don Bombín y Pompón."],["🎭","IMPERIUM","No todo lo que brilla es magia","adult","Circo contemporáneo, fuego y luces."],["⛸️","Imperial sobre Hielo","Fantasía sobre hielo","kids","Patinaje y acrobacias."],["⚙️","La Fábrica del Tiempo","Steampunk","kids","Inventores y máquinas fantásticas."],["🕯️","Circo de las Sombras","Misterio gótico","adult","Ilusionismo y acrobacias."],["👑","La Gran Gala Imperial","Todos los artistas","kids","Una única función."]];
$(function(){
 $("#shows").html(S.map(s=>`<div class="col-md-4 s" data-t="${s[3]}"><div class="card-s"><div class="text-5xl">${s[0]}</div><h3 class="text-yellow-400 text-xl font-bold">${s[1]}</h3><i>«${s[2]}»</i><p>${s[4]}</p></div></div>`).join(""));
 $(".f").click(function(){const f=$(this).data("f");$(".s").hide().filter((_,e)=>f=="all"||$(e).data("t")==f).fadeIn(400);});
 $("#send").click(()=>$("#ok").hide().text("¡Mensaje enviado, gracias "+$("#n").val()+"!").fadeIn());
});
