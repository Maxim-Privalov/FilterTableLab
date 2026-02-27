const correspond = {
    "Название": "structure",
    "Тип": "category",
    "Страна": "country",
    "Город": "city",
    "Год": ["yearFrom", "yearTo"],
    "Высота": ["heightFrom", "heightTo"]
}

const dataFilter = (dataForm) => {

    let dictFilter = {};
    // перебираем все элементы формы с фильтрами
    for (const item of dataForm.elements) {

        // получаем значение элемента
        let valInput = item.value;
        // если поле типа text - приводим его значение к нижнему регистру
        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        } else if (item.type === "number") {
            if (item.value === "") {
                if (item.id.slice(-2).toLowerCase() === "to") {
                    valInput = Infinity;
                } else {
                    valInput = -Infinity;
                }
            } else {
                valInput = Number(item.value);
            }
        }
        /* САМОСТОЯТЕЛЬНО обработать значения числовых полей:
        - если в поле занесено значение - преобразовать valInput к числу;
        - если поле пусто и его id включает From - занести в valInput
        -бесконечность
        - если поле пусто и его id включает To - занести в valInput
        +бесконечность
        */
        // формируем очередной элемент ассоциативного массива
        dictFilter[item.id] = valInput;
    }
    return dictFilter;
}


const filterTable = (data, idTable, dataForm) =>{

    // получаем данные из полей формы
    const datafilter = dataFilter(dataForm);

    // выбираем данные соответствующие фильтру и формируем таблицу из них
    let tableFilter = data.filter(item => {
        /* в этой переменной будут "накапливаться" результаты сравнения данных
        с параметрами фильтра */
        let result = true;

        // строка соответствует фильтру, если сравнение всех значения из input
        // со значением ячейки очередной строки - истина
        Object.entries(item).map(([key, val]) => {

            // текстовые поля проверяем на вхождение
            if (typeof val == 'string') {
                result &&= val.toLowerCase().includes(datafilter[correspond[key]])
            } else {
                let from = datafilter[correspond[key][0]];
                let to = datafilter[correspond[key][1]];
                result &&= (from <= val && val <= to);
            }
            // САМОСТОЯТЕЛЬНО проверить числовые поля на принадлежность интервалу
        });
        return result;
    });
    clearTable(idTable);
    // САМОСТОЯТЕЛЬНО вызвать функцию, которая очищает таблицу с id=idTable
    // показать на странице таблицу с отфильтрованными строками
    createTable(tableFilter, idTable);
}

const clearFilter = (idTable, data, dataForm) => {
    const datafilter = dataFilter(dataForm);
    Object.keys(datafilter).forEach(idItem => {
        const item = document.getElementById(idItem);
        if (item.type !== "button") {
            item.value = "";
        }
    });
    clearTable(idTable);
    createTable(data, idTable);
}

