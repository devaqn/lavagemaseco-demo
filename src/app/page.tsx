import { FaixaDemonstracao } from "@/components/faixa-demo";
import { WhatsAppFlutuante } from "@/components/whatsapp-flutuante";
import { Cabecalho } from "@/components/sections/cabecalho";
import { Hero } from "@/components/sections/hero";
import { AntesDepois } from "@/components/sections/antes-depois";
import { Servicos } from "@/components/sections/servicos";
import { Impermeabilizacao } from "@/components/sections/impermeabilizacao";
import { Manifesto } from "@/components/sections/manifesto";
import { ComoFunciona } from "@/components/sections/como-funciona";
import { Orcamento } from "@/components/sections/orcamento";
import { ProvaSocial } from "@/components/sections/prova-social";
import { Duvidas } from "@/components/sections/duvidas";
import { Rodape } from "@/components/sections/rodape";

export default function Pagina() {
  return (
    <>
      <FaixaDemonstracao />
      <Cabecalho />
      <main>
        <Hero />
        <AntesDepois />
        <Servicos />
        <Impermeabilizacao />
        <Manifesto />
        <ComoFunciona />
        <Orcamento />
        <ProvaSocial />
        <Duvidas />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
