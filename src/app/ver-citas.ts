import { Component, OnInit } from '@angular/core'

@Component
({
  selector: 'app-ver-citas',
  templateUrl: './ver-citas.html',
  styleUrl: './app.css',
})

export class VerCitas {
  citas: string[] = [];
  MilocalStorage = localStorage;
  mensajeResultado = '';
  
  ngOnInit()
  {
    this.cargarCitas();
  }
  
  cargarCitas()
  {
    let datos = localStorage.getItem('citas');
    
    if (datos != null)
    {
      this.citas = JSON.parse(datos);
      
    } else
    {
      this.citas = [];
    }
    
  }
  
  Eliminar(cita: string)
  {
    if (cita != null)
    {
      this.citas = this.citas.filter(c => c != cita);
      
      localStorage.setItem('citas', JSON.stringify(this.citas));
      
    }
  }
}
