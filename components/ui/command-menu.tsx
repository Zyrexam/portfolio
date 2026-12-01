"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Copy,
  FileText,
  Globe,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Trophy,
} from "lucide-react";
import { EMAIL, GITHUB, LEETCODE, LINKEDIN, MEDIUM, RESUME } from "@/lib/links";
import { applyTheme } from "@/lib/theme";

const SECTIONS = [
  { id: "work", label: "Selected work", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "stack", label: "Stack", icon: Code2 },
  { id: "writing", label: "Research & writing", icon: BookOpen },
  { id: "contact", label: "Contact", icon: Mail },
];

const LINKS = [
  { label: "GitHub", href: GITHUB, icon: Code2 },
  { label: "LinkedIn", href: LINKEDIN, icon: Globe },
  { label: "LeetCode", href: LEETCODE, icon: Trophy },
  { label: "Medium", href: MEDIUM, icon: BookOpen },
  { label: "Résumé", href: RESUME, icon: FileText },
];

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] text-foreground outline-none data-[selected=true]:bg-muted";

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onRequest = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("open-command", onRequest);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", onRequest);
    };
  }, []);

  function go(section: string) {
    setOpen(false);
    router.push(`/#${section}`);
  }

  function external(href: string) {
    setOpen(false);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {}
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="command-popup fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm" />
        <Dialog.Popup className="command-popup fixed left-1/2 top-[12vh] z-[80] w-[min(92vw,620px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl outline-none">
          <Command label="Command menu">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input
                autoFocus
                placeholder="Jump to work, stack, links…"
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>
            <Command.List className="max-h-[min(62vh,440px)] overflow-y-auto overscroll-contain p-2">
              <Command.Empty className="px-3 py-10 text-center text-sm text-muted-foreground">
                Nothing matched.
              </Command.Empty>

              <Command.Group heading="Navigate">
                {SECTIONS.map((section) => (
                  <Command.Item key={section.id} value={section.label} onSelect={() => go(section.id)} className={itemClass}>
                    <section.icon className="size-4 text-muted-foreground" />
                    {section.label}
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="Elsewhere">
                {LINKS.map((link) => (
                  <Command.Item key={link.label} value={link.label} onSelect={() => external(link.href)} className={itemClass}>
                    <link.icon className="size-4 text-muted-foreground" />
                    {link.label}
                    <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="Actions">
                <Command.Item value="Copy email address" onSelect={copyEmail} className={itemClass}>
                  <Copy className="size-4 text-muted-foreground" />
                  {copied ? "Email copied" : "Copy email address"}
                </Command.Item>
                <Command.Item
                  value="Toggle theme"
                  onSelect={() => {
                    const isLight = document.documentElement.dataset.theme === "light";
                    applyTheme(isLight ? "dark" : "light");
                    setOpen(false);
                  }}
                  className={itemClass}
                >
                  <Sun className="size-4 text-muted-foreground" />
                  Switch theme
                  <Moon className="ml-auto size-3.5 text-muted-foreground" />
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
