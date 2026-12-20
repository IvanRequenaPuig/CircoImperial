import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store } from './store';
@Component({standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./auth.html'})
export class Auth{
 s=inject(Store);r=inject(Router);volver=input<string>();reg=signal(false);err=signal('');show=signal(false);terms=false;
 f={user:'',pass:'',pass2:'',name:'',email:''};
 mode(b:boolean){this.reg.set(b);this.err.set('');}
 go(){const us=this.s.users(),f=this.f;
  if(this.reg()){
   if(!f.name.trim()||!/^\S+@\S+\.\S+$/.test(f.email))return this.err.set('Introduce tu nombre y un email válido');
   if(f.user.trim().length<3||f.pass.length<4)return this.err.set('Usuario (mín. 3) y contraseña (mín. 4 caracteres)');
   if(f.pass!=f.pass2)return this.err.set('Las contraseñas no coinciden');
   if(us.some(u=>u.user.toLowerCase()==f.user.trim().toLowerCase()))return this.err.set('Ese usuario ya existe');
   if(!this.terms)return this.err.set('Debes aceptar las condiciones');
   const u={user:f.user.trim(),pass:f.pass,name:f.name.trim(),email:f.email.trim()};this.s.users.set([...us,u]);this.s.me.set(u);this.s.log('Nuevo usuario registrado: '+u.user);
  }else{const u=us.find(x=>x.user==f.user.trim()&&x.pass==f.pass);if(!u)return this.err.set('Usuario o contraseña incorrectos');this.s.me.set(u);}
  this.r.navigateByUrl(this.s.me()!.admin?'/admin':(this.volver()||'/'));}
}
