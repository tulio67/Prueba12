import { TotalOrden } from '../../src/descuentos/totalOrden';

describe('TotalOrden', () => {
  test('es válido si el monto es mayor a 0', () => {
    expect(new TotalOrden(50).esVálido()).toBe(true);
    expect(new TotalOrden(0.01).esVálido()).toBe(true);
  });

  test('es inválido si el monto es menor o igual a 0', () => {
    expect(new TotalOrden(0).esVálido()).toBe(false);
    expect(new TotalOrden(-10).esVálido()).toBe(false);
  });

  test('clasifica rango correctamente', () => {
    expect(new TotalOrden(50).rango()).toBe('MENOR_100');
    expect(new TotalOrden(150).rango()).toBe('ENTRE_100_249');
    expect(new TotalOrden(300).rango()).toBe('MAYOR_IGUAL_250');
  });
});
