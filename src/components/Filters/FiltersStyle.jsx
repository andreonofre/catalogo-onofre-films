import styled from "styled-components";

export const FiltersWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #111118;
  border: 1px solid #232334;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const FiltersGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
`;

export const FilterLabel = styled.span`
  font-size: 13px;
  color: #c3c3d7;
`;

export const Select = styled.select`
  background: #14141f;
  border-radius: 8px;
  border: 1px solid #2a2a3d;
  padding: 8px 10px;
  color: #f5f5f5;
  font-size: 13px;
  min-width: 180px;
`;

export const SearchInput = styled.input`
  background: #14141f;
  border-radius: 8px;
  border: 1px solid #2a2a3d;
  padding: 8px 10px;
  color: #f5f5f5;
  font-size: 13px;
  min-width: 240px;

  &::placeholder {
    color: #6b6b8c;
  }
`;
