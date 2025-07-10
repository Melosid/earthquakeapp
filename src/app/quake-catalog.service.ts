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

type EarthquakeFeature = {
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
        alert: string | null;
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

@Injectable({
  providedIn: 'root'
})
export class QuakeCatalogService {
  private URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query';

  constructor(
    private readonly httpClient: HttpClient
  ) { }

  public query(criteria: QuakeSearchCriteria) {    
    return this.httpClient.get<EarthquakeFeatureCollection>(this.URL, {
      params: {
        format: 'geojson',
        limit: 20000,
        ...criteria
      }
    })
  }
}
