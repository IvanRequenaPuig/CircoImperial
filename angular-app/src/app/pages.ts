import { Component, inject, input, signal, computed } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store, buildSeats } from './store';

@Component({standalone:true,template:`
<div class="container py-4"><h2>🎟️ Mis entradas</h2>
@for(t of mine();track t.id){<div class="card-c mb-3 d-flex justify-content-between flex-wrap">
 <div><h4>{{s.showName(s.func(t.funcId)?.showId!)}}</h4>{{s.func(t.funcId)?.date}} · {{s.func(t.funcId)?.time}}<br>Butacas: {{t.seats.join(', ')}}<br>Total: {{t.total.toFixed(2)}} €</div>
 <div class="text-end"><span class="badge fs-6" [class.bg-warning]="t.status=='pendiente'" [class.bg-success]="t.status=='aceptada'" [class.bg-danger]="t.status=='cancelada'">{{t.status}}</span><br><code>CI-{{t.id}}-{{t.funcId}}</code></div></div>}
@empty{<p>Aún no tienes entradas.</p>}</div>`})
export class Account{s=inject(Store);mine=()=>this.s.tickets().filter(t=>t.user==this.s.me()?.user);}
