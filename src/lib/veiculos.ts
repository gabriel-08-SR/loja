import dados from '../data/estoque.json';

export interface Veiculo {
  id: number;
  tipo: 'carro' | 'moto';
  marca: string;
  modelo: string;
  versao: string;
  anoFabricacao: number;
  anoModelo: number;
  km: number | null;
  preco: number | null;
  cor: string;
  combustivel: string;
  cambio: string | null;
  destaque: boolean;
  opcionais: string[];
  fotos: string[];
}

export const estoque = dados as Veiculo[];

export const nomeDe = (v: Veiculo) => [v.marca, v.modelo, v.versao].filter(Boolean).join(' ');

export const slugDe = (v: Veiculo) =>
  `${nomeDe(v)} ${v.anoModelo} ${v.id}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

export const linkDe = (v: Veiculo) => `/veiculo/${slugDe(v)}`;

export const reais = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export const precoDe = (v: Veiculo) => (v.preco ? reais(v.preco) : 'Consulte o preço');

export const kmDe = (v: Veiculo) =>
  v.km === null ? 'Km sob consulta' : `${v.km.toLocaleString('pt-BR')} km`;

/** O servidor de fotos guarda cada imagem em P, M e B. Outros endereços passam direto. */
export const foto = (url: string, tamanho: 'P' | 'M' | 'B') =>
  url.includes('carro57.com.br') ? url.replace('_B_', `_${tamanho}_`) : url;

export const marcas = [...new Set(estoque.map((v) => v.marca))].sort();
