(function(){
var NF=window.NF;
NF.initAccountPage = function(){
  var C = (window.NF && NF.CUSTOMER) || {};
  var values = {
    store: C.store || "NJ NEW ERA",
    firstName: C.firstName || C.store || "NJ NEW ERA",
    lastName: C.lastName || "-",
    email: C.email || "office@naturalfoodsinc.com",
    secondaryEmail: C.secondaryEmail || "-",
    phone: C.phone || "-",
    address: C.address || "259 Park Ave, Paterson, NJ, USA - 07501"
  };
  Object.keys(values).forEach(function(key){
    document.querySelectorAll('[data-cust="'+key+'"]').forEach(function(el){ el.textContent = values[key]; });
  });
};
$(function(){ NF.initAccountPage(); });
})();
