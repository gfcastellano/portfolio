export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#4a4a5e]">
        <p>
          © {year}{" "}
          <span className="text-[#6b6b80]">Gabriel Castellano</span>. Built with Next.js + Tailwind.
        </p>
        <p>Girona, Spain 🇪🇸</p>
      </div>
    </footer>
  );
}
