import { ArrowUp } from "lucide-react";
import { Monogram } from "../components/ui/Monogram";
import { personal } from "../data/personal";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-7">
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-text-muted sm:text-sm">
        <p className="flex items-center gap-4">
          <span aria-hidden="true" className="hidden text-white md:block"><Monogram /></span>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <p className="order-last w-full lg:order-none lg:w-auto">Built with React, TypeScript and Tailwind CSS.</p>
        <a href="#top" className="group inline-flex min-h-11 items-center gap-2 text-text-secondary hover:text-white">
          Back to top <ArrowUp size={16} className="transition-transform motion-safe:group-hover:-translate-y-1" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
