import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  CornerDownLeft,
  Factory,
  FileText,
  Images,
  MessageSquare,
  Phone,
  Search,
  User,
  Wrench,
} from "lucide-react";
import {
  company,
  contact,
  experience,
  financial,
  home,
  nav,
  portfolio,
  team,
  thumb,
} from "@/lib/content";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { OPEN_SEARCH_EVENT, openContact } from "@/lib/ui";
import { industries, program, programPath, servicePath, services } from "@/lib/service";

const pageTitles: Record<string, string> = {
  [servicePath]: "Commercial & industrial electrical service",
  "/about/experience": experience.title,
  "/about/financial-ability": financial.title,
  "/great-people-do-great-work": team.title,
  "/portfolio": portfolio.title,
  "/contact": contact.title,
};

function Item({
  value,
  onSelect,
  icon,
  title,
  meta,
}: {
  value: string;
  onSelect: () => void;
  icon: ReactNode;
  title: string;
  meta?: string | undefined;
}) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="group flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm outline-none rounded-md data-[selected=true]:bg-brand-soft"
    >
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white text-muted-foreground group-data-[selected=true]:border-brand/30 group-data-[selected=true]:text-brand">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-foreground">{title}</span>
        {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
      </span>
      <CornerDownLeft className="h-4 w-4 text-brand opacity-0 group-data-[selected=true]:opacity-100" />
    </Command.Item>
  );
}

const heading =
  "[&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-muted-foreground";

/** Site-wide search (⌘K / Ctrl+K or "/") across pages, projects, experience and team. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest(
        "input, textarea, [contenteditable]",
      );
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[12vh] max-w-xl translate-y-0 gap-0 overflow-hidden rounded-lg border p-0 shadow-[0_30px_60px_-20px_rgb(10_34_64/0.35)] sm:top-[14vh] [&>button]:hidden">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">{company.name}</DialogDescription>
        <Command loop className={heading}>
          <div className="flex items-center gap-3 border-b px-4">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              autoFocus
              placeholder="Search"
              className="h-14 w-full bg-transparent text-[0.9375rem] outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded-md border text-xs bg-surface px-1.5 py-0.5 text-muted-foreground sm:block">
              esc
            </kbd>
          </div>
          <Command.List className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2">
            <Command.Empty className="px-3 py-8 text-center text-sm text-muted-foreground">
              —
            </Command.Empty>

            <Command.Group heading="Menu">
              <Item
                value="home"
                onSelect={() => run(() => navigate({ to: "/" }))}
                icon={<FileText className="h-4 w-4" />}
                title="Home"
                meta={home.title}
              />
              {nav.map((n) => (
                <Item
                  key={n.to}
                  value={`${n.label} ${pageTitles[n.to] ?? ""}`}
                  onSelect={() => run(() => navigate({ to: n.to }))}
                  icon={<FileText className="h-4 w-4" />}
                  title={n.label}
                  meta={pageTitles[n.to]}
                />
              ))}
            </Command.Group>

            <Command.Group heading="Service">
              <Item
                value={`service ${program.label} maintenance contract plan`}
                onSelect={() => run(() => navigate({ to: programPath }))}
                icon={<FileText className="h-4 w-4" />}
                title={program.label}
                meta={program.title}
              />
              {services.map((s) => (
                <Item
                  key={s.id}
                  value={`service ${s.title}`}
                  onSelect={() => run(() => navigate({ to: servicePath, hash: s.id }))}
                  icon={<Wrench className="h-4 w-4" />}
                  title={s.title}
                  meta="Service Department"
                />
              ))}
              {industries.map((i) => (
                <Item
                  key={i.id}
                  value={`industry ${i.title}`}
                  onSelect={() => run(() => navigate({ to: servicePath, hash: "industries" }))}
                  icon={<Factory className="h-4 w-4" />}
                  title={i.title}
                  meta="Industries we serve"
                />
              ))}
            </Command.Group>

            <Command.Group heading={contact.label}>
              <Item
                value={`phone ${company.phone}`}
                onSelect={() => run(() => (window.location.href = company.phoneHref))}
                icon={<Phone className="h-4 w-4" />}
                title={company.phone}
                meta={`Phone: ${company.phone}`}
              />
              {contact.inquiryTypes.map((t) => (
                <Item
                  key={t}
                  value={`${contact.title} ${t}`}
                  onSelect={() => run(() => openContact(t))}
                  icon={<MessageSquare className="h-4 w-4" />}
                  title={t}
                  meta={contact.inquiryLabel}
                />
              ))}
            </Command.Group>

            <Command.Group heading={portfolio.label}>
              {portfolio.groups.flatMap((g) =>
                g.projects.map((p) => (
                  <Item
                    key={p.slug}
                    value={`${p.name} ${g.heading}`}
                    onSelect={() =>
                      run(() =>
                        navigate({ to: "/portfolio/$project", params: { project: p.slug } }),
                      )
                    }
                    icon={
                      <img
                        src={thumb(p.images[0] ?? "")}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    }
                    title={p.name}
                    meta={g.heading}
                  />
                )),
              )}
            </Command.Group>

            <Command.Group heading={experience.label}>
              {experience.projects.map((x, i) => (
                <Item
                  key={x.name}
                  value={`${x.name} ${x.text}`}
                  onSelect={() =>
                    run(() => navigate({ to: "/about/experience", hash: `project-${i + 1}` }))
                  }
                  icon={<Building2 className="h-4 w-4" />}
                  title={x.name}
                  meta={experience.title}
                />
              ))}
            </Command.Group>

            <Command.Group heading="Our Team">
              {team.members.map((m) => (
                <Item
                  key={m.slug}
                  value={`${m.name} ${m.role}`}
                  onSelect={() =>
                    run(() =>
                      m.sections
                        ? navigate({
                            to: "/great-people-do-great-work/$member",
                            params: { member: m.slug },
                          })
                        : navigate({ to: "/contact" }),
                    )
                  }
                  icon={
                    m.img ? (
                      <img src={m.img} alt="" className="h-full w-full object-cover object-top" />
                    ) : (
                      <User className="h-4 w-4" />
                    )
                  }
                  title={m.name}
                  meta={m.role}
                />
              ))}
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between gap-4 border-t bg-surface px-4 py-2.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Images className="h-3.5 w-3.5" /> {company.name}
            </span>
            <span className="inline-flex items-center gap-1">
              ↑↓ <ArrowRight className="h-3 w-3" /> ↵
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
