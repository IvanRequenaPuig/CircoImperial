import { Component, inject, input, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store, Ticket, buildSeats, seatPrice, zoneName } from './store';
@Component({standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./buy.html'})
export class Buy{
 s=inject(Store);r=inject(Router);id=input<string>();f=input<string>();seats=input<string>();
 sid=signal(0);fid=signal(0);sel=signal<string[]>([]);modal=signal('');last=signal<Ticket|null>(null);
 promo='';pct=signal(0);code=signal('');msg=signal('');card={name:'',num:'',exp:'',cvv:''};all=buildSeats();
 steps=['Espectáculo','Función','Butacas','Pago'];
 ngOnInit(){const fn=this.f()?this.s.func(+this.f()!):undefined;
  if(fn){this.sid.set(fn.showId);this.fid.set(fn.id);this.sel.set((this.seats()||'').split(',').filter(x=>x&&!fn.taken.includes(x)));}
  else if(this.id())this.sid.set(+this.id()!);}
 show=computed(()=>this.s.shows().find(x=>x.id==this.sid()));
 funcs=computed(()=>this.s.live().filter(f=>f.showId==this.sid()).sort((a,b)=>a.date.localeCompare(b.date)));
 fn=computed(()=>this.s.func(this.fid()));taken=computed(()=>this.fn()?.taken??[]);
 stage=computed(()=>this.sel().length?4:this.fn()?3:this.show()?2:1);
 lines=computed(()=>this.sel().map(id=>{const c=this.all.find(x=>x.id==id)!;return {id,zone:zoneName(c.row),price:seatPrice(this.fn()!.price,c.row)};}));
 sub=computed(()=>this.lines().reduce((a,l)=>a+l.price,0));fee=computed(()=>+(this.sel().length*this.s.pr().fee).toFixed(2));
 off=computed(()=>+(this.sub()*this.pct()/100).toFixed(2));total=computed(()=>this.sub()+this.fee()-this.off());
 free=(f:any)=>this.all.length-f.taken.length;
 pickShow(id:number){this.sid.set(id);this.fid.set(0);this.sel.set([]);}
 pickFn(id:number){this.fid.set(id);this.sel.set([]);}
 toggle(id:string){if(!this.fn()||this.taken().includes(id))return;this.sel.update(a=>a.includes(id)?a.filter(x=>x!=id):[...a,id]);}
 fill(c:any){return this.taken().includes(c.id)?'#4a4a4a':this.sel().includes(c.id)?'#2ecc71':this.col(c.row);}
 col(r:number){return r<2?'#e11d2a':r<4?'#f2b01e':'#1c6fe0';}
 hide(e:Event){(e.target as HTMLElement).style.display='none';}
 day(d:string,o:any){return new Date(d+'T12:00').toLocaleDateString('es-ES',o);}
 apply(){const p=this.s.promos().find(x=>x.active&&x.code==this.promo.trim().toUpperCase());this.pct.set(p?p.pct:0);this.code.set(p?p.code:'');this.msg.set(p?'¡Código aplicado: -'+p.pct+' %!':'Código no válido');}
 open(){if(!this.s.me()){this.r.navigate(['/acceso'],{queryParams:{volver:'/entradas?f='+this.fid()+'&seats='+this.sel().join(',')}});return;}this.modal.set('pay');}
 pay(){this.modal.set('proc');setTimeout(()=>{const t=this.s.tickets(),me=this.s.me()!;
  const tk:Ticket={id:t.reduce((m,x)=>Math.max(m,x.id),0)+1,user:me.user,funcId:this.fid(),seats:this.sel(),total:this.total(),status:'pendiente',date:new Date().toISOString()};if(this.code())this.s.promos.update(a=>a.map(x=>x.code==this.code()?{...x,uses:x.uses+1}:x));
  this.s.tickets.set([...t,tk]);this.s.funcs.update(a=>a.map(f=>f.id==this.fid()?{...f,taken:[...f.taken,...this.sel()]}:f));
  this.s.log('Venta de '+tk.seats.length+' entradas para "'+this.s.showName(this.sid())+'"');this.last.set(tk);this.sel.set([]);this.modal.set('paid');},1400);}
 qr(seed:string){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;const o:number[][]=[];
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;h=(h*1103515245+12345)>>>0;if((h>>16)&1)o.push([x,y]);}return o;}
}
