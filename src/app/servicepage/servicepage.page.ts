import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { TabService } from '../service/tab/tab.service';
import { SeriesService } from '../service/series/series.service';
import { RecursionService } from '../service/recursion/recursion.service';

Chart.register(...registerables);

@Component({
  selector: 'app-servicepage',
  templateUrl: './servicepage.page.html',
  styleUrls: ['./servicepage.page.scss'],
})
export class ServicepagePage implements OnInit {
  @ViewChild('lineCanvas') private lineCanvas?: ElementRef;
  lineChart: any;

  tabResult: string[] = [];
  seriesResult: string[] = [];
  recursionResult: string[] = [];

  constructor(
    private tabService: TabService,
    private seriesService: SeriesService,
    private recursionService: RecursionService
  ) { }

  ngOnInit() { }

  calculate(xStartStr: any, xEndStr: any, hStr: any) {
    let xStart = parseFloat(xStartStr);
    let xEnd = parseFloat(xEndStr);
    let h = parseFloat(hStr);

    let tabMap = this.tabService.getTab(xStart, xEnd, h);
    let seriesMap = this.seriesService.getTabSeries(xStart, xEnd, h);
    let recursionMap = this.recursionService.getTabRecursion(xStart, xEnd, h);

    this.tabResult = [];
    this.seriesResult = [];
    this.recursionResult = [];

    let labels: string[] = [];
    let dataTab: number[] = [];
    let dataSeries: number[] = [];
    let dataRecursion: number[] = [];

    // заповнюємо дані табулювання
    tabMap.forEach((value: number, key: number) => {
      this.tabResult.push(`x=${key.toFixed(2)} | y=${value.toFixed(4)}`);
      labels.push(key.toFixed(2));
      dataTab.push(value);
    });

    // заповнюємо дані ряду
    seriesMap.forEach((value: number, key: number) => {
      this.seriesResult.push(`x=${key.toFixed(2)} | y=${value.toFixed(4)}`);
      dataSeries.push(value);
    });

    // заповнюємо дані рекурсії
    recursionMap.forEach((value: number, key: number) => {
      this.recursionResult.push(`x=${key.toFixed(2)} | y=${value.toFixed(4)}`);
      dataRecursion.push(value);
    });

    // будуємо графік
    this.lineChartMethod(labels, dataTab, dataSeries, dataRecursion);
  }

  lineChartMethod(labels: string[], dataTab: number[], dataSeries: number[], dataRecursion: number[]) {
    if (this.lineChart instanceof Chart) {
      this.lineChart.destroy(); 
    }

    this.lineChart = new Chart(this.lineCanvas?.nativeElement, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          { label: 'Табулювання', data: dataTab, borderColor: 'red', fill: false },
          { label: 'Ряд', data: dataSeries, borderColor: 'blue', fill: false },
          { label: 'Рекурсія', data: dataRecursion, borderColor: 'green', fill: false }
        ]
      }
    });
  }
}