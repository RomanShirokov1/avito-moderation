import { Modal, Radio, Input, Space } from 'antd';
import { useState } from 'react';

const REASONS = [
  'Запрещённый товар',
  'Неверная категория',
  'Некорректное описание',
  'Проблемы с фото',
  'Подозрение на мошенничество',
  'Другое',
];

export function ReasonModal({
  open,
  title,
  okText = 'Отправить',
  onCancel,
  onOk,
}: {
  open: boolean;
  title: string;
  okText?: string;
  onCancel: () => void;
  onOk: (payload: { reason: string; comment?: string }) => void;
}) {
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [other, setOther] = useState('');
  const [comment, setComment] = useState('');

  const finalReason = reason === 'Другое' ? other.trim() : reason;

  return (
    <Modal
      open={open}
      title={title}
      okText={okText}
      centered
      onCancel={onCancel}
      onOk={() => onOk({ reason: finalReason, comment: comment.trim() || undefined })}
      okButtonProps={{ disabled: !finalReason }}
      destroyOnClose>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Radio.Group
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {REASONS.map((r) => (
            <Radio key={r} value={r}>
              {r}
            </Radio>
          ))}
        </Radio.Group>

        {reason === 'Другое' && (
          <Input
            placeholder="Введите причину"
            value={other}
            onChange={(e) => setOther(e.target.value)}
          />
        )}

        <Input.TextArea
          rows={3}
          placeholder="Комментарий (необязательно)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </Space>
    </Modal>
  );
}
