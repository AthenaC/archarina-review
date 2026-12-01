$(function(){
  $(document).on("click","#contact-form button, .contact-form button, button[type=submit]",function(e){ e.preventDefault();
    NF.toast("info","Review copy: messages are not sent anywhere.","Not sent"); });
});
