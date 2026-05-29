import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular'; 

@Component({
  selector: 'app-my-header',
  templateUrl: './my-header.component.html',
  styleUrls: ['./my-header.component.scss'],
  standalone: true,
  imports: [IonicModule] 
})
export class MyHeaderComponent {
  name: string = 'Озеров Матвій Дмитрович';
  group: string = 'КН-31';
  variant: number = 11;
}