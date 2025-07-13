import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from './search/search.component';
import { StoreModule } from '@ngrx/store';
import { searchFeature } from './reducers/search.reducer';
import { EffectsModule } from '@ngrx/effects';
import { SearchEffects } from './effects/search.effects';
import { HttpClientModule } from '@angular/common/http';
import { MatDatepickerModule } from '@angular/material/datepicker'
import { ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { DrawerComponent } from './drawer/drawer.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SummaryComponent } from './summary/summary.component';
import { AlertTableComponent } from './alert-table/alert-table.component';
import { EarthquakeFrequencyChartComponent } from './charts/earthquake-frequency-chart/earthquake-frequency-chart.component';
import { EarthquakeMagnitudeDistributionChartComponent } from './charts/earthquake-magnitude-distribution-chart/earthquake-magnitude-distribution-chart.component';
import { StrongestEarthquakesMapComponent } from './map/strongest-earthquakes-map/strongest-earthquakes-map.component';

@NgModule({
  declarations: [
    SearchComponent,
    DrawerComponent,
    DashboardComponent,
    SummaryComponent,
    AlertTableComponent,
    EarthquakeFrequencyChartComponent,
    EarthquakeMagnitudeDistributionChartComponent,
    StrongestEarthquakesMapComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatExpansionModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatCardModule,
    MatTableModule,
    MatSortModule,
    MatSidenavModule,
    BrowserAnimationsModule,
    StoreModule.forFeature(searchFeature),
    EffectsModule.forFeature([
      SearchEffects
    ])
  ],
})
export class DashboardModule { }

