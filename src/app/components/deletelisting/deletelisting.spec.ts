import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deletelisting } from './deletelisting';

describe('Deletelisting', () => {
  let component: Deletelisting;
  let fixture: ComponentFixture<Deletelisting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deletelisting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Deletelisting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
