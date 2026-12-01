(function(){
var NF=window.NF;
$(function(){
  if(NF.qs("signout")) NF.set("auth",0);
  $(".loginlabelname").html('Email address <sup class="isc-red">*</sup>'); $("#useremail_txt,#frg_useremail_txt").attr("placeholder","Email address");
  $(".isc-requestalogin,.signup").hide();
  /* real site (allowForgotPassword = 0): Forgot Password opens a box telling you to email the administrator */
  $(".isc-forgot a").attr({href:"#","data-toggle":"modal","data-target":"#forgotPasswordModal"});
  $("#adminMailid").attr("href","mailto:accounting@naturalfoodsinc.com").text("accounting@naturalfoodsinc.com");
  function go(){ var e=$("#useremail_txt").val().trim(), p=$("#userpassword_txt").val(), ok=true;
    $('[data-span="useremail-error"]').html(e?"":"Please enter email address"); $('[data-span="userpassword-error"]').html(p?"":"Please enter password");
    if(!e||!p) return; NF.set("auth",1); location.href="products.html?splProd=All"; }
  $("#signin_btn").on("click",go); $("#userpassword_txt,#useremail_txt").on("keyup",function(e){ if(e.key==="Enter") go(); });
  $(".isc-form-sec .card-body").append('<p class="nf-login-note">Review copy: type any email and password. Nothing is checked or sent.</p>');
});
})();
