import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Star, MapPin, Phone, MessageSquare } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1600')" }}
        >
          <div className="absolute inset-0 bg-brand-blue/70"></div>
        </div>
        
        <div className="container relative z-10 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Seu Carro em Boas Mãos em Mauá
          </h1>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto">
            Manutenção preventiva e corretiva com transparência, tecnologia e a confiança que você procura na Auto Mecânica Alba.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
            <Button asChild size="lg" variant="brand" className="text-lg px-10">
              <a href="https://wa.me/551145551558">Falar no WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-10 bg-white/10 hover:bg-white/20 border-white text-white">
              <a href="/servicos">Nossos Serviços</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl font-bold text-brand-blue">Serviços Especializados</h2>
            <p className="text-muted-foreground">Cuidamos do seu veículo com equipamentos de ponta e profissionais qualificados.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Troca de Óleo", desc: "Lubrificação correta para prolongar a vida útil do motor.", icon: <CheckCircle2 className="text-brand-orange" /> },
              { title: "Sistema de Freios", desc: "Segurança total com revisão completa de pastilhas e discos.", icon: <CheckCircle2 className="text-brand-orange" /> },
              { title: "Suspensão", desc: "Estabilidade e conforto em qualquer terreno para sua família.", icon: <CheckCircle2 className="text-brand-orange" /> },
            ].map((s, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-2">{s.icon}</div>
                  <CardTitle className="text-xl text-brand-blue">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="link" className="text-brand-blue font-bold">
              <a href="/servicos">Ver todos os serviços →</a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?auto=format&fit=crop&q=80&w=800" 
              alt="Oficina Mecânica Alba" 
              className="w-full h-auto"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-brand-blue">Tradição e Confiança</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Com anos de experiência atendendo a região de Mauá, a Auto Mecânica Alba se destaca pelo compromisso com o cliente. Não apenas consertamos carros, cuidamos da sua segurança.
            </p>
            <div className="flex items-center gap-2 py-4 px-6 bg-brand-blue/5 rounded-lg border border-brand-blue/10">
              <div className="flex text-brand-orange">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? "currentColor" : "none"} />)}
              </div>
              <span className="font-bold text-brand-blue">Avaliação 4.5 estrelas</span>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2"><CheckCircle2 className="text-green-500" size={18} /> Orçamento justo e transparente</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-green-500" size={18} /> Peças de primeira linha</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-green-500" size={18} /> Garantia nos serviços executados</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold italic">PRECISANDO DE MANUTENÇÃO?</h2>
          <p className="text-xl opacity-90">Não espere o problema aumentar. Agende sua revisão hoje mesmo!</p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-brand-orange hover:bg-gray-100 font-bold px-12">
            <a href="https://wa.me/551145551558" className="flex items-center gap-2">
              <MessageSquare size={20} /> WHATSAPP: (11) 4555-1558
            </a>
          </Button>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gray-50">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-brand-blue">Onde nos encontrar</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-brand-orange shrink-0 mt-1" />
                <div>
                  <p className="font-bold">Endereço:</p>
                  <p className="text-muted-foreground">Mauá, São Paulo (Consulte via WhatsApp)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-brand-orange shrink-0 mt-1" />
                <div>
                  <p className="font-bold">Telefone:</p>
                  <p className="text-muted-foreground">(11) 4555-1558</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[300px] bg-gray-200 rounded-xl overflow-hidden grayscale border">
            {/* Placeholder for Map - In real case use Google Maps Embed */}
            <div className="w-full h-full flex items-center justify-center text-gray-500 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800')] bg-cover">
               <div className="bg-white/90 p-4 rounded-lg shadow-lg text-center">
                 <p className="font-bold text-brand-blue">Auto Mecânica Alba</p>
                 <p className="text-xs">Atendimento em Mauá - SP</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
