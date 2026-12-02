import { Component } from '@angular/core'

@Component
({
  selector: 'app-crear-cita',
  templateUrl: './crear-cita.html',
  styleUrl: './app.css',
})

export class CrearCita {
  cita_completa = '';
  last_i: any = 0;
  citas_orden: any = JSON.parse(localStorage.getItem('citas_orden') ?? '[]');
  Anadir(titulo: string, fecha: string)
  {
    //let datosGuardados: any = JSON.parse(localStorage.getItem('citas') ?? '[]');
    let objetoFecha = new Date(fecha);
    let fechaLegible = new Intl.DateTimeFormat("es-ES", { dateStyle: 'full' }).format(objetoFecha);
    this.cita_completa = titulo + ': ' + fechaLegible.toString();
    //datosGuardados.push(this.cita_completa);
    //localStorage.setItem('citas', JSON.stringify(datosGuardados));
    if (this.citas_orden == 0)
    {
      console.log("INICIO");
      this.citas_orden.push({id: objetoFecha.getTime(), cita: this.cita_completa}); // anteriormente => cita: datosGuardados[0]
      //let last_i_localstorage: any = localStorage.getItem('last_i') || 0;
      //last_i_localstorage = this.last_i;
      //localStorage.setItem('last_i', last_i_localstorage);
      localStorage.setItem('citas_orden', JSON.stringify(this.citas_orden));

    } else
    {
      //this.last_i = localStorage.getItem('last_i') || 0;
      //this.last_i++;
      this.citas_orden.push({id: objetoFecha.getTime(), cita: this.cita_completa}); // anteriormente => datosGuardados[this.last_i]
      //localStorage.setItem('last_i', this.last_i);
      localStorage.setItem('citas_orden', JSON.stringify(this.citas_orden));
    }

    //console.log('last_i: '+ this.last_i);
    console.log('array de orden: ');
    console.log(this.citas_orden);

    for (var i = 1; i < this.citas_orden.length; i++)
    {
      let forward = this.citas_orden[i];
      let j = i-1;

      while (j >= 0 && forward.id < this.citas_orden[j].id)
      {
        this.citas_orden[j+1] = this.citas_orden[j];
        j--;
      }

      this.citas_orden[j+1] = forward;
    }

    localStorage.setItem('citas_orden', JSON.stringify(this.citas_orden));
  }
}