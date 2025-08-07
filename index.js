const tabitem = document.querySelectorAll(".tab_item");
const tabcontant = document.querySelectorAll(".tab_contant");

tabitem.forEach((list, idx) => {
    list.addEventListener('click', () => {
        document.querySelector('.tab_item.active').classList.remove('active')
        list.classList.add('active');

        document.querySelector('.tab_contant.active').classList.remove('active')
        tabcontant[idx].classList.add('active');
    });

});