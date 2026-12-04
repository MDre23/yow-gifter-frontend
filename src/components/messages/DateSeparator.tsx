export default function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex justify-center my-3">
      <span className="px-3 py-1 rounded-full bg-white text-[11px] font-medium text-slate-500 border border-slate-200/70">
        {label}
      </span>
    </div>
  );
}