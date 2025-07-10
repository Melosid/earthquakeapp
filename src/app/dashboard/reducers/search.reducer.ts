import { createFeature, createFeatureSelector, createReducer, createSelector, on } from "@ngrx/store";
import { loadResultsComplete } from "../actions/search.actions";
import { EarthquakeFeature, EarthquakeFeatureCollection } from "../../quake-catalog.service";

export interface SearchState {
    collection: EarthquakeFeatureCollection | null;
    strongest: EarthquakeFeature[] | null;
    averageMagnitude: number | null;
    frequency: number | null;
}

const initialState: SearchState = {
    collection: null,
    strongest: null,
    averageMagnitude: null,
    frequency: null,
};

export const searchReducer = createReducer(initialState,
    on(loadResultsComplete, (state, { data }) => {
        return {
            ...state,
            collection: data
        }
    })
)

export const searchFeature = createFeature({
    name: 'search',
    reducer: searchReducer
})

export const searchState = createFeatureSelector<SearchState>('search');

export const getResults = createSelector(searchState, (state: SearchState) => state.collection);