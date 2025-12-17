import React from "react";
import { AboutWrapper, AboutTitle, AboutText } from "./aboutStyle";

function About() {
  return (
    <AboutWrapper>
      <AboutTitle>Sobre a Onofre Films</AboutTitle>
      <AboutText>
        Catálogo criado para facilitar o orçamento de serviços de vídeo em
        cidades menores, onde cada cliente consegue visualizar rapidamente o que
        está incluso, durações e valores a partir de.
      </AboutText>
      <AboutText>
        Todos os serviços são entregues digitalmente, com foco em praticidade:
        link privado, arquivos em alta qualidade e versões prontas para redes
        sociais como Instagram e WhatsApp.
      </AboutText>
    </AboutWrapper>
  );
}

export default About;
