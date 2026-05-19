import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="flex flex-col w-full">
      <section className="bg-brand-blue py-16 text-white text-center">
        <div className="container space-y-4">
          <h1 className="text-4xl font-bold">Fale Conosco</h1>
          <p className="text-brand-gray max-w-2xl mx-auto">
            Estamos prontos para atender você. Escolha o canal de sua preferência.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-brand-blue mb-6">Informações de Contato</h2>
              <div className="grid gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-brand-blue">Telefone</p>
                    <p className="text-muted-foreground">(11) 4555-1558</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-brand-blue">WhatsApp</p>
                    <p className="text-muted-foreground">(11) 4555-1558</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-brand-blue">Horário de Atendimento</p>
                    <p className="text-muted-foreground">Segunda a Sexta: 08:00 às 18:00</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-brand-blue">Endereço</p>
                    <p className="text-muted-foreground">Mauá, São Paulo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-brand-blue rounded-xl text-white space-y-4">
              <h3 className="font-bold text-xl">Atendimento Prioritário</h3>
              <p className="text-brand-gray text-sm">Chame agora no WhatsApp para um orçamento rápido e sem compromisso!</p>
              <Button asChild className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white font-bold">
                <a href="https://wa.me/551145551558">CHAMAR NO WHATSAPP</a>
              </Button>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle className="text-brand-blue">Envie uma Mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Seu Nome</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-brand-orange outline-none" placeholder="Ex: João Silva" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Seu Telefone</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-brand-orange outline-none" placeholder="(11) 99999-9999" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assunto</label>
                  <select className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-brand-orange outline-none">
                    <option>Orçamento</option>
                    <option>Dúvida Técnica</option>
                    <option>Agendamento</option>
                    <option>Outros</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensagem</label>
                  <textarea className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-brand-orange outline-none h-32" placeholder="Como podemos ajudar?"></textarea>
                </div>
                <Button className="w-full bg-brand-blue text-white hover:bg-brand-blue/90">Enviar Mensagem</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Contact;
