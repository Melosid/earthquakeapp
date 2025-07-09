import { createAction, props } from "@ngrx/store";
import { EarthquakeFeatureCollection } from "../../quake-catalog.service";
import { FormControl, FormGroup } from "@angular/forms";

export interface RectangleLocation {
    minlatitude: FormControl<number | null>,
    minlongitude: FormControl<number | null>,
    maxlatitude: FormControl<number | null>,
    maxlongitude: FormControl<number | null>,
}

export interface CircleLocation {
    latitude: FormControl<number | null>,
    longitude: FormControl<number | null>,
    maxradius: FormControl<number | null>,
}

export interface QuakeSearchCriteriaForm {
    starttime: FormControl<Date | null>,
    endtime: FormControl<Date | null>,
    minmagnitude: FormControl<number | null>,
    maxmagnitude: FormControl<number | null>,
    rectangleLocation?: FormGroup<RectangleLocation>,
    circleLocation?: FormGroup<CircleLocation>,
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
