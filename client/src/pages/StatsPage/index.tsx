import { useEffect, useMemo } from 'react';
import { Alert, Button, Card, Segmented, Space, Spin, Typography } from 'antd';
import { Column, Bar, Pie } from '@ant-design/plots';
import { useAppDispatch, useAppSelector } from '@/app/store';
import type { StatsPeriod } from '@/shared/api/stats';

import { fetchStatsAll, setPeriod } from '@/entities/stats';
import { downloadBlob, makeStatsCsv, periodLabel } from '@/shared/lib/exportStat';

const { Title, Text } = Typography;

export const StatsPage = () => {
  const dispatch = useAppDispatch();
  const { period, summary, activity, decisions, categories, loading, error } = useAppSelector(
    (s) => s.stats,
  );

  const isDark = useAppSelector((s) => s.theme) === 'dark';

  const chartText = isDark ? '#AEB6C3' : '#4B5563';

  useEffect(() => {
    dispatch(fetchStatsAll(period));
  }, [dispatch, period]);

  const periodOptions = [
    { label: 'Сегодня', value: 'today' },
    { label: '7 дней', value: 'week' },
    { label: '30 дней', value: 'month' },
  ] as const;

  const activityData = useMemo(() => {
    return activity.flatMap((d) => [
      { date: d.date, type: 'approved', value: d.approved },
      { date: d.date, type: 'rejected', value: d.rejected },
      { date: d.date, type: 'requestChanges', value: d.requestChanges },
    ]);
  }, [activity]);

  const typeLabel: Record<string, string> = {
    approved: 'Одобрено',
    rejected: 'Отклонено',
    requestChanges: 'На доработку',
  };

  const chartsTheme = useMemo(() => getChartsTheme(isDark), [isDark]);

  const activityConfig = {
    data: activityData,
    xField: 'date',
    yField: 'value',
    seriesField: 'type',
    isStack: true,
    height: 260,

    theme: chartsTheme,

    legend: {
      position: 'top',
      itemName: {
        formatter: (v: string) => typeLabel[v] ?? v,
      },
    },

    color: ({ type }: { type: string }) => {
      switch (type) {
        case 'approved':
          return '#52c41a';
        case 'rejected':
          return '#ff4d4f';
        case 'requestChanges':
          return '#faad14';
        default:
          return '#1677ff';
      }
    },

    axis: {
      x: { labelFill: chartText },
      y: { labelFill: chartText },
    },
  };

  const decisionsData = useMemo(() => {
    if (!decisions) return [];
    return [
      { type: 'approved', value: decisions.approved },
      { type: 'rejected', value: decisions.rejected },
      { type: 'requestChanges', value: decisions.requestChanges },
    ];
  }, [decisions]);

  const decisionsConfig = {
    data: decisionsData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.9,
    height: 260,

    legend: {
      position: 'bottom' as const,
      itemName: { style: { fill: chartText } },
      itemValue: { style: { fill: chartText } },
      color: {
        itemLabelFill: chartText,
      },
    },
    label: {
      type: 'outer' as const,
      style: { fill: chartText },
      content: '{name} {value}%',
    },

    color: ({ type }: { type: string }) => {
      switch (type) {
        case 'approved':
          return '#52c41a';
        case 'rejected':
          return '#ff4d4f';
        case 'requestChanges':
          return '#faad14';
        default:
          return '#1677ff';
      }
    },

    axis: {
      x: { labelFill: chartText },
      y: { labelFill: chartText },
    },
  };

  const categoriesData = useMemo(() => {
    if (!categories) return [];
    return Object.entries(categories).map(([cat, count]) => ({
      category: cat,
      count,
    }));
  }, [categories]);

  const categoriesConfig = {
    data: categoriesData,
    xField: 'category',
    yField: 'count',
    height: 260,

    legend: { itemName: { style: { fill: chartText } } },
    axis: {
      x: { labelFill: chartText },
      y: { labelFill: chartText },
    },
  };

  const onExportJson = () => {
    const payload = {
      period,
      summary,
      activity,
      decisions,
      categories,
      exportedAt: new Date().toISOString(),
    };

    const name = `moderator-stats_${periodLabel(period)}_${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    downloadBlob(JSON.stringify(payload, null, 2), name, 'application/json');
  };

  const onExportCsv = () => {
    if (!summary) return;

    const csv = makeStatsCsv({
      summary,
      activity,
      decisions,
      categories,
    });

    const name = `moderator-stats_${periodLabel(period)}_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    downloadBlob(csv, name, 'text/csv;charset=utf-8');
  };

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Title level={3} style={{ margin: 0 }}>
        Статистика модератора
      </Title>

      <Space wrap size={8}>
        <Segmented
          options={periodOptions as any}
          value={period}
          onChange={(v) => dispatch(setPeriod(v as StatsPeriod))}
        />

        <Button onClick={onExportCsv} disabled={!summary}>
          Экспорт CSV
        </Button>

        <Button onClick={onExportJson} disabled={!summary}>
          Экспорт JSON
        </Button>
      </Space>

      {error && <Alert type="error" message={error} />}
      {loading && <Spin />}

      {summary && (
        <Space wrap size={16}>
          <Card style={{ width: 220 }}>
            <Text type="secondary">Проверено</Text>
            <Title level={3} style={{ margin: 0 }}>
              {summary.totalReviewed}
            </Title>
          </Card>

          <Card style={{ width: 220 }}>
            <Text type="secondary">Одобрено</Text>
            <Title level={3} style={{ margin: 0 }}>
              {summary.approvedPercentage.toFixed(1)}%
            </Title>
          </Card>

          <Card style={{ width: 220 }}>
            <Text type="secondary">Отклонено</Text>
            <Title level={3} style={{ margin: 0 }}>
              {summary.rejectedPercentage.toFixed(1)}%
            </Title>
          </Card>

          <Card style={{ width: 220 }}>
            <Text type="secondary">На доработку</Text>
            <Title level={3} style={{ margin: 0 }}>
              {summary.requestChangesPercentage.toFixed(1)}%
            </Title>
          </Card>

          <Card style={{ width: 220 }}>
            <Text type="secondary">Ср. время</Text>
            <Title level={3} style={{ margin: 0 }}>
              {(summary.averageReviewTime / 60).toFixed(1)} мин
            </Title>
          </Card>
        </Space>
      )}

      <Card title="Активность (по дням)">
        <Column {...activityConfig} />
      </Card>

      <Space wrap size={16}>
        <Card title="Распределение решений" style={{ flex: 1, minWidth: 360 }}>
          <Pie {...decisionsConfig} />
        </Card>

        <Card title="Категории проверенных объявлений" style={{ flex: 1, minWidth: 360 }}>
          <Bar {...categoriesConfig} />
        </Card>
      </Space>
    </Space>
  );
};

const getChartsTheme = (isDark: boolean) => {
  const chartText = isDark ? '#AEB6C3' : '#4B5563';
  const chartGrid = isDark ? '#232838' : '#E5E7EB';
  const chartAxis = isDark ? '#2B3240' : '#D1D5DB';

  return {
    components: {
      axis: {
        common: {
          labelFill: chartText,
          titleFill: chartText,
          lineStroke: chartAxis,
          tickLineStroke: chartAxis,
          gridStroke: chartGrid,
        },
      },
      legend: {
        common: {
          itemNameFill: chartText,
          itemValueFill: chartText,
        },
      },
      tooltip: {
        domStyles: isDark
          ? {
              'g2-tooltip': {
                background: '#11151c',
                color: '#e6e9ef',
                boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
              },
            }
          : {},
      },
    },
  };
};
