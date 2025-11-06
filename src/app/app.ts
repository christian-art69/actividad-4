import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuegosnumerosComponent } from './juegosnumeros/juegosnumeros';

@Component({
  selector: 'app-root',
  template: '<app-juegosnumeros></app-juegosnumeros>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [JuegosnumerosComponent]
})
export class AppComponent {}
