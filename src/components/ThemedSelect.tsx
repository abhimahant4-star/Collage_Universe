"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = { value: string; label: string; hint?: string };
export type SelectGroup = { label?: string; options: SelectOption[] };

type Props = {
  id: string;
  name: string;
  /** id of the visible or screen-reader label */
  labelId: string;
  value: string;
  onChange: (value: string) => void;
  /** Shown while nothing is chosen; also the first row, to clear the choice. */
  placeholder: string;
  groups: SelectGroup[];
  /** For half-width fields: let the list grow wider than the field, from this side. */
  wide?: "left" | "right";
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

const MAX_HEIGHT = 300;
const GAP = 14; // list edge to field, plus a little air

/** Free space above and below a field, not counting the sticky header and the phone action bar. */
function spaceAround(field: HTMLElement) {
  const r = field.getBoundingClientRect();
  const top = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom ?? 0);
  const bar = document.querySelector("nav[aria-label='Quick actions']")?.getBoundingClientRect();
  const bottom = bar?.height ? bar.top : window.innerHeight;
  return { above: r.top - top - GAP, below: bottom - r.bottom - GAP, hidden: r.bottom < top || r.top > bottom };
}

/** Dropdown in the site's colours. Follows the ARIA select-only combobox pattern (arrows, Home/End, Enter, Escape, type to find). */
export default function ThemedSelect({ id, name, labelId, value, onChange, placeholder, groups, wide, ...aria }: Props) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState({ up: false, height: MAX_HEIGHT });
  const [cursor, setCursor] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });

  const flat: SelectOption[] = [{ value: "", label: placeholder }, ...groups.flatMap((g) => g.options)];
  const chosen = flat.find((o) => o.value === value && value !== "");
  const optionId = (i: number) => `${uid}-${i}`;

  // Open on the roomier side and never taller than the room there.
  const fit = useCallback(() => {
    const { above, below, hidden } = spaceAround(button.current!);
    if (hidden) return setOpen(false);
    const up = below < 220 && above > below;
    setPlace({ up, height: Math.max(140, Math.min(MAX_HEIGHT, up ? above : below)) });
  }, []);
  const show = () => {
    setCursor(Math.max(0, flat.findIndex((o) => o.value === value)));
    setOpen(true);
    fit();
  };
  const choose = (i: number) => {
    onChange(flat[i].value);
    setOpen(false);
  };

  // Stay clear of the header while the page scrolls or the window changes size.
  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", fit, { passive: true });
    window.addEventListener("resize", fit);
    return () => {
      window.removeEventListener("scroll", fit);
      window.removeEventListener("resize", fit);
    };
  }, [open, fit]);

  // Keep the highlighted row visible, scrolling only the list and never the page.
  useEffect(() => {
    const box = list.current;
    const row = open && document.getElementById(`${uid}-${cursor}`);
    if (!box || !row) return;
    const b = box.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    if (r.top < b.top + 32) box.scrollTop -= b.top + 32 - r.top;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
  }, [open, cursor, uid]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = flat.length - 1;
    const letter = e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (letter) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at > 700 ? "" : typed.current.text) + e.key.toLowerCase(), at: now };
      const plain = (s: string) => s.toLowerCase().replace(/\./g, "");
      const hit = flat.findIndex((o, i) => i > 0 && (plain(o.label).startsWith(plain(typed.current.text)) || plain(o.hint ?? "").startsWith(plain(typed.current.text))));
      if (!open) show();
      if (hit > 0) setCursor(hit);
      return;
    }
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return setOpen(false);
    if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "Escape"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation(); // arrow keys must not also move a slider around the form
    if (e.key === "ArrowDown") setCursor((c) => Math.min(last, c + 1));
    if (e.key === "ArrowUp") setCursor((c) => Math.max(0, c - 1));
    if (e.key === "Home") setCursor(0);
    if (e.key === "End") setCursor(last);
    if (e.key === "Enter" || e.key === " ") choose(cursor);
    if (e.key === "Escape") setOpen(false);
  };

  const row = (o: SelectOption, i: number) => {
    const selected = o.value === value;
    const filled = selected && i > 0; // "nothing chosen" stays plain
    return (
      <div
        key={o.value || "none"}
        id={optionId(i)}
        role="option"
        aria-selected={selected}
        onMouseMove={() => setCursor(i)}
        onClick={() => choose(i)}
        className={`my-1 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 ${filled ? "bg-navy text-white" : i === cursor ? "bg-gold-50 ring-1 ring-inset ring-gold" : ""}`}
      >
        <span className="min-w-0 flex-1">
          <span className={`block text-sm leading-snug ${i === 0 ? "text-muted" : `font-semibold ${filled ? "text-gold" : "text-navy"}`}`}>{o.label}</span>
          {o.hint && <span className={`block text-xs leading-snug ${filled ? "text-slate-200" : "text-muted"}`}>{o.hint}</span>}
        </span>
        {filled && <Check className="size-4 shrink-0 text-gold" aria-hidden />}
      </div>
    );
  };

  let n = 0;
  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        {...aria}
        ref={button}
        id={id}
        name={name}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={open ? optionId(cursor) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`field flex items-center justify-between gap-2 text-left ${open ? "border-royal ring-3 ring-royal/20" : ""}`}
      >
        <span className={`truncate ${chosen ? "font-medium" : "text-muted"}`}>{chosen?.label ?? placeholder}</span>
        <ChevronDown className={`size-5 shrink-0 text-gold-600 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div
          className={`absolute z-40 overflow-hidden rounded-xl bg-white shadow-[0_18px_44px_-10px_rgb(12_28_49/0.4)] ring-1 ring-navy/15 ${place.up ? "bottom-full mb-1.5" : "top-full mt-1.5"} ${wide === "right" ? "right-0" : "left-0"} ${wide ? "w-[calc(200%+0.625rem)]" : "w-full"}`}
        >
          <div className="h-1 bg-linear-to-r from-navy via-royal to-gold" aria-hidden />
          <div
            ref={list}
            id={`${uid}-list`}
            role="listbox"
            aria-labelledby={labelId}
            onMouseDown={(e) => e.preventDefault()} // keep focus on the field
            className="themed-scroll overflow-y-auto overscroll-contain px-1.5 pb-1.5"
            style={{ maxHeight: place.height }}
          >
            {row(flat[0], n++)}
            {groups.map((g, gi) => (
              <div key={g.label ?? gi} role={g.label ? "group" : undefined} aria-label={g.label}>
                {g.label && <p className="sticky top-0 z-10 -mx-1.5 mt-1 border-y border-line bg-royal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700" aria-hidden>{g.label}</p>}
                {g.options.map((o) => row(o, n++))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
