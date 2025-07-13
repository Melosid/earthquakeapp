import { createFeature, createFeatureSelector, createReducer, createSelector, on } from "@ngrx/store";
import { EearthquakeOrderBy, FrequencyPerDay, loadResultsSummaryComplete, loadTable, loadTableCountComplete, loadTableResults, loadTableResultsComplete, MagnitudeDistribution, QuakeSearchCriteria, setTableOrderby } from "../actions/search.actions";
import { EarthquakeFeature, EarthquakeFeatureCollection } from "../../quake-catalog.service";

export interface SearchState {
    collection: EarthquakeFeatureCollection | null;
    tableData: EarthquakeFeatureCollection | null;
    tableCriteria: QuakeSearchCriteria;
    tableTotalCount: number;
    tableTimestamp: number;
    tableOrderby: EearthquakeOrderBy;
    strongest: EarthquakeFeature[];
    averageMagnitude: number;
    frequency: FrequencyPerDay[];
    magnitudeDistribution: MagnitudeDistribution;
}

const initialState: SearchState = {
    collection: null,
    tableData: null,
    tableCriteria: {},
    tableTotalCount: 0,
    tableTimestamp: 0,
    tableOrderby: EearthquakeOrderBy.TIME,
    strongest: [],
    averageMagnitude: 0,
    frequency: [],
    magnitudeDistribution: [],
};

export const searchReducer = createReducer(initialState,
    on(loadTable, (state) => {
        return {
            ...state,
            tableTimestamp: Date.now()
        }
    }),
    on(setTableOrderby, (state, { orderby }) => {
        return {
            ...state,
            tableOrderby: orderby
        }
    }),
    on(loadTableCountComplete, (state, { count }) => {
        return {
            ...state,
            tableTotalCount: count
        }
    }),
    on(loadTableResults, (state, { criteria }) => {
        return {
            ...state,
            tableCriteria: criteria
        }
    }),
    on(loadTableResultsComplete, (state, { data }) => {
        return {
            ...state,
            tableData: data
        }
    }),
    on(loadResultsSummaryComplete, (state, { strongest, averageMagnitude, frequency, magnitudeDistribution }) => {
        return {
            ...state,
            strongest,
            averageMagnitude,
            frequency,
            magnitudeDistribution
        }
    })
)

export const searchFeature = createFeature({
    name: 'search',
    reducer: searchReducer
})

export const searchState = createFeatureSelector<SearchState>('search');

export const getResults = createSelector(searchState, (state: SearchState) => state.collection);

export const getTableTimestamp = createSelector(searchState, (state: SearchState) => state.tableTimestamp);

export const getTableData = createSelector(searchState, (state: SearchState) => state.tableData);

export const getTableOrderby = createSelector(searchState, (state: SearchState) => state.tableOrderby);

export const getTableCriteria = createSelector(searchState, (state: SearchState) => state.tableCriteria);

export const getTableTotalCount = createSelector(searchState, (state: SearchState) => state.tableTotalCount);

export const getResultsSummary = createSelector(searchState, (state: SearchState) => ({ strongest: state.strongest, averageMagnitude: state.averageMagnitude, frequency: state.frequency, magnitudeDistribution: state.magnitudeDistribution }));