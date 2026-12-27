(function(){
var NF=window.NF;
NF.initContactPage = function(){
  document.querySelectorAll("#Contact_Name, #Contact_Email, #Contact_Title, #Contact_Message, .isc-contact-page input, .isc-contact-page textarea").forEach(function(el){
    el.removeAttribute("autofocus");
    if(document.activeElement===el) el.blur();
  });
  if(NF.holdPageTop) NF.holdPageTop();
  if(NF._contactBound) return;
  NF._contactBound = true;
  $(document).on("click.nfContact","#contact-form button, .contact-form button, button[type=submit]",function(e){
    if((document.body.getAttribute("data-page")||"")!=="contact") return;
    e.preventDefault();
    $(".form-messege").text("Review copy: messages are not sent anywhere.");
  });
};
$(function(){ NF.initContactPage(); });
})();
