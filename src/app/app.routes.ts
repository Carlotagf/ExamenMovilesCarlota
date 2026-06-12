import { Routes } from '@angular/router';
import { Formulario } from './formulario/formulario';
import { ListadoPerrosComponent } from './listado-perros-component/listado-perros-component';
import { Inicio } from './inicio/inicio';

export const routes: Routes = [
      { path: '', component: Inicio },
      { path: 'formulario', component: Formulario },
     { path: 'listado', component: ListadoPerrosComponent },
];
