(function(){
var NF=window.NF;
var TRACK=["Order Placed","Picked","Out For Delivery","Completed"];
function total(o){ if(o.subtotal!=null) return o.subtotal; return o.lines.reduce(function(s,l){ return s+l[1]*l[2]; },0); }
function row(o){
  var done=o.status==="Order Completed";
  /* same markup and whitespace as the rows the live page renders */
  return '<tr class="active"> <td>'+o.presale+'</td><td>'+NF.fmtDate(o.orderDate+"T12:00")+'</td> <td>'+NF.fmtDate(o.deliveryDate+"T12:00")+'</td>'+
    '<td class="isc-new-order"><i class="ionicons ion-ios-circle-outline"></i>&nbsp; '+o.status+'</td><td> '+
    (done?'<a class="isc-repeat-order" title="Reorder" id="Reorder" data-orderid="'+o.presale+'" href="#"><i class="fa fa-repeat" style="cursor:pointer"></i></a>&nbsp; ':'')+
    '<i class="fa fa-eye" title="View Order" style="cursor:pointer" data-vieworderid="'+o.presale+'" data-toggle="modal" data-target="#largeModals"></i>&nbsp; '+
    '<i class="fa fa-truck" title="Track Order" style="cursor:pointer" data-trackorderid="'+o.presale+'" data-toggle="modal" data-target="#myModal"></i>&nbsp; </td></tr>';
}
var sort={col:null,dir:1};
function render(){
  var all=NF.orders().slice().reverse();
  if(sort.col!=null){ var k=[function(o){return +o.presale;},function(o){return o.orderDate;},function(o){return o.deliveryDate;},function(o){return o.status;}][sort.col];
    if(k) all.sort(function(a,b){ var u=k(a),v=k(b); return (u<v?-1:u>v?1:0)*sort.dir; }); }
  var none='<tr><td colspan="5" style="text-align: center;">No Data Found</td></tr>';
  /* the live "Orders Placed" tab listed a completed order too */
  $("#placedorderlist_tbl").html(all.map(row).join("")||none);
  $("#completedorderlist_tbl").html(all.filter(function(o){return o.status==="Order Completed";}).map(row).join("")||none);
}
function find(id){ return NF.orders().filter(function(o){return o.presale===String(id);})[0]; }
$(function(){
  if(!NF.get("auth")) return;
  render();
  /* As captured: on load the Orders Placed table lists every order (shots/orderlist-page.png); clicking a tab reloads
     that table by its status (data-statusid 10 = placed, 30 = completed), so Orders Placed then shows No Data Found. */
  $(document).on("click","a[data-statusid]",function(){ var st=this.dataset.statusid==="10"?"Order Placed":"Order Completed", tb=this.dataset.tbodyid;
    var L=NF.orders().slice().reverse().filter(function(o){return o.status===st;});
    $("#"+tb).html(L.map(row).join("")||'<tr><td colspan="5" style="text-align: center;">No Data Found</td></tr>'); });
  $(document).on("click","#filter",function(){ $(".isc-order-list").eq(2).toggle(); });
  $(document).on("click",".isc-order-list thead th",function(){ var i=$(this).index(); if(i>3) return; sort.dir=sort.col===i?-sort.dir:1; sort.col=i; render(); });
  $(document).on("click","[data-vieworderid]",function(){ var o=find(this.dataset.vieworderid); if(!o) return; var C=NF.CUSTOMER, t=total(o);
    $("#myModalLabel").html(o.status); $("#oi_id").html(o.presale); $("#oi_exp_deldate").html(NF.fmtDate(o.deliveryDate+"T12:00")); $("#oi_status").html(o.status);
    $("#oi_custname").html(NF.esc(C.store)); $("#oi_phone").html("-"); $("#oi_billaddress").html(NF.esc(C.address)); $("#oi_shipaddress").html(NF.esc(C.address)).attr("title",C.address);
    $("#oi_deliverynotes").html(""); $("#oi_subtotal").html("$"+NF.fmt(t)); $("#oi_shipcharges").html("$0.00"); $("#oi_discount").html("- $0.00"); $("#oi_custtax").html("$0.00"); $("#oi_deposit").html("$0.00"); $("#oi_total").html("$"+NF.fmt(t));
    $(".Surchargeorderfee_htag,.Minimumorderfee_htag,#thead_orderitemsaction,#btn_cancelorder,#btn_updateorder,#Btn_Addproduct,#DownloadInvoice").hide(); $("#discount, #tax").show();
    $("#oi_orderitemstbl").html(o.lines.map(function(l){ var p=NF.byId(l[0]); return '<tr class="active"><td>'+NF.esc(l[3]||NF.apiCase(p?p.name:l[0]))+'</td><td>$'+NF.fmt(l[2])+'</td><td>'+l[1]+'</td><td>-</td><td>Non-Taxable</td><td>$'+NF.fmt(l[1]*l[2])+'</td></tr>'; }).join("")); });
  $(document).on("click","[data-trackorderid]",function(){ var o=find(this.dataset.trackorderid); if(!o) return;
    $("#trackorder_lst").html(o.track.map(function(t,i){ return '<li class="box"><span></span><div class="title">'+TRACK[i]+'</div><div class="info">'+NF.fmtTrack(t[0])+'</div><div class="time"><span>'+(i+1)+'</span><span></span></div></li>'; }).join("")); });
  $(document).on("click",".isc-repeat-order",function(e){ e.preventDefault(); var o=find(this.dataset.orderid); if(!o) return; var c=NF.cart();
    o.lines.forEach(function(l){ c[l[0]]=(c[l[0]]||0)+l[1]; }); NF.setCart(c); NF.toast("success","Items added to cart","Success"); });
});
})();
/* the page's inline timeline toggles (myFunction1..5 in OrderList.aspx) */
[1,2,3,4,5].forEach(function(n){ window["myFunction"+n]=function(){ var x=document.getElementById("myDIV"+n); if(x) x.style.display = x.style.display==="block" ? "none" : "block"; }; });
