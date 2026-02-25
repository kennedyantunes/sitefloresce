import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-10 text-center">
      <div>
        <div className="font-cormorant text-[6rem] font-medium text-[#e2e8ed] leading-none mb-4">404</div>
        <h1 className="font-cormorant text-[2rem] font-medium text-navy mb-3">Página não encontrada</h1>
        <p className="text-mid mb-8">A página que você está procurando não existe.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-teal text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-md hover:bg-[#3a9183] transition-colors no-underline">
          ← Voltar ao Início
        </Link>
      </div>
    </div>
  );
}
