import { Component } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { OnInit, ViewChild, inject } from '@angular/core';
import { PistaService } from '../pista-service';
import { RouterLink } from '@angular/router';

interface Perro {
  nombre: string;
  raza: string;
  edad: number;
}

@Component({
  selector: 'app-formulario',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    
    
  ],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {

  @ViewChild(FormGroupDirective) formDirective!: FormGroupDirective;
  
 
  private pistaService = inject(PistaService);
  perros: Perro[] = [];

  ngOnInit() {
    
    this.perros = this.pistaService.getPerros();
  }

  Perros: Perro[] = [];

  formulario = new FormGroup({
    nombre: new FormControl('', Validators.required),
    raza: new FormControl(''),
    edad: new FormControl<number | null>(null, [Validators.min(0)]),
  });

  get nombreControl() {
    return this.formulario.get('nombre')!;
  }

  get edadControl() {
    return this.formulario.get('edad')!;
  }

  registrar() {
    if (this.formulario.valid) {
      this.perros.push({
        nombre: this.formulario.value.nombre!,
        raza: this.formulario.value.raza!,
        edad: this.formulario.value.edad!,
      });
      this.formulario.reset();
    } else {
      this.formulario.markAllAsTouched();
    }
  }
}