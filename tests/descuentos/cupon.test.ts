import { Cupón } from '../../src/descuentos/cupon';

describe('Cupón', () => {
  test('es válido si tiene entre 5 y 10 caracteres', () => {
    expect(new Cupón('PROMO123').esVálido()).toBe(true);
    expect(new Cupón('DESC10').esVálido()).toBe(true);
  });

  test('es inválido si tiene menos de 5 caracteres', () => {
    expect(new Cupón('ABC').esVálido()).toBe(false);
  });

  test('es inválido si tiene más de 10 caracteres', () => {
    expect(new Cupón('SUPERDESCUENTO2025').esVálido()).toBe(false);
  });

  test('identifica tipo de cupón reconocido', () => {
    expect(new Cupón('DESC10').tipo()).toBe('DESC10');
    expect(new Cupón('OFERTA20').tipo()).toBe('OFERTA20');
    expect(new Cupón('CUMPLE30').tipo()).toBe('CUMPLE30');
  });

  test('identifica cupón no reconocido', () => {
    expect(new Cupón('NAVIDAD').tipo()).toBe('NO_RECONOCIDO');
  });
});
