import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadSummaryResults, loadTable } from '../actions/search.actions';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.store.dispatch(loadSummaryResults({ criteria: {} }));
    this.store.dispatch(loadTable({ criteria: {} }));
  }

}
