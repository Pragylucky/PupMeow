import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Extra { name: string; label: string; value: string; options: { value: string; label: string }[] }

/** Plain GET form, so filters work without JavaScript and filtered URLs can be shared. */
export function ListingFilters({ basePath, areas, area, hidden, extra = [], search, homeArea }: { basePath: string; areas: string[]; area?: string; hidden?: Record<string, string>; extra?: Extra[]; search?: { value: string; placeholder: string }; homeArea?: string | null }) {
  const active = Boolean(area || search?.value || extra.some((e) => e.value));
  const pill = "h-11 min-h-11 rounded-full border-2 border-border bg-surface px-3.5 text-sm font-bold text-text hover:border-muted/60 focus:border-primary focus:outline-none";
  // Each active filter becomes a chip that removes just that filter. "Near me" jumps to the member's own area.
  const current: Record<string, string> = { ...(hidden ?? {}) };
  if (area) current.area = area;
  if (search?.value) current.q = search.value;
  for (const e of extra) if (e.value) current[e.name] = e.value;
  const hrefWith = (patch: Record<string, string | null>) => {
    const next = { ...current, ...Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== null)) } as Record<string, string>;
    for (const [k, v] of Object.entries(patch)) if (v === null) delete next[k];
    return `${basePath}?${new URLSearchParams(next)}`;
  };
  const chips = [
    ...(area ? [{ key: "area", text: area, href: hrefWith({ area: null }) }] : []),
    ...(search?.value ? [{ key: "q", text: `“${search.value}”`, href: hrefWith({ q: null }) }] : []),
    ...extra.filter((e) => e.value).map((e) => ({ key: e.name, text: e.options.find((o) => o.value === e.value)?.label ?? e.value, href: hrefWith({ [e.name]: null }) })),
  ];
  const nearMe = homeArea && area !== homeArea ? hrefWith({ area: homeArea }) : null;
  return (
    <div className="mb-5">
    <form action={basePath} className="flex flex-wrap items-center gap-2" aria-label="Filters">
      {Object.entries(hidden ?? {}).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <span className="hidden items-center gap-1.5 pr-1 text-sm font-extrabold text-muted sm:inline-flex"><SlidersHorizontal className="h-4 w-4" aria-hidden /> Filter</span>
      {search && (
        <label className="relative">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input name="q" type="search" maxLength={60} defaultValue={search.value} placeholder={search.placeholder} className={`${pill} w-48 pl-9`} />
        </label>
      )}
      <label className="relative">
        <span className="sr-only">Area</span>
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
        <input name="area" list={`${basePath.replace(/\W/g, "")}-areas`} defaultValue={area ?? ""} placeholder="Any area" className={`${pill} w-44 pl-9`} />
        <datalist id={`${basePath.replace(/\W/g, "")}-areas`}>{areas.map((a) => <option key={a} value={a} />)}</datalist>
      </label>
      {extra.map((e) => (
        <label key={e.name}>
          <span className="sr-only">{e.label}</span>
          <select name={e.name} defaultValue={e.value} className={`${pill} appearance-none pr-8`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23566174' stroke-width='3'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0.8rem center" }}>
            {e.options.map((o) => <option key={o.value} value={o.value}>{o.value === "" ? `${e.label}: ${o.label}` : o.label}</option>)}
          </select>
        </label>
      ))}
      <button className="h-11 min-h-11 rounded-full bg-strong px-4 text-sm font-bold text-on-strong hover:opacity-90">Apply</button>
      {active && (
        <a href={`${basePath}?${new URLSearchParams(hidden ?? {})}`} className="inline-flex h-11 min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-muted hover:bg-surface-2 hover:text-text">
          <X className="h-4 w-4" aria-hidden /> Clear
        </a>
      )}
    </form>
    {(chips.length > 0 || nearMe) && (
      <ul className="mt-2 flex flex-wrap items-center gap-2" aria-label="Active filters">
        {nearMe && (
          <li>
            <a href={nearMe} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary-soft px-3 text-[0.85rem] font-extrabold text-primary-strong hover:opacity-85">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> Near me ({homeArea})
            </a>
          </li>
        )}
        {chips.map((c) => (
          <li key={c.key}>
            <a href={c.href} aria-label={`Remove filter: ${c.text}`} className={cn("inline-flex h-9 items-center gap-1.5 rounded-full bg-strong px-3 text-[0.85rem] font-bold text-on-strong hover:opacity-85")}>
              {c.text} <X className="h-3.5 w-3.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    )}
    </div>
  );
}
