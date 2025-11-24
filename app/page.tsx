import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B1220] text-white px-6">
      <div className="max-w-3xl text-center space-y-6">

        {/* Logo */}
        <div className="flex justify-center">
          <Image
            src="/skuyar-logo.png"   // اگر اسم فایل فرق داره همینجا تغییر بده
            alt="SKUYAR Logo"
            width={200}
            height={200}
            priority
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-[0.25em]">
          SKUYAR
        </h1>

        {/* English tagline */}
        <p className="text-lg md:text-xl text-gray-300">
          AI-Powered Retail Intelligence
        </p>

        {/* Coming Soon Button */}
        <button
          className="mt-4 inline-block bg-white text-[#0B1220] px-10 py-3 rounded-xl 
                     font-semibold hover:bg-gray-200 transition shadow-lg cursor-default"
        >
          Coming Soon
        </button>

      </div>

      <footer className="absolute bottom-6 text-gray-500 text-xs md:text-sm">
        © {new Date().getFullYear()} SKUYAR — All Rights Reserved
      </footer>
    </main>
  );
}
