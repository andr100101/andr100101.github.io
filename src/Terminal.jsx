import { useEffect, useRef, useState } from 'react';
import { profile } from './content.js';
import { runTerminalCommand } from './terminalCommands.js';
import './terminal.css';

function Prompt() {
  return <span className="terminal-prompt" aria-hidden="true">admin@andre<span className="terminal-prompt-path">:~</span>$</span>;
}

export default function Terminal({ onClose }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndex = useRef(0);
  const draftRef = useRef('');
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState([]);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    inputRef.current.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    output.scrollTop = output.scrollHeight;
  }, [entries]);

  function submit(event) {
    event.preventDefault();
    const command = input.trim();
    if (!command) return;
    const result = runTerminalCommand(command, profile);
    historyRef.current.push(command);
    historyIndex.current = historyRef.current.length;
    draftRef.current = '';
    setInput('');
    if (result.action === 'exit') {
      onClose();
      return;
    }
    if (result.action === 'clear') {
      setEntries([]);
      setAnnouncement('Terminal limpo.');
      return;
    }
    setEntries((previous) => [...previous.slice(-99), { command, lines: result.lines }]);
    setAnnouncement(result.lines.map((line) => line.text).join('\n'));
  }

  function handleKeys(event) {
    if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
      setAnnouncement('Terminal limpo.');
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!historyRef.current.length) return;
      if (historyIndex.current === historyRef.current.length) draftRef.current = input;
      historyIndex.current = Math.max(0, historyIndex.current - 1);
      setInput(historyRef.current[historyIndex.current]);
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      historyIndex.current = Math.min(historyRef.current.length, historyIndex.current + 1);
      setInput(historyIndex.current === historyRef.current.length ? draftRef.current : historyRef.current[historyIndex.current]);
    }
  }

  return (
    <dialog className="terminal" ref={dialogRef} aria-labelledby="terminal-title" onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="terminal-titlebar">
        <span id="terminal-title">admin@andre: ~</span>
        <button className="terminal-close" type="button" onClick={onClose} aria-label="Fechar terminal">×</button>
      </div>
      <div className="terminal-output" ref={outputRef} role="region" aria-label="Histórico do terminal" tabIndex="0">
        {entries.map((entry, index) => (
          <div className="terminal-entry" key={index}>
            <div className="terminal-command"><Prompt /><span>{entry.command}</span></div>
            <div className="terminal-result">
              {entry.lines.map((line, lineIndex) => <p key={lineIndex}>{line.url
                ? <a href={line.url} target="_blank" rel="noopener noreferrer">{line.text}<span className="sr-only"> — abre em nova aba</span></a>
                : line.text}</p>)}
            </div>
          </div>
        ))}
        <form className="terminal-input-row" onSubmit={submit}>
          <label htmlFor="terminal-input"><Prompt /><span className="sr-only">Comando</span></label>
          <input ref={inputRef} id="terminal-input" className="terminal-input" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeys} autoComplete="off" autoCapitalize="none" spellCheck="false" maxLength="300" />
        </form>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
      <div className="terminal-bottom"><span>↑ ↓ histórico</span><span>Ctrl+L limpar</span><span>Esc sair</span></div>
    </dialog>
  );
}
