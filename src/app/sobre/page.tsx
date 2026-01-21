import { User, Target, Heart } from 'lucide-react';

export default function Sobre() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8">Sobre o Autor</h1>
        <div className="max-w-4xl mx-auto">
          <div className="bg-purple-800 p-8 rounded-lg mb-8">
            <div className="flex items-center mb-6">
              <User className="w-16 h-16 text-green-300 mr-4" />
              <div>
                <h2 className="text-2xl font-semibold">João Silva</h2>
                <p className="text-purple-100">Especialista em Produtividade e Coach de Hábitos</p>
              </div>
            </div>
            <p className="text-purple-50 mb-6">
              Com mais de 10 anos de experiência ajudando pessoas a superar a procrastinação, João desenvolveu um método único que combina psicologia comportamental com técnicas práticas de produtividade.
            </p>
            <p className="text-purple-50">
              Seu trabalho já ajudou milhares de pessoas em todo o Brasil a transformar suas vidas, conquistando mais tempo, energia e realização pessoal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-purple-800 p-6 rounded-lg">
              <Target className="w-12 h-12 text-green-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Missão</h3>
              <p className="text-purple-100">
                Ajudar pessoas comuns a conquistarem uma vida mais produtiva e feliz, livre da ansiedade e da procrastinação.
              </p>
            </div>
            <div className="bg-purple-800 p-6 rounded-lg">
              <Heart className="w-12 h-12 text-green-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Valores</h3>
              <p className="text-purple-100">
                Simplicidade, empatia e resultados reais. Acreditamos que mudanças duradouras vêm de hábitos sustentáveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}