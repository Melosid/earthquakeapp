import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { getTableCriteria, getTableData, getTableTimestamp, getTableTotalCount } from '../reducers/search.reducer';
import { ALERT_TABLE_PAGE_SIZE, EarthquakeFeatureCollection } from '../../quake-catalog.service';
import { AlertTableRow, AlterTableColumns, EearthquakeOrderBy, loadTable, loadTableResults, QuakeSearchCriteria, setTableOrderby } from '../actions/search.actions';
import { Sort } from '@angular/material/sort';

@Component({
  selector: 'app-alert-table',
  templateUrl: './alert-table.component.html',
  styleUrl: './alert-table.component.scss'
})
export class AlertTableComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = [AlterTableColumns.NAME, AlterTableColumns.ALERT, AlterTableColumns.DATE, AlterTableColumns.MAGNITUDE, AlterTableColumns.PLACE];
  public dataSource: AlertTableRow[] = [];
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  private offset = 1;
  private count = 0;
  private criteria: QuakeSearchCriteria = {};
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit(): void {
    this.subcriptions.add(this.store.select(getTableData).subscribe((data) => {
      if (data) {
        console.log('data table: ', data);
        this.offset = data.metadata.offset;
        this.dataSource = [...this.dataSource, ...this.toTableData(data)];
        console.log('datasource: ', this.dataSource);
        console.log('offset: ', this.offset);
      }
    }));
    this.subcriptions.add(this.store.select(getTableCriteria).subscribe((criteria) => {
      if (criteria) {
        console.log('data criteria: ', criteria);
        this.criteria = criteria;
      }
    }));
    this.subcriptions.add(this.store.select(getTableTotalCount).subscribe((count) => {
      console.log('data count: ', count);
      this.count = count;
    }));
    // this updates when new search is applied from the filters
    this.subcriptions.add(this.store.select(getTableTimestamp).subscribe((timestamp) => {
      console.log('data timestamp: ', timestamp);
      this.offset = 1;
      this.dataSource = [];
    }));

  }

  toTableData(data: EarthquakeFeatureCollection) {
    return data.features.map(e => {
      return {
        name: e.properties.title,
        alert: e.properties.alert,
        date: new Date(e.properties.time).toISOString().split('T')[0],
        magnitude: e.properties.mag?.toFixed(2)?.toString(),
        place: e.properties.place
      }
    })
  }

  onTableScroll(): void {
    const element = this.scrollContainer.nativeElement;
    const atBottom = element.scrollHeight - element.scrollTop === element.clientHeight;

    if (atBottom) {
      console.log('Scrolled to the bottom!');
      if (this.offset + ALERT_TABLE_PAGE_SIZE < this.count) {
        this.store.dispatch(loadTableResults({ criteria: { ...this.criteria, offset: this.offset + ALERT_TABLE_PAGE_SIZE, limit: ALERT_TABLE_PAGE_SIZE } }))
      }
    }
  }

  announceSortChange(sortState: Sort) {
    let orderby = EearthquakeOrderBy.TIME;
    console.log('sortState: ', sortState);
    if (sortState.active === AlterTableColumns.DATE) {
      if (sortState.direction === 'desc') {
        orderby = EearthquakeOrderBy.TIME;
      } else if (sortState.direction === 'asc') {
        orderby = EearthquakeOrderBy.TIME_ASC;
      }
    } else if (sortState.active === AlterTableColumns.MAGNITUDE) {
      if (sortState.direction === 'desc') {
        orderby = EearthquakeOrderBy.MAGNITUDE;
      } else if (sortState.direction === 'asc') {
        orderby = EearthquakeOrderBy.MAGNITUDE_ASC;
      }
    }
    this.offset = 1;
    this.dataSource = [];
    const criteria = {
      ...this.criteria,
      orderby
    }
    delete criteria.limit;
    this.store.dispatch(setTableOrderby({ orderby }))
    this.store.dispatch(loadTable({ criteria }));
  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }
}
