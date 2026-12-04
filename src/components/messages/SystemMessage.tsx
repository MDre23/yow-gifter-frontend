export default function SystemMessage({ text }: { text: string }) {
  return (
    <div className="flex justify-center my-3">
      <div className="max-w-md bg-white border border-slate-200/70 text-slate-600 text-center text-xs py-1.5 px-4 rounded-full">
        {text}
      </div>
    </div>
  );
}