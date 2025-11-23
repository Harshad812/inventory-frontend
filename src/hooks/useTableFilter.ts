import { useMemo, useState } from "react";

export function useTableFilter<T extends Record<string, any>>(data: T[]) {
    const [search, setSearch] = useState("");

    const filteredData = useMemo(() => {
        if (!search) return data;

        return data.filter((row) =>
            Object.values(row).some((value) =>
                String(value).toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [data, search]);

    return {
        search,
        setSearch,
        filteredData,
    };
}
