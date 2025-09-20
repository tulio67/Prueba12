import { Cupón } from './cupon';
import { TotalOrden } from './totalOrden';

export class ValidadorDescuento {
  constructor(private cupón: Cupón, private orden: TotalOrden) {}

  calcularMontoFinal(): number {
    if (!this.orden.esVálido()) {
      throw new Error('Total inválido');
    }

    if (!this.cupón.esVálido()) {
      return this.orden.monto;
    }

    const tipo = this.cupón.tipo();
    const monto = this.orden.monto;

    switch (tipo) {
      case 'DESC10':
        return monto >= 100 ? monto * 0.9 : monto;
      case 'OFERTA20':
        return monto >= 250 ? monto * 0.8 : monto;
      case 'CUMPLE30':
        return monto * 0.7;
      default:
        return monto;
    }
  }
}
