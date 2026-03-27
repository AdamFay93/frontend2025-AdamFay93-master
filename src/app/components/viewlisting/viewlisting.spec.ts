import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Viewlisting } from './viewlisting';

describe('Viewlisting', () => {
  let component: Viewlisting;
  let fixture: ComponentFixture<Viewlisting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Viewlisting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Viewlisting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
