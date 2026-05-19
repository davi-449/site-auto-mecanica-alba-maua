import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Gauge, Disc, Droplets, Battery, Lightbulb } from 'lucide-react';

const Services = () => {
  const allServices = [
    { title: "Mecânica Geral", desc: "Consertos de motor, câmbio, embreagem e reparos complexos em geral.", icon: <Wrench className="w-10 h-10 text-brand-orange" /> },
    { title: "Troca de Óleo e Filtros", desc: "Utilizamos os melhores lubrificantes do mercado para garantir a saúde do seu motor.", icon: <Droplets className="w-10 h-10 text-brand-orange" /> },
    { title: "Sistema de Freios", desc: "Revisão e substituição de pastilhas, discos, lonas e fluído de freio.", icon: <Disc className="w-10 h-10 text-brand-orange" /> },
    { title: "Injeção Eletrônica", desc: "Diagnóstico computadorizado para identificar e corrigir falhas com precisão.", icon: <Gauge className="w-10 h-10 text-brand-orange" /> },
    { title: "Baterias e Elétrica", desc: "Teste de bateria, alternador e reparos em todo o sistema elétrico.", icon: <Battery className="w-10 h-10 text-brand-orange" /> },
    { title: "Iluminação", desc: "Troca de lâmpadas e regulagem de faróis para sua segurança noturna.", icon: <Lightbulb className="w-10 h-10 text-brand-orange" /> },
  ];

  return (
    <div className="flex flex-col w-full">
      <section className="bg-brand-blue py-16 text-white text-center">
        <div className="container space-y-4">
          <h1 className="text-4xl font-bold">Nossos Serviços</h1>
          <p className="text-brand-gray max-w-2xl mx-auto">
            Oferecemos uma linha completa de serviços automotivos para garantir que seu veículo esteja sempre em perfeitas condições.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((s, i) => (
              <Card key={i} className="group hover:border-brand-orange transition-colors">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-4 transform group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <CardTitle className="text-xl text-brand-blue">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 bg-gray-50 p-8 rounded-2xl border border-dashed border-brand-gray/30 text-center space-y-6">
            <h3 className="text-2xl font-bold text-brand-blue">Não encontrou o que procurava?</h3>
            <p className="text-muted-foreground">Realizamos diversos outros serviços sob consulta. Entre em contato e tire suas dúvidas!</p>
            <Button asChild variant="brand" size="lg">
              <a href="https://wa.me/551145551558">Consultar Agora</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
