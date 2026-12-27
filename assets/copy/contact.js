(function(){
var NF=window.NF;
NF.initContactPage = function(){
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
