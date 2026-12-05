import Image from "next/image";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A4533]">
      <div className="relative flex h-32 w-32 animate-pulse items-center justify-center rounded-3xl bg-white p-4 shadow-2xl">
        <Image
          src="/images/logo.png"
          alt="Yow Gifter"
          width={100}
          height={100}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      <div className="mt-6 flex items-center gap-2 text-white/80">
        <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.3s]"></div>
        <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.15s]"></div>
        <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-white"></div>
      </div>
    </div>
  );
}