import { createAction, props } from "@ngrx/store";
import { EarthquakeFeature, EarthquakeFeatureCollection } from "../../quake-catalog.service";
import { FormControl, FormGroup } from "@angular/forms";

export enum EearthquakeOrderBy {
    TIME = 'time',
    TIME_ASC = 'time-asc',
    MAGNITUDE = 'magnitude',
    MAGNITUDE_ASC = 'magnitude-asc'
}

export enum AlterTableColumns {
    NAME = 'name',
    ALERT = 'alert',
    DATE = 'date',
    MAGNITUDE = 'magnitude',
    PLACE = 'place'
}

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
    orderby?: EearthquakeOrderBy,
}

export type AlertTableRow = {
    name: string,
    alert: string,
    date: string,
    magnitude: string,
    place: string
}

export type FrequencyPerDay = {
    date: string,
    count: number,
}

export type MagnitudeDistribution = {
    mag: string,
    count: number,
}[]

export const loadSummaryResults = createAction(
    '[Search] load summary results',
    props<{ criteria: QuakeSearchCriteria }>()
);

export const loadTable = createAction(
    '[Search] load table',
    props<{ criteria: QuakeSearchCriteria }>()
);

export const loadTableResults = createAction(
    '[Search] load table results',
    props<{ criteria: QuakeSearchCriteria }>()
);

export const loadTableCountComplete = createAction(
    '[Search] load table count complete',
    props<{ count: number }>()
);

export const loadTableResultsComplete = createAction(
    '[Search] load table results complete',
    props<{ data: EarthquakeFeatureCollection }>()
);

export const loadResultsSummaryComplete = createAction(
    '[Search] load results summary complete',
    props<{ strongest: EarthquakeFeature[], averageMagnitude: number, frequency: FrequencyPerDay[], magnitudeDistribution: MagnitudeDistribution }>()
);

export const loadResultsFailed = createAction(
    '[Search] load results failed'
);

export const setTableOrderby = createAction(
    '[Search] set table orderby',
    props<{ orderby: EearthquakeOrderBy }>()
);