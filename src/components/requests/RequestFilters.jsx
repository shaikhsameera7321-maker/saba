import { Search, SlidersHorizontal } from 'lucide-react';
import { APPROVAL_STATUSES, CATEGORIES } from '../../utils/constants.js';

export default function RequestFilters({ search, setSearch, status, setStatus, category, setCategory }) {
  return (
    <div className="filters-bar">
      <label className="filter-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search requests…" /></label>
      <div className="filter-select"><SlidersHorizontal size={15} /><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option>{APPROVAL_STATUSES.map((value) => <option key={value}>{value}</option>)}</select></div>
      <div className="filter-select"><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{CATEGORIES.map((value) => <option key={value}>{value}</option>)}</select></div>
    </div>
  );
}
