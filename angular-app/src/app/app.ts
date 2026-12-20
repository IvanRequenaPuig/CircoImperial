import { Component, inject, signal, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Store } from './store';
import { Cookies, WaBot } from './extras';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink,Cookies,WaBot],templateUrl:'./app.html'})
export class App{s=inject(Store);r=inject(Router);menu=signal(false);active=signal('inicio');adm=()=>['/admin','/acceso','/idioma'].some(p=>this.r.url.startsWith(p));wa=()=>!this.r.url.startsWith('/admin');
 links=[['inicio','Inicio'],['espectaculos','Espectáculos'],['calendario','Calendario'],['entradas','Entradas'],['galeria','Galería'],['nosotros','Nosotros'],['contacto','Contacto']];
 so=[['fb',49.6,'https://facebook.com'],['ig',56.6,'https://instagram.com'],['yt',63.6,'https://youtube.com'],['tt',70.5,'https://tiktok.com'],['x',77.5,'https://x.com']];
 @HostListener('window:scroll') spy(){let a='';for(const l of this.links){const e=document.getElementById(l[0]);if(e&&e.getBoundingClientRect().top<=140)a=l[0];}this.active.set(a);}
 out(){this.s.me.set(null);this.menu.set(false);this.r.navigate(['/']);}}
