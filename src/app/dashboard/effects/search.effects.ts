import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadResults, loadResultsComplete, loadResultsFailed } from "../actions/search.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { QuakeCatalogService } from "../../quake-catalog.service";


@Injectable()
export class SearchEffects {
    constructor(
        private readonly actions: Actions,
        private readonly quakeService: QuakeCatalogService,
    ) { }

    public loadResults$ = createEffect(() => this.actions.pipe(
        ofType(loadResults),
        switchMap(({ criteria }) => {
            return this.quakeService.query(criteria).pipe(
                map(data => {
                    return loadResultsComplete({ data })
                }),
                catchError(() => {
                    return of(loadResultsFailed())
                })
            )
        })
    ))
} 