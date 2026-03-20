import { useState, useMemo } from 'react';

import type { DataType } from '../types';

export const useTableLogic = () => {
  const [dataSource, setDataSource] = useState<DataType[]>([]);
  const [searchText, setSearchText] = useState('');

  const filteredData = useMemo(() => {
    if (!searchText) return dataSource;

    const lowerSearch = searchText.toLowerCase();

    return dataSource.filter((item) => {
      const { name, date, value } = item;
      return [name, date, value].some(val => String(val).toLowerCase().includes(lowerSearch));
    });
  }, [dataSource, searchText]);

  const addRecord = (record: DataType) => {
    setDataSource((prev) => [...prev, record]);
  };

  const updateRecord = (id: string, updatedRecord: DataType) => {
    setDataSource((prev) => prev.map((item) => (item.id === id ? updatedRecord : item)));
  };

  const deleteRecord = (id: string) => {
    setDataSource((prev) => prev.filter((item) => item.id !== id));
  };


  return {
    dataSource: filteredData,
    setSearchText,
    addRecord,
    updateRecord,
    deleteRecord
  };
};
