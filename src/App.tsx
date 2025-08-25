import React from 'react';
import { 
  User, 
  Star, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Zap,
  Heart
} from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold">Arena Wear</span>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="hover:text-lime-500 transition-colors duration-300">Home</a>
              <a href="#" className="hover:text-lime-500 transition-colors duration-300">Lançamentos</a>
              <a href="#" className="hover:text-lime-500 transition-colors duration-300">Promoções</a>
              <a href="#" className="hover:text-lime-500 transition-colors duration-300">Contato</a>
            </div>
            
            {/* Account Button */}
            <button className="flex items-center space-x-2 bg-lime-500 hover:bg-lime-400 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-gray-900 font-medium">
              <User size={18} />
              <span className="hidden sm:block">Minha Conta</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white via-lime-500 to-white bg-clip-text text-transparent leading-tight">
              Vista a Paixão.<br />Viva o Jogo.
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Descubra nossa coleção exclusiva de camisas oficiais dos maiores times do mundo. 
              Qualidade premium e paixão em cada peça.
            </p>
            <button className="bg-lime-500 hover:bg-lime-400 text-gray-900 font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-lime-500/25">
              Ver Coleção 2025
            </button>
          </div>
        </div>
      </section>

      {/* Destaques Section */}
      <section className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Nossos Destaques</h2>
            <p className="text-xl text-gray-400">As camisas mais procuradas pelos verdadeiros fanáticos</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product Card 1 - PSG */}
            <div className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-lime-500/50 group cursor-pointer">
              <div className="aspect-square bg-gray-700 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=center" 
                  alt="Camisa PSG Home 2024" 
                  className="w-full h-full object-cover rounded-xl transition-opacity duration-300"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Heart size={20} className="text-white hover:text-lime-500 transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Camisa PSG Home 2024</h3>
              <div className="flex items-center mb-3">
                <div className="flex text-lime-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-gray-400 text-sm ml-2">(127 avaliações)</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-lime-500">R$ 259,90</span>
                <span className="text-gray-400 line-through text-sm">R$ 299,90</span>
              </div>
              <button className="w-full bg-lime-500 hover:bg-lime-400 text-gray-900 font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105">
                Adicionar ao Carrinho
              </button>
            </div>

            {/* Product Card 2 - Manchester City */}
            <div className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-lime-500/50 group cursor-pointer">
              <div className="aspect-square bg-gray-700 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop&crop=center" 
                  alt="Camisa Man City Away 2024" 
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Heart size={20} className="text-white hover:text-lime-500 transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Camisa Man City Away 2024</h3>
              <div className="flex items-center mb-3">
                <div className="flex text-lime-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-gray-400 text-sm ml-2">(94 avaliações)</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-lime-500">R$ 279,90</span>
                <span className="text-gray-400 line-through text-sm">R$ 319,90</span>
              </div>
              <button className="w-full bg-lime-500 hover:bg-lime-400 text-gray-900 font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105">
                Adicionar ao Carrinho
              </button>
            </div>

            {/* Product Card 3 - Real Madrid */}
            <div className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-lime-500/50 group cursor-pointer">
              <div className="aspect-square bg-gray-700 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=400&fit=crop&crop=center" 
                  alt="Camisa Real Madrid Home" 
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Heart size={20} className="text-gray-900 hover:text-lime-500 transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Camisa Real Madrid Home</h3>
              <div className="flex items-center mb-3">
                <div className="flex text-lime-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-gray-400 text-sm ml-2">(203 avaliações)</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-lime-500">R$ 299,90</span>
                <span className="text-gray-400 line-through text-sm">R$ 349,90</span>
              </div>
              <button className="w-full bg-lime-500 hover:bg-lime-400 text-gray-900 font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105">
                Adicionar ao Carrinho
              </button>
            </div>

            {/* Product Card 4 - AC Milan */}
            <div className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-lime-500/50 group cursor-pointer">
              <div className="aspect-square bg-gray-700 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center" 
                  alt="Camisa AC Milan Home 2024" 
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Heart size={20} className="text-white hover:text-lime-500 transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Camisa AC Milan Home 2024</h3>
              <div className="flex items-center mb-3">
                <div className="flex text-lime-500">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                  <Star size={16} className="text-gray-600" />
                </div>
                <span className="text-gray-400 text-sm ml-2">(76 avaliações)</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-lime-500">R$ 289,90</span>
                <span className="text-gray-400 line-through text-sm">R$ 329,90</span>
              </div>
              <button className="w-full bg-lime-500 hover:bg-lime-400 text-gray-900 font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105">
                Adicionar ao Carrinho
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Promocional */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-lime-600 to-lime-500"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Zap size={32} className="text-gray-900 mr-3" />
            <span className="text-gray-900 font-bold text-lg">OFERTA RELÂMPAGO</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-6">
            20% OFF na Segunda Camisa!
          </h2>
          <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
            Compre uma camisa e leve a segunda com 20% de desconto. 
            Oferta válida por tempo limitado!
          </p>
          <button className="bg-gray-900 hover:bg-gray-800 text-lime-500 font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            Quero meu Desconto!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo e descrição */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-lime-500 rounded-lg flex items-center justify-center">
                  <span className="text-gray-900 font-bold text-xl">A</span>
                </div>
                <span className="text-2xl font-bold">Arena Wear</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                A maior loja online de camisas de futebol do Brasil. Produtos oficiais, 
                entrega rápida e qualidade garantida.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-lime-500 transition-colors duration-300 hover:scale-110 transform">
                  <Facebook size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-lime-500 transition-colors duration-300 hover:scale-110 transform">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-lime-500 transition-colors duration-300 hover:scale-110 transform">
                  <Twitter size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-lime-500 transition-colors duration-300 hover:scale-110 transform">
                  <Youtube size={24} />
                </a>
              </div>
            </div>
            
            {/* Links rápidos */}
            <div>
              <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-lime-500 transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Entrega</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Trocas e Devoluções</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            {/* Atendimento */}
            <div>
              <h3 className="text-lg font-bold mb-4">Atendimento</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-lime-500 transition-colors">Fale Conosco</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">WhatsApp</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-lime-500 transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Arena Wear. Todos os direitos reservados. | CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;