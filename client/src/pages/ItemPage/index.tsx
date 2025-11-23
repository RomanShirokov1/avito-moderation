import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Button, Card, Descriptions, Image, Space, Spin, Tag, Typography } from 'antd';
import { useAppDispatch, useAppSelector } from '@/app/store';
import {
  approveCurrentAd,
  fetchAdById,
  rejectCurrentAd,
  requestChangesCurrentAd,
} from '@/entities/ad';
import { ReasonModal } from '@/features/moderationActions';

import { useHotkeys } from '@/shared/lib/useHotkeys';

import styles from './index.module.css';

const { Title, Text } = Typography;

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

export const ItemPage = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const { item, loading, error } = useAppSelector((s) => s.adDetails);
  const listItems = useAppSelector((s) => s.ads.items);

  const [rejectOpen, setRejectOpen] = useState(false);
  const [changesOpen, setChangesOpen] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchAdById(id));
  }, [id, dispatch]);

  const { prevId, nextId } = useMemo(() => {
    const idx = listItems.findIndex((a) => String(a.id) === String(id));
    return {
      prevId: idx > 0 ? listItems[idx - 1].id : null,
      nextId: idx >= 0 && idx < listItems.length - 1 ? listItems[idx + 1].id : null,
    };
  }, [listItems, id]);

  const anyModalOpen = rejectOpen || changesOpen;

  useHotkeys(
    {
      KeyA: (e) => {
        if (!item) return;
        e.preventDefault();
        dispatch(approveCurrentAd(item.id));
      },
      KeyD: (e) => {
        if (!item) return;
        e.preventDefault();
        setRejectOpen(true);
      },
      ArrowLeft: (e) => {
        if (!prevId) return;
        e.preventDefault();
        nav(`/item/${prevId}`);
      },
      ArrowRight: (e) => {
        if (!nextId) return;
        e.preventDefault();
        nav(`/item/${nextId}`);
      },
    },
    {
      enabled: !!item && !anyModalOpen,
      ignoreInputs: true,
    },
  );

  if (loading) return <Spin />;
  if (error) return <Alert type="error" message={error} />;
  if (!item) return null;

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Button onClick={() => nav('/list')}>← К списку</Button>

      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Title level={3} style={{ margin: 0 }}>
            {item.title}
          </Title>

          <Space>
            <Tag color={statusColor(item.status)}>{item.status}</Tag>
            {item.priority === 'urgent' && <Tag color="orange">urgent</Tag>}
            <Text type="secondary">{new Date(item.createdAt).toLocaleString()}</Text>
          </Space>

          <Image.PreviewGroup>
            <Space wrap>
              {item.images?.map((src, i) => (
                <div key={src} className={styles.imageWrap}>
                  <Image
                    width={220}
                    height={150}
                    src={src}
                    style={{ objectFit: 'cover' }}
                    alt={`img-${i}`}
                  />
                </div>
              ))}
            </Space>
          </Image.PreviewGroup>

          <Text style={{ fontSize: 16 }}>{item.description}</Text>

          <Descriptions title="Характеристики" bordered column={1} size="small">
            {item.characteristics &&
              Object.entries(item.characteristics).map(([k, v]) => (
                <Descriptions.Item key={k} label={k}>
                  {String(v)}
                </Descriptions.Item>
              ))}
          </Descriptions>

          {item.seller && (
            <Descriptions title="Продавец" bordered column={2} size="small">
              <Descriptions.Item label="Имя">{item.seller.name}</Descriptions.Item>
              <Descriptions.Item label="Рейтинг">{item.seller.rating}</Descriptions.Item>
              <Descriptions.Item label="Объявлений">{item.seller.totalAds}</Descriptions.Item>
              <Descriptions.Item label="На сайте с">
                {new Date(item.seller.registeredAt).toLocaleDateString()}
              </Descriptions.Item>
            </Descriptions>
          )}

          <Card size="small" title="История модерации">
            {item.moderationHistory?.length ? (
              <Space direction="vertical" style={{ width: '100%' }}>
                {item.moderationHistory.map((h) => (
                  <Card key={h.id} size="small">
                    <Space direction="vertical" size={4}>
                      <Text strong>{h.moderatorName}</Text>
                      <Text>{new Date(h.timestamp).toLocaleString()}</Text>
                      <Tag color={statusColor(h.action)}>{h.action}</Tag>
                      {h.reason && <Text>Причина: {h.reason}</Text>}
                      {h.comment && <Text type="secondary">{h.comment}</Text>}
                    </Space>
                  </Card>
                ))}
              </Space>
            ) : (
              <Text type="secondary">Истории пока нет</Text>
            )}
          </Card>

          {/* можно маленькую подсказку */}
          <Text type="secondary">
            Горячие клавиши: A — одобрить, D — отклонить, ←/→ — пред./след.
          </Text>

          <Space>
            <Button type="primary" onClick={() => dispatch(approveCurrentAd(item.id))}>
              ✓ Одобрить
            </Button>

            <Button danger onClick={() => setRejectOpen(true)}>
              ✕ Отклонить
            </Button>

            <Button
              style={{ background: '#FAAD14', borderColor: '#FAAD14', color: '#000' }}
              onClick={() => setChangesOpen(true)}>
              ↺ На доработку
            </Button>
          </Space>

          <Space>
            <Button disabled={!prevId} onClick={() => prevId && nav(`/item/${prevId}`)}>
              ← Предыдущее
            </Button>

            <Button
              className="btn-contrast"
              disabled={!nextId}
              onClick={() => nextId && nav(`/item/${nextId}`)}>
              Следующее →
            </Button>
          </Space>
        </Space>
      </Card>

      <ReasonModal
        open={rejectOpen}
        title="Отклонение объявления"
        okText="Отклонить"
        onCancel={() => setRejectOpen(false)}
        onOk={(p) => {
          setRejectOpen(false);
          dispatch(rejectCurrentAd({ id: item.id, ...p }));
        }}
      />

      <ReasonModal
        open={changesOpen}
        title="Вернуть на доработку"
        okText="Отправить"
        onCancel={() => setChangesOpen(false)}
        onOk={(p) => {
          setChangesOpen(false);
          dispatch(requestChangesCurrentAd({ id: item.id, ...p }));
        }}
      />
    </Space>
  );
};
