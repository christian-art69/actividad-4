import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Juegosnumeros } from './juegosnumeros';

describe('Juegosnumeros', () => {
  let component: Juegosnumeros;
  let fixture: ComponentFixture<Juegosnumeros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Juegosnumeros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Juegosnumeros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
