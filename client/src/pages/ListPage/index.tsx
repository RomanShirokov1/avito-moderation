import { useEffect, useRef } from 'react';
import { Card, List, Pagination, Tag, Space, Spin, Alert, Row, Col } from 'antd';
import type { InputRef } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { fetchAds, setPage, setFilters } from '@/entities/ad';
import { useNavigate, useLocation } from 'react-router-dom';
import { AdFilters } from '@/widgets/AdFilters/AdFilters';
import { useHotkeys } from '@/shared/lib/useHotkeys';
import { filtersToSearchParams, searchParamsToFilters } from '@/shared/lib/urlFilters';

const statusColor = (s: string) => {
  switch (s) {
    case 'approved':
      return 'green';
    case 'rejected':
      return 'red';
    case 'draft':
      return 'gold';
    default:
      return 'blue';
  }
};

export const ListPage = () => {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const location = useLocation();

  const { items, loading, error, page, limit, totalItems, filters } = useAppSelector((s) => s.ads);

  const searchRef = useRef<InputRef>(null);

  useHotkeys(
    {
      Slash: (e) => {
        e.preventDefault();
        searchRef.current?.focus();
      },
      '/': (e) => {
        e.preventDefault();
        searchRef.current?.focus();
      },
    },
    { enabled: true, ignoreInputs: false },
  );

  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    const { page: p, filters: f } = searchParamsToFilters(sp);

    dispatch(setFilters(f));
    dispatch(setPage(p));
    dispatch(fetchAds());
  }, []);

  useEffect(() => {
    dispatch(fetchAds());
  }, [
    dispatch,
    page,
    limit,
    filters.sortBy,
    filters.sortOrder,
    filters.status,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    filters.categoryId,
  ]);

  // ✅ 3) sync to URL
  useEffect(() => {
    const sp = filtersToSearchParams(filters, page, limit);
    const qs = sp.toString();
    nav({ pathname: '/list', search: qs ? `?${qs}` : '' }, { replace: true });
  }, [filters, page, limit, nav]);

  return (
    <Row gutter={16}>
      <Col xs={24} md={8} lg={6}>
        <AdFilters searchInputRef={searchRef} />
      </Col>

      <Col xs={24} md={16} lg={18}>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          {error && <Alert type="error" message={error} />}

          {loading ? (
            <Spin size="large" />
          ) : (
            <List
              grid={{ gutter: 16, column: 2 }}
              dataSource={items}
              renderItem={(ad) => (
                <List.Item>
                  <Card
                    hoverable
                    onClick={() => nav(`/item/${ad.id}`)}
                    cover={
                      <img
                        alt={ad.title}
                        src={ad.images?.[0]}
                        style={{ height: 180, objectFit: 'cover' }}
                      />
                    }>
                    <Space direction="vertical" size={4} style={{ width: '100%' }}>
                      <div style={{ fontWeight: 600 }}>{ad.title}</div>
                      <div>{ad.price.toLocaleString()} ₽</div>
                      <div>{ad.category}</div>
                      <Space>
                        <Tag color={statusColor(ad.status)}>{ad.status}</Tag>
                        {ad.priority === 'urgent' && <Tag color="orange">urgent</Tag>}
                      </Space>
                      <div style={{ color: '#888' }}>{new Date(ad.createdAt).toLocaleString()}</div>
                    </Space>
                  </Card>
                </List.Item>
              )}
            />
          )}

          {!loading && (
            <Pagination
              current={page}
              pageSize={limit}
              total={totalItems}
              showSizeChanger={false}
              onChange={(p) => dispatch(setPage(p))}
            />
          )}
        </Space>
      </Col>
    </Row>
  );
};
