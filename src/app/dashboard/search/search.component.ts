import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadResults, QuakeSearchCriteriaForm } from '../actions/search.actions';
import { getResults } from '../reducers/search.reducer';
import { Subscription } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DATEPICKER_VALIDATORS } from '@angular/material/datepicker'

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit, OnDestroy {
  public searchForm: FormGroup<QuakeSearchCriteriaForm>;
  public offset: number = 1;
  public limit: number = 50
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
    private readonly fb: FormBuilder,
  ) {
    this.searchForm = this.fb.group<QuakeSearchCriteriaForm>({
      starttime: this.fb.control<Date>(
        new Date(),
        MAT_DATEPICKER_VALIDATORS,
      ),
      endtime: this.fb.control<Date>(
        new Date(),
        Validators.required,
      )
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
