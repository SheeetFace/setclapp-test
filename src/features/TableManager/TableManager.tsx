import { useState } from 'react';

import { Card, message, ConfigProvider, theme } from 'antd';

import DataTable from './components/DataTable';
import RecordModal from './components/RecordModal';
import TableControls from './components/TableControls';
import Footer from './components/Footer';

import { useTableLogic } from './hooks/useTableLogic';

import type { DataType, RecordFormDataType } from './types';


const TableManager: React.FC = () => {
    const { dataSource, setSearchText, addRecord, updateRecord, deleteRecord } = useTableLogic();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState<DataType | null>(null);

    const [messageApi, contextHolder] = message.useMessage();

    const handleAdd = () => {
        setEditingRecord(null);
        setIsModalOpen(true);
    };

    const handleEdit = (record: DataType) => {
        setEditingRecord(record);
        setIsModalOpen(true);
    };

    const handleSave = (values: RecordFormDataType) => {
        if (editingRecord) {
            updateRecord(editingRecord.id, { ...values, id: editingRecord.id });
            messageApi.success('Запись обновлена');
        }
        else {
            addRecord({ ...values, id: Date.now().toString() });
            messageApi.success('Запись добавлена');
        }

        setIsModalOpen(false);
    }

    const handleDelete = (id: string) => {
        deleteRecord(id);
        messageApi.warning('Запись удалена');
    };

    return (
        <>
            <Card title="Таблица" style={{ margin: '10px' }}>

                <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
                    {contextHolder}
                </ConfigProvider>

                <TableControls
                    onSearch={setSearchText}
                    onAdd={handleAdd}
                />

                <DataTable
                    data={dataSource}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                {/* {isModalOpen && ( */}
                <RecordModal
                    open={isModalOpen}
                    editingRecord={editingRecord}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
                {/* )} */}

            </Card>

            <Footer />
        </>

    );
};

export default TableManager;
