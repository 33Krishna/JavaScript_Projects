$(document).ready(function () {
  var dataTable = $("#filtertable").DataTable({
    pageLength: 5,
    lengthMenu: [
      [5, 10, 25, 50, -1],
      [5, 10, 25, 50, "All"],
    ],
    aoColumnDefs: [
      {
        bSortable: false,
        aTargets: ["nosort"],
      },
    ],
    columnDefs: [{ type: "date-dd-mm-yyyy", aTargets: [5] }],
    aoColumns: [ null, null, null, null, null, null],
    // "order":false,
    bLengthChange: true,
    dom: '<"top"lB>ct<"top"p><"clear">',
    buttons: [
      {
        extend: "collection",
        text: "Export",
        buttons: ["copy", "csv", "excel", "pdf", "print"],
      },
    ],
  });
  $("#filterbox").keyup(function () {
    dataTable.search(this.value).draw();
  });
});

$(document).ready(function () {
  // Show the modal when 'Create New' button is clicked
  $("#createNewBtn").on("click", function () {
    $("#myModal").modal("show");
  });

  // Handle form submission
  $("#entryForm").on("submit", function (e) {
    e.preventDefault();

    // Get form data
    var name = $("#name").val();
    var mode = $("#mode").val();
    var event = $("#event").val();
    var date = $("#date").val();
    var status = $("#status").val();

    // Add new row to table
    $(".dataTable tbody").append(`
            <tr>
                <td>${name}</td>
                <td><span class="mode mode_${mode}">${mode}</span></td>
                <td>${event}</td>
                <td>${date}</td>
                <td><span class="mode mode_${status}">${status}</span></td>
                <td>
                    <div class="btn-group">
                        <a class="dropdown-toggle dropdown_icon" data-toggle="dropdown">
                            <i class="fa fa-ellipsis-h"></i>
                        </a>
                        <ul class="dropdown-menu dropdown_more">
                            <li>
                                <button onclick="editData(this)"><i class="fa fa-pencil"></i>Edit</button>
                            </li>
                            <li>
                                <button onclick="deleteData(this)"><i class="fa fa-trash"></i>Delete</button>                          
                            </li>
                        </ul>
                    </div>
                </td>
            </tr>
        `);

    // Clear the form
    $("#entryForm")[0].reset();

    // Hide the modal
    $("#myModal").modal("hide");
  });
});



// var clickedRow;
// function editRow(rowId) {
//   // Store a reference to the clicked row
//   clickedRow = document.getElementById(rowId);

//   // Open the modal form
//   $('#myModal').modal('show');
// }
// document.getElementById('entryForm').addEventListener('submit', function(event) {
// event.preventDefault();

// // Get the new values from the modal form
// var id = document.getElementById('id').value;
// var name = document.getElementById('name').value;
// var mode = document.getElementById('mode').value;
// var event = document.getElementById('event').value;
// var date = document.getElementById('date').value;
// var status = document.getElementById('status').value;

// // Update the values of the clicked row
// clickedRow.cells[0].innerHTML = id;
// clickedRow.cells[1].innerHTML = name;
// clickedRow.cells[2].innerHTML = mode;
// clickedRow.cells[3].innerHTML = event;
// clickedRow.cells[4].innerHTML = date;
// clickedRow.cells[5].innerHTML = status;

// // Hide the modal form
// $('#myModal').modal('hide');
// });
// document.getElementById('entryForm').addEventListener('submit', function(event) {
//   event.preventDefault();

//   // Get the new values from the modal form
//   var id = document.getElementById('id').value;
//   var name = document.getElementById('name').value;
//   var mode = document.getElementById('mode').value;
//   var event = document.getElementById('event').value;
//   var date = document.getElementById('date').value;
//   var status = document.getElementById('status').value;

//   // Update the values of the clicked row
//   clickedRow.cells[0].innerHTML = id;
//   clickedRow.cells[1].innerHTML = name;
//   clickedRow.cells[2].innerHTML = mode;
//   clickedRow.cells[3].innerHTML = event;
//   clickedRow.cells[4].innerHTML = date;
//   clickedRow.cells[5].innerHTML = status;

//   // Hide the modal form
//   $('#myModal').modal('hide');
// });

// function editData(button) { 
//   let row = button.closest("tr");

//   let nameCell = row.cells[0];
//   let modeCell = row.cells[1].querySelector("span");
//   let eventCell = row.cells[2];
//   let dateCell = row.cells[3];
//   let statusCell = row.cells[4].querySelector("span");

//   let nameInput = prompt("Enter updated name: ", nameCell.textContent);
//   let modeInput = prompt("Enter updated mode (Processing Or Completed): ", modeCell.textContent);
//   let eventInput = prompt("Enter updated event: ", eventCell.textContent);
//   let dateInput = prompt("Enter updated date (format: dd-mm-yyyy): ", dateCell.textContent);
//   let statusInput = prompt("Enter updated status (Active Or Inactive): ", statusCell.textContent);

//   nameCell.textContent = nameInput;
//   modeCell.textContent = modeInput;
//   eventCell.textContent = eventInput;
//   dateCell.textContent = dateInput;
//   statusCell.textContent = statusInput;

//   // Add class based on modeInput value
//   if (modeInput === "Processing") {
//     modeCell.classList.add("mode_Processing");
//   } else {
//     modeCell.classList.add("mode_Completed");
//   }
//   // Add class based on Status value
//   if (statusInput === "Active") {
//     statusCell.classList.add("mode_Active");
//   } else {
//     statusCell.classList.add("mode_Inactive");
//   }
// }

// function deleteData(button) {
//   let row = button.parentNode.parentNode.parentNode.parentNode.parentNode;
//   row.parentNode.removeChild(row);
// }

function editData(button) { 
  let row = $(button).closest("tr");

  let nameCell = row.find("td:eq(0)");
  let modeCell = row.find("td:eq(1) span");
  let eventCell = row.find("td:eq(2)");
  let dateCell = row.find("td:eq(3)");
  let statusCell = row.find("td:eq(4) span");

  let nameInput = prompt("Enter updated name: ", nameCell.text());
  let modeInput = prompt("Enter updated mode (Processing Or Completed): ", modeCell.text());
  let eventInput = prompt("Enter updated event: ", eventCell.text());
  let dateInput = prompt("Enter updated date (format: dd-mm-yyyy): ", dateCell.text());
  let statusInput = prompt("Enter updated status (Active Or Inactive): ", statusCell.text());

  nameCell.text(nameInput);
  modeCell.text(modeInput);
  eventCell.text(eventInput);
  dateCell.text(dateInput);
  statusCell.text(statusInput);

  modeCell.removeClass("mode_Processing mode_Completed");
  if (modeInput === "Processing") {
    modeCell.addClass("mode_Processing");
  } else {
    modeCell.addClass("mode_Completed");
  }

  statusCell.removeClass("mode_Active mode_Inactive");
  if (statusInput === "Active") {
    statusCell.addClass("mode_Active");
  } else {
    statusCell.addClass("mode_Inactive");
  }
}

function deleteData(button) {
  $(button).closest("tr").remove();
}