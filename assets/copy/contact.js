$(function(){
  $(document).on("click","#contact-form button, .contact-form button, button[type=submit]",function(e){ e.preventDefault();
    $(".form-messege").text("Review copy: messages are not sent anywhere."); });
});
