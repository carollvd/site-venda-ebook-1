import { Mail, MessageSquare, Phone } from 'lucide-react';

export default function Contato() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8">Entre em Contato</h1>
        <div className="max-w-2xl mx-auto">
          <div className="bg-purple-800 p-8 rounded-lg">
            <p className="text-purple-50 mb-6 text-center">
              Tem dúvidas sobre o livro ou quer compartilhar sua experiência? Entre em contato conosco!
            </p>

            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-green-300 mr-3" />
                <span className="text-purple-50">contato@produtividade.com</span>
              </div>
              <div className="flex items-center">
                <MessageSquare className="w-6 h-6 text-green-300 mr-3" />
                <span className="text-purple-50">WhatsApp: (11) 99999-9999</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-green-300 mr-3" />
                <span className="text-purple-50">Telefone: (11) 3333-3333</span>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Envie uma Mensagem</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-purple-100 mb-2">Nome</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded-lg bg-purple-700 text-white border border-purple-600 focus:border-green-300 focus:outline-none"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-purple-100 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 rounded-lg bg-purple-700 text-white border border-purple-600 focus:border-green-300 focus:outline-none"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-purple-100 mb-2">Mensagem</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg bg-purple-700 text-white border border-purple-600 focus:border-green-300 focus:outline-none"
                    placeholder="Sua mensagem..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}