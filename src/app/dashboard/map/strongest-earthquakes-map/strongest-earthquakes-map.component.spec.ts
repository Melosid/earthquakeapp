import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrongestEarthquakesMapComponent } from './strongest-earthquakes-map.component';

describe('StrongestEarthquakesMapComponent', () => {
  let component: StrongestEarthquakesMapComponent;
  let fixture: ComponentFixture<StrongestEarthquakesMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StrongestEarthquakesMapComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(StrongestEarthquakesMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
