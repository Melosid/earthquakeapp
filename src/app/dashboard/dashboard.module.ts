import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from './search/search.component';
import { StoreModule } from '@ngrx/store';
import { searchFeature } from './reducers/search.reducer';
import { EffectsModule } from '@ngrx/effects';
import { SearchEffects } from './effects/search.effects';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
    SearchComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    StoreModule.forFeature(searchFeature),
    EffectsModule.forFeature([
      SearchEffects
    ])
  ],
})
export class DashboardModule { }

