import { useEffect } from 'react';

import { Modal, Form, Input, InputNumber, DatePicker } from 'antd';

import dayjs from 'dayjs';

import { validationRules } from '../constants';

import type { DataType, RecordFormDataType } from '../types';

interface RecordModalProps {
    open: boolean;
    editingRecord: DataType | null;
    onClose: () => void;
    onSave: (values: RecordFormDataType) => void;
}

const RecordModal: React.FC<RecordModalProps> = ({ open, editingRecord, onClose, onSave }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            if (editingRecord) {
                form.setFieldsValue({
                    ...editingRecord,
                    date: editingRecord.date ? dayjs(editingRecord.date) : null,
                });
            } else {
                form.resetFields();
            }
        }
    }, [open, editingRecord, form]);

    const modalTitle = editingRecord ? "Редактировать" : "Добавить запись";
    const modalOkText = editingRecord ? "Сохранить" : "Добавить";

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const formattedValues = {
                ...values,
                date: values.date ? values.date.format('YYYY-MM-DD') : '',
            };

            onSave(formattedValues);
            form.resetFields()
        } catch (error) {
            console.log('val failed:', error);
        }
    };

    return (
        <Modal
            title={modalTitle}
            open={open}
            onOk={handleSubmit}
            onCancel={onClose}
            okText={modalOkText}
            cancelText="Отмена"
            destroyOnHidden
        >
            <Form form={form} layout="vertical" name="record_form">
                <Form.Item
                    name="name"
                    label="Имя"
                    rules={validationRules.name}
                >
                    <Input placeholder="Имя" />
                </Form.Item>

                <Form.Item
                    name="date"
                    label="Дата"
                    rules={validationRules.date}
                >
                    <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
                </Form.Item>

                <Form.Item
                    name="value"
                    label="Число (0-100)"
                    rules={validationRules.value}
                >
                    <InputNumber min={0} max={100} style={{ width: '100%' }} placeholder="100" type="number" />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default RecordModal;
