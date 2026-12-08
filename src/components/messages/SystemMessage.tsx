export default function SystemMessage({ text }: { text: string }) {
  return (
    <div className="flex justify-center my-3">
      <div className="max-w-md bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] text-[#5A615E] dark:text-[#A1ABA6] text-center text-xs py-1.5 px-3.5 rounded-[12px]">
        {text}
      </div>
    </div>
  );
}
