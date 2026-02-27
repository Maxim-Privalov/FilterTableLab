document.addEventListener("DOMContentLoaded", function() {
    const headerData = Object.keys(buildings[0]);
    createTable(buildings, 'list', headerData);

    document.getElementById('searchBtn').addEventListener("click", function() {
        clearSort('list', document.getElementById('sort'));
        filterTable(buildings, 'list', document.getElementById('filter'));
    });

    document.getElementById('clearSearchBtn').addEventListener("click", function() {
        clearSort('list', document.getElementById('sort'));
        clearFilter('list', buildings, document.getElementById('filter'));
    });

    document.getElementById('fieldsFirst').addEventListener("change", function() {
        changeNextSelect(document.getElementById('fieldsFirst'), 'fieldsSecond');
    });

    document.getElementById('sortBtn').addEventListener("click", function() {
        sortTable('list', document.getElementById('sort'));
    });

    document.getElementById('clearSortBtn').addEventListener("click", function() {
        clearSort('list', document.getElementById('sort'));
        clearFilter('list', buildings, document.getElementById('filter'));
    });

    setSortSelects(buildings[0], document.getElementById('sort'));

})

const createOption = (str, val) => {
    let item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
}

const setSortSelect = (arr, sortSelect) => {

    sortSelect.append(createOption('Нет', 0));
    arr.forEach((item, index) => {

        sortSelect.append(createOption(item, index + 1));
    });
}

const setSortSelects = (data, dataForm) => {
    // выделяем ключи словаря в массив
    const head = Object.keys(data);
    // находим все SELECT в форме
    const allSelect = dataForm.getElementsByTagName('select');
    for(const item of allSelect) {
    // формируем очередной SELECT
        setSortSelect(head, item);
        
        if (Array.from(allSelect).indexOf(item) != 0) {
            item.disabled = true;
        }
    // САМОСТОЯТЕЛЬНО все SELECT, кроме первого, сделать неизменяемым
    }
}

const changeNextSelect = (curSelect, nextSelectId) => {

    let nextSelect = document.getElementById(nextSelectId);

    nextSelect.disabled = false;

    // в следующем SELECT выводим те же option, что и в текущем
    nextSelect.innerHTML = curSelect.innerHTML;

    // удаляем в следующем SELECT уже выбранную в текущем опцию
    // если это не первая опция - отсутствие сортировки
    if (curSelect.value != 0) {
        nextSelect.remove(curSelect.value);
    } else {
        nextSelect.disabled = true;
    }
}
