import type { AdFilters } from '@/entities/ad';

export function filtersToSearchParams(filters: AdFilters, page: number, limit: number) {
  const sp = new URLSearchParams();

  if (page && page !== 1) sp.set('page', String(page));
  if (limit && limit !== 10) sp.set('limit', String(limit));

  if (filters.search) sp.set('search', filters.search);
  if (filters.minPrice != null) sp.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice != null) sp.set('maxPrice', String(filters.maxPrice));

  if (filters.categoryId != null) sp.set('categoryId', String(filters.categoryId));

  if (filters.sortBy) sp.set('sortBy', filters.sortBy);
  if (filters.sortOrder) sp.set('sortOrder', filters.sortOrder);

  if (filters.status?.length) {
    filters.status.forEach((s) => sp.append('status', s));
  }

  return sp;
}

export function searchParamsToFilters(sp: URLSearchParams) {
  const page = Number(sp.get('page') ?? 1);

  const status = sp.getAll('status');
  const categoryIdStr = sp.get('categoryId');
  const minPriceStr = sp.get('minPrice');
  const maxPriceStr = sp.get('maxPrice');

  const filters: Partial<AdFilters> = {
    search: sp.get('search') ?? undefined,
    sortBy: (sp.get('sortBy') as AdFilters['sortBy']) ?? 'createdAt',
    sortOrder: (sp.get('sortOrder') as AdFilters['sortOrder']) ?? 'desc',
    status: status.length ? (status as AdFilters['status']) : undefined,
    categoryId: categoryIdStr != null ? Number(categoryIdStr) : undefined,
    minPrice: minPriceStr != null ? Number(minPriceStr) : undefined,
    maxPrice: maxPriceStr != null ? Number(maxPriceStr) : undefined,
  };

  return { page, filters };
}
