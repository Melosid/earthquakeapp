import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as L from 'leaflet';
import { Subscription } from 'rxjs';
import { getResultsSummary } from '../../reducers/search.reducer';
import { EarthquakeFeature } from '../../../quake-catalog.service';

@Component({
  selector: 'app-strongest-earthquakes-map',
  templateUrl: './strongest-earthquakes-map.component.html',
  styleUrl: './strongest-earthquakes-map.component.scss'
})
export class StrongestEarthquakesMapComponent implements OnInit, AfterViewInit {
  public strongest: EarthquakeFeature[] = [];

  private map!: L.Map;
  private layerGroup!: L.LayerGroup;
  private subcriptions = new Subscription();
  private readonly BASE_MAP_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit() {

  }

  ngAfterViewInit() {
    this.map = L.map('map').setView([42.6026, 20.9030], 2);
    L.tileLayer(this.BASE_MAP_URL).addTo(this.map);
    this.layerGroup = new L.LayerGroup();
    this.layerGroup.addTo(this.map);

    this.subcriptions.add(this.store.select(getResultsSummary).subscribe(({ strongest }) => {
      if (strongest) {
        this.strongest = strongest;
        console.log('strongest: ', strongest);
        this.layerGroup.clearLayers();
        const layer = L.geoJSON(strongest, {
          pointToLayer: this.pointToLayer,
          onEachFeature: this.onEachFeature
        });
        this.layerGroup.addLayer(layer);
      }
    }));
  }

  private pointToLayer(feature: EarthquakeFeature, latlng: L.LatLng) {
    const geojsonMarkerOptions = {
      radius: 8,
      fillColor: "#ff7800",
      color: "#000",
      weight: 1,
      opacity: 1,
      fillOpacity: 0.8
    };
    return L.circleMarker(latlng, geojsonMarkerOptions);
  }

  private onEachFeature(feature: EarthquakeFeature, layer: L.Layer) {
    if (feature.properties.title) {
      layer.bindPopup(feature.properties.title);
    }
  }

}
