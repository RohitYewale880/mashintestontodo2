import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SturndetFormComponent } from './sturndet-form.component';

describe('SturndetFormComponent', () => {
  let component: SturndetFormComponent;
  let fixture: ComponentFixture<SturndetFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SturndetFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SturndetFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
