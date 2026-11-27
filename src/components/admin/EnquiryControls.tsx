"use client";

import { useState, useTransition } from "react";
import { CircleCheck, Loader2, Trash2 } from "lucide-react";
import { deleteEnquiry, setStatus } from "@/app/admin/actions";
import { STATUSES, STATUS_LABEL, type EnquiryStatus } from "@/lib/store/types";

export function StatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  const [value, setValue] = useState(status);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <label htmlFor="status" className="field-label">Status</label>
      <div className="flex items-center gap-2">
        <select
          id="status"
          className="field"
          value={value}
          disabled={pending}
          onChange={(e) => {
            const next = e.target.value as EnquiryStatus;
            setValue(next);
            setSaved(false);
            start(async () => {
              await setStatus(id, next);
              setSaved(true);
            });
          }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
        <span className="grid size-6 shrink-0 place-items-center" aria-live="polite">
          {pending ? <Loader2 className="size-5 animate-spin text-muted" aria-label="Saving" /> : saved ? <CircleCheck className="size-5 text-success" aria-label="Saved" /> : null}
        </span>
      </div>
    </div>
  );
}

export function DeleteButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) start(() => deleteEnquiry(id));
      }}
      className="btn w-full border border-danger/30 bg-white text-danger hover:bg-red-50"
    >
      {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Trash2 className="size-4" aria-hidden />}
      Delete enquiry
    </button>
  );
}
