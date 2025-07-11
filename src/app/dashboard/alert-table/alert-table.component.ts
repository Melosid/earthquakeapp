import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { getResults } from '../reducers/search.reducer';
import { EarthquakeFeatureCollection } from '../../quake-catalog.service';
import { AlertTableRow } from '../actions/search.actions';
import { Sort } from '@angular/material/sort';

@Component({
  selector: 'app-alert-table',
  templateUrl: './alert-table.component.html',
  styleUrl: './alert-table.component.scss'
})
export class AlertTableComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['name', 'alert', 'date', 'magnitude', 'place'];
  public dataSource: AlertTableRow[] = [];
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.subcriptions.add(this.store.select(getResults).subscribe((data) => {
      if (data) {
        console.log('data table: ', data);
        this.dataSource = this.toTableData(data)
      }
    }))
  }

  toTableData(collection: EarthquakeFeatureCollection) {
    return collection.features.map(e => {
      return {
        name: e.properties.title,
        alert: e.properties.alert,
        date: new Date(e.properties.time).toISOString().split('T')[0],
        magnitude: e.properties.mag?.toString(),
        place: e.properties.place
      }
    })
  }

  onTableScroll(): void {
    const element = this.scrollContainer.nativeElement;
    const atBottom = element.scrollHeight - element.scrollTop === element.clientHeight;

    if (atBottom) {
      console.log('Scrolled to the bottom!');
      // You can emit an event, call a method, load more data, etc.
    }
  }

  announceSortChange(sortState: Sort) {

  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }
}
