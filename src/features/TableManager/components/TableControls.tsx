import { useCallback } from 'react';

import { Flex, Input, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

import { debounce } from '../utils/debounce';

interface TableControlsProps {
    onSearch: (value: string) => void;
    onAdd: () => void;
}

const TableControls: React.FC<TableControlsProps> = ({ onSearch, onAdd }) => {

    const debouncedSearch = useCallback(debounce((value: string) => { onSearch(value) }, 300), [onSearch]);

    return (
        <Flex gap="middle" wrap="wrap" style={{ marginBottom: 16 }}>
            <Input.Search
                placeholder="Поиск по всем колонкам..."
                allowClear
                onChange={(e) => debouncedSearch(e.target.value)}
                style={{ flex: '1 1 300px' }}
            />
            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={onAdd}
                style={{ flex: '1 1 30px' }}
            >
                Добавить
            </Button>
        </Flex>
    );
};

export default TableControls;
