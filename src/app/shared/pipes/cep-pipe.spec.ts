// cep-pipe.spec.ts - TESTE UNITÁRIO de um pipe: classe simples, não precisa de TestBed.
import { CepPipe } from './cep-pipe';

describe('CepPipe', () => {
  const pipe = new CepPipe();

  it('formata 8 números como 00000-000', () => {
    expect(pipe.transform('88010000')).toBe('88010-000');
  });

  it('devolve texto vazio quando não há CEP', () => {
    // TODO 2 (parte A - VERMELHO): descreva o comportamento que o pipe PRECISA ter
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   expect(pipe.transform('')).toBe('');
    //   expect(pipe.transform(null)).toBe('');
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });

  it('não inventa traço em um CEP incompleto', () => {
    // TODO 2 (parte A - VERMELHO): descreva o comportamento que o pipe PRECISA ter
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   expect(pipe.transform('8801')).toBe('8801');
    expect(pipe.transform('8801')).toBe('8801');
  });

  it('não duplica o traço de um CEP já formatado', () => {
    // TODO 2 (parte A - VERMELHO): descreva o comportamento que o pipe PRECISA ter
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   expect(pipe.transform('88010-000')).toBe('88010-000');
    expect(pipe.transform('88010-000')).toBe('88010-000');
  });
});
