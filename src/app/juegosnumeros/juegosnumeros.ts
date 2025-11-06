import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Dificultad = 'facil' | 'medio' | 'dificil';

@Component({
  selector: 'app-juegosnumeros',
  templateUrl: './juegosnumeros.html',
  styleUrls: ['./juegosnumeros.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class JuegosnumerosComponent {
  dificultad = signal<Dificultad>('facil');

  rango = computed(() => {
    switch (this.dificultad()) {
      case 'facil':
        return { min: 1, max: 10 };
      case 'medio':
        return { min: 1, max: 50 };
      case 'dificil':
        return { min: 1, max: 100 };
    }
  });

  numeroSecreto = signal(this.generarNumeroSecreto());
  numeroActual = signal(0);
  mensaje = signal('🎲 Selecciona una dificultad para empezar');
  intentos = signal(0);
  haGanado = signal(false);
  historial = signal<number[]>([]);

  estadoJuego = computed(() => {
    if (this.haGanado()) return '🎉 ¡GANASTE!';
    if (this.intentos() === 0) return '🎮 ¡Listo para jugar!';
    return `🎯 Intento ${this.intentos()}`;
  });

  generarNumeroSecreto() {
    const { min, max } = this.rango();
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  adivinarNumero(guessInput: HTMLInputElement) {
    const numero = guessInput.valueAsNumber;
    if (isNaN(numero)) {
      guessInput.value = '';
      return;
    }

    this.numeroActual.set(numero);
    this.intentos.update(i => i + 1);
    this.historial.update(h => [...h, numero]);

    if (numero === this.numeroSecreto()) {
      this.mensaje.set(`🎉 ¡INCREÍBLE! ¡Adivinaste el número ${this.numeroSecreto()}! 🎉`);
      this.haGanado.set(true);
    } else {
      if (numero > this.numeroSecreto()) {
        this.mensaje.set('📈 ¡Muy alto! El número secreto es menor');
      } else {
        this.mensaje.set('📉 ¡Muy bajo! El número secreto es mayor');
      }
      guessInput.value = '';
    }
  }

  reiniciarJuego() {
    this.numeroSecreto.set(this.generarNumeroSecreto());
    this.numeroActual.set(0);
    this.mensaje.set('🎲 ¡Adivina el número!');
    this.intentos.set(0);
    this.haGanado.set(false);
    this.historial.set([]);
  }

  cambiarDificultad(dificultad: Dificultad) {
    this.dificultad.set(dificultad);
    this.reiniciarJuego();
  }

  constructor() {
    this.reiniciarJuego();
  }
}
