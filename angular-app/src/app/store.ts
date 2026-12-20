import { Injectable, signal, computed, effect } from '@angular/core';
export interface Show{id:number;name:string;slogan:string;audience:string;desc:string;emoji:string;img?:string;duration?:number;active?:boolean;featured?:boolean}
export interface Func{id:number;showId:number;date:string;time:string;price:number;taken:string[];city?:string;cancelled?:boolean}
export interface Emp{id:number;name:string;role:string;salary:number;phone?:string;email?:string;start?:string;active?:boolean}
export interface Ticket{id:number;user:string;funcId:number;seats:string[];total:number;status:string;date?:string}
export interface User{user:string;pass:string;name:string;email:string;admin?:boolean;created?:string}
export interface Circo{id:number;name:string;city:string;active:boolean;capacity?:number}
export interface City{id:number;name:string;region?:string}
export interface Msg{id:number;name:string;email:string;subject:string;msg:string;date:string;read:boolean}
export interface Promo{id:number;code:string;pct:number;active:boolean;uses:number}
export const pricing={prem:10,pref:5,fee:1.2};
export const seatPrice=(base:number,row:number)=>base+(row<2?pricing.prem:row<4?pricing.pref:0);
export const zoneName=(row:number)=>row<2?'Premium':row<4?'Preferente':'General';
export const nid=(a:{id:number}[])=>a.reduce((m,x)=>Math.max(m,x.id),0)+1;
export function buildSeats(){const out:{id:string;x:number;y:number;row:number}[]=[];
 for(const [n,a0,a1] of [['A',120,165],['B',64,116],['C',15,60]] as any[]) for(let r=0;r<6;r++){
  const R=100+r*27,c=Math.floor((a1-a0)*Math.PI/180*R/17);
  for(let i=0;i<c;i++){const a=(a0+(a1-a0)*(i+.5)/c)*Math.PI/180;
   out.push({id:`${n}${r+1}-${i+1}`,x:260+R*Math.cos(a),y:44+R*Math.sin(a),row:r});}}
 return out;}
const KEY='circo-imperial-v4';
@Injectable({providedIn:'root'})
export class Store{
 shows=signal<Show[]>([]);funcs=signal<Func[]>([]);emps=signal<Emp[]>([]);tickets=signal<Ticket[]>([]);users=signal<User[]>([]);me=signal<User|null>(null);
 circos=signal<Circo[]>([]);cities=signal<City[]>([]);activity=signal<{t:string;m:string}[]>([]);msgs=signal<Msg[]>([]);promos=signal<Promo[]>([]);galImgs=signal<Record<number,string>>({});
 config=signal({name:'Circo Imperial',phone:'+34 960 123 456',email:'info@circoimperial.es',address:'Av. de la Magia, 1 - Valencia'});
 settings=signal({prem:10,pref:5,fee:1.2});noSave=false;pr=()=>this.settings();
 liveShows=computed(()=>this.shows().filter(x=>x.active!==false));
 live=computed(()=>this.funcs().filter(f=>!f.cancelled&&this.shows().find(s=>s.id==f.showId)?.active!==false));
 constructor(){
  const raw=localStorage.getItem(KEY);
  if(raw){try{this.load(JSON.parse(raw));}catch{this.seed();}}else this.seed();
  effect(()=>{const d=this.dump();Object.assign(pricing,this.settings());if(!this.noSave)localStorage.setItem(KEY,JSON.stringify(d));});
 }
 dump(){return {shows:this.shows(),funcs:this.funcs(),emps:this.emps(),tickets:this.tickets(),users:this.users(),me:this.me(),circos:this.circos(),cities:this.cities(),activity:this.activity(),config:this.config(),msgs:this.msgs(),promos:this.promos(),galImgs:this.galImgs(),settings:this.settings()};}
 load(d:any){this.shows.set(d.shows??[]);this.funcs.set(d.funcs??[]);this.emps.set(d.emps??[]);this.tickets.set(d.tickets??[]);this.users.set(d.users??[]);this.me.set(d.me??null);this.circos.set(d.circos??[]);this.cities.set(d.cities??[]);this.activity.set(d.activity??[]);this.msgs.set(d.msgs??[]);this.promos.set(d.promos??[]);this.galImgs.set(d.galImgs??{});if(d.config)this.config.set(d.config);if(d.settings)this.settings.set(d.settings);}
 reset(){this.noSave=true;localStorage.removeItem(KEY);location.href='/';}
 log(m:string){this.activity.update(a=>[...a,{t:new Date().toLocaleString('es-ES'),m}].slice(-200));}
 poster=(id:number)=>this.shows().find(x=>x.id==id)?.img||'assets/img/show-'+id+'.jpg';
 thumb=(id:number)=>this.shows().find(x=>x.id==id)?.img||'assets/img/thumb-'+id+'.jpg';
 gal=(n:number)=>this.galImgs()[n]||'assets/img/gal-'+n+'.jpg';
 showName=(id:number)=>this.shows().find(s=>s.id==id)?.name??'—';
 func=(id:number)=>this.funcs().find(f=>f.id==id);
 seed(){
  this.shows.set([
   {id:1,emoji:'🌟',duration:100,featured:true,name:'El Reino de los Sueños',slogan:'Donde los sueños cobran vida',audience:'Infantil · 2-12 años',desc:'Con Lumi, Tobías, Nébula, Don Bombín y Pompón: desfile, telas aéreas, magia, malabares luminosos y gran final de estrellas y confeti.'},
   {id:2,emoji:'🎭',duration:110,featured:true,name:'IMPERIUM: El lado oscuro del espectáculo',slogan:'No todo lo que brilla es magia',audience:'Adultos · 20+',desc:'Circo contemporáneo, teatro, danza y música. Acrobacias aéreas, contorsionismo, fuego con seguridad profesional y luces sincronizadas.'},
   {id:3,emoji:'⛸️',duration:95,name:'Imperial sobre Hielo',slogan:'Fantasía sobre hielo',audience:'Familiar',desc:'Patinaje artístico, acrobacias y fantasía sobre una pista de hielo.'},
   {id:4,emoji:'⚙️',duration:90,name:'La Fábrica del Tiempo',slogan:'Inventos imposibles',audience:'Familiar',desc:'Un mundo steampunk con inventores, máquinas fantásticas y acróbatas.'},
   {id:5,emoji:'🕯️',duration:105,name:'Circo de las Sombras',slogan:'Misterio y gótico',audience:'Adultos · 20+',desc:'Ilusionismo, misterio y acrobacias con estética gótica.'},
   {id:6,emoji:'👑',duration:120,name:'La Gran Gala Imperial',slogan:'Todos los artistas, una noche',audience:'Todos los públicos',desc:'Los mejores artistas de todos los espectáculos en una única función.'}]);
  const seats=buildSeats(),fs:Func[]=[];let id=1;
  for(let d=1;d<=45;d++)for(let s=1;s<=6;s++)if((d+s)%4==0){
   const dt=new Date();dt.setDate(dt.getDate()+d);
   fs.push({id:id++,showId:s,city:'Valencia',date:dt.toISOString().slice(0,10),time:d%2?'19:00':'17:00',price:s==1?15:s%2?18:22,taken:seats.filter((_,i)=>(i*7+d*s)%6==0).map(x=>x.id)});}
  this.funcs.set(fs);
  const names=['Laura','Carlos','Marta','Pablo','Ana'],used=new Set<string>(),ts:Ticket[]=[];
  for(let k=0;k<40;k++){const f=fs[(k*5)%fs.length],free=f.taken.filter(x=>!used.has(x));if(free.length<2)continue;
   const n=1+k%4,sel=free.slice(0,n);sel.forEach(x=>used.add(x));const d=new Date();d.setDate(d.getDate()-((k*5)%170));
   ts.push({id:ts.length+1,user:names[k%5].toLowerCase(),funcId:f.id,seats:sel,total:+(sel.reduce((a,x)=>a+seatPrice(f.price,seats.find(y=>y.id==x)!.row),0)+n*pricing.fee).toFixed(2),status:k%5==2?'pendiente':'aceptada',date:d.toISOString()});}
  this.tickets.set(ts);
  this.emps.set([{id:1,name:'Marco Ferrer',role:'Maestro de ceremonias',salary:2200,phone:'600 111 222',email:'marco@circoimperial.es',start:'2019-03-01',active:true},{id:2,name:'Elena Ruiz',role:'Acróbata aérea',salary:2400,phone:'600 333 444',email:'elena@circoimperial.es',start:'2020-06-15',active:true},{id:3,name:'Pablo Sanz',role:'Técnico de luces',salary:1800,phone:'600 555 666',email:'pablo@circoimperial.es',start:'2021-01-10',active:true},{id:4,name:'Laura Martínez',role:'Taquilla',salary:1500,phone:'600 777 888',email:'laura@circoimperial.es',start:'2024-09-01',active:true}]);
  this.circos.set([{id:1,name:'Imperial Valencia',city:'Valencia',active:true,capacity:seats.length},{id:2,name:'Imperial Barcelona',city:'Barcelona',active:true,capacity:seats.length},{id:3,name:'Imperial Madrid',city:'Madrid',active:true,capacity:seats.length},{id:4,name:'Imperial Sevilla',city:'Sevilla',active:false,capacity:seats.length}]);
  this.cities.set([['Valencia','Comunidad Valenciana'],['Barcelona','Cataluña'],['Madrid','Madrid'],['Sevilla','Andalucía'],['Zaragoza','Aragón']].map((n,i)=>({id:i+1,name:n[0],region:n[1]})));
  this.promos.set([{id:1,code:'IMPERIAL10',pct:10,active:true,uses:0},{id:2,code:'FAMILIA15',pct:15,active:false,uses:0}]);
  this.msgs.set([{id:1,name:'María López',email:'maria@correo.es',subject:'Grupos y colegios',msg:'Hola, somos un colegio de 60 niños y querríamos información sobre precios de grupo para El Reino de los Sueños.',date:new Date().toISOString(),read:false},{id:2,name:'Javier Torres',email:'javier@correo.es',subject:'Entradas',msg:'¿Se puede cambiar la fecha de una entrada ya comprada?',date:new Date(Date.now()-864e5*2).toISOString(),read:true}]);
  this.activity.set([{t:new Date().toLocaleString('es-ES'),m:'Circo Imperial inicializado'}]);
  this.users.set([{user:'circo',pass:'espectaculo',name:'Administrador',email:'admin@circoimperial.com',admin:true,created:new Date().toISOString()},...names.map(n=>({user:n.toLowerCase(),pass:'1234',name:n+' García',email:n.toLowerCase()+'@correo.es',created:new Date(Date.now()-864e5*90).toISOString()}))]);
 }
}
