import { CheckCircle } from 'lucide-react';

export default function Capitulos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8">Capítulos do Livro</h1>
        <ul className="space-y-4">
          {[
            "Capítulo 1: Introdução à Produtividade",
            "Capítulo 2: Técnicas de Motivação",
            "Capítulo 3: Gerenciamento de Ansiedade",
            "Capítulo 4: Construindo Hábitos Sustentáveis"
          ].map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
              <span className="text-purple-50">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}