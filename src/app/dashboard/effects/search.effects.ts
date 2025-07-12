import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { EearthquakeOrderBy, loadResultsFailed, loadResultsSummaryComplete, loadSummaryResults, loadTable, loadTableCountComplete, loadTableResults, loadTableResultsComplete } from "../actions/search.actions";
import { catchError, map, of, switchMap, withLatestFrom } from "rxjs";
import { ALERT_TABLE_PAGE_SIZE, EarthquakeFeature, EarthquakeFeatureCollection, QuakeCatalogService } from "../../quake-catalog.service";
import { getTableOrderby } from "../reducers/search.reducer";
import { Store } from "@ngrx/store";


@Injectable()
export class SearchEffects {
    constructor(
        private readonly actions: Actions,
        private readonly store: Store,
        private readonly quakeService: QuakeCatalogService,
    ) { }

    public loadTable$ = createEffect(() => this.actions.pipe(
        ofType(loadTable),
        withLatestFrom(this.store.select(getTableOrderby)),
        switchMap(([{criteria}, orderby]) => {
            return this.quakeService.count(criteria).pipe(
                switchMap(({ count }) => {
                    return [
                        loadTableCountComplete({ count }),
                        loadTableResults({ criteria: { ...criteria, limit: ALERT_TABLE_PAGE_SIZE, offset: 1, orderby } })
                    ]
                }),
                catchError(() => {
                    return of(loadResultsFailed())
                })
            )
        })
    ))

    public loadTableResults$ = createEffect(() => this.actions.pipe(
        ofType(loadTableResults),
        switchMap(({ criteria }) => {
            return this.quakeService.query(criteria).pipe(
                map(data => {
                    return loadTableResultsComplete({ data })
                }),
                catchError(() => {
                    return of(loadResultsFailed())
                })
            )
        })
    ))

    public loadSummaryResults$ = createEffect(() => this.actions.pipe(
        ofType(loadSummaryResults),
        switchMap(({ criteria }) => {
            return this.quakeService.query({ ...criteria, orderby: EearthquakeOrderBy.MAGNITUDE }).pipe(
                map(data => {
                    const count = data.metadata.count;
                    const strongest = data.features.slice(0, 3);
                    let totalMag = 0;
                    for (let index = 0; index < data.features.length; index++) {
                        const quake = data.features[index];
                        totalMag += quake.properties.mag;
                    }
                    const averageMagnitude = totalMag / count;
                    // TODO make this dynamic
                    const frequency = 0;
                    return loadResultsSummaryComplete({ strongest, averageMagnitude, frequency })
                }),
                catchError(() => {
                    return of(loadResultsFailed())
                })
            )
        })
    ))

    private groupByDay(data: EarthquakeFeatureCollection) {
        const groupedByDay = data.features.reduce((acc: any, item) => {
            // Extract just the date part (YYYY-MM-DD)
            const dateKey = new Date(item.properties.time).toISOString().split('T')[0];

            if (!acc[dateKey]) {
                acc[dateKey] = [];
            }

            acc[dateKey].push(item);
            return acc;
        }, {});
        console.log('groupedByDay: ', groupedByDay);
        return groupedByDay;
    }

    private frequencyPerDay(groupedByDay: { [key: string]: [EarthquakeFeature] }) {
        const acc: { [key: string]: number } = {};
        for (const key in groupedByDay) {
            acc[key] = groupedByDay[key].length;
        }
        console.log('frequencyPerDay: ', acc);
        return acc;

    }

    private getAverageMagnitude(groupedByDay: { [key: string]: [EarthquakeFeature] }) {
        const acc: { [key: string]: number } = {};
        for (const key in groupedByDay) {
            acc[key] = groupedByDay[key].length;
        }
        console.log('frequencyPerDay: ', acc);
        return acc;

    }
} 