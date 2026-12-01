/** Two slowly drifting, blurred brand-colour glows for section backgrounds. */
export default function Aurora({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <div className={`animate-drift-a absolute -top-24 size-[28rem] rounded-full bg-royal/20 blur-3xl ${flip ? "-right-24" : "-left-24"}`} />
      <div className={`animate-drift-b absolute -bottom-24 size-[26rem] rounded-full bg-gold/25 blur-3xl ${flip ? "-left-16" : "-right-16"}`} />
    </div>
  );
}
