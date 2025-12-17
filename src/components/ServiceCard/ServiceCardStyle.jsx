import styled from "styled-components";

export const Card = styled.article`
  background: #14141f;
  border-radius: 16px;
  border: 1px solid #26263b;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
`;

export const CardImage = styled.div`
  height: 170px;
  background-image: url(${(props) => props.src});
  background-size: cover;
  background-position: center;
`;

export const CardBody = styled.div`
  padding: 16px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
`;

export const Title = styled.h3`
  font-size: 17px;
  margin: 0;
`;

export const CaptureBadge = styled.span`
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #333352;
  background: #1b1b2a;
  color: #d5d5f5;
  white-space: nowrap;
`;

export const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Badge = styled.span`
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid #333352;
  background: #1b1b2a;
  color: #d5d5f5;
`;

export const PriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

export const PriceText = styled.div`
  font-size: 15px;
  font-weight: 600;
`;

export const DurationText = styled.div`
  font-size: 13px;
  color: #c3c3d7;
`;

export const ExtraText = styled.div`
  font-size: 13px;
  color: #bbbbdd;
`;

export const TierRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const TierTag = styled.div`
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 999px;
  background: #10101a;
  border: 1px solid #2b2b45;
  color: #d5d5f5;
`;

export const SpecsList = styled.ul`
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  color: #d5d5f5;
`;

export const SpecsItem = styled.li`
  margin-bottom: 2px;
`;

export const DeliveryBox = styled.div`
  margin-top: 4px;
  padding: 8px 10px;
  border-radius: 12px;
  background: #101019;
  border: 1px dashed #323254;
  font-size: 12px;
  color: #c3c3d7;
`;

export const Notes = styled.div`
  margin-top: 2px;
  font-size: 12px;
  color: #b1b1d1;
`;

export const EquipmentRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;
