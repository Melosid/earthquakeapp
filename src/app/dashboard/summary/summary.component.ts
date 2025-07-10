import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { getResultsSummary } from '../reducers/search.reducer';
import { EarthquakeFeature } from '../../quake-catalog.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss'
})
export class SummaryComponent implements OnInit, OnDestroy {
  public strongest: EarthquakeFeature[] = [];
  public averageMagnitude: string = '0';
  public frequency: string = '0';

  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.subcriptions.add(this.store.select(getResultsSummary).subscribe(({ strongest, averageMagnitude, frequency }) => {
      console.log('strongest: ', strongest);
      console.log('averageMagnitude: ', averageMagnitude);
      console.log('frequency: ', frequency);
      this.strongest = strongest;
      this.averageMagnitude = averageMagnitude.toFixed(2);
      this.frequency = frequency.toFixed(2);
    }))
  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }
}
