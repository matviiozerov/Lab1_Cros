import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Додаємо імпорт всього IonicModule (це найпростіший спосіб, щоб працювали всі теги ion-...)
import { IonicModule } from '@ionic/angular'; 

// 2. Імпортуємо твою шапку (перевір, чи правильний шлях до файлу!)
import { MyHeaderComponent } from '../my-header/my-header.component'; 

// Імпорт твоїх класів
import { HouseholdItem, HouseholdFactory } from './household-classes';

@Component({
  selector: 'app-abstract-class',
  templateUrl: './abstract-class.page.html',
  styleUrls: ['./abstract-class.page.scss'],
  standalone: true, // Вказує, що це незалежний компонент
  
  // 3. ДОДАЄМО IonicModule та MyHeaderComponent СЮДИ
  imports: [CommonModule, IonicModule, MyHeaderComponent] 
})

export class AbstractClassPage implements OnInit {
  
  // Поліморфний контейнер (масив базового класу)
  items: HouseholdItem[] = []; 
  // Масив для збереження топ-5
  topItems: HouseholdItem[] = []; 

  constructor() {}

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    const url = 'https://api.jsonbin.io/v3/b/6a195f11ddf5aa59f773905a';
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      // В jsonbin.io v3 сам масив лежить всередині властивості record
      const rawDataArray = data.record; 

      this.items = [];
      
      // Перетворюємо кожен сирий запис з JSON на об'єкт потрібного класу
      for (const itemData of rawDataArray) {
        const item = HouseholdFactory.createItem(itemData);
        if (item) {
          this.items.push(item);
        }
      }

      // Викликаємо метод пошуку топ-5
      this.findTop5DurableItems();

    } catch (error) {
      console.error('Помилка при завантаженні даних:', error);
    }
  }

  findTop5DurableItems() {
    // Створюємо копію масиву, щоб не ламати основний, і сортуємо за спаданням міцності
    const sortedItems = [...this.items].sort((a, b) => b.getDurability() - a.getDurability());
    
    // Беремо перші 5 елементів
    this.topItems = sortedItems.slice(0, 5);
  }
}