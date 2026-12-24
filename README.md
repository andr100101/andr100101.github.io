# André Luiz Reis

Site em React e Vite, com o visual do protótipo aprovado.

## Desenvolvimento

Requer Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev
```

Abra o endereço local exibido no terminal. As alterações em `src/` aparecem durante o desenvolvimento.

## Editar

- `src/content.js`: apresentação, tecnologias, projetos e contatos.
- `src/App.jsx`: componentes e estrutura das seções.
- `src/styles.css`: cores, tipografia, pulsos do botão e estilos responsivos.
- `src/usePointerEffects.js`: proximidade do mouse e inclinação dos projetos.
- `public/assets/`: capturas dos sites.

A apresentação, as tecnologias e os contatos já estão preenchidos.

## Build

```sh
npm run build
npm run preview
```

O Vite gera a pasta `dist/`. Ela contém o site pronto para hospedagem; não é preciso converter o projeto para HTML manualmente.

## GitHub Pages

O workflow em `.github/workflows/static.yml` instala as dependências, gera o build e publica somente `dist/` quando houver um push para `main` ou uma execução manual. No GitHub, selecione **Settings → Pages → Source → GitHub Actions**, se essa opção ainda não estiver configurada.

`base: '/'` corresponde ao site de usuário `andr100101.github.io`. `dist/` e `node_modules/` ficam fora do Git. O build local não faz commit, push ou publicação.

## Terminal fictício

Passe o mouse sobre André para destacar o nome. Cinco cliques abrem o terminal como `admin`. Digite `help` para ver os comandos; as setas percorrem o histórico, Ctrl+L limpa a tela e Esc fecha a janela.

Redes sociais, músicas favoritas, hobbies e o texto do comando `about` ficam em `src/content.js`. As redes e os hobbies já estão preenchidos. As músicas estão aguardando preenchimento; o comando about usa a apresentação da página, a menos que terminalAbout seja definido. O terminal é uma simulação visual e não executa comandos do sistema.

A logo em `public/assets/unespar.svg` usa os traçados vetoriais do manual oficial da Unespar (página 3), sem fundo, com as cores adaptadas ao site (#00FF16 e #efefeb): https://www.unespar.edu.br/a_unespar/institucional/manual-de-identidade-visual-da-unespar/unespar_identidadevisual.pdf
