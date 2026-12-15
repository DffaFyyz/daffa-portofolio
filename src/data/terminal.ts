import { personal } from "./personal";
import { projects } from "./projects";
import { techGroups } from "./techStack";
import { homeDirectory, type VirtualFiles } from "../lib/terminal";

export const terminalFiles: VirtualFiles = {
  [`${homeDirectory}/about.txt`]: personal.about,
  [`${homeDirectory}/contact.txt`]: `Email: ${personal.email}\nGitHub: ${personal.github}\nLinkedIn: ${personal.linkedin}`,
  [`${homeDirectory}/stack.txt`]: techGroups.map(({ label, tools }) => `${label}: ${tools.join(", ")}`).join("\n"),
  [`${homeDirectory}/.profile`]: "# Portfolio shell: read-only virtual filesystem\n# Run fastfetch for a profile summary.",
  ...Object.fromEntries(projects.map((project) => [
    `${homeDirectory}/projects/${project.slug}/README.md`,
    `# ${project.title}\n\n${project.description}\n\nFocus: ${project.tags.join(", ")}\n\n${project.links?.map((link) => `${link.label}: ${link.href}`).join("\n") ?? ""}\nRun open . from this directory to view the project.`,
  ])),
};
