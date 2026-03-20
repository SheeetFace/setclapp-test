import React from 'react';

import { Table, ConfigProvider } from 'antd';

import { useColumns } from '../hooks/useColumns';

import type { DataType } from '../types';
import type { ThemeConfig } from 'antd';

interface DataTableProps {
    data: DataType[];
    onEdit: (record: DataType) => void;
    onDelete: (key: string) => void;
}

const tableStyles: ThemeConfig['components'] = {
    Table: {
        headerBg: '#d4eaff',
        headerColor: '#1890ff',
        rowHoverBg: '#e6f7ff',
        borderRadiusLG: 14
    }
}

const DataTable: React.FC<DataTableProps> = ({ data, onEdit, onDelete }) => {

    const columns = useColumns({ onEdit, onDelete });

    return (
        <ConfigProvider
            theme={{ components: { ...tableStyles } }}
        >
            <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                scroll={{ x: 450 }}
                pagination={{ pageSize: 10, hideOnSinglePage: true }}
            />
        </ConfigProvider>
    )
};

export default DataTable;
