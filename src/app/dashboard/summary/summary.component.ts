import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { getResults } from '../reducers/search.reducer';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss'
})
export class SummaryComponent implements OnInit, OnDestroy {
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.subcriptions.add(this.store.select(getResults).subscribe((results) => {
      console.log('results: ', results);
    }))
  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }
}
