export default function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex justify-center my-3">
      <span className="text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6]">
        {label}
      </span>
    </div>
  );
}
