import styled from "styled-components";

export const HomeWrapper = styled.div`
  max-width: 1120px;
  margin: 0 auto;
`;

export const StickyFiltersArea = styled.div`
  position: sticky;
  top: 72px;
  z-index: 90;
  background: #0b0b0f;
  padding-bottom: 8px;
`;

export const HomeHeader = styled.div`
  margin-bottom: 12px;
`;

export const HomeTitle = styled.h1`
  font-size: 24px;
  margin: 0 0 4px;
`;

export const HomeSubtitle = styled.p`
  font-size: 14px;
  color: #c3c3d7;
  margin: 0;
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  margin-top: 18px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const EmptyState = styled.div`
  padding: 24px;
  text-align: center;
  border-radius: 16px;
  border: 1px dashed #2c2c44;
  background: #111118;
  font-size: 13px;
  color: #c3c3d7;
`;
