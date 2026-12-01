$(function(){
  $(document).on("click","#contact-form button, .contact-form button, button[type=submit]",function(e){ e.preventDefault();
    NF.toast("info","Review copy: messages are not sent anywhere.","Not sent"); });
});
$(function(){ $("iframe").each(function(){ $(this).replaceWith('<div class="nf-map">Google map of 159 Hanse Ave, Freeport, NY on the real site.<br>Not loaded in the review copy (no outside requests).</div>'); }); });
