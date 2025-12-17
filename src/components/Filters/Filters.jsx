import React from "react";
import {
  FiltersWrapper,
  FiltersGroup,
  FilterLabel,
  Select,
  SearchInput,
} from "./FiltersStyle";

function Filters({
  categories,
  captureTypes,
  selectedCategory,
  setSelectedCategory,
  selectedCaptureType,
  setSelectedCaptureType,
  searchText,
  setSearchText,
}) {
  return (
    <FiltersWrapper>
      <FiltersGroup>
        <FilterLabel>Filtrar por categoria:</FilterLabel>
        <Select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Todas</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>

        <FilterLabel>Captação:</FilterLabel>
        <Select
          value={selectedCaptureType}
          onChange={(e) => setSelectedCaptureType(e.target.value)}
        >
          <option value="">Todas</option>
          {captureTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </FiltersGroup>

      <FiltersGroup>
        <FilterLabel>Buscar serviço:</FilterLabel>
        <SearchInput
          type="text"
          placeholder="Ex: casamento, drone, produto..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </FiltersGroup>
    </FiltersWrapper>
  );
}

export default Filters;
