import { Component, OnInit } from '@angular/core'

@Component
({
  selector: 'app-ver-citas',
  templateUrl: './ver-citas.html',
  styleUrl: './app.css',
})

export class VerCitas {
  citas: any[] = [];
  MilocalStorage = localStorage;
  mensajeResultado = '';
  
  ngOnInit()
  {
    this.cargarCitas();
  }
  
  cargarCitas()
  {
    let datos = JSON.parse(localStorage.getItem('citas_orden') ?? '[]');

    if (datos != null)
    {
      this.citas = datos;
      
    } else
    {
      this.citas = [];
    }
    
  }
  
  Eliminar(cita: string)
  {
    if (cita != null)
    {
      //let datos2: any[] = JSON.parse(localStorage.getItem('citas') ?? '[]');
      this.citas = this.citas.filter(c => c.cita != cita);
      //atos2 = datos2.filter(a => a != cita);
      localStorage.setItem('citas_orden', JSON.stringify(this.citas));
      //localStorage.setItem('citas', JSON.stringify(datos2));  
    }
  }
}
