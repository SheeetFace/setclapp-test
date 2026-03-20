import type { DataType } from "../types";

export const getSorter = (key: keyof DataType) => {
    return (a: DataType, b: DataType): number => {

        const valA = a[key];
        const valB = b[key];

        switch (key) {
            case 'name':
                return String(valA).localeCompare(String(valB));

            case 'value':
                return Number(valA) - Number(valB);

            case 'date': {
                const timeA = new Date(valA).getTime();
                const timeB = new Date(valB).getTime();
                
                return timeA - timeB;
            }

            default:
                return 0;
        }
    };
};


