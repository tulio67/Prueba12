export class TotalOrden {
  constructor(public monto: number) {}

  esVálido(): boolean {
    return this.monto > 0;
  }

  rango(): 'MENOR_100' | 'ENTRE_100_249' | 'MAYOR_IGUAL_250' {
    if (this.monto < 100) return 'MENOR_100';
    if (this.monto < 250) return 'ENTRE_100_249';
    return 'MAYOR_IGUAL_250';
  }
}
