/* SAMPLE DATA ONLY. Product names and categories mirror the real catalog's style;
   prices, stores, people and orders are made up. Nothing here comes from a real customer. */
window.NF = window.NF || {};
NF.CATEGORIES = [
  {id:"sunrise", name:"Sunrise Valley Eggs", img:"assets/cat-sunrise.png"},
  {id:"commodity", name:"Commodity Eggs", img:"assets/cat-commodity.png"},
  {id:"organic", name:"Organic Eggs"},
  {id:"cagefree", name:"Cage Free Eggs"},
  {id:"pasture", name:"Pasture Raised Eggs"},
  {id:"heirloom", name:"Heirloom Eggs"},
  {id:"quailduck", name:"Quail & Duck Eggs"}
];
NF.SPECIALS = [
  {id:"all", name:"All Products", icon:"grid"},
  {id:"new", name:"New Products", icon:"gift"},
  {id:"best", name:"Best Sellers", icon:"star"},
  {id:"special", name:"On Special", icon:"dollar"},
  {id:"seasonal", name:"Seasonal", icon:"globe"}
];
/* [num, short code, name, category, price, inStock, flags(n=new b=best s=special z=seasonal), look] */
(function(){
  var R = [
    [101,"SS REG JB","Sunshine JB White Foam","commodity",28.78,1,"b","white"],
    [102,"SS REG XL","Sunshine XL White Foam","commodity",32.85,1,"b","pink"],
    [103,"SS REG LG","Sunshine LG White Foam","commodity",32.40,1,"b","yellow"],
    [104,"SS REG MD","Sunshine MED White Foam","commodity",21.00,1,"","teal"],
    [105,"SS LG 18","Sunshine LG 18pk White Foam","commodity",32.40,1,"s","white"],
    [106,"SS LG 6","Sunshine LG 6pk White Foam","commodity",33.40,1,"","white"],
    [109,"SS LG 30","Sunshine LG 30pk White","commodity",54.75,0,"","flatw"],
    [110,"SS MD 30","Sunshine MED 30pk White","commodity",35.75,1,"","flatw"],
    [107,"SS LS XL","Sunshine Loose XL White","commodity",32.40,1,"","flatb"],
    [108,"SS LS LG","Sunshine Loose LG White","commodity",31.95,1,"","flatb"],
    [111,"SS BR JB","Sunshine JB Brown Foam","commodity",25.32,0,"","tan"],
    [112,"SS BR XL","Sunshine XL Brown Foam","commodity",30.75,1,"","tan"],
    [113,"SS BR LG","Sunshine LG Brown Foam","commodity",30.15,1,"b","tan"],
    [114,"SS BR MD","Sunshine MED Brown Foam","commodity",25.80,0,"","tan"],
    [115,"SS BR 18","Sunshine LG 18pk Brown Foam","commodity",30.15,1,"s","tan"],
    [116,"SS BR 6","Sunshine LG 6pk Brown Foam","commodity",27.60,1,"","tan"],
    [117,"SS LS BXL","Sunshine Loose XL Brown","commodity",33.10,1,"","flatb"],
    [118,"SS LS BLG","Sunshine Loose LG Brown","commodity",32.20,1,"","flatb"],
    [119,"SS REG SM","Sunshine SM White Foam","commodity",18.90,1,"","white"],
    [120,"SS PW LS","Sunshine PW White Loose","commodity",16.50,1,"","flatw"],
    [127,"SS PLP LG","Sunshine LG White 12pk Pulp","commodity",29.95,1,"n","pulp"],
    [128,"SS PLP BXL","Sunshine XL Brown 12pk Pulp","commodity",31.40,1,"n","pulp"],
    [132,"SS PLP BJB","Sunshine JB Brown 12pk Pulp","commodity",33.20,1,"","pulp"],
    [129,"SS BR MD30","Sunshine MED Brown 30pk","commodity",36.80,1,"","flatb"],
    [130,"SS BR SM","Sunshine SM Brown Foam","commodity",19.75,0,"","tan"],
    [131,"SS PW BR","Sunshine PW Brown Loose","commodity",17.25,1,"","flatb"],
    [121,"SF OR JB","Sunshine Farms Organic JB","organic",53.88,1,"b","gold"],
    [122,"SF OR XL","Sunshine Farms Organic XL","organic",59.85,1,"","gold"],
    [123,"SF OR LG","Sunshine Farms Organic LG","organic",55.40,1,"s","gold"],
    [124,"SF OR MD","Sunshine Farms Organic MED","organic",49.20,0,"","gold"],
    [125,"SF OR BXL","Sunshine Farms Organic XL Brown","organic",60.10,1,"","gold"],
    [126,"SF OR 18","Sunshine Farms Organic LG 18pk","organic",72.30,1,"n","gold"],
    [201,"SS OR JU 6pk","Sunshine Farms Organic JU 6pk","organic",43.11,1,"","gold"],
    [202,"SF OR LG6","Sunshine Farms Organic LG 6pk","organic",38.60,1,"","gold"],
    [301,"SV BR LG","Sunrise Valley LG Brown","sunrise",34.50,1,"b","green"],
    [302,"SV BR XL","Sunrise Valley XL Brown","sunrise",36.20,1,"","green"],
    [303,"SV BR JB","Sunrise Valley JB Brown","sunrise",38.40,1,"","green"],
    [304,"SV WH LG","Sunrise Valley LG White","sunrise",31.70,1,"","green"],
    [305,"SV WH XL","Sunrise Valley XL White","sunrise",33.30,0,"","green"],
    [306,"SV BR 18","Sunrise Valley LG 18pk Brown","sunrise",48.90,1,"s","green"],
    [307,"SV OM3 LG","Sunrise Valley Omega-3 LG Brown","sunrise",44.60,1,"n","green"],
    [308,"SV FR LG","Sunrise Valley Free Range LG Brown","sunrise",46.10,1,"z","green"],
    [310,"SV BR MD","Sunrise Valley MED Brown","sunrise",29.80,1,"","green"],
    [311,"SV OR LG","Sunrise Valley Organic LG Brown","sunrise",57.40,1,"n","green"],
    [401,"CF WH LG","Cage Free LG White","cagefree",39.90,1,"","white"],
    [402,"CF WH XL","Cage Free XL White","cagefree",41.75,1,"","white"],
    [403,"CF BR LG","Cage Free LG Brown","cagefree",42.30,1,"b","tan"],
    [404,"CF BR XL","Cage Free XL Brown","cagefree",44.10,0,"","tan"],
    [405,"CF WH 18","Cage Free LG 18pk White","cagefree",55.60,1,"","white"],
    [406,"CF LS BLG","Cage Free Loose LG Brown 30pk","cagefree",47.25,1,"","flatb"],
    [407,"CF BR JB","Cage Free JB Brown","cagefree",46.80,1,"","tan"],
    [408,"CF WH MD","Cage Free MED White","cagefree",35.40,1,"","white"],
    [409,"CF WH JB","Cage Free JB White","cagefree",43.95,1,"z","white"],
    [501,"PR BR LG","Pasture Raised LG Brown","pasture",64.80,1,"","pulp"],
    [502,"PR BR XL","Pasture Raised XL Brown","pasture",67.20,1,"s","pulp"],
    [503,"PR OR LG","Organic Pasture Raised LG","pasture",72.90,0,"","pulp"],
    [504,"PR LG 6","Pasture Raised LG 6pk","pasture",36.40,1,"n","pulp"],
    [505,"PR BR JB","Pasture Raised JB Brown","pasture",70.15,1,"","pulp"],
    [506,"PR BR MD","Pasture Raised MED Brown","pasture",58.30,1,"","pulp"],
    [601,"HL BLU LG","Heirloom Blue LG","heirloom",62.50,1,"z","blue"],
    [602,"HL MIX LG","Heirloom Mixed Color LG","heirloom",60.75,1,"","blue"],
    [603,"HL SPK LG","Heirloom Speckled LG","heirloom",61.20,0,"z","blue"],
    [604,"HL OLV 6","Heirloom Olive 6pk","heirloom",34.90,1,"n","blue"],
    [701,"QE 18","Quail Eggs 18ct","quailduck",48.00,1,"","quail"],
    [702,"QE 12","Quail Eggs 12ct","quailduck",36.50,1,"","quail"],
    [703,"DE 6","Duck Eggs 6pk","quailduck",44.40,1,"z","duck"],
    [704,"DE 12","Duck Eggs 12pk","quailduck",79.90,0,"","duck"],
    [706,"QE PK","Pickled Quail Eggs Jar","quailduck",52.60,1,"n","quail"]
  ];
  NF.PRODUCTS = R.map(function(r, i){
    return {id:String(r[0]), num:r[0], item:String(1000 + i + 1), code:r[1], name:"#" + r[0] + " " + r[2],
      cat:r[3], price:r[4], inStock:!!r[5], flags:r[6], look:r[7], position:i};
  });
})();
NF.CUSTOMER = {store:"Bayside Corner Market (SAMPLE)", contact:"Sam Sample", phone:"(555) 010-2000",
  email:"buyer@example.com", address:"12 Sample Ave, Exampletown, NY 00000", account:"SAMPLE-0001"};
NF.SEED_ORDERS = [
  {presale:"900118", orderDate:"2026-11-24", deliveryDate:"2026-11-25", status:"Order Completed",
   lines:[["102",2,20.40],["115",2,30.30],["125",1,59.85],["104",5,16.20]],
   track:[["2026-11-24T16:00"],["2026-11-24T16:21"],["2026-11-24T19:38"],["2026-11-25T13:53"]]},
  {presale:"900131", orderDate:"2026-11-26", deliveryDate:"2026-11-27", status:"Order Completed",
   lines:[["101",3,28.78],["301",2,34.50]],
   track:[["2026-11-26T11:05"],["2026-11-26T13:40"],["2026-11-26T18:12"],["2026-11-27T10:31"]]},
  {presale:"900147", orderDate:"2026-11-30", deliveryDate:"2026-12-01", status:"Order Placed",
   lines:[["113",4,30.15],["601",1,62.50],["703",2,44.40]],
   track:[["2026-11-30T09:12"]]}
];
NF.COMPANY = {name:"Natural Foods Inc.", phone:"(718) 673-0900", email:"orders@naturalfoodsinc.com",
  address:["159 Hanse Ave,","Freeport,","NY 11520, United States"]};
