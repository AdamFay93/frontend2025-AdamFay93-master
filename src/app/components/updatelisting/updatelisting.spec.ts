import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Updatelisting } from './updatelisting';

describe('Updatelisting', () => {
  let component: Updatelisting;
  let fixture: ComponentFixture<Updatelisting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Updatelisting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Updatelisting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
