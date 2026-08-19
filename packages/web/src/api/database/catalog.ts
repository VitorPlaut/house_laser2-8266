/** Catálogo House Laser 2026 — extraído do catálogo oficial em PDF. */

export const CATEGORIES = [
  { slug: "termica", label: "Linha Térmica", tagline: "Copos, canecas e garrafas para uso pessoal e brindes corporativos." },
  { slug: "chimarrao", label: "Chimarrão, presentes & churrasco", tagline: "Produtos que combinam tradição, utilidade e personalização." },
  { slug: "corporativa", label: "Linha Corporativa", tagline: "Brindes para empresas, eventos, equipes e ações promocionais." },
] as const;

export type CatalogItem = {
  ref: string;
  name: string;
  description: string;
  category: string;
  image: string;
  featured?: boolean;
};

const raw: Array<[string, string, string, string, boolean?]> = [
  // ref, categoria, nome curto, descrição completa, destaque
  ["001", "termica", "Caneca térmica em inox 350ml", "Caneca térmica em inox com alça e tampa de acrílico para bebida quente ou gelada 350ml.", true],
  ["002", "termica", "Copo térmico para latas e long necks 420ml", "Copo térmico em inox ideal para latas e long necks, com duas tampas e abridor de garrafa 420ml.", true],
  ["003", "termica", "Copo térmico com caixa de som bluetooth 420ml", "Copo térmico em inox com caixa de som bluetooth LED, tampa e abridor de garrafa 420ml.", true],
  ["004", "termica", "Caneca térmica chopp 710ml", "Caneca térmica chopp ou cerveja, dupla camada em inox 710ml."],
  ["005", "termica", "Copo térmico com tampa e abridor 473ml", "Copo térmico com tampa e abridor de garrafa em inox para bebida quente ou gelada 473ml."],
  ["006", "termica", "Copo cuia térmico 350ml", "Copo cuia térmico em inox, serve para bebida quente ou gelada, com tampa de acrílico 350ml."],
  ["007", "termica", "Garrafa térmica com alça 800ml", "Garrafa térmica inox quente e frio, tampa antivazamento e alça 800ml."],
  ["008", "termica", "Garrafa térmica com termômetro digital 500ml", "Garrafa térmica em inox com termômetro digital LED e sensor de temperatura 500ml.", true],
  ["009", "termica", "Copo canudo térmico 420/1200ml", "Copo canudo térmico em inox com alça e tampa em acrílico, dois tamanhos 420/1200ml.", true],
  ["0010", "termica", "Copo térmico com display LED 500ml", "Copo térmico inox para café ou chá com display LED e sensor de temperatura na tampa 500ml."],
  ["0011", "termica", "Garrafa térmica bico flip 600/900ml", "Garrafa térmica inox com alça e bico flip 600/900ml."],
  ["0012", "termica", "Garrafa térmica squeeze 350/600/750ml", "Garrafa térmica inox squeeze com bico flip 350/600/750ml."],
  ["0013", "termica", "Garrafa squeeze inox colorida 500ml", "Garrafa de água ou chá térmica squeeze inox colorida 500ml."],
  ["0014", "termica", "Garrafa térmica 1000ml", "Garrafa térmica inox para bebida quente e gelada 1000ml."],
  ["0015", "termica", "Kit garrafa térmica + 4 canecas", "Kit com 1 garrafa térmica e 4 canecas em inox para café ou chá 500ml.", true],
  ["0016", "termica", "Kit cuia, bomba e garrafa térmica 1200ml", "Kit cuia, bomba e garrafa térmica de inox, ideal para tereré 1200ml."],
  ["0017", "termica", "Kit vinho 4 peças com estojo MDF", "Kit vinho com 4 peças, acompanha estojo em MDF, wine collar, tampa de bico, bico condutor, saca-rolhas metálico e jogo de baralho.", true],
  ["0018", "termica", "Kit vinho 5 peças em aço inox", "Kit vinho com 5 peças em aço inox: tampa de bico, bico condutor, saca-rolhas, wine collar, abridor de garrafa e estojo em formato de garrafa."],

  ["0019", "chimarrao", "Garrafa de alumínio 550ml", "Garrafa de alumínio 550 ml para personalização."],
  ["0020", "chimarrao", "Squeeze de alumínio 420ml", "Squeeze de alumínio 420 ml para personalização."],
  ["0021", "chimarrao", "Garrafa plástica 750ml", "Garrafa plástica 750 ml para personalização."],
  ["0022", "chimarrao", "Caneca em inox 180ml", "Caneca em inox 180ml para café e brindes."],
  ["0023", "chimarrao", "Caneca em inox 450ml", "Caneca em inox 450ml para café, chá e brindes."],
  ["0024", "chimarrao", "Bombas para chimarrão ou tereré", "Bombas para chimarrão ou tereré em inox ou colorida."],
  ["0025", "chimarrao", "Cuia de madeira modelo canudo", "Cuia de madeira modelo canudo, cor natural ou colorida."],
  ["0026", "chimarrao", "Cuia de madeira modelo bago", "Cuia de madeira modelo bago, cor natural ou colorida."],
  ["0027", "chimarrao", "Cuia de porongo pé de massa", "Cuia de porongo pé de massa. Personalizamos com logo, frase, desenho ou símbolo de time.", true],
  ["0028", "chimarrao", "Cuia de porongo pé de metal", "Cuia de porongo pé de metal. Personalizamos com logo, frase, desenho ou símbolo de time."],
  ["0029", "chimarrao", "Vira mate colorido", "Vira mate colorido para personalizar com a logo, frase ou desenho."],
  ["0030", "chimarrao", "Caneca em cerâmica para sublimação", "Caneca em cerâmica para sublimação, ideal para fotos e artes coloridas.", true],
  ["0031", "chimarrao", "Taça de vidro personalizada", "Taça de vidro para comemorações ou brindes corporativos."],
  ["0032", "chimarrao", "Kit chimarrão completo", "Kit chimarrão com cuia, tapa erva, garrafa térmica e porta erva. Personalizamos com logo ou nome.", true],
  ["0033", "chimarrao", "Kit churrasco garfo e faca", "Kit churrasco com garfo e faca."],
  ["0034", "chimarrao", "Kit churrasco 3 peças com estojo", "Kit churrasco com estojo, pegador, garfo e faca."],
  ["0035", "chimarrao", "Faca 9 polegadas cabo de madeira", "Faca 9 polegadas de inox com cabo de madeira."],
  ["0036", "chimarrao", "Tábua de carne em madeira", "Tábua de carne para churrasco em madeira.", true],

  ["0037", "corporativa", "Caderno ecológico com caneta", "Caderno ecológico com caneta, bloco de rascunho e marcador de páginas autoadesivo.", true],
  ["0038", "corporativa", "Bloco de anotação com marcadores", "Bloco de anotação com marcadores autoadesivos, clips e mini caneta."],
  ["0039", "corporativa", "Kit executivo ecológico 3 peças", "Kit executivo ecológico 3 peças: caderneta de bambu capa dura, caneta de bambu e um chaveiro.", true],
  ["0040", "corporativa", "Kit agenda em couro sintético", "Kit agenda em couro sintético para anotação com caneta metálica, cores vermelha e preta."],
  ["0041", "corporativa", "Conjunto caneta e lapiseira metálica", "Conjunto caneta e lapiseira metálica com estojo de metal.", true],
  ["0042", "corporativa", "Caneta esferográfica de metal", "Caneta esferográfica de metal, cores e modelos sortidos."],
  ["0043", "corporativa", "Mouse pad personalizado", "Mouse pad personalizado com a sua arte, logo ou frase."],
  ["0044", "corporativa", "Estojo organizador de joias", "Estojo organizador de brincos, colares e anéis."],
  ["0045", "corporativa", "Placa para identificação em inox", "Placa para identificação em inox, gravada a laser."],
  ["0046", "corporativa", "Lixeirinha automotiva em courino", "Lixeirinha automotiva em courino, ideal para brindes de concessionárias e frotas."],
  ["0047", "corporativa", "Chaveiro 3 em 1", "Chaveiro 3 em 1: cortador e lixa de unha e abridor de garrafa."],
  ["0048", "corporativa", "Chaveiro abridor personalizado", "Chaveiros abridor de garrafas e latas, personalizados com logo ou nome.", true],
  ["0049", "corporativa", "Nécessaire de PVC com plaquinha", "Nécessaire de PVC resistente à água com plaquinha metálica fixa."],
  ["0050", "corporativa", "Abridor de garrafa bambu", "Abridor de garrafa em bambu, gravação a laser."],
  ["0051", "corporativa", "Cabo USB retrátil 3 em 1", "Cabo USB retrátil 3 em 1 com extensão máxima de 1m. Conectores USB-C, Micro USB e Lightning em uma extremidade e USB-A na outra."],
];

export const catalog: CatalogItem[] = raw.map(([ref, category, name, description, featured], i) => ({
  ref,
  category,
  name,
  description,
  featured: Boolean(featured),
  image: `/images/products/ref-${String(i + 1).padStart(3, "0")}.png`,
}));

export const seedTestimonials = [
  {
    name: "Ana Paula Ribeiro",
    role: "RH · Metalúrgica em Chapecó",
    message:
      "Fizemos 120 kits com a logo da empresa para o fim de ano. Acabamento impecável e entrega antes do prazo combinado.",
    rating: 5,
    sortOrder: 1,
  },
  {
    name: "Rodrigo Menegatti",
    role: "Cliente · Kit chimarrão",
    message:
      "Presenteei meu pai com a cuia gravada com o escudo do time. Ele não acreditou no nível do detalhe da gravação.",
    rating: 5,
    sortOrder: 2,
  },
  {
    name: "Juliana Fontana",
    role: "Marketing · Cooperativa",
    message:
      "Atendimento pelo WhatsApp muito rápido, mandaram a prévia da arte no mesmo dia e ainda ajudaram a escolher o produto.",
    rating: 5,
    sortOrder: 3,
  },
  {
    name: "Marcos Deitos",
    role: "Cliente · Brindes de casamento",
    message:
      "Encomendamos 80 abridores personalizados para o casamento. Ficou elegante e todo mundo comentou.",
    rating: 5,
    sortOrder: 4,
  },
];
