function setBigPicture(new_src) {
    const image = document.querySelector(".big_picture_element");
    image.src = new_src;
}

function clearSelection() {
    const images = document.querySelectorAll(".image_list_container img");

    images.forEach(image => {
        image.classList.remove("image_list_pointer");
    })
}

function selectImage(element) {
    // Сначала убрать выделение со всех картинок
    clearSelection();

    // Затем проставить указатель на выбранную
    element.classList.add("image_list_pointer");

    // Выбранную картинку устанавливаем на предпросмотр
    setBigPicture(element.src);
}

function imageLineClick(event) {
    if (event.target.tagName != "IMG") return

    selectImage(event.target)
    console.log(event.target);
}

function init() {
    document.querySelector(".image_list_container").addEventListener("click", imageLineClick);
}

window.addEventListener("DOMContentLoaded", init);