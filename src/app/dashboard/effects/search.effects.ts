import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { EearthquakeOrderBy, FrequencyPerDay, loadResultsFailed, loadResultsSummaryComplete, loadSummaryResults, loadTable, loadTableCountComplete, loadTableResults, loadTableResultsComplete, MagnitudeDistribution } from "../actions/search.actions";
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
        switchMap(([{ criteria }, orderby]) => {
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
                    const frequency = this.frequencyPerDay(data);
                    const magnitudeDistribution = this.magnitudeDistribution(data);
                    
                    return loadResultsSummaryComplete({ strongest, averageMagnitude, frequency, magnitudeDistribution })
                }),
                catchError(() => {
                    return of(loadResultsFailed())
                })
            )
        })
    ))

    private getDatesInRange(startDate: Date, endDate: Date) {
        const dates = [];
        let currentDate = new Date(startDate);

        while (currentDate.valueOf() <= endDate.valueOf()) {
            dates.push(new Date(currentDate).toISOString().split('T')[0]);
            currentDate.setDate(currentDate.getDate() + 1);
        }

        return dates;
    }

    private frequencyPerDay(collection: EarthquakeFeatureCollection) {
        const groupedByDay: { [key: string]: number } = {};
        for (let index = 0; index < collection.features.length; index++) {
            const quake = collection.features[index];
            const dateKey = new Date(quake.properties.time).toISOString().split('T')[0];

            if (!groupedByDay[dateKey]) {
                groupedByDay[dateKey] = 0;
            }

            groupedByDay[dateKey]++;
        }
        const timeArray = collection.features.map(({ properties }) => properties.time);
        const minValue = Math.min(...timeArray);
        const maxValue = Math.max(...timeArray);

        let frequency: FrequencyPerDay[] = [];

        const datesInRange = this.getDatesInRange(new Date(minValue), new Date(maxValue))
        for (let index = 0; index < datesInRange.length; index++) {
            const date = datesInRange[index];

            if (groupedByDay[date]) {
                frequency.push({ date, count: groupedByDay[date] });
            } else {
                frequency.push({ date, count: 0 });
            }
        }

        return frequency;
    }

    private magnitudeDistribution(collection: EarthquakeFeatureCollection) {
        const groupedMagnitude: { [key: string]: number } = {};
        for (let index = 0; index < collection.features.length; index++) {
            const quake = collection.features[index];
            const mag = Math.floor(quake.properties.mag);

            if (!groupedMagnitude[mag]) {
                groupedMagnitude[mag] = 0;
            }

            groupedMagnitude[mag]++;
        }

        let distribution: MagnitudeDistribution = Object.entries(groupedMagnitude).map(([mag, count]) => {
            return {
                mag,
                count
            }
        }).sort((a, b) => {
            return parseInt(a.mag) - parseInt(b.mag);
        });
        return distribution;
    }
} 