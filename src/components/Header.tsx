import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-purple-800 py-4">
      <div className="container mx-auto px-4">
        <nav className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white">
            Produtividade
          </Link>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="text-purple-100 hover:text-white transition-colors">
                Início
              </Link>
            </li>
            <li>
              <Link href="/sobre" className="text-purple-100 hover:text-white transition-colors">
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/capitulos" className="text-purple-100 hover:text-white transition-colors">
                Capítulos
              </Link>
            </li>
            <li>
              <Link href="/contato" className="text-purple-100 hover:text-white transition-colors">
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}