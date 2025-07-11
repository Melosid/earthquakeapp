import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { QuakeSearchCriteria } from './dashboard/actions/search.actions';

export type EarthquakeFeatureCollection = {
  type: "FeatureCollection";
  metadata: {
    generated: number;
    url: string;
    title: string;
    status: number;
    api: string;
    limit: number;
    offset: number;
    count: number;
  };
  features: EarthquakeFeature[];
  bbox: [number, number, number, number, number, number];
};

export type EarthquakeCount = {
  count: number;
  maxAllowed: number;
};


export type EarthquakeFeature = {
  type: "Feature";
  properties: {
    mag: number;
    place: string;
    time: number;
    updated: number;
    tz: number | null;
    url: string;
    detail: string;
    felt: number | null;
    cdi: number | null;
    mmi: number | null;
    alert: string;
    status: string;
    tsunami: number;
    sig: number;
    net: string;
    code: string;
    ids: string;
    sources: string;
    types: string;
    nst: number;
    dmin: number;
    rms: number;
    gap: number;
    magType: string;
    type: string;
    title: string;
  };
  geometry: {
    type: "Point";
    coordinates: [number, number, number]; // [longitude, latitude, depth]
  };
  id: string;
};

export const ALERT_TABLE_PAGE_SIZE = 50;

@Injectable({
  providedIn: 'root'
})
export class QuakeCatalogService {
  private URL = 'https://earthquake.usgs.gov/fdsnws/event/1';
  private QUERY_URL = this.URL + '/query';
  private COUNT_URL = this.URL + '/count';

  constructor(
    private readonly httpClient: HttpClient
  ) { }

  public query(criteria: QuakeSearchCriteria) {
    return this.httpClient.get<EarthquakeFeatureCollection>(this.QUERY_URL, {
      params: {
        format: 'geojson',
        limit: 20000,
        ...criteria
      }
    })
  }

  public count(criteria: QuakeSearchCriteria) {
    return this.httpClient.get<EarthquakeCount>(this.COUNT_URL, {
      params: {
        format: 'geojson',
        ...criteria
      }
    })
  }
}
