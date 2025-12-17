import React, { useMemo, useState } from "react";
import { services } from "../../data/servicesData";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import Filters from "../../components/Filters/Filters";
import {
  HomeWrapper,
  HomeHeader,
  StickyFiltersArea,
  HomeTitle,
  HomeSubtitle,
  CardsGrid,
  EmptyState,
} from "./homeStyle";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedCaptureType, setSelectedCaptureType] = useState("");
  const [searchText, setSearchText] = useState("");

  const categories = useMemo(() => {
    const set = new Set(services.map((s) => s.category));
    return Array.from(set);
  }, []);

  const captureTypes = useMemo(() => {
    const set = new Set(services.map((s) => s.captureType));
    return Array.from(set);
  }, []);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        !selectedCategory || service.category === selectedCategory;

      const matchesCapture =
        !selectedCaptureType || service.captureType === selectedCaptureType;

      const text = searchText.toLowerCase();

      const matchesText =
        !text ||
        service.name.toLowerCase().includes(text) ||
        service.captureType.toLowerCase().includes(text) ||
        service.category.toLowerCase().includes(text);

      return matchesCategory && matchesCapture && matchesText;
    });
  }, [selectedCategory, selectedCaptureType, searchText]);

  return (
    <HomeWrapper>
      <StickyFiltersArea>
        <HomeHeader>
          <HomeTitle>Catálogo de Serviços</HomeTitle>
          <HomeSubtitle>
            Serviços pensados para a realidade de cidades menores, com foco em
            entrega digital e orçamento acessível.
          </HomeSubtitle>
        </HomeHeader>

        <Filters
          categories={categories}
          captureTypes={captureTypes}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCaptureType={selectedCaptureType}
          setSelectedCaptureType={setSelectedCaptureType}
          searchText={searchText}
          setSearchText={setSearchText}
        />
      </StickyFiltersArea>

      {filteredServices.length === 0 ? (
        <EmptyState>
          Nenhum serviço encontrado com os filtros atuais. Tente limpar os
          filtros ou buscar por outro termo.
        </EmptyState>
      ) : (
        <CardsGrid>
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </CardsGrid>
      )}
    </HomeWrapper>
  );
}

export default Home;
