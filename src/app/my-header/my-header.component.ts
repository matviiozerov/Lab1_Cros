import { Component, Input, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonMenuButton, IonButtons } from '@ionic/angular/standalone';

@Component({
  selector: 'app-my-header',
  templateUrl: './my-header.component.html',
  styleUrls: ['./my-header.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonMenuButton, IonButtons]
})
export class MyHeaderComponent implements OnInit {
  @Input() lab: string = 'Лаб1';
  @Input() name: string = 'Озеров Матвій Дмитрович'; // Ваше прізвище та ім'я
  @Input() group: string = 'КН-31'; // Додана змінна для групи
  @Input() variant: number = 11;           // Додана змінна для варіанту

  constructor() { }

  ngOnInit() {}
}