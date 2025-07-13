import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import * as echarts from "echarts";
import { Subscription } from 'rxjs';
import { getResultsSummary } from '../../reducers/search.reducer';
import { MagnitudeDistribution } from '../../actions/search.actions';

@Component({
  selector: 'app-earthquake-magnitude-distribution-chart',
  templateUrl: './earthquake-magnitude-distribution-chart.component.html',
  styleUrl: './earthquake-magnitude-distribution-chart.component.scss'
})
export class EarthquakeMagnitudeDistributionChartComponent implements AfterViewInit {
  distribution: MagnitudeDistribution = [];
  @ViewChild('pieChart') lineChart!: ElementRef;

  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngAfterViewInit() {
    this.subcriptions.add(this.store.select(getResultsSummary).subscribe(({ magnitudeDistribution }) => {
      console.log('magnitudeDistribution: ', magnitudeDistribution);
      this.distribution = magnitudeDistribution;

      let lineChart = echarts.init(this.lineChart.nativeElement);

      lineChart.setOption(this.createOption());
    }))
  }

  private createOption() {
    const option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        top: '5%',
        left: 'center'
      },
      series: [
        {
          name: 'Access From',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: this.distribution.map(({ mag, count }) => {
            return {
              value: count,
              name: mag.toString()
            }
          })
        }
      ]
    };

    return option;
  }

}