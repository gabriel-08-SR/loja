import loja from '../data/loja.json';

export const whats = (mensagem: string) =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Abre o WhatsApp; se o navegador bloquear a nova aba, segue na mesma. */
export function abrirWhats(mensagem: string) {
  const aba = window.open(whats(mensagem), '_blank');
  if (aba) aba.opener = null;
  else window.location.href = whats(mensagem);
}
