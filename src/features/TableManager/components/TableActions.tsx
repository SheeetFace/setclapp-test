import React from 'react';

import { Button, Space, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

import type { DataType } from '../types';

interface TableActionsProps {
    record: DataType;
    onEdit: (record: DataType) => void;
    onDelete: (key: string) => void;
}

const TableActions: React.FC<TableActionsProps> = ({ record, onEdit, onDelete }) => {

    const popconfirmTitle = (
        <span>
            Удалить запись с именем{' '}
            <span style={{ color: 'red', fontWeight: 'bold' }}>
                {record?.name?.toUpperCase()}
            </span>?
        </span>
    );

    return (
        <Space size="middle">
            <Button
                icon={<EditOutlined />}
                onClick={() => onEdit(record)}
                title="Редактировать"
            />
            <Popconfirm
                title={popconfirmTitle}
                onConfirm={() => onDelete(record.id)}
                okText="Да"
                cancelText="Нет"
                okButtonProps={{ danger: true }}
            >
                <Button
                    danger
                    icon={<DeleteOutlined />}
                    title="Удалить"
                />
            </Popconfirm>
        </Space>
    );
};

export default TableActions;
