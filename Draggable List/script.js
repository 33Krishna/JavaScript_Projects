const items = document.querySelectorAll(".item");
const sortableList = document.querySelector(".sortable-list");

items.forEach(item => {
    item.addEventListener("dragstart", () => {
        setTimeout(() => { item.classList.add("dragging") }, 0);;
    });
    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
    });
});

const initSortableList = (e) => {
    e.preventDefault();
    const draggingItem = sortableList.querySelector(".dragging");

    const siblings = [...sortableList.querySelectorAll(".item:not(.dragging")];

    let nextSibling = siblings.find(sibling => {
        return e.clientY <= sibling.offsetTop + sibling.offsetHeight / 2;
    });
    
    sortableList.insertBefore(draggingItem, nextSibling);
}

sortableList.addEventListener("dragover", initSortableList);
sortableList.addEventListener("dragenter", e => e.preventDefault());


// // jQuery Code


// $(document).ready(function() {
//     $(".item").on("dragstart", function(e) {
//         $(this).addClass("dragging");
//         e.originalEvent.dataTransfer.setData("text/plain", ""); // Required for Firefox to enable dragging
//     });

//     $(".item").on("dragend", function() {
//         $(this).removeClass("dragging");
//     });

//     $(".sortable-list").on("dragover", function(e) {
//         e.preventDefault();
//         $(this).addClass("dragover");

//         var draggingItem = $(".sortable-list .dragging");
//         var mouseY = e.clientY - $(this).offset().top;

//         $(".sortable-list .item").removeClass("dragging-over");

//         $(".sortable-list .item").each(function() {
//             var siblingMiddleY = $(this).offset().top + $(this).outerHeight() / 2;
//             if (mouseY <= siblingMiddleY) {
//                 $(this).addClass("dragging-over");
//                 return false; // Exit the loop
//             }
//         });
//     });

//     $(".sortable-list").on("dragleave", function() {
//         $(this).removeClass("dragover");
//         $(".sortable-list .item").removeClass("dragging-over");
//     });

//     $(".sortable-list").on("drop", function(e) {
//         e.preventDefault();
//         $(this).removeClass("dragover");

//         var draggingItem = $(".sortable-list .dragging");
//         var dropTarget = $(".sortable-list .dragging-over");

//         if (dropTarget.length) {
//             if (e.clientY > dropTarget.offset().top + dropTarget.outerHeight() / 2) {
//                 draggingItem.insertAfter(dropTarget);
//             } else {
//                 draggingItem.insertBefore(dropTarget);
//             }
//         } else {
//             $(this).append(draggingItem);
//         }

//         $(".sortable-list .item").removeClass("dragging-over");
//     });
// });

