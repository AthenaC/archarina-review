$(function(){ /* copied bug: Manage Profile does nothing (its page, CustomerDetails.aspx, wasn't captured) */
  $(".isc-about-story-last a[href='#']").on("click",function(e){ e.preventDefault(); }); });
