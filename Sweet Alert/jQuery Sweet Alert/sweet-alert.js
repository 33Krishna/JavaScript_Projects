function function1() { 
	swal("Hello world!");
}
function function2() { 
	swal("Success!", "Your data have been saved. Thank you!");
}
function function3() { 
	swal("Success!", "Your data have been saved. Thank you!", "success");
}
function function4() { 
	swal("Sorry!", "Opps, something went wrong. Please try again later.", "error");
}
function function5() {
	swal({
	  title: "Are you sure?",
	  text: "Once deleted, you will not be able to recover this file!",
	  icon: "warning",
	  buttons: true,
	  dangerMode: true,
	})
	.then((willDelete) => {
	  if (willDelete) {
		swal("Poof! Your file has been deleted!", {
		  icon: "success",
		});
	  } else {
		swal("Your file is safe!");
	  }
	});
}
function function6() {
	swal({
	  title: "Sweet!",
	  text: "Here's a custom image.",
	  icon: "https://picsum.photos/id/1/200/300"
	});
}
function function7() {
	swal({
	  content: "input",
	});
}