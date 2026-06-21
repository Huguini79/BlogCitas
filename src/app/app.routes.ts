import { Routes } from '@angular/router'
import { Home } from './home'
import { CrearCita } from './crear-cita'
import { VerCitas } from './ver-citas'
import { Citas } from './citas'

export const routes: Routes = [
                               {
                                 path: 'inicio',
                                 component: Home,
                                 title: 'Inicio - BlogCitas'
                               },
                               {
                                 path: 'crear-cita',
                                 component: CrearCita,
                                 title: 'Crear Cita - BlogCitas'
                               },
                               {
                                 path: 'ver-citas',
                                 component: VerCitas,
                                 title: 'Ver Citas - BlogCitas'
                               },
                               {
                                 path: 'citas',
                                 component: Citas,
                                 title: 'Citas - BlogCitas'
                               },
                               ];
