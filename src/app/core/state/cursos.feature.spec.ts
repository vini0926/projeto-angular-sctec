// cursos.feature.spec.ts - TESTES do reducer e dos selectors.
// São funções PURAS: não precisam de TestBed, tela nem internet. Rápidos e confiáveis.
import { ANGULAR, CURSOS_FALSOS, DADOS } from '../../../testing/cursos-falsos';
import { CursosActions } from './cursos.actions';
import { CursosState, cursosFeature, estadoInicial } from './cursos.feature';

describe('reducer de cursos', () => {
  const reducer = cursosFeature.reducer;

  it('carregar: liga o carregando e limpa o erro', () => {
    const antes: CursosState = { ...estadoInicial, erro: 'falhou' };

    const depois = reducer(antes, CursosActions.carregar());

    expect(depois.carregando).toBeTrue();
    expect(depois.erro).toBeNull();
  });

  it('carregarSucesso: guarda a lista e desliga o carregando', () => {
    // TODO 4: teste do reducer (siga o modelo do primeiro teste: Arrange, Act, Assert)
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   const antes: CursosState = { ...estadoInicial, carregando: true };
    //   const depois = reducer(antes, CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
    //   expect(depois.lista).toEqual(CURSOS_FALSOS);
    //   expect(depois.carregando).toBeFalse();
    const antes: CursosState = { ...estadoInicial, carregando: true };
    const depois = reducer(antes, CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
    expect(depois.lista).toEqual(CURSOS_FALSOS);
    expect(depois.carregando).toBeFalse();
  });

  it('inscrever: adiciona o id sem alterar o estado anterior', () => {
    // TODO 4: teste do reducer (siga o modelo do primeiro teste: Arrange, Act, Assert)
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   // Arrange (preparar)
    //   const antes: CursosState = { ...estadoInicial, inscritos: [1] };
    //   // Act (agir)
    //   const depois = reducer(antes, CursosActions.inscrever({ cursoId: 2 }));
    //   // Assert (verificar)
    //   expect(depois.inscritos).toEqual([1, 2]);
    //   expect(antes.inscritos).toEqual([1]); // imutabilidade
    const antes: CursosState = { ...estadoInicial, inscritos: [1] };
    const depois = reducer(antes, CursosActions.inscrever({ cursoId: 2 }));
    expect(depois.inscritos).toEqual([1, 2]);
    expect(antes.inscritos).toEqual([1]);
  });

  it('inscrever duas vezes não duplica', () => {
    // TODO 4: teste do reducer (siga o modelo do primeiro teste: Arrange, Act, Assert)
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   const antes: CursosState = { ...estadoInicial, inscritos: [1] };
    //   const depois = reducer(antes, CursosActions.inscrever({ cursoId: 1 }));
    //   expect(depois).toBe(antes); // o MESMO objeto: nada mudou
    const antes: CursosState = { ...estadoInicial, inscritos: [1] };
    const depois = reducer(antes, CursosActions.inscrever({ cursoId: 1 }));
    expect(depois).toBe(antes);
  });

  it('cancelarInscricao: remove só o id informado', () => {
    // TODO 4: teste do reducer (siga o modelo do primeiro teste: Arrange, Act, Assert)
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   const antes: CursosState = { ...estadoInicial, inscritos: [1, 2] };
    //   const depois = reducer(antes, CursosActions.cancelarInscricao({ cursoId: 1 }));
    //   expect(depois.inscritos).toEqual([2]);
    const antes: CursosState = { ...estadoInicial, inscritos: [1, 2] };
    const depois = reducer(antes, CursosActions.cancelarInscricao({ cursoId: 1 }));
    expect(depois.inscritos).toEqual([2]);
  });
});

describe('selectors de cursos', () => {
  // projector = a função de cálculo do selector, sem precisar de Store
  it('selectCursosInscritos devolve só os cursos inscritos', () => {
    // TODO 5: teste do selector usando .projector()
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   const resultado = cursosFeature.selectCursosInscritos.projector(CURSOS_FALSOS, [2]);
    //   expect(resultado).toEqual([DADOS]);
    const resultado = cursosFeature.selectCursosInscritos.projector(CURSOS_FALSOS, [2]);
    expect(resultado).toEqual([DADOS]);
  });

  it('selectCargaHorariaTotal soma as horas', () => {
    // TODO 5: teste do selector usando .projector()
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   const resultado = cursosFeature.selectCargaHorariaTotal.projector([ANGULAR, DADOS]);
    //   expect(resultado).toBe(200);
    const resultado = cursosFeature.selectCargaHorariaTotal.projector([ANGULAR, DADOS]);
    expect(resultado).toBe(200);
  });

  it('sem inscrições, a carga horária é zero', () => {
    // TODO 5: teste do selector usando .projector()
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   expect(cursosFeature.selectCargaHorariaTotal.projector([])).toBe(0);
    const resultado = cursosFeature.selectCargaHorariaTotal.projector([]);
    expect(resultado).toBe(0);
  });
});
