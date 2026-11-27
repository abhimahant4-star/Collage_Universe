import { STATUS_LABEL, type EnquiryStatus } from "@/lib/store/types";

export const STATUS_STYLE: Record<EnquiryStatus, string> = {
  new: "bg-royal-50 text-royal-700 ring-royal/20",
  contacted: "bg-amber-50 text-amber-800 ring-amber-600/20",
  "follow-up": "bg-violet-50 text-violet-700 ring-violet-600/20",
  admitted: "bg-green-50 text-green-800 ring-green-600/20",
  "not-interested": "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export const STATUS_DOT: Record<EnquiryStatus, string> = {
  new: "bg-royal",
  contacted: "bg-amber-500",
  "follow-up": "bg-violet-500",
  admitted: "bg-green-600",
  "not-interested": "bg-slate-400",
};

export default function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLE[status]}`}>
      <span className={`size-1.5 rounded-full ${STATUS_DOT[status]}`} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}
