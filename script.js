/* Функция обновления главного окна */
function upDate(previewPic) {
    console.log("Событие активации сработало на: " + previewPic.alt);
    
    let mainDiv = document.getElementById('image');
    
    // Меняем текст и фон
    mainDiv.innerHTML = previewPic.alt;
    mainDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Функция сброса */
function unDo() {
    console.log("Сброс состояния");
    
    let mainDiv = document.getElementById('image');
    
    // Возвращаем исходные значения
    mainDiv.style.backgroundImage = "url('')";
    mainDiv.innerHTML = "Наведите курсор на изображение или используйте Tab, чтобы отобразить его здесь";
}

/* ФИНАЛЬНАЯ ФУНКЦИЯ: Добавляет tabindex через цикл */
function addTabFocus() {
    console.log("Функция addTabFocus запущена при загрузке страницы!");
    
    // Находим все картинки с классом preview
    let images = document.querySelectorAll(".preview");
    
    // Цикл для перебора всех картинок
    for (let i = 0; i < images.length; i++) {
        // Устанавливаем атрибут tabindex="0", чтобы они ловили фокус клавиатуры
        images[i].setAttribute("tabindex", "0");
        console.log("Tabindex добавлен для изображения №" + (i + 1));
    }
}