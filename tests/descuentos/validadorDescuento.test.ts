import { Cupón } from '../../src/descuentos/cupon';
import { TotalOrden } from '../../src/descuentos/totalOrden';
import { ValidadorDescuento } from '../../src/descuentos/validadorDescuento';

describe('ValidadorDescuento', () => {
  test('aplica 10% con DESC10 y total >= 100', () => {
    const validador = new ValidadorDescuento(new Cupón('DESC10'), new TotalOrden(150));
    expect(validador.calcularMontoFinal()).toBeCloseTo(135);
  });

  test('no aplica 10% con DESC10 y total < 100', () => {
    const validador = new ValidadorDescuento(new Cupón('DESC10'), new TotalOrden(80));
    expect(validador.calcularMontoFinal()).toBe(80);
  });

  test('aplica 20% con OFERTA20 y total >= 250', () => {
    const validador = new ValidadorDescuento(new Cupón('OFERTA20'), new TotalOrden(300));
    expect(validador.calcularMontoFinal()).toBeCloseTo(240);
  });

  test('no aplica 20% con OFERTA20 y total < 250', () => {
    const validador = new ValidadorDescuento(new Cupón('OFERTA20'), new TotalOrden(200));
    expect(validador.calcularMontoFinal()).toBe(200);
  });

  test('aplica 30% con CUMPLE30 sin importar total', () => {
    const validador = new ValidadorDescuento(new Cupón('CUMPLE30'), new TotalOrden(50));
    expect(validador.calcularMontoFinal()).toBeCloseTo(35);
  });

  test('no aplica descuento con cupón no reconocido', () => {
    const validador = new ValidadorDescuento(new Cupón('NAVIDAD'), new TotalOrden(100));
    expect(validador.calcularMontoFinal()).toBe(100);
  });

  test('no aplica descuento con cupón inválido', () => {
    const validador = new ValidadorDescuento(new Cupón('X'), new TotalOrden(100));
    expect(validador.calcularMontoFinal()).toBe(100);
  });

  test('lanza error si el total es inválido', () => {
    const validador = new ValidadorDescuento(new Cupón('CUMPLE30'), new TotalOrden(0));
    expect(() => validador.calcularMontoFinal()).toThrow('Total inválido');
  });
});
