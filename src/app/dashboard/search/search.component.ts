import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { CircleLocation, loadResults, QuakeSearchCriteriaForm, RectangleLocation } from '../actions/search.actions';
import { getResults } from '../reducers/search.reducer';
import { Subscription } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DATEPICKER_VALIDATORS } from '@angular/material/datepicker'

enum EarthquakeLocation {
  Rectangle = 0,
  Circle = 1,
}

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit, OnDestroy {
  public searchForm: FormGroup<QuakeSearchCriteriaForm>;
  public offset: number = 1;
  public limit: number = 50;
  public EarthquakeLocation = EarthquakeLocation;
  public locations = [{ code: EarthquakeLocation.Rectangle, desc: 'Rectangle' }, { code: EarthquakeLocation.Circle, desc: 'Circle' }];
  public selectedLocation = EarthquakeLocation.Rectangle;

  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
    private readonly fb: FormBuilder,
  ) {
    this.searchForm = this.fb.group<QuakeSearchCriteriaForm>({
      starttime: this.fb.control<Date | null>(
        null,
        MAT_DATEPICKER_VALIDATORS,
      ),
      endtime: this.fb.control<Date | null>(
        null,
        MAT_DATEPICKER_VALIDATORS,
      ),
      minmagnitude: this.fb.control<number | null>(
        null,
        [Validators.min(0), Validators.max(10)]
      ),
      maxmagnitude: this.fb.control<number | null>(
        null,
        [Validators.min(0), Validators.max(10)]
      ),
      rectangleLocation: this.fb.group<RectangleLocation>({
        minlatitude: this.fb.control<number | null>(
          null,
          [Validators.min(-90), Validators.max(90)]
        ),
        minlongitude: this.fb.control<number | null>(
          null,
          [Validators.min(-360), Validators.max(360)]
        ),
        maxlatitude: this.fb.control<number | null>(
          null,
          [Validators.min(-90), Validators.max(90)]
        ),
        maxlongitude: this.fb.control<number | null>(
          null,
          [Validators.min(-360), Validators.max(360)]
        ),
      }),
      circleLocation: this.fb.group<CircleLocation>({
        latitude: this.fb.control<number | null>(
          null,
          [Validators.min(-90), Validators.max(90)]
        ),
        longitude: this.fb.control<number | null>(
          null,
          [Validators.min(-180), Validators.max(180)]
        ),
        maxradius: this.fb.control<number | null>(
          null,
          [Validators.min(0), Validators.max(180)]
        ),
      })
    })
  }

  ngOnInit(): void {
    this.subcriptions.add(this.store.select(getResults).subscribe((results) => {
      console.log('results: ', results);
    }))
  }

  ngOnDestroy(): void {
    this.subcriptions.unsubscribe();
  }

  onSubmit() {
    console.log('form data: ', this.searchForm.getRawValue());
    this.store.dispatch(loadResults({} as any))
  }

}
