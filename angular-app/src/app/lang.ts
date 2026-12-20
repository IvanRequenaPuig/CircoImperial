import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({standalone:true,imports:[RouterLink],template:`
<div class="au" style="background-image:linear-gradient(#0a0206c0,#0a0206ee),url(assets/img/bg-principal.jpg)">
 <a routerLink="/" class="au-back">← Volver a la web</a>
 <div class="au-card lg-card"><img src="assets/logo.png" class="au-logo">
  <h2>Selecciona tu idioma</h2><p class="it">Select your language · Choisissez votre langue</p>
  <div class="lg-grid">@for(l of langs;track l[0]){<a class="lg-item" [class.on]="cur==l[0]" (click)="pick(l[0])"><img [src]="'assets/flags/'+l[2]+'.svg'"><b translate="no" class="notranslate">{{l[1]}}</b>@if(cur==l[0]){<i>✓</i>}</a>}</div>
  <small class="au-note">Traducción automática de toda la web (Google Translate). Los textos que forman parte de las imágenes no se traducen.</small></div></div>`})
export class Lang{
 langs=[['es','Español','es'],['en','English','en'],['fr','Français','fr'],['de','Deutsch','de'],['it','Italiano','it'],['pt','Português','pt'],['ca','Català','ca'],['nl','Nederlands','nl'],['pl','Polski','pl'],['ru','Русский','ru'],['zh-CN','中文','zh'],['ja','日本語','ja']];
 cur=(document.cookie.match(/googtrans=\/es\/([\w-]+)/)||[])[1]||'es';
 pick(c:string){const old='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
  document.cookie=old;document.cookie=old+';domain='+location.hostname;
  if(c!='es')document.cookie='googtrans=/es/'+c+';path=/';
  window.location.href='/';}
}
