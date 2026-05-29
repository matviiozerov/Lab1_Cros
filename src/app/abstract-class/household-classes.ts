// Батьківський абстрактний клас
export abstract class HouseholdItem {
    name: string;
    material: string;
    durability: number;
  
    constructor(name: string, material: string, durability: number) {
      this.name = name;
      this.material = material;
      this.durability = durability;
    }
  
    getDurability(): number {
      return this.durability;
    }
  
    // Абстрактний метод, який кожен нащадок реалізує по-своєму
    abstract displayInfo(): string; 
  }
  
  // Нащадок 1: Сковорідка
  export class FryingPan extends HouseholdItem {
    diameter: number;
  
    constructor(name: string, material: string, durability: number, diameter: number) {
      super(name, material, durability);
      this.diameter = diameter;
    }
  
    displayInfo(): string {
      return `Сковорідка "${this.name}" | Матеріал: ${this.material} | Міцність: ${this.durability} | Діаметр: ${this.diameter} см`;
    }
  }
  
  // Нащадок 2: Каструля
  export class Saucepan extends HouseholdItem {
    volume: number;
  
    constructor(name: string, material: string, durability: number, volume: number) {
      super(name, material, durability);
      this.volume = volume;
    }
  
    displayInfo(): string {
      return `Каструля "${this.name}" | Матеріал: ${this.material} | Міцність: ${this.durability} | Об'єм: ${this.volume} л`;
    }
  }
  
  // Фабрика класів (для перетворення сирого JSON на об'єкти)
  export class HouseholdFactory {
    static createItem(data: any): HouseholdItem | null {
      // Зверни увагу: поле 'type' має відповідати тому, що ти написав у своєму JSON
      if (data.type === 'pan') {
        return new FryingPan(data.name, data.material, data.durability, data.diameter);
      } else if (data.type === 'pot') {
        return new Saucepan(data.name, data.material, data.durability, data.volume);
      }
      return null; // Якщо тип не розпізнано
    }
  }