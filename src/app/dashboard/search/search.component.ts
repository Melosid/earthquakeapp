import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { CircleLocationForm, loadResults, QuakeSearchCriteria, QuakeSearchCriteriaForm, RectangleLocationForm } from '../actions/search.actions';
import { getResults } from '../reducers/search.reducer';
import { Subscription } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DATEPICKER_VALIDATORS } from '@angular/material/datepicker'

enum EarthquakeLocation {
  Rectangle = 'rectangle',
  Circle = 'circle',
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
  public selectedLocation: EarthquakeLocation | null = null;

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
      rectangleLocation: this.fb.group<RectangleLocationForm>({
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
      circleLocation: this.fb.group<CircleLocationForm>({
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
    let criteria: QuakeSearchCriteria = {};
    if (this.searchForm.valid) {
      criteria.starttime = this.searchForm.get('starttime')?.getRawValue()?.toISOString()?.split('T')?.[0];
      criteria.endtime = this.searchForm.get('endtime')?.getRawValue()?.toISOString()?.split('T')?.[0];
      criteria.minmagnitude = this.searchForm.get('minmagnitude')?.getRawValue();
      criteria.maxmagnitude = this.searchForm.get('maxmagnitude')?.getRawValue();
      if (this.selectedLocation === EarthquakeLocation.Rectangle) {
        criteria.minlatitude = this.searchForm.get('rectangleLocation')?.getRawValue()?.minlatitude;
        criteria.minlongitude = this.searchForm.get('rectangleLocation')?.getRawValue()?.minlongitude;
        criteria.maxlatitude = this.searchForm.get('rectangleLocation')?.getRawValue()?.maxlatitude;
        criteria.maxlongitude = this.searchForm.get('rectangleLocation')?.getRawValue()?.maxlongitude;
      } else if (this.selectedLocation === EarthquakeLocation.Circle) {
        criteria.latitude = this.searchForm.get('circleLocation')?.getRawValue()?.latitude;
        criteria.longitude = this.searchForm.get('circleLocation')?.getRawValue()?.longitude;
        criteria.maxradius = this.searchForm.get('circleLocation')?.getRawValue()?.maxradius;
      }

      for (const key in criteria) {
        if ((criteria[key as keyof QuakeSearchCriteria]) === null
          || criteria[key as keyof QuakeSearchCriteria] === undefined) {
          delete criteria[key as keyof QuakeSearchCriteria];
        }
      }

    }
    this.store.dispatch(loadResults({ criteria }))
  }

  clear(field: string) {
    this.searchForm.get(field)?.reset();
  }

  clearRectangle(field: string) {
    this.searchForm.get('rectangleLocation')?.get(field)?.reset();
  }

  clearCircle(field: string) {
    this.searchForm.get('circleLocation')?.get(field)?.reset();
  }

  clearLocation() {
    this.selectedLocation = null;
  }

}
