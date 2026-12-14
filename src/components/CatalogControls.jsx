import { Button, Checkbox, FormControl, FormControlLabel, MenuItem, Select, TextField } from '@mui/material';
import { categories } from '../utils/productUtils.js';

export default function CatalogControls({ filters, onChange, onReset, hasFilters }) {
  const { query, category, sort, availableOnly } = filters;
  return (
    <div className="catalog-controls" role="group" aria-label="Фильтры каталога">
      <div className="catalog-fields">
        <div>
          <label className="form-label" htmlFor="catalog-search">Поиск товара</label>
          <TextField
            id="catalog-search" placeholder="Например, Zenbook" type="search" fullWidth
            value={query}
            onChange={(event) => onChange('query', event.target.value)}
          />
        </div>
        <FormControl size="small">
          <label className="form-label" id="category-label">Категория</label>
          <Select
            labelId="category-label" value={category} displayEmpty
            onChange={(event) => onChange('category', event.target.value)}
          >
            <MenuItem value="">Все категории</MenuItem>
            {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl size="small">
          <label className="form-label" id="sort-label">Сортировка</label>
          <Select
            labelId="sort-label" value={sort}
            onChange={(event) => onChange('sort', event.target.value)}
          >
            <MenuItem value="default">По умолчанию</MenuItem>
            <MenuItem value="price-asc">Сначала дешевле</MenuItem>
            <MenuItem value="price-desc">Сначала дороже</MenuItem>
            <MenuItem value="title">По названию А–Я</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className="catalog-options">
        <FormControlLabel
          label="Только в наличии"
          control={
            <Checkbox
              checked={availableOnly}
              onChange={(event) => onChange('availableOnly', event.target.checked)}
            />
          }
        />
        {hasFilters && <Button onClick={onReset} size="small">Сбросить фильтры</Button>}
      </div>
    </div>
  );
}
