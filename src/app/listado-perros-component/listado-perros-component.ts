import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { OnInit, inject } from '@angular/core';
import { PistaService, Perro } from '../pista-service';

@Component({
  selector: 'app-listado-perros-component',
  imports: [CommonModule, MatCardModule],
  templateUrl: './listado-perros-component.html',
  styleUrl: './listado-perros-component.css',
})
export class ListadoPerrosComponent implements OnInit {
 private pistaService = inject(PistaService);
  perros: Perro[] = [];

  ngOnInit() {
    
    this.perros = this.pistaService.getPerros();
  }

 

  liberarPista(Perros: Perro  ) {
  this.pistaService.liberarPista(this.pistaService.getPerros().find(perro => perro.nombre === Perros.nombre)!); 

}
}

