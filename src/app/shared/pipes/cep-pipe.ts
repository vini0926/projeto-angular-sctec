// cep-pipe.ts - PIPE PERSONALIZADO (Semana 5): "88010000" -> "88010-000" na hora de exibir.
// Semana 6: mudou de pipes/ para shared/pipes/ -> é reutilizável por qualquer feature.
import { Pipe, PipeTransform } from '@angular/core';

// TODO 2 (parte B - VERDE): só mexa aqui DEPOIS de ver os testes vermelhos.
@Pipe({ name: 'cep' })
export class CepPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    const texto = valor ?? '';
    const numeros = texto.replace(/\D/g, '');
    if (numeros.length !== 8) {
      return texto; // não é um CEP completo: mostra como veio
    }
    return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
  }
}
