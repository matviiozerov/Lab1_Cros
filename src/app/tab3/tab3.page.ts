import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MyHeaderComponent } from '../my-header/my-header.component';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, MyHeaderComponent],
})
export class Tab3Page {
  n: number = 3;
  matrix: number[][] = [];

  generateMatrix() {
    this.matrix = [];
    for (let i = 0; i < this.n; i++) {
      let row: number[] = [];
      for (let j = 0; j < this.n; j++) {
        let val = Math.pow(-1, i) * (i + 2 * j) / 3;
        row.push(parseFloat(val.toFixed(2))); 
      }
      this.matrix.push(row);
    }
  }

  isHighlighted(value: number): boolean {
    return value > 0 && value % 5 === 0;
  }
}