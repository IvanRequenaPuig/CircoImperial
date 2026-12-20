import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store, nid, buildSeats } from './store';
@Component({standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./admin.html'})
export class Admin{
 s=inject(Store);r=inject(Router);
 v=signal('dash');q=signal('');modal=signal('');ed:any={};cf=signal<{msg:string;fn:()=>void}|null>(null);bell=signal(false);toast=signal('');
 sl=signal(0);cm=signal(0);fv=signal('cal');fsh=signal(0);ts=signal('all');shf=signal('all');wf=signal('all');selMsg=signal(0);detail=signal<any>(null);
 total=buildSeats().length;today=new Date().toISOString().slice(0,10);
 todayL=new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 pal=['#f2c14e','#e11d2a','#1c6fe0','#2ecc71','#a855f7','#fb923c'];wd=['L','M','X','J','V','S','D'];
 menu=[{g:'Principal',i:[['dash','Panel de control','dash']]},{g:'Programación',i:[['shows','Espectáculos','mask'],['funcs','Funciones','cal'],['circos','Circos','tent'],['cities','Ciudades','pin']]},
  {g:'Ventas',i:[['tickets','Entradas','ticket'],['promos','Promociones','tag'],['reports','Informes','chart']]},{g:'Personas',i:[['workers','Trabajadores','team'],['users','Usuarios','user'],['msgs','Mensajes','mail']]},
  {g:'Contenido',i:[['gallery','Galería','img']]},{g:'Sistema',i:[['config','Configuración','gear'],['log','Actividad','clock'],['data','Copia de seguridad','db']]}];
 titles:Record<string,string>={dash:'Panel de control',shows:'Espectáculos',funcs:'Funciones y calendario',circos:'Circos',cities:'Ciudades',tickets:'Entradas',promos:'Promociones',reports:'Informes',workers:'Trabajadores',users:'Usuarios',msgs:'Mensajes',gallery:'Galería',config:'Configuración',log:'Registro de actividad',data:'Copia de seguridad'};
 f(t:string){const q=this.q().trim().toLowerCase();return !q||t.toLowerCase().includes(q);}
 go(x:string){this.v.set(x);this.q.set('');this.bell.set(false);}
 flash(m:string){this.toast.set(m);setTimeout(()=>this.toast.set(''),2400);}
 ask(msg:string,fn:()=>void){this.cf.set({msg,fn});}yes(){const c=this.cf();this.cf.set(null);c?.fn();}
 badge(k:string){return k=='tickets'?this.pending():k=='msgs'?this.unread():0;}
 out(){this.s.me.set(null);this.r.navigate(['/']);}
 // ---- estadisticas
 liveT=computed(()=>this.s.tickets().filter(t=>t.status!='cancelada'));
 sold=computed(()=>this.liveT().reduce((a,t)=>a+t.seats.length,0));income=computed(()=>this.liveT().reduce((a,t)=>a+t.total,0));
 pending=computed(()=>this.s.tickets().filter(t=>t.status=='pendiente').length);unread=computed(()=>this.s.msgs().filter(m=>!m.read).length);
 upcoming=computed(()=>this.s.funcs().filter(f=>f.date>=this.today&&!f.cancelled).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)));
 occ=computed(()=>{const u=this.upcoming();return u.length?Math.round(u.reduce((a,f)=>a+f.taken.length,0)/(u.length*this.total)*100):0;});
 trend=computed(()=>{const n=Date.now(),sum=(a:number,b:number)=>this.liveT().filter(t=>{const x=(n-new Date(t.date||0).getTime())/864e5;return x>=a&&x<b;}).reduce((s,t)=>s+t.total,0);const c=sum(0,30),p=sum(30,60);return p?Math.round((c-p)/p*100):0;});
 payroll=computed(()=>this.s.emps().filter(e=>e.active!==false).reduce((a,e)=>a+e.salary,0));
 kpis=computed(()=>[['euro',this.income().toFixed(0)+' €','Ingresos totales',(this.trend()>=0?'▲ ':'▼ ')+Math.abs(this.trend())+' % vs mes anterior'],['ticket',this.sold(),'Entradas vendidas',this.pending()+' pendientes'],['cal',this.upcoming().length,'Funciones próximas','ocupación media '+this.occ()+' %'],['mask',this.s.shows().filter(x=>x.active!==false).length,'Espectáculos activos',this.s.shows().length+' en total'],['team',this.s.emps().filter(e=>e.active!==false).length,'Equipo',this.payroll()+' € / mes'],['mail',this.unread(),'Mensajes sin leer',this.s.msgs().length+' recibidos']]);
 months=computed(()=>{const out:any[]=[],n=new Date();for(let i=11;i>=0;i--){const d=new Date(n.getFullYear(),n.getMonth()-i,1),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),ts=this.liveT().filter(t=>(t.date||'').startsWith(k));out.push({l:d.toLocaleDateString('es-ES',{month:'short'}),rev:ts.reduce((a,t)=>a+t.total,0),n:ts.reduce((a,t)=>a+t.seats.length,0)});}return out;});
 chart=computed(()=>{const m=this.months(),mx=Math.max(100,...m.map(x=>x.rev)),W=600,H=210,pts=m.map((x,i)=>[40+i*(W-60)/11,H-24-(x.rev/mx)*(H-50)]),line=pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  return {pts,line,area:'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')+' L'+pts[11][0]+','+(H-24)+' L'+pts[0][0]+','+(H-24)+'Z',mx:Math.round(mx)};});
 perShow=computed(()=>this.s.shows().map((sh,i)=>{const ts=this.liveT().filter(t=>this.s.func(t.funcId)?.showId==sh.id);return {sh,col:this.pal[i%6],n:ts.reduce((a,t)=>a+t.seats.length,0),rev:ts.reduce((a,t)=>a+t.total,0),fn:this.s.funcs().filter(f=>f.showId==sh.id).length};}));
 maxRev=computed(()=>Math.max(1,...this.perShow().map(x=>x.rev)));
 donut=computed(()=>{const p=this.perShow(),tot=p.reduce((a,x)=>a+x.rev,0)||1;let acc=0;return p.map(x=>{const a=acc;acc+=x.rev/tot*100;return x.col+' '+a+'% '+acc+'%';}).join(',');});
 topClients=computed(()=>{const m:Record<string,number>={};this.liveT().forEach(t=>m[t.user]=(m[t.user]||0)+t.total);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5);});
 showsL=computed(()=>this.perShow().filter(x=>(this.shf()=='all'||(this.shf()=='on')==(x.sh.active!==false))&&this.f(x.sh.name+x.sh.slogan+x.sh.audience)));
 funcsL=computed(()=>this.s.funcs().filter(f=>(!this.fsh()||f.showId==this.fsh())&&this.f(this.s.showName(f.showId)+f.date+(f.city||''))).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)));
 cal=computed(()=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+this.cm());const y=d.getFullYear(),mo=d.getMonth(),p=(n:number)=>String(n).padStart(2,'0'),cells:any[]=Array((d.getDay()+6)%7).fill(null);
  for(let i=1;i<=new Date(y,mo+1,0).getDate();i++){const ds=y+'-'+p(mo+1)+'-'+p(i);cells.push({d:i,ds,today:ds==this.today,fs:this.s.funcs().filter(f=>f.date==ds&&(!this.fsh()||f.showId==this.fsh()))});}
  return {title:d.toLocaleDateString('es-ES',{month:'long',year:'numeric'}),cells};});
 ticketsL=computed(()=>this.s.tickets().filter(t=>(this.ts()=='all'||t.status==this.ts())&&this.f(t.user+'CI-'+t.id+this.s.showName(this.s.func(t.funcId)?.showId!))).sort((a,b)=>b.id-a.id));
 cnt=(st:string)=>this.s.tickets().filter(t=>st=='all'||t.status==st).length;
 workersL=computed(()=>this.s.emps().filter(e=>(this.wf()=='all'||(this.wf()=='on')==(e.active!==false))&&this.f(e.name+e.role)));
 usersL=computed(()=>this.s.users().filter(u=>this.f(u.user+u.name+u.email)));
 msgsL=computed(()=>[...this.s.msgs()].filter(m=>this.f(m.name+m.subject+m.msg)).sort((a,b)=>b.date.localeCompare(a.date)));
 curMsg=computed(()=>this.s.msgs().find(m=>m.id==this.selMsg()));
 logL=computed(()=>[...this.s.activity()].reverse().filter(a=>this.f(a.m)));
 maxN=computed(()=>Math.max(1,...this.months().map(m=>m.n)));
 fstat(f:any){return f.cancelled?'Cancelada':f.date<this.today?'Finalizada':'Activa';}
 occF=(f:any)=>Math.round(f.taken.length/this.total*100);
 tcount=(u:string)=>this.s.tickets().filter(t=>t.user==u).length;
 cityStats=(n:string)=>[this.s.circos().filter(c=>c.city==n).length,this.s.funcs().filter(f=>(f.city||'Valencia')==n).length];
 // ---- formularios
 blank(k:string):any{switch(k){case 'show':return {name:'',slogan:'',audience:'Familiar',desc:'',emoji:'🎪',duration:90,active:true,featured:false,img:''};
  case 'func':return {showId:this.s.shows()[0]?.id,date:'',time:'19:00',price:18,city:this.s.cities()[0]?.name||'Valencia'};
  case 'emp':return {name:'',role:'',salary:1500,phone:'',email:'',start:this.today,active:true};
  case 'circo':return {name:'',city:this.s.cities()[0]?.name||'',capacity:this.total,active:true};
  case 'city':return {name:'',region:''};default:return {code:'',pct:10,active:true,uses:0};}}
 open(k:string,item?:any,extra?:any){this.ed=item?{...item}:{...this.blank(k),...extra};this.modal.set(k);}
 save(){const k=this.modal(),e=this.ed,up=(sig:any,x:any)=>sig.update((a:any[])=>x.id?a.map(y=>y.id==x.id?{...y,...x}:y):[...a,{...x,id:nid(a)}]),w=e.id?'editado':'añadido';
  if(k=='show'){if(!e.name?.trim())return this.flash('Escribe un nombre');e.duration=+e.duration;up(this.s.shows,e);this.s.log('Espectáculo '+w+': '+e.name);}
  else if(k=='func'){if(!e.date)return this.flash('Elige una fecha');e.showId=+e.showId;e.price=+e.price;if(!e.id)e.taken=[];up(this.s.funcs,e);this.s.log('Función '+(e.id?'editada':'creada')+': '+this.s.showName(e.showId)+' '+e.date);}
  else if(k=='emp'){if(!e.name?.trim())return this.flash('Escribe un nombre');e.salary=+e.salary;up(this.s.emps,e);this.s.log('Trabajador '+w+': '+e.name);}
  else if(k=='circo'){if(!e.name?.trim())return this.flash('Escribe un nombre');e.capacity=+e.capacity;up(this.s.circos,e);this.s.log('Circo '+w+': '+e.name);}
  else if(k=='city'){if(!e.name?.trim())return this.flash('Escribe un nombre');up(this.s.cities,e);this.s.log('Ciudad '+w+': '+e.name);}
  else if(k=='promo'){e.code=(e.code||'').trim().toUpperCase();if(!e.code)return this.flash('Escribe un código');e.pct=Math.min(100,+e.pct);up(this.s.promos,e);this.s.log('Promoción '+w+': '+e.code);}
  this.modal.set('');this.flash('Guardado ✔');}
 del(sig:any,id:number,what:string,extra?:()=>void){this.ask('¿Eliminar '+what+'? Esta acción no se puede deshacer.',()=>{sig.update((a:any[])=>a.filter(x=>x.id!=id));extra?.();this.s.log('Eliminado: '+what);this.flash('Eliminado');});}
 delShow(sh:any){this.del(this.s.shows,sh.id,'el espectáculo «'+sh.name+'» y sus funciones',()=>this.s.funcs.update(a=>a.filter(f=>f.showId!=sh.id)));}
 togShow(sh:any){this.s.shows.update(a=>a.map(x=>x.id==sh.id?{...x,active:x.active===false}:x));this.flash(sh.active===false?'Espectáculo activado':'Espectáculo oculto en la web');}
 star(sh:any){this.s.shows.update(a=>a.map(x=>x.id==sh.id?{...x,featured:!x.featured}:x));}
 dup(f:any){const d=new Date(f.date+'T12:00');d.setDate(d.getDate()+7);this.s.funcs.update(a=>[...a,{...f,id:nid(a),date:d.toISOString().slice(0,10),taken:[],cancelled:false}]);this.flash('Función duplicada (+7 días)');}
 togF(f:any){this.s.funcs.update(a=>a.map(x=>x.id==f.id?{...x,cancelled:!x.cancelled}:x));this.s.log((f.cancelled?'Función reactivada: ':'Función cancelada: ')+this.s.showName(f.showId)+' '+f.date);}
 setT(id:number,st:string){this.s.tickets.update(a=>a.map(t=>t.id==id?{...t,status:st}:t));this.s.log('Entrada CI-'+id+' '+st);}
 free(t:any){this.s.funcs.update(a=>a.map(f=>f.id==t.funcId?{...f,taken:f.taken.filter(x=>!t.seats.includes(x))}:f));}
 reject(t:any){this.ask('¿Quitar la entrada CI-'+t.id+'? Se liberarán sus butacas.',()=>{this.free(t);this.setT(t.id,'cancelada');this.flash('Entrada cancelada');});}
 delT(t:any){this.ask('¿Borrar la entrada CI-'+t.id+'?',()=>{if(t.status!='cancelada')this.free(t);this.s.tickets.update(a=>a.filter(x=>x.id!=t.id));this.detail.set(null);this.flash('Entrada borrada');});}
 acceptAll(){this.s.tickets.update(a=>a.map(t=>t.status=='pendiente'?{...t,status:'aceptada'}:t));this.s.log('Todas las entradas pendientes aceptadas');this.flash('Entradas aceptadas ✔');}
 togU(u:any){this.s.users.update(a=>a.map(x=>x.user==u.user?{...x,admin:!x.admin}:x));this.flash('Rol actualizado');}
 resetU(u:any){this.s.users.update(a=>a.map(x=>x.user==u.user?{...x,pass:'1234'}:x));this.flash('Contraseña restablecida a 1234');}
 delU(u:any){this.ask('¿Eliminar al usuario «'+u.user+'»?',()=>{this.s.users.update(a=>a.filter(x=>x.user!=u.user));this.flash('Usuario eliminado');});}
 openMsg(m:any){this.selMsg.set(m.id);this.s.msgs.update(a=>a.map(x=>x.id==m.id?{...x,read:true}:x));}
 unreadMsg(m:any){this.s.msgs.update(a=>a.map(x=>x.id==m.id?{...x,read:false}:x));this.selMsg.set(0);}
 delM(m:any){this.s.msgs.update(a=>a.filter(x=>x.id!=m.id));this.selMsg.set(0);this.flash('Mensaje eliminado');}
 togP(p:any){this.s.promos.update(a=>a.map(x=>x.id==p.id?{...x,active:!x.active}:x));}
 togCirco(c:any){this.s.circos.update(a=>a.map(x=>x.id==c.id?{...x,active:!x.active}:x));}
 togEmp(e:any){this.s.emps.update(a=>a.map(x=>x.id==e.id?{...x,active:x.active===false}:x));}
 vaciar(){this.ask('¿Vaciar el registro de actividad?',()=>this.s.activity.set([]));}
 resetAll(){this.ask('¿Restablecer todos los datos de demostración? Se perderá todo lo actual.',()=>this.s.reset());}
 galPick(ev:Event,n:number){this.pick(ev,u=>this.setGal(n,u));}
 setImg(ev:Event){this.pick(ev,u=>this.ed.img=u);}
 slide(d:number){const n=this.s.shows().length;if(n)this.sl.set((this.sl()+d+n)%n);}
 setCfg(k:string,e:Event){this.s.config.update(c=>({...c,[k]:(e.target as HTMLInputElement).value}));}
 setSet(k:string,e:Event){this.s.settings.update(c=>({...c,[k]:+(e.target as HTMLInputElement).value||0}));}
 cfgKeys=[['name','Nombre del circo'],['phone','Teléfono / WhatsApp'],['email','Email de contacto'],['address','Dirección']];
 // ---- utilidades
 pick(ev:Event,cb:(u:string)=>void){const f=(ev.target as HTMLInputElement).files?.[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d')!.drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82));};im.src=rd.result as string;};rd.readAsDataURL(f);}
 setGal(n:number,u:string){this.s.galImgs.update(o=>({...o,[n]:u}));this.flash('Foto actualizada');}
 resetGal(n:number){this.s.galImgs.update(o=>{const c={...o};delete c[n];return c;});}
 dl(n:string,txt:string,mime:string){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+txt],{type:mime}));a.download=n;a.click();}
 csv(rows:any[][],name:string){this.dl(name,rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(';')).join('\n'),'text/csv');}
 csvT(){this.csv([['ID','Cliente','Espectáculo','Fecha función','Butacas','Total','Compra','Estado'],...this.ticketsL().map(t=>['CI-'+t.id,t.user,this.s.showName(this.s.func(t.funcId)?.showId!),this.s.func(t.funcId)?.date,t.seats.join(' '),t.total.toFixed(2),(t.date||'').slice(0,10),t.status])],'entradas.csv');}
 csvR(){this.csv([['Espectáculo','Funciones','Entradas','Ingresos'],...this.perShow().map(x=>[x.sh.name,x.fn,x.n,x.rev.toFixed(2)])],'informe-espectaculos.csv');}
 backup(){this.dl('circo-imperial-backup.json',JSON.stringify(this.s.dump()),'application/json');}
 restore(ev:Event){const f=(ev.target as HTMLInputElement).files?.[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{this.s.load(JSON.parse(rd.result as string));this.flash('Copia restaurada ✔');}catch{this.flash('Archivo no válido');}};rd.readAsText(f);}
 usage=()=>Math.round((localStorage.getItem('circo-imperial-v4')||'').length/1024);
 fmt(d:string,o:any={day:'numeric',month:'short'}){return d?new Date(d.length>10?d:d+'T12:00').toLocaleDateString('es-ES',o):'—';}
 qr(seed:string){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;const o:number[][]=[];for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;h=(h*1103515245+12345)>>>0;if((h>>16)&1)o.push([x,y]);}return o;}
 initials=(n:string)=>n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
}
