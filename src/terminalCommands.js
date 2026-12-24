export const commandDescriptions = [
  ['help', 'Lista todos os comandos.'],
  ['tech', 'Mostra minhas tecnologias.'],
  ['media', 'Mostra minhas redes sociais.'],
  ['music', 'Lista músicas de que eu gosto.'],
  ['hobbies', 'Lista meus hobbies.'],
  ['about', 'Um pouco sobre mim.'],
  ['clear', 'Limpa a tela do terminal.'],
  ['exit', 'Fecha o terminal.'],
];

const textLines = (items) => items.map((text) => ({ text }));

// A small command dictionary: no shell, eval, network requests or system access.
export function runTerminalCommand(input, profile) {
  const words = input.trim().toLowerCase().split(/\s+/);
  const command = words[0];
  if (!command) return { lines: [] };
  if (!commandDescriptions.some(([name]) => name === command)) {
    return { lines: textLines([`${words[0]}: comando não encontrado. Digite help para ver as opções.`]) };
  }
  if (words.length > 1) return { lines: textLines([`Uso: ${command}`]) };

  switch (command) {
    case 'help':
      return { lines: textLines(commandDescriptions.map(([name, description]) => `${name.padEnd(9)} ${description}`)) };
    case 'tech':
      return { lines: textLines(profile.technologies) };
    case 'media':
      return { lines: profile.socials.length
        ? profile.socials.map(({ name, url }) => ({ text: `${name}: ${url}`, url }))
        : textLines(['Redes sociais ainda não informadas.']) };
    case 'music':
      return { lines: textLines(profile.favoriteMusic.length ? profile.favoriteMusic : ['Minhas músicas favoritas ainda serão adicionadas.']) };
    case 'hobbies':
      return { lines: textLines(profile.hobbies.length ? profile.hobbies : ['Meus hobbies ainda serão adicionados.']) };
    case 'about':
      return { lines: textLines([profile.terminalAbout || [profile.introduction, profile.description].filter(Boolean).join('\n\n') || 'Meu texto de apresentação ainda será adicionado.']) };
    case 'clear':
      return { action: 'clear', lines: [] };
    case 'exit':
      return { action: 'exit', lines: [] };
    default:
      return { lines: [] };
  }
}
