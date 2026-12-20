import { Routes } from '@angular/router';
import { Account } from './pages';
import { Auth } from './auth';
import { Lang } from './lang';
import { Buy } from './buy';
import { Landing } from './landing';
import { Admin } from './admin';
export const routes:Routes=[{path:'',component:Landing},{path:'entradas',component:Buy},{path:'entradas/:id',component:Buy},{path:'acceso',component:Auth},{path:'mis-entradas',component:Account},{path:'admin',component:Admin},{path:'idioma',component:Lang},{path:'**',redirectTo:''}];
