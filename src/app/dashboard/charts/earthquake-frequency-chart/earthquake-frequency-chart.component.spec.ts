import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EarthquakeFrequencyChartComponent } from './earthquake-frequency-chart.component';

describe('EarthquakeFrequencyChartComponent', () => {
  let component: EarthquakeFrequencyChartComponent;
  let fixture: ComponentFixture<EarthquakeFrequencyChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EarthquakeFrequencyChartComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(EarthquakeFrequencyChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
