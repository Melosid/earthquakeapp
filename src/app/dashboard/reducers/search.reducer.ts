import { createFeature, createFeatureSelector, createReducer, createSelector, on } from "@ngrx/store";
import { loadResultsComplete, loadResultsSummaryComplete } from "../actions/search.actions";
import { EarthquakeFeature, EarthquakeFeatureCollection } from "../../quake-catalog.service";

export interface SearchState {
    collection: EarthquakeFeatureCollection | null;
    strongest: EarthquakeFeature[];
    averageMagnitude: number;
    frequency: number;
}

const initialState: SearchState = {
    collection: null,
    strongest: [],
    averageMagnitude: 0,
    frequency: 0,
};

export const searchReducer = createReducer(initialState,
    on(loadResultsComplete, (state, { data }) => {
        return {
            ...state,
            collection: data
        }
    }),
    on(loadResultsSummaryComplete, (state, { strongest, averageMagnitude, frequency }) => {
        return {
            ...state,
            strongest,
            averageMagnitude,
            frequency
        }
    })
)

export const searchFeature = createFeature({
    name: 'search',
    reducer: searchReducer
})

export const searchState = createFeatureSelector<SearchState>('search');

export const getResults = createSelector(searchState, (state: SearchState) => state.collection);

export const getResultsSummary = createSelector(searchState, (state: SearchState) => ({ strongest: state.strongest, averageMagnitude: state.averageMagnitude, frequency: state.frequency }));