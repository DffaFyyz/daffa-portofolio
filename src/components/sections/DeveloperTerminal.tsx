import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { personal } from "../../data/personal";
import { projects, type Project } from "../../data/projects";
import { ProjectDetailModal } from "../projects/ProjectDetailModal";
import { useModal } from "../ui/useModal";
import { completeShell, homeDirectory, promptPath, runShell, type ShellResult } from "../../lib/terminal";
import { terminalFiles } from "../../data/terminal";

const commands = ["help", "ls", "pwd", "projects", "cd projects", "cd ..", "cat about.txt", "cat ~/stack.txt", "fastfetch", "clear", "exit"];
const focusStyle = "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

function TerminalWindow({ onClose }: { onClose: () => void }) {
  const dialogRef = useModal();
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const [cwd, setCwd] = useState(homeDirectory);
  const [entries, setEntries] = useState<{ command: string; cwd: string; result: ShellResult }[]>(() => [
    { command: "fastfetch", cwd: homeDirectory, result: runShell("fastfetch", homeDirectory, terminalFiles) },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [input, setInput] = useState("");
  const [cycle, setCycle] = useState<{ original: string; choices: string[]; index: number } | null>(null);
  const matches = cycle?.choices ?? completeShell(input, cwd, terminalFiles);
  const [project, setProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setProject(null), []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [entries]);

  const edit = (value: string) => {
    setCycle(null);
    setInput(value);
    setHistoryIndex(history.length);
  };

  const run = (raw: string) => {
    const command = raw.trim().slice(0, 120);
    if (!command) return;
    const result = runShell(command, cwd, terminalFiles);
    if (result.action === "exit") { onClose(); return; }
    const nextHistory = [...history, command].slice(-50);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length);
    setCycle(null);
    setDraft("");
    setInput("");
    setCwd(result.cwd);
    setEntries((previous) => result.action === "clear" ? [] : [...previous, { command, cwd, result }].slice(-50));
    inputRef.current?.focus();
    if (result.projectSlug) setProject(projects.find((item) => item.slug === result.projectSlug) ?? null);
  };

  const output = (result: ShellResult) => {
    switch (result.action) {
      case "projects":
        return <ul className="space-y-1">{projects.map((item, index) => (
          <li key={item.slug}>
            <button type="button" aria-haspopup="dialog" className={`${focusStyle} min-h-11 px-2 text-left text-white/85 hover:bg-white/5`}
              onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); setProject(item); }}>
              {String(index + 1).padStart(2, "0")} &nbsp;{item.title} ↗
            </button>
          </li>
        ))}</ul>;
      case "contact":
        return <ul className="space-y-2">
          <li><a className={`${focusStyle} inline-block py-2 underline underline-offset-4`} href={`mailto:${personal.email}`}>{personal.email}</a></li>
          <li><a className={`${focusStyle} inline-block py-2 underline underline-offset-4`} href={personal.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
          <li><a className={`${focusStyle} inline-block py-2 underline underline-offset-4`} href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
        </ul>;
      case "fastfetch":
        return <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <pre aria-hidden="true" className="text-white/80">{"       /\\\n      /  \\\n     / /\\ \\\n    / /  \\ \\\n   /_/    \\_\\"}</pre>
          <div className="min-w-0 space-y-1">
            <p className="text-white">{personal.name}</p>
            <p>Host: portfolio (simulated Linux shell)</p>
            <p>User: visitor</p>
            <p>{personal.role}</p>
            <p>Focus: {personal.focus}</p>
            <p>Location: {personal.location}</p>
            <p>Stack: cat ~/stack.txt</p>
          </div>
        </div>;
      default:
        return result.text ? <pre className="whitespace-pre-wrap break-words font-inherit">{result.text}</pre> : null;
    }
  };

  return createPortal(
    <>
      <dialog ref={dialogRef} aria-labelledby="developer-terminal-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-white/20 bg-[#080808] p-0 font-mono text-text-primary shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        onCancel={(event) => { event.preventDefault(); onClose(); }}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <h2 id="developer-terminal-title" className="min-w-0 break-all text-xs text-text-secondary">visitor@daffa:{promptPath(cwd)}</h2>
          <button type="button" aria-label="Close terminal" onClick={onClose} className={`${focusStyle} grid h-11 w-11 place-items-center hover:bg-white/5`}><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
        <div ref={outputRef} className="h-[min(48dvh,24rem)] overflow-y-auto overscroll-contain break-words px-4 py-5 text-xs leading-6 sm:px-6 sm:text-sm" role="log" aria-label="Terminal output" aria-live="polite" aria-relevant="additions">
          <p className="mb-5 text-text-muted">Read-only portfolio shell. Type help, or try ls and cd.</p>
          {entries.map((entry, index) => <div key={`${index}-${entry.command}`} className="mb-5">
            <p className="mb-2 break-all text-white"><span className="text-text-muted">visitor@daffa:{promptPath(entry.cwd)} $ </span>{entry.command}</p>
            <div className="text-text-secondary">{output(entry.result)}</div>
          </div>)}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 px-4 pt-3 text-xs text-text-muted sm:px-6">
          <p className="break-all">visitor@daffa:{promptPath(cwd)}</p>
          <span id="completion-hint" className="hidden sm:inline">Tab to complete · ↑ ↓ history</span>
          <span role="status" className="sr-only">
            {cycle ? `${input}, match ${cycle.index + 1} of ${matches.length}` : null}
          </span>
        </div>
        <form className="flex items-center gap-3 px-4 py-3 sm:px-6" onSubmit={(event) => { event.preventDefault(); run(input); }}>
          <label htmlFor="terminal-command" className="text-text-muted"><span aria-hidden="true">$</span><span className="sr-only">Terminal command</span></label>
          <input ref={inputRef} id="terminal-command" value={input} maxLength={120} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go"
            className="min-h-11 min-w-0 flex-1 rounded bg-transparent px-2 text-base outline-none focus-visible:ring-1 focus-visible:ring-white/40 sm:text-sm"
            placeholder="Type help…" aria-describedby="completion-hint" onChange={(event) => edit(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === "Tab") {
                const field = event.currentTarget;
                const next = cycle ? cycle.index + 1 : 0;
                // Preserve focus traversal on empty input, selection, Shift+Tab and after the last match.
                if (event.shiftKey || event.altKey || event.metaKey || event.ctrlKey ||
                    field.selectionStart !== input.length || next >= matches.length) {
                  setCycle(null);
                  return;
                }
                event.preventDefault();
                if (matches.length > 1) setCycle({ original: cycle?.original ?? input, choices: matches, index: next });
                setInput(matches[next]);
                setHistoryIndex(history.length);
                return;
              }
              if (event.key === "Escape" && cycle) {
                event.preventDefault();
                edit(cycle.original);
                return;
              }
              if (event.ctrlKey && event.key.toLowerCase() === "l") { event.preventDefault(); setEntries([]); return; }
              if (event.ctrlKey && event.key.toLowerCase() === "c") { event.preventDefault(); edit(""); return; }
              if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
              event.preventDefault();
              setCycle(null);
              if (!history.length || (event.key === "ArrowDown" && historyIndex === history.length)) return;
              if (historyIndex === history.length) setDraft(input);
              const next = Math.max(0, Math.min(history.length, historyIndex + (event.key === "ArrowUp" ? -1 : 1)));
              setHistoryIndex(next);
              setInput(next === history.length ? draft : history[next] ?? "");
            }} />
          <button type="submit" className={`${focusStyle} min-h-11 px-3 text-xs text-text-secondary hover:text-white`}>Run</button>
        </form>
        <div className="flex gap-1 overflow-x-auto border-t border-white/10 px-3 py-2 [scrollbar-width:thin] sm:flex-wrap" role="group" aria-label="Command suggestions">
          {matches.length ? matches.map((match, index) => (
            <button
              key={match}
              type="button"
              aria-label={`Complete: ${match}`}
              aria-current={cycle?.index === index ? "true" : undefined}
              className={`${focusStyle} min-h-11 shrink-0 px-3 text-left text-xs text-text-secondary hover:bg-white/5 hover:text-white aria-[current=true]:bg-white/10 aria-[current=true]:text-white`}
              onClick={() => { edit(match); inputRef.current?.focus(); }}
            >
              {match.match(/[^/]+\/?$/)?.[0] ?? match}
            </button>
          )) : commands.map((command) => (
            <button key={command} type="button" className={`${focusStyle} min-h-11 shrink-0 px-3 text-xs text-text-muted hover:bg-white/5 hover:text-white`} onClick={() => run(command)}>{command}</button>
          ))}
        </div>
      </dialog>
      <AnimatePresence>{project && <ProjectDetailModal key={project.slug} project={project} onClose={closeProject} />}</AnimatePresence>
    </>, document.body,
  );
}

export function DeveloperTerminal() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return <>
    <button type="button" aria-haspopup="dialog" className={`${focusStyle} text-link text-white`}
      onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); setOpen(true); }}>
      Open terminal <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
    {open && <TerminalWindow onClose={close} />}
  </>;
}
