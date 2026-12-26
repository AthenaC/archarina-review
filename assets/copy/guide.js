(function(){
var NF=window.NF, qty={};
function items(){ return (NF.GUIDE_IDS||[]).map(NF.byId).filter(Boolean); }
function q(id){ return Math.max(0, parseInt(qty[id],10)||0); }
function render(){
  var h="", total=0, ready=0;
  items().forEach(function(p){
    var n=q(p.id), line=n*p.price; total+=line; if(n) ready++;
    h+='<tr data-id="'+p.id+'"><td><span class="nf-guide-sku">#'+p.num+(p.item?" · "+NF.esc(p.item):"")+'</span>'+NF.esc(NF.formatName(p.name).replace(/^#\d+\s/,""))+'</td>'+
      '<td class="num">$'+NF.fmt(p.price)+'</td>'+
      '<td><div class="nf-qty"><button type="button" class="nf-g-minus" data-id="'+p.id+'" aria-label="Decrease quantity">-</button>'+
      '<input class="nf-g-qty" data-id="'+p.id+'" type="text" inputmode="numeric" maxlength="3" value="'+n+'" aria-label="Quantity for '+NF.esc(p.name)+'">'+
      '<button type="button" class="nf-g-plus" data-id="'+p.id+'" aria-label="Increase quantity">+</button></div></td>'+
      '<td class="num nf-g-line" data-id="'+p.id+'">$'+NF.fmt(line)+'</td></tr>';
  });
  $("#nfGuideBody").html(h);
  $("#nfGuideTotal").text("$"+NF.fmt(total));
  $("#nfGuideAddAll").prop("disabled", !ready).toggleClass("is-disabled", !ready);
}
function setQty(id, n, focusNext){
  qty[id]=Math.max(0, parseInt(n,10)||0);
  var p=NF.byId(id); if(!p) return;
  var inp=document.querySelector('.nf-g-qty[data-id="'+id+'"]'); if(inp) inp.value=qty[id];
  var line=document.querySelector('.nf-g-line[data-id="'+id+'"]'); if(line) line.textContent="$"+NF.fmt(qty[id]*p.price);
  var total=0, ready=0; items().forEach(function(x){ var v=q(x.id); total+=v*x.price; if(v) ready++; });
  $("#nfGuideTotal").text("$"+NF.fmt(total));
  $("#nfGuideAddAll").prop("disabled", !ready).toggleClass("is-disabled", !ready);
  if(focusNext){ var all=[].slice.call(document.querySelectorAll(".nf-g-qty")); var i=all.indexOf(inp); if(i>=0 && all[i+1]) all[i+1].focus(); }
}
$(function(){
  if(!NF.requireLogin()) return;
  NF.initHeader();
  render();
  $(document).on("click",".nf-g-plus,.nf-g-minus",function(){ var id=this.dataset.id; setQty(id, q(id)+($(this).hasClass("nf-g-plus")?1:-1)); });
  $(document).on("change",".nf-g-qty",function(){ setQty(this.dataset.id, this.value); });
  $(document).on("keydown",".nf-g-qty",function(e){
    if(e.key==="Enter"){ e.preventDefault(); setQty(this.dataset.id, this.value, true); }
  });
  $("#nfGuideAddAll").on("click",function(){
    $(".nf-g-qty").each(function(){ qty[this.dataset.id]=Math.max(0, parseInt(this.value,10)||0); });
    var add=[]; items().forEach(function(p){ var n=q(p.id); if(n) add.push({id:p.id, qty:n}); });
    if(!NF.addManyToCart(add)) return;
    qty={}; render();
    if(NF.banner) NF.banner("Product Guide items added to the cart.");
  });
});
})();
