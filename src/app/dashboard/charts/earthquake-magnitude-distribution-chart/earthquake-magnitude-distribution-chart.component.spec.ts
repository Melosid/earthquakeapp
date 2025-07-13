import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EarthquakeMagnitudeDistributionChartComponent } from './earthquake-magnitude-distribution-chart.component';

describe('EarthquakeMagnitudeDistributionChartComponent', () => {
  let component: EarthquakeMagnitudeDistributionChartComponent;
  let fixture: ComponentFixture<EarthquakeMagnitudeDistributionChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EarthquakeMagnitudeDistributionChartComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(EarthquakeMagnitudeDistributionChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
