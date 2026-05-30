import { Injectable } from '@angular/core';
import { LogService } from '../logger/log.service';

@Injectable({
  providedIn: 'root'
})
export class RecursionService {
  private xy = new Map<number, number>();

  constructor(private logService: LogService) { }

  getRecursion(x: number, n: number = 0, sum: number = 0): number {
    if (n > 20) {
      return sum;
    }
    
    let term = Math.pow(-1, n) * Math.pow(x, 2 * n);
    
    return this.getRecursion(x, n + 1, sum + term);
  }

  getTabRecursion(xStart: number, xEnd: number, h: number): Map<number, number> {
    let x = xStart;
    this.xy.clear();

    while (x <= xEnd) {
      let y = this.getRecursion(x);
      this.xy.set(x, y);
      this.logService.write(`Рекурсія: x=${x.toFixed(2)}, y=${y.toFixed(4)}`);
      x = x + h;
    }
    return this.xy;
  }
}