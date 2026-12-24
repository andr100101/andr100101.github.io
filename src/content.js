// Preencha sua apresentação e suas tecnologias aqui.
export const profile = {
  name: 'André Luiz Reis',
  introduction: 'Sou estagiário de TI na 1ª Vara da Justiça Federal de União da Vitória e desenvolvedor full stack, com 2 anos de experiência.',
  roles: [
    { icon: 'computer', title: 'Estagiário de TI', detail: '1ª Vara da Justiça Federal de União da Vitória' },
    {
      icon: 'gear',
      title: 'Desenvolvedor full stack',
      detail: '2 anos de experiência',
    },
    { icon: 'unespar', title: 'Sistemas de Informação — Unespar', detail: '3º ano de faculdade' },
  ],
  description: 'A tecnologia é muito mais do que parte da minha vida: é parte de quem sou, da minha personalidade e da minha formação. Desde sempre, vejo a tecnologia como uma ferramenta capaz de mudar completamente a forma como as pessoas interagem umas com as outras e enxergam o mundo.\n\nTento aplicar essa filosofia sempre que desenvolvo: criar algo que cative de alguma maneira, seja pela expressão artística em uma landing page, pela manipulação e organização das informações em um sistema interno ou pela persuasão do cliente em um marketplace digital.',
  technologies: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'Java', 'MySQL', 'SQL Server', 'PostgreSQL', 'HTML5', 'CSS3'],
  whatsapp: '554185414725',
  email: 'andreluizreis2906@gmail.com',
  whatsappMessage: 'Olá, André! Gostaria de conversar sobre um projeto.',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/andre.sql/' },
    { name: 'Strava', url: 'https://www.strava.com/athletes/141533387' },
    { name: 'GitHub', url: 'https://github.com/andr100101' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/andrreis/' },
  ],
  favoriteMusic: [
    'On a Plain — Nirvana',
    'A Revolta dos Dândis — Engenheiros do Hawaii',
    'Wuthering Heights — Kate Bush',
    'Dreams — Fleetwood Mac',
    'Roulette — System of a Down',
    'The Emptiness Machine — Linkin Park',
    'Panis et Circenses — Os Mutantes',
    'Wish You Were Here — Pink Floyd',
    'Chiquitita — ABBA',
    'Lay All Your Love on Me — ABBA',
    'Freak on a Leash — Korn',
  ],
  hobbies: ['Ciclismo', 'Corrida', 'Música', 'Tecnologia', 'Viagens', 'Xadrez'],
  terminalAbout: '',
};

export const technologyColors = {
  React: { background: '#61DAFB', foreground: '#111111' },
  'Node.js': { background: '#5FA04E', foreground: '#111111' },
  JavaScript: { background: '#F7DF1E', foreground: '#111111' },
  TypeScript: { background: '#3178C6', foreground: '#FFFFFF' },
  Java: { background: '#ED8B00', foreground: '#111111' },
  MySQL: { background: '#4479A1', foreground: '#FFFFFF' },
  'SQL Server': { background: '#CC2927', foreground: '#FFFFFF' },
  PostgreSQL: { background: '#4169E1', foreground: '#FFFFFF' },
  HTML5: { background: '#E34F26', foreground: '#111111' },
  CSS3: { background: '#1572B6', foreground: '#FFFFFF' },
};

export const projects = [
  {
    id: 'ceramica',
    title: 'Cerâmica do Porto',
    url: 'https://ceramica-do-porto.vercel.app/',
    domain: 'ceramica-do-porto.vercel.app',
    image: '/assets/ceramica-scroll.webp',
    imageAlt: 'Site da Cerâmica do Porto, com a fábrica em destaque e acesso ao catálogo',
    description: 'Uma vitrine para os materiais da empresa. O visitante conhece os produtos, consulta o catálogo e solicita um orçamento pelo WhatsApp.',
  },
  {
    id: 'marli',
    title: 'Marli Peterhans',
    url: 'https://marlipeterhanscorretora.com.br/',
    domain: 'marlipeterhanscorretora.com.br',
    image: '/assets/marli-scroll.webp',
    imageAlt: 'Site da corretora Marli Peterhans, com apresentação de imóveis em Paula Freitas e região',
    description: 'Um espaço para reunir imóveis, apresentar os serviços da corretora e facilitar o contato de quem procura uma oportunidade em Paula Freitas e região.',
  },
  {
    id: 'pisca',
    title: 'Pisca Estúdio Automotivo',
    url: 'https://piscaestudioautomotivo.com.br/',
    domain: 'piscaestudioautomotivo.com.br',
    image: '/assets/pisca-scroll-2.webp',
    imageAlt: 'Site do Pisca Estúdio Automotivo, com os serviços de estética automotiva e os resultados antes e depois',
    description: 'Uma página para o estúdio de estética automotiva. O visitante conhece os serviços, vê os resultados antes e depois e fala direto pelo WhatsApp.',
  },
];

export const benefits = [
  {
    title: ['Apresentar', 'o seu negócio.'],
    description: 'Explique o que você faz, para quem e por que escolher sua empresa. Reúna sua história, seus serviços e seus diferenciais em um só lugar.',
  },
  {
    title: ['Colocar seus', 'produtos à vista.'],
    description: 'Organize fotos e descrições em um catálogo. O cliente conhece as opções antes de entrar em contato e chega com uma ideia mais clara do que precisa.',
  },
  {
    title: ['Facilitar', 'o orçamento.'],
    description: 'Deixe o WhatsApp ou outro canal de atendimento fácil de encontrar. Assim, o visitante consegue tirar dúvidas ou pedir um orçamento com poucos cliques.',
  },
  {
    title: ['Dar segurança', 'para escolher.'],
    description: 'Mostre informações atualizadas, trabalhos realizados e formas de contato. Isso ajuda o cliente a conhecer sua empresa antes de tomar uma decisão.',
  },
  {
    title: ['Ajudar você', 'a ser encontrado.'],
    description: 'Um site bem estruturado ajuda os buscadores a entender seu negócio. Conteúdo útil e atualizado contribui para sua presença nas buscas ao longo do tempo.',
  },
  {
    title: ['Funcionar bem.', 'Em qualquer tela.'],
    description: 'Adapte o conteúdo ao celular, tablet e computador. Textos legíveis, imagens bem posicionadas e botões acessíveis tornam a navegação mais simples.',
  },
];
