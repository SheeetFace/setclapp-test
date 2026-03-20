export interface DataType {
    id: string;
    name: string;
    date: string;
    value: number;
}

export type RecordFormDataType = Omit<DataType, 'id'>;