import { Calculator } from './calculator';
let calculator;

describe('Test for Calculator', () => {
  beforeEach(() => {
    calculator=new Calculator();
  });


  describe('Test for Multiply', () => {

it('should return nine', () => {
    //Arrange
    let calculator=new Calculator();
    let numberA=1;
    let numberB=9;
    //Act
    let result= calculator.multiply(numberA, numberB);

    //Assert
    expect(result).toEqual(9);
  });

  });
  describe('Test for Divide', () => {
    it('Divide for a number', () => {
      //Arrange
      let calculator=new Calculator();
      //Act & Assert
      expect(calculator.divide(6,3)).toEqual(2);
      expect(calculator.divide(5,2)).toEqual(2.5);
      });
      });

    it('Divide for zero', () => {
      //Arrange
      let calculator=new Calculator();
      //Act & Assert
      expect(calculator.divide(6,0)).toBeNull();
      expect(calculator.divide(5,0)).toBeNull();
      expect(calculator.divide(12324567789,0)).toBeNull();
      });
  describe('Matchers of Jasmine', () => {
    it('test for matchers', () => {
      let name='Cristian';
      let name2;

      expect(name).toBeDefined();
      expect(name2).toBeUndefined();
      //Comparaciones de igualdad
      expect(1+2===3).toBeTruthy();
      expect(1+1===3).toBeFalsy(); 
      
      //Comparaciones de cantidades
      expect(5).toBeLessThan(9);
      expect(5).toBeGreaterThan(4);

      //Comparaciones de textos
      expect('Cristian Molina').toMatch(/oli/);
      //Comparaciones de listas
      expect(['avion', 'auto', 'moto']).toContain('moto');

    });
  });
});
