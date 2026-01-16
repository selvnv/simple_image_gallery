
let timerId = undefined;
let timerStepMs = 10;
let timerWidthScale = 99;
let imageIndex = 0;
let isTimerSet = false;
const imageDataList = [];

function setTimer() {
    isTimerSet = true;
    timerId = setTimeout(
        updateTimer,
        timerStepMs
    );
}

function stopTimer() {
    isTimerSet = false;
    clearTimeout(timerId);
    timerWidthScale = 99;
    document.querySelector(".play_time_line").style.width = `${timerWidthScale}%`;
    document.querySelector("#play_button").textContent = "PLAY";
}

function updateTimer() {
    if (timerWidthScale <= 0) {
        timerWidthScale = 99;
        imageIndex++;
        selectImageByIndex();
    } else {
        timerWidthScale = timerWidthScale - 0.1;
    }
    document.querySelector(".play_time_line").style.width = `${timerWidthScale}%`;
    setTimer();
}

function timerEvent(event) {
    if (event.target.textContent == "PLAY") {
        event.target.textContent = "STOP";
        setTimer();
    } else {
        stopTimer();
    }
}

async function getImagesFromAPI() {
    await fetch(
        `https://picsum.photos/v2/list?page=${Math.floor(Math.random() * 200) + 1}&limit=4`
    ).then(response => {
        return response.json();
    }).then(response_json => {
        let index = 0;
        for (const picture_data of response_json) {
            console.log(picture_data);
            imageDataList[index++] = {
                "url": picture_data?.download_url,
                "author": picture_data?.author
            }
        }
    }).catch(error => {
        console.error("Some error while fetch picsum.photos data", error);
    })
}

function setImagesFromList() {
    const imagesHtml = document.querySelectorAll(".image_list_container img");

    // Обновление списка картинок в image_list_container
    imagesHtml.forEach((image, index) => {
        image.src = imageDataList[index].url;
        image.dataset.author = imageDataList[index].author;
        image.dataset.index = index;
    });

    // Установить предпросмотр на первой картинке
    setBigPicture(imageDataList[0].url, imageDataList[0].author);
}

function setBigPicture(new_src, author) {
    // Получить элемент, в который нужно установить картинку
    const image = document.querySelector(".big_picture_element");
    const author_info = document.querySelector(".author_info_text");

    image.classList.add("fade-out");

    setTimeout((img) => {
        console.log(img);
        img.classList.remove("fade-out");
        img.classList.add("fade-in");
        // Прописать новый источник картинки
        image.src = new_src;
        // Вывести автора картинки
        author_info.textContent = author;
        setTimeout(
            (img) => {
                img.classList.remove("fade-in");
            },
            100,
            img
        );
    }, 1000, image);
}

function selectImageByIndex() {
    const images = document.querySelectorAll(".image_list_container img");
    console.log(images);
    // Сначала убрать выделение со всех картинок
    clearSelection();

    if (imageIndex > 3) {
        imageIndex = 0;
    }

    // Затем проставить указатель на выбранную
    images[imageIndex].classList.add("image_list_pointer");
    // Выбранную картинку устанавливаем на предпросмотр
    setBigPicture(images[imageIndex].src, images[imageIndex].dataset.author);
}

function clearSelection() {
    // Получить картинки из списка
    const images = document.querySelectorAll(".image_list_container img");

    // Для каждой картинки снять класс image_list_pointer, если присутствует
    images.forEach(image => {
        image.classList.remove("image_list_pointer");
    });
}

function selectImageByClick(element) {
    // Сначала убрать выделение со всех картинок
    clearSelection();

    // Затем проставить указатель на выбранную
    element.classList.add("image_list_pointer");

    // Запомнить индекс картинки в списке
    imageIndex = element.dataset.index;

    // Выбранную картинку устанавливаем на предпросмотр
    setBigPicture(element.src, element.dataset.author);
}

function imageLineClick(event) {
    // Срабатывает только на клик по картинке
    if (event.target.tagName != "IMG") return

    // Выделить картинку в списке
    selectImageByClick(event.target);
}

async function refreshImages() {
    // Если при обновлении изображений, таймер был запущен - остановить
    if (isTimerSet) {
        stopTimer();
    }

    document.querySelectorAll(".image_list_element").forEach(image => {
        image.classList.add("image_loading_fx");
        image.addEventListener("load", (event) => event.target.classList.remove("image_loading_fx"));
    });

    await getImagesFromAPI();
    setImagesFromList();

    // Установить указатель на первую картинку из списка
    let first_image = document.querySelector(".image_list_element");
    selectImageByClick(first_image);
}

async function init() {
    document.querySelector(".image_list_container").addEventListener("click", imageLineClick);
    await getImagesFromAPI();
    setImagesFromList();
    document.querySelector("#refresh_button").addEventListener("click", refreshImages);
    document.querySelector("#play_button").addEventListener("click", timerEvent);
}

window.addEventListener("DOMContentLoaded", init);