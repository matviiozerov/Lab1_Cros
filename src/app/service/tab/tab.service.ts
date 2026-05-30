import { Injectable } from '@angular/core';
import { LogService } from '../logger/log.service';

@Injectable({
  providedIn: 'root'
})
export class TabService {
  private xy = new Map<number, number>();

  constructor(private logService: LogService) { }

  getTab(xStart: number, xEnd: number, h: number): Map<number, number> {
    let x = xStart;
    this.xy.clear();
    
    while (x <= xEnd) {
      let y = 1 / (x * x + 1); 
      
      this.xy.set(x, y);
      this.logService.write(`Табулювання: x=${x.toFixed(2)}, y=${y.toFixed(4)}`);
      x = x + h;
    }
    return this.xy;
  }
}