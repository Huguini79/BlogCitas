import { Component } from '@angular/core'

@Component
({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './app.css',
})

export class Home 
{
  borrar_citas()
  {
    let promptd = confirm("¿SEGURO DE ELIMINAR TODOS TUS RECORDATORIOS?");

    if (promptd)
    {
      localStorage.clear();
    }
  }
}
