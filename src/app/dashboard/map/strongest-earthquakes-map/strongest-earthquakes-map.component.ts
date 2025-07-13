import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as L from 'leaflet';
import { Subscription } from 'rxjs';
import { getResultsSummary } from '../../reducers/search.reducer';

@Component({
  selector: 'app-strongest-earthquakes-map',
  templateUrl: './strongest-earthquakes-map.component.html',
  styleUrl: './strongest-earthquakes-map.component.scss'
})
export class StrongestEarthquakesMapComponent implements OnInit, AfterViewInit {
  private map!: L.Map;
  private layerGroup!: L.LayerGroup;
  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngOnInit() {

  }

  ngAfterViewInit() {
    this.map = L.map('map').setView([51.505, -0.09], 1);
    const baseMapURl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    L.tileLayer(baseMapURl).addTo(this.map);
    this.layerGroup = new L.LayerGroup();
    this.layerGroup.addTo(this.map);

    this.subcriptions.add(this.store.select(getResultsSummary).subscribe(({ strongest }) => {
      if (strongest) {
        console.log('strongest: ', strongest);
        this.layerGroup.clearLayers();
        const layer = L.geoJSON(strongest);
        this.layerGroup.addLayer(layer);
      }
    }));
  }
}
