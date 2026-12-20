import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from './store';
@Component({selector:'app-cookies',standalone:true,imports:[FormsModule],template:`
@if(open()){<div class="ck-box">
 <div class="ck-h"><b>🍪 Preferencias de cookies</b><a (click)="open.set(false)">✕</a></div>
 <div class="ck-body">
  <p>Usamos cookies y almacenamiento local para que la web funcione, recordar tu sesión y tu idioma. Puedes aceptarlas, rechazarlas o elegir cuáles permites.</p>
  <div class="ck-row"><div><b>Necesarias</b><small>Sesión, entradas y carrito. Sin ellas la web no funciona.</small></div><span class="ck-on">Siempre activas</span></div>
  <div class="ck-row"><div><b>Preferencias</b><small>Recuerdan tu idioma y tus ajustes.</small></div><label class="ck-sw"><input type="checkbox" [(ngModel)]="c.p"><i></i></label></div>
  <div class="ck-row"><div><b>Servicios de terceros</b><small>Traductor de Google y chat de WhatsApp.</small></div><label class="ck-sw"><input type="checkbox" [(ngModel)]="c.t"><i></i></label></div>
  <a class="ck-more" (click)="more.set(!more())">{{more()?'▲ Ocultar detalle':'▼ Leer el detalle de las cookies'}}</a>
  @if(more()){<div class="ck-det"><table><tr><th>Nombre</th><th>Para qué sirve</th><th>Duración</th></tr>
   <tr><td>circo-imperial-v3</td><td>Guarda usuarios, funciones y entradas en tu navegador</td><td>Hasta que la borres</td></tr>
   <tr><td>ci-cookies</td><td>Recuerda tu elección sobre cookies</td><td>Hasta que la borres</td></tr>
   <tr><td>googtrans</td><td>Idioma elegido para la traducción automática</td><td>Sesión</td></tr>
   <tr><td>Google Translate</td><td>Servicio de traducción de la web (tercero)</td><td>Según Google</td></tr></table>
   <p class="small">Puedes cambiar tu decisión cuando quieras desde este botón.</p></div>}
  @if(saved()){<small class="ck-st">✔ Tu elección actual: Preferencias {{c.p?'sí':'no'}} · Terceros {{c.t?'sí':'no'}}</small>}
 </div>
 <div class="ck-b3"><button class="ck-ok" (click)="save(true,true)">Aceptar todas</button><button class="ck-no" (click)="save(false,false)">Rechazar</button><button class="ck-no" (click)="save(c.p,c.t)">Guardar selección</button></div>
</div>}
<a class="ck-btn" (click)="open.set(!open())" title="Cookies"><svg viewBox="0 0 24 24" width="34" height="34"><path fill="#3a0508" d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-4-4 4 4 0 0 1-4-4 2 2 0 0 1-2-2z"/><circle cx="8" cy="9" r="1.3" fill="#f6dc9a"/><circle cx="12" cy="14" r="1.3" fill="#f6dc9a"/><circle cx="7.500" cy="15" r="1.100" fill="#f6dc9a"/><circle cx="16" cy="14.500" r="1.100" fill="#f6dc9a"/></svg></a>`})
export class Cookies{
 open=signal(!localStorage.getItem('ci-cookies'));more=signal(false);saved=signal(!!localStorage.getItem('ci-cookies'));c={p:true,t:true};
 constructor(){try{const o=JSON.parse(localStorage.getItem('ci-cookies')||'');this.c={p:!!o.p,t:!!o.t};}catch{}}
 save(p:boolean,t:boolean){this.c={p,t};localStorage.setItem('ci-cookies',JSON.stringify({p,t}));this.saved.set(true);this.open.set(false);}
}

@Component({selector:'app-wabot',standalone:true,imports:[FormsModule],template:`
@if(open()){<div class="wa-box">
 <div class="wa-h"><img src="assets/logo.png"><div><b>Circo Imperial</b><small>● En línea</small></div><a (click)="open.set(false)">✕</a></div>
 <div class="wa-m" id="wa-m">@for(m of msgs();track $index){<div class="wa-b" [class.me]="m.me">{{m.t}}</div>}</div>
 <div class="wa-q">@for(q of quick;track q){<a (click)="ask(q)">{{q}}</a>}</div>
 <div class="wa-i"><input placeholder="Escribe tu pregunta…" [(ngModel)]="txt" (keyup.enter)="ask(txt)"><button (click)="ask(txt)">➤</button></div>
 <a class="wa-go" [href]="link()" target="_blank">Continuar en WhatsApp</a></div>}
<a class="wa-btn" (click)="open.set(!open())" title="WhatsApp"><svg viewBox="0 0 24 24" width="34" height="34"><path fill="#fff" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.200 14.200c-.2.600-1.300 1.200-1.800 1.200-.5.100-1.100.100-1.800-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .5l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.4-.2.600-.1l1.900.9c.3.100.5.200.5.300.1.200.1.800-.1 1.300z"/></svg></a>`})
export class WaBot{
 s=inject(Store);open=signal(false);txt='';
 msgs=signal<{me:boolean;t:string}[]>([{me:false,t:'¡Hola! 👋 Soy el asistente de Circo Imperial. ¿En qué puedo ayudarte?'}]);
 quick=['Próximas funciones','Precios','Cómo comprar','Ubicación','Hablar con una persona'];
 link=()=>'https://wa.me/'+this.s.config().phone.replace(/\D/g,'')+'?text='+encodeURIComponent('Hola Circo Imperial, necesito información');
 ask(q:string){q=q.trim();if(!q)return;this.txt='';this.msgs.update(a=>[...a,{me:true,t:q}]);this.scroll();
  setTimeout(()=>{this.msgs.update(a=>[...a,{me:false,t:this.answer(q)}]);this.scroll();},500);}
 scroll(){setTimeout(()=>{const e=document.getElementById('wa-m');if(e)e.scrollTop=e.scrollHeight;},50);}
 answer(q:string){const l=q.toLowerCase(),c=this.s.config(),fs=this.s.live();
  if(/hola|buenas|hey/.test(l))return '¡Hola! 😊 Puedo informarte de funciones, precios, cómo comprar o la ubicación.';
  if(/persona|humano|agente|whats|tel[eé]fono|contact/.test(l))return 'Pulsa «Continuar en WhatsApp» y te atenderá una persona del equipo. También puedes llamar al '+c.phone+'.';
  if(/funci|horari|cu[aá]ndo|fecha|calendar|pr[oó]xim/.test(l)){const t=new Date().toISOString().slice(0,10);
   const n=fs.filter(f=>f.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3).map(f=>'• '+this.s.showName(f.showId)+' · '+f.date+' · '+f.time+' h').join('\n');
   return 'Próximas funciones:\n'+(n||'Todavía no hay funciones programadas.')+'\nPuedes ver todas en la sección Calendario.';}
  if(/preci|cu[eé]sta|tarifa|barat|descuento|promo/.test(l)){const m=fs.length?Math.min(...fs.map(f=>f.price)):0;return 'Las entradas empiezan desde '+m+' € según la zona (General, Preferente o Premium). '+(this.s.promos().find(x=>x.active)?'Con el código '+this.s.promos().find(x=>x.active)!.code+' tienes un '+this.s.promos().find(x=>x.active)!.pct+' % de descuento. 🎟️':'');}
  if(/compr|entrada|reserv|butaca|asiento|pag/.test(l))return 'Es muy fácil: 1) elige espectáculo, 2) elige la fecha, 3) selecciona tus butacas en el mapa y 4) paga. Necesitas iniciar sesión para finalizar la compra.';
  if(/ubic|d[oó]nde|direcci|llegar|lugar/.test(l))return '📍 '+c.address+'. Recinto Circo Imperial, Valencia.';
  return 'No estoy seguro de haberte entendido 🤔. Prueba con «funciones», «precios» o «cómo comprar», o escríbenos por WhatsApp.';}
}
