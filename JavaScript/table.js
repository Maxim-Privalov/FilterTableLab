const createTable = (data, idTable, header) => {
    const table = document.getElementById(idTable);

    if (header != undefined) {
        const headerRow = createHeaderRow(header);
        table.append(headerRow);
    }

    const bodyRows = createBodyRows(data);
    table.append(bodyRows);
};

const createHeaderRow = (headers) => {
    const tr = document.createElement('tr');
    headers.forEach(header => {
        const th = document.createElement('th');
        th.innerHTML = header;
        tr.append(th);
    });
    return tr;
};

const createBodyRows = (data) => {
    const tbody = document.createElement('tbody');
    data.forEach(content => {
        const tr = document.createElement('tr');
        Object.keys(content).forEach(key => {
            const td = document.createElement('td');
            td.innerHTML = content[key];
            tr.append(td);
        })
        tbody.append(tr);
    })
    return tbody;
}

const clearTable = (idTable) => {
    const table = document.getElementById(idTable);
    table.removeChild(table.getElementsByTagName("tbody")[0]);
}
