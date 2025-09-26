import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component'; // Importa el componente Inicio
import { ContactoComponent } from './contacto/contacto.component'; // Importa el componente Contacto

export const routes: Routes = [
  // 1. Ruta Raíz: Cuando la URL es solo '/'
  { path: '', component: InicioComponent }, // La ruta raíz (/) abre el componente Inicio.

  // 2. Ruta Contacto: Cuando la URL es '/contacto'
  { path: 'contacto', component: ContactoComponent },

  // (Opcional) Ruta comodín para cualquier URL no definida
  { path: '**', redirectTo: '' }
];