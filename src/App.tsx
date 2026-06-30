/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  ShoppingBag, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  CreditCard,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface GiftItem {
  id: number;
  name: string;
  category: 'brincos' | 'colares' | 'pulseiras';
  price: string;
  image: string;
  description: string;
}

// --- Constants ---
const COLORS = {
  primary: '#D81B60', // Deep Pink
  secondary: '#FCE4EC', // Light Pink
  accent: '#B8860B', // Dark Goldenrod
  dark: '#1A1A1A',
  light: '#FDFDFD',
};

const CATEGORIES: Category[] = [
  { id: 1, name: 'Vestidos', image: '/src/assets/images/vestido_preto_1782822429245_1782823654921.jpg', description: 'Modelos elegantes para todas as ocasiões.' },
  { id: 2, name: 'Conjuntos', image: '/src/assets/images/conjunto_verde_1782822429244.jpg', description: 'Combinações modernas e sofisticadas.' },
  { id: 3, name: 'Calças', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800', description: 'Modelagem perfeita para você.' },
  { id: 4, name: 'Acessórios', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800', description: 'O toque final que seu look precisa.' },
];

const TESTIMONIALS: Testimonial[] = [
  { 
    id: 1, 
    name: 'Maria Silva', 
    role: 'Cliente desde a inauguração', 
    content: 'A Inspiração Moda e Presentes é simplesmente incrível! Sempre encontro peças exclusivas e de excelente qualidade. O atendimento é personalizado e me sinto super especial.', 
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  },
  { 
    id: 2, 
    name: 'Ana Paula', 
    role: 'Cliente VIP', 
    content: 'Qualidade premium e estilo incomparável! As peças são lindas e duradouras. A consultoria de moda me ajuda sempre a escolher o look perfeito. Super recomendo!', 
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150&h=150'
  },
  { 
    id: 3, 
    name: 'Juliana Costa', 
    role: 'Cliente Fiel', 
    content: 'Sou apaixonada pela loja! Além das roupas maravilhosas, o atendimento VIP faz toda a diferença. Me sinto única e valorizada. Vale cada centavo!', 
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  },
];

const FAQS: FAQItem[] = [
  { id: 1, question: 'Como funciona a política de trocas?', answer: 'Oferecemos troca facilitada em até 30 dias após a compra, mediante apresentação da etiqueta e sem sinais de uso.' },
  { id: 2, question: 'Vocês trabalham com quais formas de pagamento?', answer: 'Aceitamos todos os cartões de crédito (parcelamos em até 6x sem juros), débito, PIX e dinheiro.' },
  { id: 3, question: 'As peças são originais e autênticas?', answer: 'Sim, trabalhamos apenas com marcas renomadas e coleções cuidadosamente selecionadas para garantir autenticidade.' },
  { id: 4, question: 'Vocês fazem entregas? Como funciona?', answer: 'Sim! Fazemos entregas em toda Ribeirão Preto. Consulte as taxas e prazos para sua região via WhatsApp.' },
  { id: 5, question: 'Posso agendar um atendimento personalizado?', answer: 'Com certeza! Oferecemos consultoria de moda exclusiva. Entre em contato para agendar seu horário VIP.' },
];

const GIFT_ITEMS: GiftItem[] = [
  {
    id: 1,
    name: 'Brinco Argola Cravejada',
    category: 'brincos',
    price: 'R$ 79,90',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    description: 'Brilho e sofisticação com zircônias selecionadas, folheado a ouro de alta durabilidade.'
  },
  {
    id: 2,
    name: 'Brinco Pérola Elegance',
    category: 'brincos',
    price: 'R$ 64,90',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800',
    description: 'O charme atemporal da pérola combinado com um design moderno e elegante.'
  },
  {
    id: 3,
    name: 'Colar Choker Elos Modernos',
    category: 'colares',
    price: 'R$ 119,90',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800',
    description: 'Gargantilha de elos marcantes, perfeita para compor mixes modernos e sofisticados.'
  },
  {
    id: 4,
    name: 'Colar Ponto de Luz Cristal',
    category: 'colares',
    price: 'R$ 89,90',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=800',
    description: 'Delicadeza sutil com pingente de cristal lapidado de altíssimo brilho.'
  },
  {
    id: 5,
    name: 'Pulseira Riviera de Zircônias',
    category: 'pulseiras',
    price: 'R$ 149,90',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
    description: 'Um clássico do luxo com fecho de joalheria e zircônias em brilho contínuo.'
  },
  {
    id: 6,
    name: 'Pulseira Regulável Coração',
    category: 'pulseiras',
    price: 'R$ 95,00',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800',
    description: 'Design romântico com pingente de coração polido, ajustável a qualquer tamanho de pulso.'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Categorias', href: '#categorias' },
    { name: 'Presentes', href: '#presentes' },
    { name: 'Trocas', href: '#trocas' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img 
            src="/src/assets/images/logo_1782821488598.jpg" 
            alt="Inspiração Logo" 
            className="w-11 h-11 object-cover border border-pink-500/30 shadow-md shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className={`font-serif text-xl md:text-2xl font-bold tracking-[0.1em] uppercase leading-none ${isScrolled ? 'text-gray-950' : 'text-white'}`}>
              Inspiração
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:text-pink-600 relative py-1 group ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="https://wa.me/5516997634639" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`border rounded-none px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 ${
              isScrolled 
                ? 'border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-pink-900'
            }`}
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-pink-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} className={isScrolled ? 'text-gray-950' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-2xl py-8 px-6 flex flex-col gap-5 lg:hidden max-h-[85vh] overflow-y-auto"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-900 text-sm font-semibold uppercase tracking-[0.15em] border-b border-gray-100 pb-3 hover:text-pink-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5516997634639" 
              className="bg-pink-600 text-white text-center py-4 rounded-none text-xs font-bold uppercase tracking-[0.2em] mt-2 shadow-lg"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-24 lg:py-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Moda Feminina Elegante" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Multi-directional gradients for premium depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl text-white"
        >
          <span className="inline-block border border-pink-500/40 text-pink-200 bg-pink-950/20 px-4 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
            Boutique de Alta Costura & Presentes
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold leading-tight uppercase mb-8 tracking-wide">
            Elegância e <br />
            <span className="font-light italic text-pink-300 lowercase font-serif">estilo único</span> em <br />
            cada detalhe
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-12 leading-relaxed max-w-xl tracking-wide font-light">
            Descubra nossa curadoria de roupas femininas e semijoias exclusivas. Atendimento ultra-personalizado em Ribeirão Preto para realçar o que há de mais precioso em você.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#categorias" 
              className="bg-pink-600 text-white border border-pink-600 px-10 py-4.5 rounded-none font-bold uppercase tracking-[0.25em] text-[11px] flex items-center justify-center gap-3 hover:bg-transparent hover:text-white transition-all duration-300"
            >
              <ShoppingBag size={18} /> Ver Coleção
            </a>
            <a 
              href="#presentes" 
              className="bg-transparent text-white border border-white px-10 py-4.5 rounded-none font-bold uppercase tracking-[0.25em] text-[11px] flex items-center justify-center gap-3 hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Semijoias & Presentes
            </a>
          </div>

          <div className="mt-20 md:mt-24 pt-10 border-t border-white/10 flex flex-wrap items-center gap-12 md:gap-16">
            <div>
              <p className="text-2xl md:text-3xl font-serif">5.000+</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-pink-300 font-bold mt-1">Clientes Satisfeitas</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-serif">10+</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-pink-300 font-bold mt-1">Anos de Tradição</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-serif">100%</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-pink-300 font-bold mt-1">Qualidade Garantida</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-none overflow-hidden border border-gray-200 shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1000" 
                alt="Nossa Loja" 
                className="w-full h-auto object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t border-l border-pink-500/20 -z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b border-r border-pink-500/20 -z-0"></div>
          </div>

          <div>
            <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Nossa História</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-8 leading-tight">
              Boutique Inspiração - A Arte do Estilo
            </h2>
            <p className="text-gray-500 text-sm md:text-base mb-6 leading-relaxed font-light">
              Há mais de uma década no coração de Ribeirão Preto, a Inspiração se consolidou como uma referência em moda feminina autoral e presentes sofisticados. Nossa busca incessante pela perfeição nos move a selecionar cada tecido, costura e acessório.
            </p>
            <p className="text-gray-500 text-sm md:text-base mb-10 leading-relaxed font-light">
              Convidamos você a vivenciar um novo padrão de atendimento. Nossa consultoria de estilo exclusiva foi desenhada para criar experiências sob medida, traduzindo as principais tendências globais de forma atemporal e personalizada.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 border-t border-b border-gray-100 py-8">
              {[
                'Peças exclusivas e autênticas',
                'Atendimento VIP personalizado',
                'Semijoias de alta joalheria',
                'Troca facilitada em 30 dias'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-800 text-xs font-semibold uppercase tracking-[0.1em]">
                  <CheckCircle2 className="text-pink-600" size={16} /> {item}
                </li>
              ))}
            </ul>

            <a 
              href="https://wa.me/5516997634639" 
              className="inline-flex items-center gap-3 border border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-10 py-4.5 rounded-none font-bold uppercase tracking-[0.25em] text-[10px] transition-all duration-300"
            >
              <MessageCircle size={16} /> Agendar Atendimento VIP
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const lookbookItems = [
    {
      id: 1,
      image: '/src/assets/images/gallery_set_branco_1782824144033.jpg',
      num: '01',
      title: 'Tricô Blanc',
      subtitle: 'Conjunto Minimalista'
    },
    {
      id: 2,
      image: '/src/assets/images/gallery_set_vermelho_latina_1782824415299.jpg',
      num: '02',
      title: 'Monochromatic Rouge',
      subtitle: 'Conjunto Alfaiataria'
    },
    {
      id: 3,
      image: '/src/assets/images/gallery_set_laranja_asian_1782824425914.jpg',
      num: '03',
      title: 'Vibrant Orange',
      subtitle: 'Fluidez & Rendas'
    },
    {
      id: 4,
      image: '/src/assets/images/gallery_set_azul_1782824181031.jpg',
      num: '04',
      title: 'Midnight Navy',
      subtitle: 'Vestido Atemporal'
    },
    {
      id: 5,
      image: '/src/assets/images/gallery_set_estampado_blonde_1782824435758.jpg',
      num: '05',
      title: 'Floral Couture',
      subtitle: 'Pantalona Estampada'
    }
  ];

  return (
    <section id="galeria" className="py-28 bg-[#fcfbfa] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <span className="text-pink-600 font-bold uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4 block">Lookbook Editorial</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light text-gray-950 uppercase tracking-[0.18em] mb-6">Mundo Inspiração</h2>
        <div className="w-12 h-[1px] bg-pink-600/30 mx-auto mb-6"></div>
        <p className="text-gray-500 max-w-2xl mx-auto font-light text-xs sm:text-sm tracking-widest uppercase leading-relaxed">
          Entre nos bastidores de nossa curadoria de alta-costura e sinta a atmosfera sublime de nossa Maison física.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
        {/* Large featured lookbook element */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="col-span-2 row-span-2 flex flex-col group cursor-pointer"
        >
          <div className="relative overflow-hidden border border-gray-200/40 bg-gray-50/50">
            <img 
              src={lookbookItems[0].image} 
              alt={lookbookItems[0].title} 
              className="w-full h-[500px] md:h-[700px] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 bg-black/10 opacity-100 group-hover:bg-black/20 transition-all duration-500"></div>
          </div>
          <div className="mt-4 flex justify-between items-baseline border-b border-gray-200/50 pb-2">
            <span className="font-mono text-[10px] text-pink-600 tracking-wider font-bold">{lookbookItems[0].num}</span>
            <h3 className="font-serif text-sm uppercase tracking-[0.2em] text-gray-900 font-bold">{lookbookItems[0].title}</h3>
            <span className="font-sans text-[9px] text-gray-400 uppercase tracking-widest">{lookbookItems[0].subtitle}</span>
          </div>
        </motion.div>

        {/* Dynamic small layout lookbook elements */}
        {lookbookItems.slice(1).map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
            className="flex flex-col group cursor-pointer"
          >
            <div className="relative overflow-hidden border border-gray-200/40 bg-gray-50/50">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-[280px] md:h-[320px] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-black/5 opacity-100 group-hover:bg-black/15 transition-all duration-500"></div>
            </div>
            <div className="mt-4 flex justify-between items-baseline border-b border-gray-200/50 pb-2">
              <span className="font-mono text-[10px] text-pink-600 tracking-wider font-bold">{item.num}</span>
              <h3 className="font-serif text-xs uppercase tracking-[0.15em] text-gray-900 font-bold">{item.title}</h3>
              <span className="font-sans text-[8px] text-gray-400 uppercase tracking-widest">{item.subtitle}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Categories = () => {
  return (
    <section id="categorias" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Nossas Categorias</span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-4">Coleções de Temporada</h2>
        <p className="text-gray-500 max-w-2xl mx-auto font-light text-sm md:text-base">Silhuetas elegantes e modelagens perfeitas confeccionadas para expressar sofisticação.</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {CATEGORIES.map((cat, index) => (
          <motion.div 
            key={cat.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="group cursor-pointer"
          >
            <div className="relative h-[440px] rounded-none overflow-hidden border border-gray-200/60 mb-6">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white text-xs uppercase tracking-[0.15em] font-light leading-relaxed">{cat.description}</p>
              </div>
            </div>
            <h3 className="text-lg font-serif font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center justify-between border-b border-gray-100 pb-3">
              {cat.name} <ChevronRight className="text-pink-600 transition-transform group-hover:translate-x-1" size={18} />
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const GiftsAndAccessories = () => {
  const [activeTab, setActiveTab] = useState<'todos' | 'brincos' | 'colares' | 'pulseiras'>('todos');

  const filteredItems = activeTab === 'todos' 
    ? GIFT_ITEMS 
    : GIFT_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="presentes" className="py-24 bg-gray-50/30 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Presentes & Semijoias</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-4">
            Brilho e Afeto Atemporal
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-light text-sm md:text-base">
            Descubra nossa linha selecionada de brincos, colares e pulseiras. Peças finas criadas para presentear ou para elevar suas produções diárias.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['todos', 'brincos', 'colares', 'pulseiras'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-none text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                activeTab === tab
                  ? 'bg-pink-600 text-white border-pink-600 shadow-md shadow-pink-600/10'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'
              }`}
            >
              {tab === 'todos' ? 'Ver Todos' : tab}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
                key={item.id}
                className="bg-white rounded-none overflow-hidden border border-gray-200/60 hover:border-pink-500/30 transition-all duration-300 flex flex-col h-full group"
              >
                <div className="relative h-80 overflow-hidden bg-gray-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 right-4 bg-white/95 border border-gray-100 text-pink-600 text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em]">
                    {item.category}
                  </span>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[9px] text-pink-600 uppercase tracking-[0.3em] font-bold block mb-2">{item.category}</span>
                  <h3 className="text-xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-3">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow font-light">
                    {item.description}
                  </p>
                  
                  <div className="pt-6 border-t border-gray-100 mt-auto flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold">Coleção Exclusiva</span>
                    <a
                      href={`https://wa.me/5516997634639?text=Olá! Gostei muito do "${item.name}" da coleção de presentes e gostaria de saber sobre a disponibilidade.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-6 py-3 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 transition-all duration-300"
                    >
                      <ShoppingBag size={12} /> Consultar
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Gift Box highlight banner */}
        <div className="mt-16 bg-gradient-to-r from-neutral-900 to-neutral-950 rounded-none p-8 md:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-neutral-800">
          <div className="max-w-xl text-center lg:text-left">
            <span className="bg-pink-900/40 text-pink-300 border border-pink-500/20 px-4 py-1.5 rounded-none text-[9px] font-bold uppercase tracking-[0.3em] mb-4 inline-block">
              Embalagem Perfumada Especial
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-bold uppercase tracking-wider mb-4">Experiência de Presente</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Todas as semijoias e peças adquiridas como presente são envoltas em nossa embalagem cartonada premium, perfumada com nossa essência exclusiva e acompanhada por cartão personalizado.
            </p>
          </div>
          <a
            href="https://wa.me/5516997634639?text=Olá! Gostaria de encomendar presentes especiais com embalagem de luxo."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pink-600 text-white hover:bg-pink-700 px-8 py-4.5 rounded-none font-bold uppercase tracking-[0.25em] text-[10px] flex items-center gap-2 shrink-0 transition-all duration-300"
          >
            <MessageCircle size={14} /> Solicitar Embalagem de Luxo
          </a>
        </div>
      </div>
    </section>
  );
};

const Differentials = () => {
  const diffs = [
    { icon: <Star />, title: 'Peças Exclusivas', desc: 'Curadoria de altíssimo padrão com modelos limitados e design autoral.' },
    { icon: <ShieldCheck />, title: 'Qualidade Premium', desc: 'Trabalhamos com marcas premium, acabamentos finos e metais nobres.' },
    { icon: <ShoppingBag />, title: 'Consultoria VIP', desc: 'Atendimento sob medida com consultoras prontas para assessorar seu estilo.' },
    { icon: <Truck />, title: 'Entrega Expressa', desc: 'Logística rápida e segura com envio dedicado para Ribeirão Preto.' },
  ];

  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Diferenciais</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide">Padrão de Excelência</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {diffs.map((diff, idx) => (
            <div key={idx} className="bg-white p-8 rounded-none border border-gray-200/80 hover:border-pink-500/30 transition-all duration-300 text-center group">
              <div className="w-14 h-14 bg-pink-50 text-pink-600 rounded-none flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-600 group-hover:text-white transition-all duration-300">
                {React.cloneElement(diff.icon as React.ReactElement, { size: 24 })}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-gray-950 mb-4">{diff.title}</h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed">{diff.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-4">Experiência Inspiração</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-light text-sm md:text-base">A opinião e o carinho de nossas clientes que confiam em nossa curadoria.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-none border border-gray-200 relative hover:border-pink-500/30 transition-all duration-300">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-pink-500 text-pink-500" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-8 leading-relaxed text-sm font-light">"{t.content}"</p>
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 object-cover border border-gray-200" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-gray-950 text-xs uppercase tracking-wider">{t.name}</h4>
                  <p className="text-[9px] text-pink-600 font-bold uppercase tracking-[0.2em] mt-1">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="py-24 bg-gray-50 border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Dúvidas Frequentes</span>
          <h2 className="text-3xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-4">Perguntas Comuns</h2>
          <p className="text-gray-500 font-light text-sm md:text-base">Esclarecemos suas dúvidas sobre trocas, entregas e nossa curadoria.</p>
        </div>

        <div className="divide-y divide-gray-200 border-t border-b border-gray-200 bg-white p-6 md:p-8">
          {FAQS.map((faq) => (
            <div key={faq.id} className="py-4">
              <button 
                className="w-full py-4 flex items-center justify-between text-left hover:text-pink-600 transition-colors"
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              >
                <span className="font-semibold text-gray-900 text-xs uppercase tracking-widest">{faq.question}</span>
                <ChevronDown className={`text-pink-600 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''}`} size={16} />
              </button>
              <AnimatePresence initial={false}>
                {openId === faq.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pt-2 text-gray-500 text-sm leading-relaxed font-light">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReturnsPolicy = () => {
  const policies = [
    { 
      icon: <Clock />, 
      title: 'Prazos', 
      desc: '7 dias corridos para devolução por arrependimento e 30 dias para trocas de qualquer peça.' 
    },
    { 
      icon: <CheckCircle2 />, 
      title: 'Condições', 
      desc: 'A peça deve conter etiqueta intacta e não apresentar sinais de uso, lavagem ou alterações.' 
    },
    { 
      icon: <MessageCircle />, 
      title: 'Solicitação', 
      desc: 'Basta iniciar uma conversa pelo WhatsApp (16) 99763-4639 enviando fotos das peças.' 
    },
    { 
      icon: <Truck />, 
      title: 'Logística', 
      desc: 'A primeira troca em nossa boutique física é totalmente gratuita. Para envios, oferecemos frete reverso.' 
    },
  ];

  return (
    <section id="trocas" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Transparência</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-8 leading-tight">
              Política de Troca Atendimento Facilitado
            </h2>
            <p className="text-gray-500 text-sm md:text-base mb-10 leading-relaxed font-light">
              Desejamos que sua experiência de vestir Inspiração seja sublime. Se porventura necessitar de ajustes ou substituição por outra cor, tamanho ou modelo, nossa política é extremamente flexível e simplificada, resguardando o respeito integral aos seus direitos.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {policies.map((p, idx) => (
                <div key={idx} className="flex flex-col gap-3 p-6 border border-gray-100 rounded-none hover:border-pink-500/15 transition-all duration-300">
                  <div className="w-10 h-10 bg-pink-50 text-pink-600 rounded-none flex items-center justify-center">
                    {React.cloneElement(p.icon as React.ReactElement, { size: 18 })}
                  </div>
                  <h4 className="font-bold text-gray-950 text-xs uppercase tracking-wider">{p.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-neutral-950 text-white rounded-none p-8 md:p-12 border border-neutral-800">
            <h3 className="text-lg font-serif font-bold uppercase tracking-wider text-white mb-6">Regras de Conformidade</h3>
            <ul className="space-y-4 text-gray-300 text-xs font-light">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-none mt-2 shrink-0"></div>
                <p className="leading-relaxed">Acessórios promocionais possuem especificações diferenciadas esclarecidas no ato da aquisição.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-none mt-2 shrink-0"></div>
                <p className="leading-relaxed">Semijoias em garantia (banho e cravação) seguem os prazos descritos em seus respectivos certificados de autenticidade.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-none mt-2 shrink-0"></div>
                <p className="leading-relaxed">Reembolsos de compras online são liquidados estritamente sob a mesma forma de pagamento original da fatura.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-none mt-2 shrink-0"></div>
                <p className="leading-relaxed">Divergências ou defeitos aparentes de costura devem ser comunicados de imediato em até 90 dias úteis.</p>
              </li>
            </ul>
            <div className="mt-10 p-6 bg-neutral-900 border border-neutral-800 text-center">
              <p className="text-xs font-medium text-gray-400 mb-4 uppercase tracking-[0.1em]">Dúvidas específicas sobre trocas?</p>
              <a 
                href="https://wa.me/5516997634639" 
                className="inline-block bg-pink-600 text-white hover:bg-pink-700 px-6 py-3.5 rounded-none font-bold uppercase tracking-[0.25em] text-[10px] transition-all duration-300"
              >
                Esclarecer via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const contactInfo = [
    { icon: <Phone />, title: 'Telefone', value: '(16) 99763-4639', link: 'tel:16997634639', label: 'Ligar agora' },
    { icon: <MessageCircle />, title: 'WhatsApp', value: '(16) 99763-4639', link: 'https://wa.me/5516997634639', label: 'Enviar mensagem' },
    { icon: <MapPin />, title: 'Endereço', value: 'Rua Paraíba 533, Ribeirão Preto', link: 'https://maps.google.com/?q=Rua+Paraiba+533+Ribeirao+Preto', label: 'Abrir no GPS' },
    { icon: <Clock />, title: 'Horário', value: 'Seg-Sex: 08h às 18h | Sáb: 08h às 12h', label: 'Segunda a Sábado' },
  ];

  return (
    <section id="contato" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-pink-600 font-bold uppercase tracking-[0.25em] text-xs mb-4 block">Fale Conosco</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-wide mb-4">Nossos Canais</h2>
          <p className="text-gray-500 font-light text-sm md:text-base">Visite nossa maison física ou obtenha suporte instantâneo com nossa equipe.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, idx) => (
            <div key={idx} className="bg-white p-8 rounded-none text-center border border-gray-200 group hover:border-pink-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-none flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform duration-300">
                {React.cloneElement(info.icon as React.ReactElement, { size: 20 })}
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-950 mb-3">{info.title}</h3>
              <p className="text-gray-500 text-xs mb-6 font-light leading-relaxed">{info.value}</p>
              {info.link ? (
                <a href={info.link} className="text-pink-600 font-bold uppercase tracking-[0.15em] text-[10px] hover:text-pink-700 transition-colors underline underline-offset-4">
                  {info.label}
                </a>
              ) : (
                <span className="text-gray-400 font-bold uppercase tracking-[0.15em] text-[10px]">
                  {info.label}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Map Container */}
        <div className="mt-16 rounded-none overflow-hidden h-[400px] border border-gray-200 shadow-sm">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.597652701449!2d-47.804444!3d-21.168333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b9bf0000000000%3A0x0!2zMjHCsDEwJzA2LjAiUyA0N8KwNDgnMTYuMCJX!5e0!3m2!1spt-BR!2sbr!4v1625567890123!5m2!1spt-BR!2sbr" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Mapa da Loja"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-white pt-24 pb-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <img 
              src="/src/assets/images/logo_1782821488598.jpg" 
              alt="Inspiração Logo" 
              className="w-11 h-11 object-cover border border-pink-500/30 shadow-md shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-2xl font-bold tracking-[0.1em] uppercase text-white">
                Inspiração
              </span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-8 font-light">
            Sua maison de moda feminina com peças exclusivas, semijoias refinadas e consultoria VIP em Ribeirão Preto.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/inspiracaomodaepresentes/" target="_blank" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 transition-colors duration-300">
              <Instagram size={16} />
            </a>
            <a href="https://www.facebook.com/inspiracaomodaepresentes/" target="_blank" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 transition-colors duration-300">
              <Facebook size={16} />
            </a>
            <a href="https://wa.me/5516997634639" target="_blank" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 transition-colors duration-300">
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white mb-8 border-b border-neutral-800 pb-4">Navegação</h4>
          <ul className="space-y-4 text-xs uppercase tracking-[0.15em] font-light">
            {['Início', 'Sobre', 'Galeria', 'Categorias', 'Presentes', 'Trocas', 'Depoimentos', 'FAQ'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-pink-500 transition-colors flex items-center gap-2 group">
                  <ChevronRight size={10} className="text-pink-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white mb-8 border-b border-neutral-800 pb-4">Categorias</h4>
          <ul className="space-y-4 text-xs uppercase tracking-[0.15em] font-light">
            {['Vestidos', 'Conjuntos', 'Calças', 'Brincos', 'Colares', 'Pulseiras', 'Presentes'].map((link) => (
              <li key={link}>
                <a href={link === 'Brincos' || link === 'Colares' || link === 'Pulseiras' || link === 'Presentes' ? '#presentes' : '#categorias'} className="text-gray-400 hover:text-pink-500 transition-colors flex items-center gap-2 group">
                  <ChevronRight size={10} className="text-pink-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white mb-8 border-b border-neutral-800 pb-4">Contato</h4>
          <ul className="space-y-6 text-xs font-light text-gray-400">
            <li className="flex gap-4">
              <MapPin className="text-pink-500 shrink-0" size={16} />
              <span className="leading-relaxed">Rua Paraíba 533, Ribeirão Preto - SP<br />CEP 14080-020</span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-pink-500 shrink-0" size={16} />
              <span>(16) 99763-4639</span>
            </li>
            <li className="flex gap-4">
              <MessageCircle className="text-pink-500 shrink-0" size={16} />
              <span>WhatsApp: (16) 99763-4639</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest">
        <p>© 2026 Inspiração Moda e Presentes. Todos os direitos reservados.</p>
        <div className="flex gap-8 items-center">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <span className="text-neutral-600">|</span>
          <a href="https://eficazbot.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors font-bold tracking-[0.2em] flex items-center gap-1">
            Feito por <span className="text-white hover:text-pink-500">EficazBot</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a 
      href="https://wa.me/5516997634639" 
      target="_blank" 
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-50 bg-green-500 text-white w-14 h-14 rounded-none flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors"
    >
      <MessageCircle size={24} />
      <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-none animate-bounce">1</span>
    </motion.a>
  );
};

const LGPDModal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('lgpd-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lgpd-consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-0 left-0 w-full z-[100] p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-white border border-gray-200 shadow-2xl rounded-none p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-none flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="font-bold text-gray-950 text-xs uppercase tracking-widest mb-1">Privacidade e Cookies (LGPD)</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                Utilizamos cookies e tecnologias semelhantes para otimizar sua navegação, mensurar o tráfego do site e oferecer uma experiência personalizada. Ao prosseguir, você consente com nossa <a href="#" className="text-pink-600 underline font-medium">Política de Cookies e Privacidade</a>.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <button 
                onClick={handleAccept}
                className="bg-neutral-950 text-white border border-neutral-950 hover:bg-white hover:text-neutral-950 px-8 py-3.5 rounded-none font-bold uppercase tracking-[0.25em] text-[10px] transition-all duration-300 shadow-lg"
              >
                Aceitar Cookies
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-600 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Categories />
        <GiftsAndAccessories />
        <Differentials />
        <Testimonials />
        <FAQ />
        <ReturnsPolicy />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <LGPDModal />
    </div>
  );
}
