import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasHtml } from './preguntas-html';

describe('PreguntasHtml', () => {
  let component: PreguntasHtml;
  let fixture: ComponentFixture<PreguntasHtml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreguntasHtml]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasHtml);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /*it('should create', () => {
    expect(component).toBeTruthy();
  });*/

  it('Debe crear el componente', () => {
    expect(component).toBeTruthy();
  });
/*
  // Caso 1
  it('Debe existir el título h1', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('#title');
    expect(title).not.toBeNull();
  });

  // Caso 2
  it('El título debe decir "Sección de Preguntas"', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('#title') as HTMLElement;
    expect(title.textContent).toContain('Sección de Preguntas');
  });

  // Caso 3
  it('Debe existir un input de tipo email', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const email = compiled.querySelector('#correo') as HTMLInputElement;
    expect(email).not.toBeNull();
    expect(email.type).toBe('email');
  });

  // Caso 4
  it('Debe existir un input de tipo password', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const pass = compiled.querySelector('#clave') as HTMLInputElement;
    expect(pass).not.toBeNull();
    expect(pass.type).toBe('password');
  });*/

  // Caso 5
  fit('Debe existir el botón Enviar con texto "Enviar"', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const btn = compiled.querySelector('#btnEnviar') as HTMLButtonElement;
    expect(btn).not.toBeNull();
    expect(btn.textContent).toContain('Enviar');
  });




});
