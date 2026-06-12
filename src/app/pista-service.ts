import { Injectable } from '@angular/core';

export interface Perro {
  nombre: string;
  raza: string;
  edad: number;
}

@Injectable({
  providedIn: 'root'
})
export class PistaService {
  private perros: Perro[] = [];

  getPerros(): Perro[] {
    return this.perros;
  }

  agregarPerro(perro: Perro): void {
    this.perros.push(perro);
  }

  liberarPista(perro: Perro): void {
    this.perros.push(perro);
  }

}
