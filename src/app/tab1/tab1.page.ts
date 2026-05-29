import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { MyHeaderComponent } from '../my-header/my-header.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, MyHeaderComponent],
})
export class Tab1Page {
  num1: number = 0;
  num2: number = 0;
  num3: number = 0;
  result: number | null = null;

  calculate() {
    if (this.num1 % 2 === 0 && this.num2 % 2 === 0 && this.num3 % 2 === 0) {
      // Якщо всі парні - добуток
      this.result = this.num1 * this.num2 * this.num3;
    } else {
      // В іншому випадку - квадрат суми
      this.result = Math.pow((this.num1 + this.num2 + this.num3), 2);
    }
  }
}