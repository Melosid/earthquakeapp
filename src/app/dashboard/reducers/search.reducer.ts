import { createFeature, createFeatureSelector, createReducer, createSelector, on } from "@ngrx/store";
import { loadResultsComplete } from "../actions/search.actions";
import { EarthquakeFeatureCollection } from "../../quake-catalog.service";

export interface SearchState {
    collection: EarthquakeFeatureCollection | null
}

const initialState: SearchState = {
    collection: null
};

export const searchReducer = createReducer(initialState, 
    on(loadResultsComplete, (state, {data}) => {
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