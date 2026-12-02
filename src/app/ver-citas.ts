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
  
  Eliminar(cita: any)
  {
    if (cita != null)
    {
      this.citas = this.citas.filter(c => c != cita);
      
      localStorage.setItem('citas_orden', JSON.stringify(this.citas));
      
    }
  }
}
