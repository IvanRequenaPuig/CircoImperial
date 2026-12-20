import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store, buildSeats, seatPrice, nid } from './store';
@Component({standalone:true,imports:[RouterLink,FormsModule],templateUrl:'./landing.html'})
export class Landing{
 s=inject(Store);r=inject(Router);m=signal(0);m2=signal(0);sd=signal('');selShow=signal(0);sel=signal<string[]>([]);zoom=signal(0);zoomMap=signal(false);cat=signal('all');sent=signal(false);f={name:'',email:'',subject:'',msg:''};
 wd=['L','M','X','J','V','S','D'];seats=buildSeats();opts=[1,2,6];
 sl=['4.5%','27.4%','51%','74.5%'];rt=['41.9%','57%','70.8%'];ot=['47.3%','61.1%','73.9%'];
 stp=[['Selecciona el espectáculo',19.2],['Elige la fecha',37.9],['Selecciona tus entradas',53.9],['Confirma tu compra',73.7]];
 pills=[['all','Todas',24.6,9.1],['k','El Reino de los Sueños',34.3,14.9],['a','IMPERIUM',49.9,10.9],['o','Otros Espectáculos',61.6,13.3]];
 tiles=[[4.6,43.7,40.9,22.8,'o'],[46.4,43.7,15.8,22.8,'k'],[63,43.7,15.8,22.8,'a'],[79.7,43.7,16,22.8,'a'],[4.6,67.9,22.7,19.5,'o'],[28.2,67.9,21.4,19.5,'k'],[50.5,67.9,21.5,19.5,'a'],[72.8,67.9,22.9,19.5,'o']];
 vals=[['Tradición','Más de un siglo de magia',13],['Calidad','Espectáculos de primer nivel',28.8],['Diversión','Para todas las edades',44.2],['Pasión','Un equipo que ama el circo',58.9]];
 so=[['fb',11.1,'https://facebook.com'],['ig',14.3,'https://instagram.com'],['yt',17.4,'https://youtube.com'],['tt',20.7,'https://tiktok.com'],['x',23.8,'https://x.com']];
 cal(m:number,sid=0){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+m);const y=d.getFullYear(),mo=d.getMonth(),p=(n:number)=>String(n).padStart(2,'0'),today=new Date().toISOString().slice(0,10);
  const cells:any[]=Array((d.getDay()+6)%7).fill(null);
  for(let i=1;i<=new Date(y,mo+1,0).getDate();i++){const ds=y+'-'+p(mo+1)+'-'+p(i);cells.push({d:i,ds,today:ds==today,has:this.s.live().some(f=>f.date==ds&&(sid==0||f.showId==sid))});}
  return {title:d.toLocaleDateString('es-ES',{month:'long',year:'numeric'}),cells};}
 calA=computed(()=>this.cal(this.m()));calB=computed(()=>this.cal(this.m2(),this.selShow()||-1));
 fn=computed(()=>this.s.live().find(f=>f.showId==this.selShow()&&f.date==this.sd()));
 taken=computed(()=>this.fn()?.taken??[]);
 stage=computed(()=>this.sel().length?4:this.fn()?2:this.selShow()?1:0);
 total=computed(()=>this.sel().reduce((a,id)=>a+seatPrice(this.fn()!.price,this.seats.find(x=>x.id==id)!.row),0));
 next=computed(()=>{const t=new Date().toISOString().slice(0,10);return this.s.live().filter(f=>f.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);});
 hide(e:Event){(e.target as HTMLElement).style.display='none';}
 aud(id:number){return this.s.shows().find(x=>x.id==id)?.audience;}
 fmt(d:string){return new Date(d+'T12:00').toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'long'});}
 col(r:number){return r<2?'#e11d2a':r<4?'#f2b01e':'#1c6fe0';}
 pickShow(id:number){this.selShow.set(id);this.sd.set('');this.sel.set([]);}
 pickDay(ds:string){this.sd.set(ds);this.sel.set([]);}
 toggle(id:string){if(!this.fn()||this.taken().includes(id))return;this.sel.update(a=>a.includes(id)?a.filter(x=>x!=id):[...a,id]);}
 go(){const f=this.fn();if(f&&this.sel().length)this.r.navigate(['/entradas'],{queryParams:{f:f.id,seats:this.sel().join(',')}});else this.r.navigate(this.selShow()?['/entradas',this.selShow()]:['/entradas']);}
 fill(c:any){return this.taken().includes(c.id)?'#555':this.sel().includes(c.id)?'#2ecc71':this.col(c.row);}
 send(){if(this.f.name&&this.f.email&&this.f.msg){this.s.msgs.update(a=>[...a,{id:nid(a),name:this.f.name,email:this.f.email,subject:this.f.subject||'Otro',msg:this.f.msg,date:new Date().toISOString(),read:false}]);this.s.log('Nuevo mensaje de contacto de '+this.f.name);this.sent.set(true);this.f={name:'',email:'',subject:'',msg:''};}}
}
