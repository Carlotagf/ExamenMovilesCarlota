import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoPerrosComponent } from './listado-perros-component';

describe('ListadoPerrosComponent', () => {
  let component: ListadoPerrosComponent;
  let fixture: ComponentFixture<ListadoPerrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoPerrosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoPerrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
