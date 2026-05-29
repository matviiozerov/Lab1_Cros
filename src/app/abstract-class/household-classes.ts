// Батьківський абстрактний клас
export abstract class HouseholdItem {
  constructor(public name: string, public material: string, public durability: number) {
    if (durability < 0) {
      throw new Error('Міцність не може бути від\'ємною');
    }
  }

  getDurability(): number {
    return this.durability;
  }

  // Абстрактний метод
  abstract displayInfo(): string; 
}

// Нащадок 1: Сковорідка
export class FryingPan extends HouseholdItem {
  constructor(name: string, material: string, durability: number, public diameter: number) {
    super(name, material, durability);
    if (diameter <= 0) {
      throw new Error('Діаметр має бути більшим за 0');
    }
  }

  displayInfo(): string {
    return `Сковорідка "${this.name}" | Матеріал: ${this.material} | Міцність: ${this.durability} | Діаметр: ${this.diameter} см`;
  }
}

// Нащадок 2: Каструля
export class Saucepan extends HouseholdItem {
  constructor(name: string, material: string, durability: number, public volume: number) {
    super(name, material, durability);
    if (volume <= 0) {
      throw new Error('Об\'єм має бути більшим за 0');
    }
  }

  displayInfo(): string {
    return `Каструля "${this.name}" | Матеріал: ${this.material} | Міцність: ${this.durability} | Об'єм: ${this.volume} л`;
  }
}

// Нащадок 3 (Новий для лаби 4): Чайник
export class Kettle extends HouseholdItem {
  constructor(name: string, material: string, durability: number, public power: number) {
    super(name, material, durability);
    if (power <= 0) {
      throw new Error('Потужність має бути більшою за 0');
    }
  }

  displayInfo(): string {
    return `Чайник "${this.name}" | Матеріал: ${this.material} | Міцність: ${this.durability} | Потужність: ${this.power} Вт`;
  }
}

// Фабрика класів
export class HouseholdFactory {
  // Тепер метод приймає об'єкт data, як і очікує твій abstract-class.page.ts
  static createItem(data: any): HouseholdItem | null {
    if (!data) return null;

    if (data.type === 'pan') {
      return new FryingPan(data.name, data.material, data.durability, data.diameter);
    } else if (data.type === 'pot') {
      return new Saucepan(data.name, data.material, data.durability, data.volume);
    } else if (data.type === 'kettle') {
      return new Kettle(data.name, data.material, data.durability, data.power);
    }
    
    return null; 
  }
}