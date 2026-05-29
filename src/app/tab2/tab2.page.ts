import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { MyHeaderComponent } from '../my-header/my-header.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, MyHeaderComponent]
})
export class Tab2Page {
  a: number = 0;
  b: number = 0;
  resultNumbers: number[] = [];
  sum: number = 0;
  calculated: boolean = false;

  calculate() {
    this.resultNumbers = [];
    this.sum = 0;
    
    // Гарантуємо, що цикл пройде від меншого до більшого числа
    const start = Math.min(this.a, this.b);
    const end = Math.max(this.a, this.b);

    for (let i = start; i <= end; i++) {
      if (i % 15 === 0 && i % 7 === 5) {
        this.resultNumbers.push(i);
        this.sum += i;
      }
    }
    this.calculated = true;
  }
}