// Run: node checks/terminal.test.mjs (Node 22.18+).
import assert from "node:assert/strict";
import { completeShell, homeDirectory as home, promptPath, resolvePath, runShell } from "../src/lib/terminal.ts";

const files = {
  [`${home}/about.txt`]: "About me",
  [`${home}/.profile`]: "Hidden",
  [`${home}/space name.txt`]: "Quoted path",
  [`${home}/projects/demo/README.md`]: "Demo project",
};
let cwd = home;
const run = (command) => {
  const result = runShell(command, cwd, files);
  cwd = result.cwd;
  return result;
};
assert.equal(run("pwd").text, home);
assert.equal(run("whoami").text, "visitor");
assert.ok(!run("ls").text.includes(".profile"));
assert.ok(run("ls -la").text.includes(".profile"));
assert.equal(run("cat 'space name.txt'").text, "Quoted path");
assert.equal(run("cat space\\ name.txt").text, "Quoted path");
assert.equal(run("cd projects/demo").cwd, `${home}/projects/demo`);
assert.equal(run("cat README.md").text, "Demo project");
assert.equal(run("open .").projectSlug, "demo");
const snapshot = run("pwd");
assert.equal(run("cd ..").cwd, `${home}/projects`);
assert.equal(snapshot.text, `${home}/projects/demo`);
assert.equal(run("cd").cwd, home);
assert.match(run("cd about.txt").text, /Not a directory/);
assert.equal(cwd, home);
assert.match(run("cat projects").text, /Is a directory/);
assert.match(run("cat missing").text, /No such file/);
assert.match(run("cat __proto__").text, /No such file/);
assert.match(run("ls --invalid").text, /supported options/);
assert.match(run("echo 'unfinished").text, /unfinished quote/);
assert.match(run("ls; whoami").text, /not supported/);
assert.equal(run('echo "hello world"').text, "hello world");
assert.equal(run("fastfetch").action, "fastfetch");
assert.equal(run("neofetch").action, "fastfetch");
assert.equal(run("clear").action, "clear");
assert.equal(run("exit").action, "exit");
assert.match(run("sudo rm -rf /").text, /command not found/);
assert.equal(resolvePath("../../../../..", home), "/");
assert.equal(promptPath(`${home}/projects`), "~/projects");

const complete = (input, directory = home) => completeShell(input, directory, files);
assert.deepEqual(complete(""), []);
assert.deepEqual(complete("fa"), ["fastfetch"]);
assert.deepEqual(complete("c"), ["cat", "cd", "clear", "contact"]);
assert.deepEqual(complete("clear"), []);
assert.deepEqual(complete("cd p"), ["cd projects/"]);
assert.deepEqual(complete("cd ab"), []);
assert.deepEqual(complete("ls -a ~/pro"), ["ls -a ~/projects/"]);
assert.deepEqual(complete("ls /ho"), ["ls /home/"]);
assert.deepEqual(complete("cat .p"), ["cat .profile"]);
assert.ok(!complete("cat ").includes("cat .profile"));
assert.deepEqual(complete("cat about.txt  pr"), ["cat about.txt  projects/"]);
assert.deepEqual(complete("cat RE", `${home}/projects/demo`), ["cat README.md"]);
assert.deepEqual(complete("cat ../../ab", `${home}/projects/demo`), ["cat ../../about.txt"]);
assert.deepEqual(complete("cat missing/"), []);
assert.deepEqual(complete("ls; ca"), []);
assert.deepEqual(complete("echo test"), []);
assert.equal(run(complete("cat 'space n")[0]).text, "Quoted path");
assert.equal(run(complete("cat space\\ n")[0]).text, "Quoted path");
assert.equal(run(complete("open d")[0]).projectSlug, "demo");
assert.equal(run(complete("open projects/de")[0]).projectSlug, "demo");
console.info("Terminal shell checks passed");
