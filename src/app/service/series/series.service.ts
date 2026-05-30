import { Injectable } from '@angular/core';
import { LogService } from '../logger/log.service';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private xy = new Map<number, number>();

  constructor(private logService: LogService) { }

  getSeries(x: number): number {
    let sum = 0;
    for (let n = 0; n <= 20; n++) {
      let term = Math.pow(-1, n) * Math.pow(x, 2 * n);
      sum += term;
    }
    return sum;
  }

  getTabSeries(xStart: number, xEnd: number, h: number): Map<number, number> {
    let x = xStart;
    this.xy.clear();

    while (x <= xEnd) {
      let y = this.getSeries(x);
      this.xy.set(x, y);
      this.logService.write(`Ряд: x=${x.toFixed(2)}, y=${y.toFixed(4)}`);
      x = x + h;
    }
    return this.xy;
  }
}