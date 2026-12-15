export const homeDirectory = "/home/visitor";
export type VirtualFiles = Record<string, string>;
export type ShellResult = { cwd: string; text: string; action?: "clear" | "exit" | "fastfetch" | "projects" | "contact"; projectSlug?: string };

const actions = ["clear", "exit", "fastfetch", "neofetch", "projects", "contact"];
const commands = ["help", "ls", "cd", "pwd", "cat", "whoami", "echo", "open", "about", ...actions].sort();

export function resolvePath(path: string, cwd: string) {
  const expanded = path === "~" || path.startsWith("~/") ? homeDirectory + path.slice(1) : path;
  const parts: string[] = [];
  for (const part of (expanded.startsWith("/") ? expanded : `${cwd}/${expanded}`).split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}

export function promptPath(cwd: string) {
  return cwd === homeDirectory || cwd.startsWith(homeDirectory + "/") ? "~" + cwd.slice(homeDirectory.length) : cwd;
}

function tokenize(input: string, completing = false) {
  const words: string[] = [];
  let word = "", quote = "", escaped = false, started = false;
  let offset = 0, tokenStart = 0;
  for (const character of input) {
    offset += character.length;
    if (escaped) { word += character; escaped = false; continue; }
    if (character === "\\" && quote !== "'") { escaped = true; started = true; continue; }
    if (quote) {
      if (character === quote) quote = "";
      else word += character;
    } else if (character === "'" || character === '"') { quote = character; started = true; }
    else if (/\s/.test(character)) {
      if (started) words.push(word);
      word = ""; started = false;
      tokenStart = offset;
    } else {
      if ("|;&<>`".includes(character)) throw new Error("shell: pipes, redirects, and command chaining are not supported");
      word += character; started = true;
    }
  }
  if (!completing && (quote || escaped)) throw new Error("shell: unfinished quote or escape");
  if (started || completing) words.push(word);
  return { words, tokenStart };
}

function directoryEntries(path: string, files: VirtualFiles) {
  const prefix = path === "/" ? "/" : path + "/";
  const entries = new Set<string>();
  for (const file of Object.keys(files)) {
    if (!file.startsWith(prefix)) continue;
    const rest = file.slice(prefix.length);
    const slash = rest.indexOf("/");
    entries.add(slash < 0 ? rest : rest.slice(0, slash + 1));
  }
  return [...entries].sort();
}

// Return complete input lines, so keyboard and touch suggestions use identical escaping.
export function completeShell(input: string, cwd: string, files: VirtualFiles): string[] {
  if (!input.trim()) return [];
  let parsed;
  try { parsed = tokenize(input, true); } catch { return []; }
  const { words, tokenStart } = parsed;
  const token = words.pop()!;
  const [command, ...args] = words;
  const before = input.slice(0, tokenStart);
  let candidates: string[];
  if (!command) {
    candidates = commands.filter((name) => name.startsWith(token));
  } else {
    if (!["cat", "cd", "ls", "open"].includes(command)) return [];
    if (command !== "cat" && args.some((arg) => command !== "ls" || !/^-[al]+$/.test(arg))) return [];
    if (command === "ls" && token.startsWith("-")) {
      candidates = ["-a", "-l", "-la"].filter((flag) => flag.startsWith(token));
    } else if (token === "~" || token === "..") {
      candidates = [token + "/"];
    } else {
      const split = token.lastIndexOf("/") + 1;
      const parent = token.slice(0, split);
      const prefix = token.slice(split);
      const foldersOnly = command === "cd" || command === "open";
      candidates = directoryEntries(resolvePath(parent, cwd), files)
        .filter((name) => name.startsWith(prefix) && (!name.startsWith(".") || prefix.startsWith(".")))
        .filter((name) => !foldersOnly || name.endsWith("/"))
        .map((name) => parent + name);
      if (command === "open" && cwd === homeDirectory && !parent && !candidates.length) {
        candidates = directoryEntries(`${homeDirectory}/projects`, files)
          .filter((name) => name.startsWith(prefix) && name.endsWith("/"))
          .map((name) => `projects/${name}`);
      }
    }
  }
  return candidates
    .map((candidate) => before + candidate.replace(/[\s\\'"]/g, "\\$&"))
    .filter((line) => line !== input && line.length <= 120);
}

export function runShell(input: string, cwd: string, files: VirtualFiles): ShellResult {
  const result: ShellResult = { cwd, text: "" };
  let words: string[];
  try { words = tokenize(input).words; } catch (error) { return { ...result, text: (error as Error).message }; }
  const [command, ...args] = words;
  if (!command) return result;
  const isFile = (path: string) => Object.prototype.hasOwnProperty.call(files, path);
  const isDirectory = (path: string) => Object.keys(files).some((file) => file.startsWith(path === "/" ? "/" : path + "/"));
  const error = (message: string) => ({ ...result, text: `${command}: ${message}` });
  if (command === "help") return { ...result, text: `Tab                  Complete a command or path
↑ / ↓                Recall command history
ls [-a] [-l] [path]   List files
cd [path]            Change directory (.., ~, / supported)
pwd                  Print working directory
cat <file...>        Read files
whoami               Print username
echo [text...]       Print text
fastfetch / neofetch Profile summary
open <project-dir>   Open a project preview
about / projects / contact  Portfolio shortcuts
clear / exit         Clear screen / close terminal

Try: ls, cd projects, ls, cd retentio, cat README.md, open .
Read-only virtual filesystem; no real OS or shell access.` };
  if (command === "echo") return { ...result, text: args.join(" ") };
  if (command === "cd") {
    if (args.length > 1) return error("too many arguments");
    const path = resolvePath(args[0] ?? "~", cwd);
    if (!isDirectory(path)) return error(`${args[0] ?? "~"}: ${isFile(path) ? "Not a directory" : "No such file or directory"}`);
    return { ...result, cwd: path };
  }
  if (command === "pwd" || command === "whoami") {
    if (args.length) return error("this command takes no arguments");
    return { ...result, text: command === "pwd" ? cwd : "visitor" };
  }
  if (command === "ls") {
    const flags = args.filter((arg) => arg.startsWith("-"));
    if (flags.some((flag) => !/^-[al]+$/.test(flag))) return error("supported options: -a, -l, -la");
    const paths = args.filter((arg) => !arg.startsWith("-"));
    if (paths.length > 1) return error("provide one path at a time");
    const path = resolvePath(paths[0] ?? ".", cwd);
    if (isFile(path)) return { ...result, text: path.split("/").pop()! };
    if (!isDirectory(path)) return error(`${paths[0]}: No such file or directory`);
    const names = directoryEntries(path, files);
    const all = flags.some((flag) => flag.includes("a"));
    const list = (all ? ["./", "../", ...names] : names.filter((name) => !name.startsWith("."))).map((name) => {
      const directory = name.endsWith("/");
      return flags.some((flag) => flag.includes("l")) ? `${directory ? "dr-xr-xr-x" : "-r--r--r--"} visitor visitor  ${name}` : name;
    });
    return { ...result, text: list.join("\n") };
  }
  if (command === "cat" || command === "about") {
    const targets = command === "about" ? [`${homeDirectory}/about.txt`] : args;
    if (!targets.length) return error("missing file operand");
    return { ...result, text: targets.map((target) => {
      const path = resolvePath(target, cwd);
      return isFile(path) ? files[path] : `cat: ${target}: ${isDirectory(path) ? "Is a directory" : "No such file or directory"}`;
    }).join("\n") };
  }
  if (command === "open") {
    if (args.length > 1) return error("provide one project directory");
    const path = resolvePath(args[0] ?? ".", cwd);
    const match = path.match(/^\/home\/visitor\/projects\/([^/]+)$/);
    if (!match || !isDirectory(path)) return error("choose a project directory under ~/projects");
    return { ...result, projectSlug: match[1], text: `Opening ${match[1]}…` };
  }
  if (actions.includes(command)) {
    if (args.length) return error("this command takes no arguments");
    return { ...result, action: (command === "neofetch" ? "fastfetch" : command) as ShellResult["action"] };
  }
  return { ...result, text: `${command}: command not found. Type help.` };
}
