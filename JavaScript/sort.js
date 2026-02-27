const createSortArr = (data) => {
    let sortArr = [];

    const sortSelects = data.getElementsByTagName('select');

    for (const item of sortSelects) {
        // получаем номер выбранной опции
        const keySort = item.value;
        // в случае, если выбрана опция Нет, заканчиваем формировать массив
        if (keySort == 0) {
            break;
        }
        // получаем порядок сортировки очередного уровня
        // имя флажка сформировано как имя поля SELECT и слова Desc
        const desc = document.getElementById(item.id + 'Desc').checked;
        //очередной элемент массива - по какому столбцу и в каком порядке сортировать
        sortArr.push({column: keySort - 1, direction: desc});
    }
    return sortArr;
};

const sortTable = (idTable, formData) => {

    // формируем управляющий массив для сортировки
    const sortArr = createSortArr(formData);

    //находим нужную таблицу
    let table = document.getElementById(idTable);

    // преобразуем строки таблицы в массив
    let rowData = Array.from(table.rows).splice(1);

    if (sortArr.length === 0) {
        rowData = []
        buildings.forEach(item => {
            const tr = document.createElement('tr');
            Object.entries(item).forEach(([key, value]) => { 
                const td =document.createElement('td');
                td.innerHTML = value;
                tr.append(td);
            });
            rowData.push(tr);
        });

    } else {

        //сортируем данные по всем уровням сортировки
        rowData.sort((first, second) => {
            for (let { column, direction } of sortArr) {
                const firstCell = first.cells[column].innerHTML;
                const secondCell = second.cells[column].innerHTML;
                
                let comparison = 0;
                if (column > 3) {
                    comparison = Number(firstCell) > Number(secondCell) ? 1 : -1;
                } else {
                    // используем localeCompare для корректного сравнения
                    comparison = firstCell.localeCompare(secondCell);
                }

                // учитываем направление сортировки
                if (comparison !== 0) {
                    return (direction ? -comparison : comparison);
                }
            }
            return 0;
        });

    }
    table.removeChild(table.getElementsByTagName('tbody')[0]);
    let tbody = document.createElement('tbody');
    rowData.forEach(item => {
        tbody.append(item);
    });
    table.append(tbody);
}

const clearSort = (idTable, formData) => {
    Array.from(formData.elements).forEach(item => {
        if (item.tagName === "SELECT") {
            item.value = "0";
        } else if (item.tagName === "INPUT" && item.getAttribute('type') === "checkbox") {
            item.checked = false;
        }
    });
    changeNextSelect(document.getElementById('fieldsFirst'), 'fieldsSecond');
    sortTable(idTable, formData);
}