export const sortData = (data, field, direction) => {
    if (!field) return data;

    return [...data].sort((a, b) => {
        const valA = a[field];
        const valB = b[field];

        // Numeric
        if (typeof valA === "number" && typeof valB === "number") {
            return direction === "asc" ? valA - valB : valB - valA;
        }

        // Strings
        return direction === "asc"
            ? valA.toString().localeCompare(valB.toString())
            : valB.toString().localeCompare(valA.toString());
    });
};
