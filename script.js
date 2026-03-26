document.addEventListener("DOMContentLoaded", function() {
  console.log("Website Loaded Successfully");

  const form = document.getElementById("contact-form");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent. (This is a demo; integrate backend to receive messages.)");
    form.reset();
  });
});