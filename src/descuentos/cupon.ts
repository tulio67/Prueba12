export class Cupón {
  constructor(public código: string) {}

  esVálido(): boolean {
    return this.código.length >= 5 && this.código.length <= 10;
  }

  tipo(): 'DESC10' | 'OFERTA20' | 'CUMPLE30' | 'NO_RECONOCIDO' {
    switch (this.código) {
      case 'DESC10':
        return 'DESC10';
      case 'OFERTA20':
        return 'OFERTA20';
      case 'CUMPLE30':
        return 'CUMPLE30';
      default:
        return 'NO_RECONOCIDO';
    }
  }
}
