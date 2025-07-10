import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { EearthquakeOrderBy, loadResults, loadResultsComplete, loadResultsFailed, loadResultsSummaryComplete } from "../actions/search.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { EarthquakeFeature, EarthquakeFeatureCollection, QuakeCatalogService } from "../../quake-catalog.service";


@Injectable()
export class SearchEffects {
    constructor(
        private readonly actions: Actions,
        private readonly quakeService: QuakeCatalogService,
    ) { }

    // public loadResults$ = createEffect(() => this.actions.pipe(
    //     ofType(loadResults),
    //     switchMap(({ criteria }) => {
    //         return this.quakeService.query(criteria).pipe(
    //             map(data => {
    //                 return loadResultsComplete({ data })
    //             }),
    //             catchError(() => {
    //                 return of(loadResultsFailed())
    //             })
    //         )
    //     })
    // ))

    public loadResultsSummary$ = createEffect(() => this.actions.pipe(
        ofType(loadResults),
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