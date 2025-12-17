import React from "react";
import {
  Card,
  CardImage,
  CardBody,
  TitleRow,
  Title,
  CaptureBadge,
  BadgeRow,
  Badge,
  PriceBlock,
  PriceRow,
  PriceText,
  DurationText,
  ExtraText,
  SpecsList,
  SpecsItem,
  DeliveryBox,
  Notes,
  EquipmentRow,
  TierRow,
  TierTag,
} from "./ServiceCardStyle";

// função utilitária para montar tiers de preço por tipo de captação
function buildPriceTiers(service) {
  const {
    basePrice,
    basePriceMobile,
    basePriceDrone,
    basePriceMobileDrone,
    captureType,
  } = service;

  // serviço 1: só drone
  if (service.id === 1) {
    return [
      {
        label: "Drone",
        price: basePriceDrone ?? basePrice,
      },
    ];
  }

  // demais serviços: três faixas, com fallback simples
  return [
    {
      label: "Mobile",
      price: basePriceMobile ?? basePrice,
    },
    {
      label: "Drone",
      price: basePriceDrone ?? basePrice + 30,
    },
    {
      label: "Mobile + Drone",
      price: basePriceMobileDrone ?? basePrice + 60,
      highlight: captureType.includes("Drone"),
    },
  ];
}

function ServiceCard({ service }) {
  const {
    id,
    name,
    captureType,
    durationIncluded,
    basePrice,
    extraHourPrice,
    hasExtraHour,
    equipments,
    specifications,
    delivery,
    notes,
    imageUrl, // aqui você vai passar a importação da imagem local
  } = service;

  const tiers = buildPriceTiers(service);
  const mainPrice = tiers[0]?.price ?? basePrice;

  return (
    <Card>
      {/* imageUrl já deve ser um import válido vindo do servicesData */}
      <CardImage src={imageUrl} />

      <CardBody>
        <TitleRow>
          <Title>{name}</Title>
          <CaptureBadge>{captureType}</CaptureBadge>
        </TitleRow>

        <EquipmentRow>
          {equipments.map((eq) => (
            <Badge key={eq}>{eq}</Badge>
          ))}
        </EquipmentRow>

        <PriceBlock>
          <PriceRow>
            <div>
              <PriceText>🎬 A partir de R$ {mainPrice.toFixed(2)}</PriceText>
              <DurationText>Duração inclusa: {durationIncluded}</DurationText>
            </div>

            {hasExtraHour && (
              <ExtraText>Hora extra: R$ {extraHourPrice.toFixed(2)}</ExtraText>
            )}
          </PriceRow>

          {tiers.length > 1 && (
            <TierRow>
              {tiers.map((tier) => (
                <TierTag key={tier.label}>
                  {tier.label}: R$ {tier.price.toFixed(2)}
                </TierTag>
              ))}
            </TierRow>
          )}
        </PriceBlock>

        {specifications && specifications.length > 0 && (
          <SpecsList>
            {specifications.map((spec, index) => (
              <SpecsItem key={index}>{spec}</SpecsItem>
            ))}
          </SpecsList>
        )}

        <DeliveryBox>
          <strong>📦 Entrega 100% digital</strong>
          <br />
          Link privado: Google Drive / OneDrive
          <br />
          Arquivo em {delivery.resolution}
          <br />
          Versão otimizada para Instagram / WhatsApp
          <br />
          Prazo médio: {delivery.averageDeadline}
        </DeliveryBox>

        <Notes>💬 {notes}</Notes>
      </CardBody>
    </Card>
  );
}

export default ServiceCard;
