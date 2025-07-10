import { createAction, props } from "@ngrx/store";
import { EarthquakeFeatureCollection } from "../../quake-catalog.service";
import { FormControl, FormGroup } from "@angular/forms";

export interface RectangleLocationForm {
    minlatitude: FormControl<number | null>,
    minlongitude: FormControl<number | null>,
    maxlatitude: FormControl<number | null>,
    maxlongitude: FormControl<number | null>,
}

export interface CircleLocationForm {
    latitude: FormControl<number | null>,
    longitude: FormControl<number | null>,
    maxradius: FormControl<number | null>,
}

export interface QuakeSearchCriteriaForm {
    starttime: FormControl<Date | null>,
    endtime: FormControl<Date | null>,
    minmagnitude: FormControl<number | null>,
    maxmagnitude: FormControl<number | null>,
    rectangleLocation?: FormGroup<RectangleLocationForm>,
    circleLocation?: FormGroup<CircleLocationForm>,
}

export interface QuakeSearchCriteria {
    limit?: number,
    offset?: number,
    starttime?: string,
    endtime?: string,
    minmagnitude?: number,
    maxmagnitude?: number,
    minlatitude?: number,
    minlongitude?: number,
    maxlatitude?: number,
    maxlongitude?: number,
    latitude?: number,
    longitude?: number,
    maxradius?: number,

}

export const loadResults = createAction(
    '[Search] load results',
    props<{ criteria: QuakeSearchCriteria }>()
);

export const loadResultsComplete = createAction(
    '[Search] load results complete',
    props<{ data: EarthquakeFeatureCollection }>()
);


export const loadResultsFailed = createAction(
    '[Search] load results failed'
);
