import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, 
  IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel 
} from '@ionic/angular/standalone';
import { MyHeaderComponent } from '../my-header/my-header.component';
import Chart from 'chart.js/auto'; 

@Component({
  selector: 'app-cloud',
  templateUrl: './cloud.page.html',
  styleUrls: ['./cloud.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonContent, IonHeader, IonTitle, 
    IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
    IonList, IonItem, IonLabel, MyHeaderComponent 
  ]
})

export class CloudPage implements OnInit {
  @ViewChild('barCanvas', { static: false }) private barCanvas!: ElementRef;
  
  readers: any[] = []; 
  groupedReaders: { street: string, readers: any[] }[] = []; // Згруповані дані
  chart: any;

  constructor() { }

  ngOnInit() {
    this.loadData();
  }

 async loadData() {
  try {
    const response = await fetch('https://api.jsonbin.io/v3/b/6a195c8cddf5aa59f77386f8');
    const data = await response.json();
    
    console.log("Отримані дані з сервера:", data); 

    if (data.message) {
      console.error("Помилка API:", data.message);
      alert("Помилка від сервера jsonbin: " + data.message);
      return;
    }

    this.readers = data.record ? data.record : data; 

    if (!Array.isArray(this.readers)) {
      console.error("Помилка: очікувався масив, але прийшло щось інше!", this.readers);
      return;
    }

    this.groupData();
    
    setTimeout(() => {
      this.buildChart();
    }, 100);

  } catch (error) {
    console.error('Помилка завантаження даних (CORS або мережа):', error);
  }
}

  groupData() {
    const groups = new Map<string, any[]>();
    
    this.readers.forEach(reader => {
      if (!groups.has(reader.street)) {
        groups.set(reader.street, []);
      }
      groups.get(reader.street)?.push(reader);
    });

    this.groupedReaders = Array.from(groups, ([street, readers]) => ({ street, readers }));
  }

  buildChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    const labels = this.groupedReaders.map(g => g.street);
    const counts = this.groupedReaders.map(g => g.readers.length);

    this.chart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar', 
      data: {
        labels: labels,
        datasets: [{
          label: 'Кількість читачів',
          data: counts,
          backgroundColor: 'rgba(54, 162, 235, 0.5)', 
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1 
            }
          }
        }
      }
    });
  }
}