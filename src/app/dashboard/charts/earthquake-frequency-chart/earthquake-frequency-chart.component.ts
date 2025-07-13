import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import * as echarts from "echarts";
import { Subscription } from 'rxjs';
import { getResultsSummary } from '../../reducers/search.reducer';
import { FrequencyPerDay } from '../../actions/search.actions';

@Component({
  selector: 'app-earthquake-frequency-chart',
  templateUrl: './earthquake-frequency-chart.component.html',
  styleUrl: './earthquake-frequency-chart.component.scss'
})
export class EarthquakeFrequencyChartComponent implements AfterViewInit {
  frequency: FrequencyPerDay[] = [];
  @ViewChild('lineChart') lineChart!: ElementRef;

  private subcriptions = new Subscription();

  constructor(
    private readonly store: Store,
  ) { }

  ngAfterViewInit() {
    this.subcriptions.add(this.store.select(getResultsSummary).subscribe(({ frequency }) => {
      console.log('frequency: ', frequency);
      this.frequency = frequency;

      let lineChart = echarts.init(this.lineChart.nativeElement);

      lineChart.setOption(this.createOption());
    }))
  }

  private createOption() {
    const option = {
      tooltip: {
        trigger: 'axis',
        position: function (pt: any[]) {
          return [pt[0], '10%'];
        }
      },
      toolbox: {
        feature: {
          dataZoom: {
            yAxisIndex: 'none'
          },
          restore: {},
          saveAsImage: {}
        }
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: this.frequency.map(({ date }) => date)
      },
      yAxis: {
        type: 'value',
        boundaryGap: [0, '100%']
      },
      dataZoom: [{
        type: 'inside',
        start: 0,
        end: 100
      }, {
        start: 0,
        end: 10,
      }],
      series: [
        {
          name: 'day',
          type: 'line',
          smooth: true,
          symbol: 'none',
          sampling: 'average',
          itemStyle: {
            color: 'rgb(255, 70, 131)'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: 'rgb(255, 158, 68)'
            }, {
              offset: 1,
              color: 'rgb(255, 70, 131)'
            }])
          },
          data: this.frequency.map(({ count }) => count)
        }
      ]
    }

    return option;
  }

}
