import TableActions from '../components/TableActions';

import { getSorter } from '../utils/getSorted';

import type { ColumnsType } from 'antd/es/table';
import type { DataType } from '../types';

interface UseColumnsProps {
  onEdit: (record: DataType) => void;
  onDelete: (key: string) => void;
}

export const useColumns = ({ onEdit, onDelete }: UseColumnsProps): ColumnsType<DataType> => [
  {
    title: 'Имя',
    dataIndex: 'name',
    key: 'name',
    sorter: getSorter('name'),
  },
  {
    title: 'Дата',
    dataIndex: 'date',
    key: 'date',
    sorter: getSorter('date'),
  },
  {
    title: 'Число',
    dataIndex: 'value',
    key: 'value',
    sorter: getSorter('value'),
  },
  {
    title: 'Действия',
    key: 'action',
    fixed: 'right',
    width: 100,
    render: (_, record) => (
      <TableActions
        record={record}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    ),
  },
];
