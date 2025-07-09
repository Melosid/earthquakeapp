import { createAction, props } from "@ngrx/store";
import { EarthquakeFeatureCollection } from "../../quake-catalog.service";
import { FormControl } from "@angular/forms";

export interface QuakeSearchCriteriaForm {
    starttime: FormControl<Date | null>,
    endtime: FormControl<Date | null>,
}

export interface QuakeSearchCriteria {
    limit: number,
    offset: number,
}

export const loadResults = createAction(
    '[Search] load results',
    props<QuakeSearchCriteria>()
);

export const loadResultsComplete = createAction(
    '[Search] load results complete',
    props<{ data: EarthquakeFeatureCollection }>()
);


export const loadResultsFailed = createAction(
    '[Search] load results failed'
);
