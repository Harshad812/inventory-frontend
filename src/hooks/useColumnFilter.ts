import { useCallback, useMemo, useState } from "react";

export type ColumnFilters = Record<string, string | string[]>;

export function useColumnFilter<T extends Record<string, any>>(data: T[]) {
    const [search, setSearch] = useState("");
    const [columnFilters, setColumnFilters] = useState<ColumnFilters>({});

    const filteredData = useMemo(() => {
        let result = data;

        if (search) {
            result = result.filter((row) =>
                Object.values(row).some((value) =>
                    String(value).toLowerCase().includes(search.toLowerCase())
                )
            );
        }

        Object.entries(columnFilters).forEach(([columnKey, filterValue]) => {
            if (filterValue && (Array.isArray(filterValue) ? filterValue.length > 0 : true)) {
                result = result.filter((row) => {
                    const cellValue = row[columnKey];

                    const filterValues = Array.isArray(filterValue) ? filterValue : [filterValue];

                    if (Array.isArray(cellValue)) {
                        return cellValue.some((item) =>
                            filterValues.some((fv) =>
                                String(item).toLowerCase() === String(fv).toLowerCase()
                            )
                        );
                    }

                    return filterValues.some((fv) =>
                        String(cellValue).toLowerCase() === String(fv).toLowerCase()
                    );
                });
            }
        });

        return result;
    }, [data, search, columnFilters]);

    const setColumnFilter = useCallback((columnKey: string, value: string | string[]) => {
        setColumnFilters((prev) => ({
            ...prev,
            [columnKey]: value,
        }));
    }, []);

    const clearColumnFilter = useCallback((columnKey: string) => {
        setColumnFilters((prev) => {
            const newFilters = { ...prev };
            delete newFilters[columnKey];
            return newFilters;
        });
    }, []);

    const clearAllFilters = useCallback(() => {
        setColumnFilters({});
        setSearch("");
    }, []);

    return {
        search,
        setSearch,
        filteredData,
        columnFilters,
        setColumnFilter,
        clearColumnFilter,
        clearAllFilters,
    };
}
