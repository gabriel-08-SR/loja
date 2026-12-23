/** "50.000,00" vira 50000. */
export const numero = (t: string) => Number(t.replace(/,\d{0,2}$/, '').replace(/\D/g, ''));

/** Coloca os pontos de milhar enquanto a pessoa digita. */
export function mascarar(campo: HTMLInputElement) {
  const n = Number(campo.value.replace(/,.*$/, '').replace(/\D/g, '').slice(0, 9));
  campo.value = n ? n.toLocaleString('pt-BR') : '';
}
