// const selectBtn = document.querySelector(".select-btn"),
//       items = document.querySelectorAll(".item");

// selectBtn.addEventListener("click", () => {
//     selectBtn.classList.toggle("open");
// });

// items.forEach(item => {
//     item.addEventListener("click", () => {
//         item.classList.toggle("checked");

//         let checked = document.querySelectorAll(".checked");
//         let btnText = document.querySelector(".btn-text");

//         if(checked && checked.length > 0) {
//             btnText.innerText = `${checked.length} Selected`;
//         } else {
//             btnText.innerText = "Select Language";
//         }
//     });
// });

// jQuery
$(".select-btn").click(function() {
    $(this).toggleClass("open");
});

$(".item").click(function() {
    $(this).toggleClass("checked");

    var checked = $(".checked");
    var btnText = $(".btn-text");

    if(checked.length > 0) {
        btnText.text(checked.length + " Selected");
    } else {
        btnText.text("Select Language");
    }
});