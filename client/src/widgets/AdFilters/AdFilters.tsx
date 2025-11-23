import { useState } from 'react';
import {
  Button,
  Card,
  Checkbox,
  Input,
  InputNumber,
  Select,
  Space,
  Typography,
  type InputRef,
} from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { fetchAds, resetFilters, setFilters } from '@/entities/ad';
import { CATEGORIES } from '@/shared/config';

const { Title, Text } = Typography;

const STATUS_OPTIONS = [
  { label: 'На модерации', value: 'pending' },
  { label: 'Одобрено', value: 'approved' },
  { label: 'Отклонено', value: 'rejected' },
  { label: 'Доработка', value: 'draft' },
];

const SORT_BY_OPTIONS = [
  { label: 'Дата создания', value: 'createdAt' },
  { label: 'Цена', value: 'price' },
  { label: 'Приоритет', value: 'priority' },
];

export const AdFilters = ({ searchInputRef }: { searchInputRef?: React.Ref<InputRef> }) => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.ads.filters);

  const [search, setSearch] = useState(filters.search ?? '');
  const [minPrice, setMinPrice] = useState<number | null>(filters.minPrice ?? null);
  const [maxPrice, setMaxPrice] = useState<number | null>(filters.maxPrice ?? null);

  const apply = () => {
    dispatch(
      setFilters({
        search: search.trim() || undefined,
        minPrice: minPrice ?? undefined,
        maxPrice: maxPrice ?? undefined,
      }),
    );
    dispatch(fetchAds());
  };

  const onReset = () => {
    setSearch('');
    setMinPrice(null);
    setMaxPrice(null);
    dispatch(resetFilters());
    dispatch(fetchAds());
  };

  return (
    <Card>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Title level={5} style={{ margin: 0 }}>
          Фильтры
        </Title>

        <div>
          <Text strong>Статус</Text>
          <Checkbox.Group
            style={{ display: 'flex', flexDirection: 'column', marginTop: 6 }}
            options={STATUS_OPTIONS}
            value={filters.status}
            onChange={(vals) =>
              dispatch(
                setFilters({
                  status: vals.length ? (vals as any) : undefined,
                }),
              )
            }
          />
        </div>

        <div>
          <Text strong>Категория</Text>
          <Select
            allowClear
            placeholder="Выберите категорию"
            style={{ width: '100%', marginTop: 6 }}
            options={CATEGORIES.map((c, i) => ({ label: c, value: i }))}
            value={filters.categoryId}
            onChange={(val) => {
              dispatch(
                setFilters({
                  categoryId: typeof val === 'number' ? val : undefined,
                }),
              );
              dispatch(fetchAds());
            }}
          />
        </div>

        <div>
          <Text strong>Цена</Text>
          <Space style={{ width: '100%', marginTop: 6 }}>
            <InputNumber
              placeholder="от"
              min={0}
              style={{ width: '100%' }}
              value={minPrice}
              onChange={(v) => setMinPrice(typeof v === 'number' ? v : null)}
            />
            <InputNumber
              placeholder="до"
              min={0}
              style={{ width: '100%' }}
              value={maxPrice}
              onChange={(v) => setMaxPrice(typeof v === 'number' ? v : null)}
            />
          </Space>
        </div>

        <div>
          <Text strong>Поиск</Text>
          <Input
            ref={searchInputRef}
            placeholder="по названию или описанию"
            style={{ marginTop: 6 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onPressEnter={apply}
            allowClear
          />
        </div>

        <div>
          <Text strong>Сортировка</Text>
          <Space style={{ width: '100%', marginTop: 6 }}>
            <Select
              style={{ width: '100%' }}
              options={SORT_BY_OPTIONS}
              value={filters.sortBy}
              onChange={(v) => {
                dispatch(setFilters({ sortBy: v }));
                dispatch(fetchAds());
              }}
            />
            <Select
              style={{ width: 140 }}
              options={[
                { label: '↓ убыв.', value: 'desc' },
                { label: '↑ возр.', value: 'asc' },
              ]}
              value={filters.sortOrder}
              onChange={(v) => {
                dispatch(setFilters({ sortOrder: v }));
                dispatch(fetchAds());
              }}
            />
          </Space>
        </div>

        <Space>
          <Button type="primary" onClick={apply}>
            Применить
          </Button>
          <Button className="btn-contrast" onClick={onReset}>
            Сбросить
          </Button>
        </Space>
      </Space>
    </Card>
  );
};
