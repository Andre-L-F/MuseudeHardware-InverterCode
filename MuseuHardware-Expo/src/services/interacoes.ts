import type { Era } from '../types/Era';

const apiBaseUrl = (
  process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8080'
).replace(/\/+$/, '');

const sessaoId = `anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** Registra somente a entrada do visitante em uma era. O horário é definido pelo servidor. */
export async function registrarAcessoEra(era: Pick<Era, 'id' | 'periodRange'>): Promise<void> {
  const response = await fetch(`${apiBaseUrl}/api/interacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessaoId,
      tipoEvento: 'ACESSO_PERIODO',
      telaOuFase: era.id,
      periodo: era.periodRange,
      eixoTematico: 'Hardware',
    }),
  });

  if (!response.ok) {
    throw new Error(`O backend respondeu com HTTP ${response.status}.`);
  }
}
