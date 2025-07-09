import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadResults } from '../actions/search.actions';
import { getResults } from '../reducers/search.reducer';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit, OnDestroy {
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.store.dispatch(loadResults({} as any))
    this.subcriptions.add(this.store.select(getResults).subscribe((results) => {
      console.log('results: ', results);
    }))
  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }

}
