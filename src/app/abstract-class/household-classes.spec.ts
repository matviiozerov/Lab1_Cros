import { HouseholdItem, FryingPan, Saucepan, Kettle, HouseholdFactory } from './household-classes';

describe('Тестування класів HouseholdItem (Варіант 11)', () => {

  describe('Тестування класу FryingPan (Сковорідка)', () => {
    it('повинен успішно створювати екземпляр класу', () => {
      const pan = new FryingPan('Tefal', 'Тефлон', 85, 26);
      expect(pan).toBeTruthy();
      expect(pan.name).toBe('Tefal');
      expect(pan.diameter).toBe(26);
    });

    it('повинен викидати виключення при від\'ємній міцності', () => {
      expect(() => new FryingPan('Tefal', 'Тефлон', -10, 26)).toThrowError('Міцність не може бути від\'ємною');
    });

    it('повинен викидати виключення при нульовому або від\'ємному діаметрі', () => {
      expect(() => new FryingPan('Tefal', 'Тефлон', 85, 0)).toThrowError('Діаметр має бути більшим за 0');
    });
  });

  describe('Тестування класу Saucepan (Каструля)', () => {
    it('повинен успішно створювати екземпляр класу', () => {
      const pot = new Saucepan('Krauff', 'Сталь', 95, 5);
      expect(pot).toBeTruthy();
      expect(pot.volume).toBe(5);
    });

    it('повинен викидати виключення при від\'ємному об\'ємі', () => {
      expect(() => new Saucepan('Krauff', 'Сталь', 95, -2)).toThrowError('Об\'єм має бути більшим за 0');
    });
  });

  describe('Тестування класу Kettle (Чайник)', () => {
    it('повинен успішно створювати екземпляр класу', () => {
      const kettle = new Kettle('Philips', 'Пластик', 80, 2000);
      expect(kettle).toBeTruthy();
      expect(kettle.power).toBe(2000);
    });

    it('повинен викидати виключення при некоректній потужності', () => {
      expect(() => new Kettle('Philips', 'Пластик', 80, -500)).toThrowError('Потужність має бути більшою за 0');
    });
  });

  describe('Тестування HouseholdFactory', () => {
    it('повинен створювати об\'єкт FryingPan через фабрику', () => {
      const data = { type: 'pan', name: 'Rondell', material: 'Чавун', durability: 99, diameter: 24 };
      const item = HouseholdFactory.createItem(data);
      expect(item instanceof FryingPan).toBeTrue();
    });

    it('повинен створювати об\'єкт Saucepan через фабрику', () => {
      const data = { type: 'pot', name: 'Vinzer', material: 'Сталь', durability: 90, volume: 4 };
      const item = HouseholdFactory.createItem(data);
      expect(item instanceof Saucepan).toBeTrue();
    });

    it('повинен створювати об\'єкт Kettle через фабрику', () => {
      const data = { type: 'kettle', name: 'Bosch', material: 'Скло', durability: 75, power: 2400 };
      const item = HouseholdFactory.createItem(data);
      expect(item instanceof Kettle).toBeTrue();
    });

    it('повинен повертати null при передачі невідомого типу', () => {
      const data = { type: 'microwave', name: 'LG', material: 'Метал', durability: 80 };
      expect(HouseholdFactory.createItem(data)).toBeNull();
    });
  });

});