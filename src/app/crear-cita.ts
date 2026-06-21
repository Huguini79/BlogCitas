import { Component } from '@angular/core'

@Component
({
  selector: 'app-crear-cita',
  templateUrl: './crear-cita.html',
  styleUrl: './app.css',
})

export class CrearCita {
  cita_completa = '';
  Anadir(titulo: string, fecha: string)
  {
    let datosGuardados = JSON.parse(localStorage.getItem('citas') ?? '[]');
    const objetoFecha = new Date(fecha);
    let fechaLegible = new Intl.DateTimeFormat("es-ES", { dateStyle: 'full' }).format(objetoFecha);
    this.cita_completa = titulo + ': ' + fechaLegible.toString();
    datosGuardados.push(this.cita_completa);
    localStorage.setItem('citas', JSON.stringify(datosGuardados));
  }
}
