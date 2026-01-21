import { CheckCircle, Star, BookOpen, Users, Award } from 'lucide-react';
import Header from '../components/Header';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white">
      <Header />
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Transforme Sua Produtividade</h1>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Descubra técnicas comprovadas para vencer a procrastinação e alcançar seus objetivos com mais eficiência e menos estresse.
          </p>
          <button className="bg-white text-purple-900 px-8 py-3 rounded-lg font-semibold hover:bg-purple-100 transition-colors">
            Começar Agora
          </button>
        </div>
      </section>

      {/* Sobre o Livro */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-8">Sobre o Livro</h2>
        <h3 className="text-2xl font-semibold mb-4 text-center">Por que este ebook é diferente?</h3>
        <ul className="space-y-4 max-w-2xl mx-auto">
          {[
            "Usar técnicas simples para começar tarefas mesmo sem motivação.",
            "Reduzir a ansiedade com exercícios práticos de respiração e mindfulness",
            "Substituir culpa e estresse por leveza e progresso diário",
            "Linguagem simples e direta, sem enrolação"
          ].map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
              <span className="text-purple-50">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Benefícios */}
      <section className="bg-purple-800 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Benefícios que Você Vai Ter</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <BookOpen className="w-12 h-12 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Conhecimento Prático</h3>
              <p className="text-purple-100">Técnicas testadas e aprovadas por milhares de pessoas.</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Comunidade Ativa</h3>
              <p className="text-purple-100">Junte-se a uma comunidade de pessoas motivadas.</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Resultados Garantidos</h3>
              <p className="text-purple-100">Veja mudanças reais em sua produtividade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">O que Nossos Leitores Dizem</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-purple-800 p-6 rounded-lg">
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-purple-100 mb-4">
              "Este livro mudou minha vida. Finalmente consegui organizar minhas tarefas e reduzir minha ansiedade."
            </p>
            <p className="font-semibold">- Maria Silva</p>
          </div>
          <div className="bg-purple-800 p-6 rounded-lg">
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-purple-100 mb-4">
              "Técnicas simples e eficazes. Recomendo para todos que lutam com procrastinação."
            </p>
            <p className="font-semibold">- João Santos</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-purple-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para Começar?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Baixe agora e transforme sua produtividade hoje mesmo.
          </p>
          <button className="bg-white text-purple-900 px-8 py-3 rounded-lg font-semibold hover:bg-purple-100 transition-colors">
            Baixar Ebook
          </button>
        </div>
      </section>
    </div>
  );
}