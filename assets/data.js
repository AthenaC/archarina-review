/* Product names, numbers and photos are the real catalog's. Prices, stock,
   stores, people and orders are SAMPLE data, made up. Nothing here comes from a real customer. */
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
/* [num, short code, name, category, price, inStock, flags(n=new b=best s=special z=seasonal), look, photo URL]
   Names, numbers and photo URLs are the real catalog's (from archarina-images.csv). Prices, stock, flags and codes are SAMPLE values. */
(function(){
  var R = [
    [101, "SS REG JB", "Sunshine JB White Foam", "commodity", 28.78, 1, "b", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1018/1018_50.jpg"],
    [102, "SS REG XL", "Sunshine XL White Foam", "commodity", 32.85, 1, "b", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1017/1017_60.jpg"],
    [103, "SS REG LG", "Sunshine LG White Foam", "commodity", 32.4, 1, "b", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1016/1016_80.jpg"],
    [104, "SS REG MD", "Sunshine MED White Foam", "commodity", 21.0, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1015/1015_90.jpg"],
    [105, "SS LG 18", "Sunshine LG 18pk White Foam", "commodity", 32.4, 1, "s", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1019/1019_100.jpg"],
    [106, "SS LG 6", "Sunshine LG 6pk White Foam", "commodity", 33.4, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1020/1020_110.jpg"],
    [109, "SS LG 30", "Sunshine LG 30pk White", "commodity", 54.75, 0, "", "flatw", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1133/1133_1650.jpg"],
    [110, "SS MD 30", "Sunshine MED 30pk White", "commodity", 35.75, 1, "", "flatw", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1134/1134_1660.jpg"],
    [107, "SS LS XL", "Sunshine Loose XL White", "commodity", 32.4, 1, "", "flatw", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/29/29_1930.jpg"],
    [108, "SS LS LG", "Sunshine Loose LG White", "commodity", 31.95, 1, "", "flatw", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1083/1083_120.jpg"],
    [111, "SS BR JB", "Sunshine JB Brown Foam", "commodity", 25.32, 0, "", "tan", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1024/1024_130.jpg"],
    [112, "SS BR XL", "Sunshine XL Brown Foam", "commodity", 30.75, 1, "", "tan", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1023/1023_140.jpg"],
    [113, "SS BR LG", "Sunshine LG Brown Foam", "commodity", 30.15, 1, "b", "tan", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1022/1022_70.jpg"],
    [114, "SS BR MD", "Sunshine MED Brown Foam", "commodity", 25.8, 0, "", "tan", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1021/1021_150.jpg"],
    [115, "SS BR 18", "Sunshine LG 18pk Brown Foam", "commodity", 30.15, 1, "s", "tan", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1091/1091_160.jpg"],
    [121, "SU FAR ORG JB", "Sunshine Farms Organic JB", "organic", 53.88, 1, "b", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/44/44_170.jpg"],
    [125, "SU FAR ORG XL", "Sunshine Farms Organic XL", "organic", 60.1, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1127/1127_1670.jpg"],
    [122, "SU FAR ORG LG", "Sunshine Farms Organic LG", "organic", 59.85, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/43/43_180.jpg"],
    [123, "SU FAR ORG MED", "Sunshine Farms Organic MED", "organic", 55.4, 1, "s", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/45/45_190.jpg"],
    [126, "SU FAR ORG LG 18", "Sunshine Farms Organic LG 18pk", "organic", 72.3, 1, "n", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1126/1126_1680.jpg"],
    [127, "SU FAR ORG MED 1", "Sunshine Farms Organic MED 18pk", "organic", 29.95, 1, "n", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1125/1125_1690.jpg"],
    [201, "SS OR JU 6pk", "Sunshine Farms Organic JU 6pk", "organic", 43.11, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1120/1120_1700.jpg"],
    [202, "SU FAR ORG XL 6P", "Sunshine Farms Organic XL 6pk", "organic", 38.6, 1, "s", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1119/1119_1710.jpg"],
    [203, "SU FAR ORG LG 6P", "Sunshine Farms Organic LG 6pk", "organic", 35.11, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1118/1118_1720.jpg"],
    [131, "SU FAR CAGE FREE", "Sunshine Farms Cage Free JB", "cagefree", 17.25, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/47/47_200.jpg"],
    [134, "SU FAR CAGE FREE", "Sunshine Farms Cage Free XL", "cagefree", 67.58, 1, "n", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1124/1124_1730.jpg"],
    [132, "SU FAR CAGE FREE", "Sunshine Farms Cage Free LG", "cagefree", 33.2, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/46/46_210.jpg"],
    [133, "SU FAR CAGE FREE", "Sunshine Farms Cage Free MED", "cagefree", 67.21, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/48/48_220.jpg"],
    [135, "SU FAR CAGE FREE", "Sunshine Farms Cage Free LG 18pk", "cagefree", 67.95, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1123/1123_1740.jpg"],
    [204, "SU FAR CAGE FREE", "Sunshine Farms Cage Free JU 6pk", "cagefree", 35.48, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1117/1117_1750.jpg"],
    [205, "SU FAR CAGE FREE", "Sunshine Farms Cage Free XL 6pk", "cagefree", 35.85, 1, "s", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1116/1116_1760.jpg"],
    [206, "SU FAR CAGE FREE", "Sunshine Farms Cage Free LG 6pk", "cagefree", 36.22, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1115/1115_1770.jpg"],
    [136, "SU FAR CAGE FREE", "Sunshine Farms Cage Free WH XL", "cagefree", 68.32, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1122/1122_1780.jpg"],
    [137, "SU FAR CAGE FREE", "Sunshine Farms Cage Free WH LG", "cagefree", 68.69, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1121/1121_1790.jpg"],
    [142, "SU FAR QUA 18P", "Sunshine Farms Quail 18pk/10ct", "quailduck", 70.54, 1, "", "quail", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1114/1114_1800.jpg"],
    [143, "SU FAR DUCK EGGS", "Sunshine Farms Duck Eggs 6pk", "quailduck", 70.91, 1, "z", "duck", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1131/1131_1810.jpg"],
    [146, "SU FAR PAS RAI L", "Sunshine Farms Pasture Raised LG BR", "pasture", 72.02, 1, "", "pulp", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1135/1135_1820.jpg"],
    [147, "SU FAR PAS RAI O", "Sunshine Farms Pasture Raised ORG LG", "pasture", 72.39, 1, "", "pulp", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1136/1136_1830.jpg"],
    [148, "SU FAR PR HEI BL", "Sunshine Farms PR Heirloom Blue 6pk", "heirloom", 72.76, 0, "z", "blue", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1137/1137_1840.jpg"],
    [149, "SU FAR PR HEI BR", "Sunshine Farms PR Heirloom Brown 6pk", "heirloom", 73.13, 1, "z", "blue", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1138/1138_1850.jpg"],
    [145, "SU FAR HARD BOI ", "Sunshine Farms Hard Boiled 2pk", "commodity", 71.65, 1, "n", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1130/1130_1860.jpg"],
    [151, "EG BEST JB WHI", "Eggland's Best JB White", "commodity", 73.87, 1, "b", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/38/38_230.jpg"],
    [152, "EG BEST XL WHI", "Eggland's Best XL White", "commodity", 74.24, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/37/37_240.jpg"],
    [153, "EG BEST LG WHI", "Eggland's Best LG White", "commodity", 74.61, 1, "b", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/36/36_250.jpg"],
    [154, "EG BEST LG 18PK ", "Eggland's Best LG 18pk White", "commodity", 74.98, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/39/39_260.jpg"],
    [161, "EG BEST ORG LG", "Eggland's Best Organic LG", "organic", 19.57, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/34/34_290.jpg"],
    [171, "EG BEST CAGE FRE", "Eggland's Best Cage Free LG", "cagefree", 23.27, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/35/35_300.jpg"],
    [181, "EG BEST HARD COO", "Eggland's Best Hard Cook", "commodity", 26.97, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/41/41_320.jpg"],
    [193, "LA OLA ALL NAT X", "Land O'lakes ALL Natural XL", "commodity", 31.41, 0, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1086/1086_350.jpg"],
    [192, "LA OLA ALL NAT L", "Land O'lakes ALL Natural LG", "commodity", 31.04, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/64/64_340.jpg"],
    [194, "LA OLA ALL NAT L", "Land O'lakes ALL Natural LG 18pk", "commodity", 31.78, 1, "s", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1106/1106_1550.jpg"],
    [231, "PE ORG JB", "Pete&gerry's Organic JB", "organic", 45.47, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1100/1100_1490.jpg"],
    [239, "PE ORG XL", "Pete&gerry's Organic XL", "organic", 48.43, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1099/1099_1480.jpg"],
    [232, "PE ORG LG", "Pete&gerry's Organic LG", "organic", 45.84, 1, "b", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/10/10_380.jpg"],
    [233, "PE ORG MED", "Pete&gerry's Organic MED", "organic", 46.21, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/12/12_390.jpg"],
    [236, "PE ORG LG 6PK", "Pete&gerry's Organic LG 6pk", "organic", 47.32, 1, "s", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/13/13_420.jpg"],
    [252, "NE CAGE FREE LG", "Nellies Cage Free LG", "cagefree", 53.24, 1, "s", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/18/18_460.jpg"],
    [263, "NA YOKE OR LG", "Natures Yoke OR LG", "organic", 57.31, 1, "n", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/51/51_590.jpg"],
    [281, "NA YOKE OR LG 6P", "Natures Yoke OR LG 6pk", "organic", 63.97, 1, "", "gold", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1041/1041_620.jpg"],
    [273, "NA YOKE CF LG", "Natures Yoke CF LG", "cagefree", 61.01, 1, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/54/54_650.jpg"],
    [283, "NA YOKE CF LG 6P", "Natures Yoke CF LG 6pk", "cagefree", 64.71, 0, "", "white", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1039/1039_670.jpg"],
    [690, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised LG BR", "sunrise", 41.3, 1, "b", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1170/1170_1640.jpg"],
    [691, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised LG BR 18pk", "sunrise", 41.67, 1, "s", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1176/1176_1870.jpg"],
    [692, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised LG BR 6pk", "sunrise", 42.04, 1, "", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1175/1175_1880.jpg"],
    [693, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised Organic LG BR", "sunrise", 42.41, 1, "n", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1174/1174_1890.jpg"],
    [694, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised Organic LG BR 18pk", "sunrise", 42.78, 1, "", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1173/1173_1910.jpg"],
    [695, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised Organic LG BR 6pk", "sunrise", 43.15, 1, "", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1172/1172_1920.jpg"],
    [696, "SU VAL FAR PAS R", "Sunrise Valley Farms Pasture Raised Heirloom Blue", "sunrise", 43.52, 1, "z", "green", "https://naturalfoodsapi.archarina.com:8444/ImageFiles/Images/product/1171/1171_1900.jpg"]
  ];
  NF.PRODUCTS = R.map(function(r, i){
    return {id:String(r[0]), num:r[0], item:String(1000 + i + 1), code:r[1], name:"#" + r[0] + " " + r[2],
      cat:r[3], price:r[4], inStock:!!r[5], flags:r[6], look:r[7], photo:r[8], position:i};
  });
})();
NF.CUSTOMER = {store:"Bayside Corner Market (SAMPLE)", contact:"Sam Sample", phone:"(555) 010-2000",
  email:"buyer@example.com", address:"12 Sample Ave, Exampletown, NY 00000", account:"SAMPLE-0001"};
NF.SEED_ORDERS = [
  {presale:"900118", orderDate:"2026-11-24", deliveryDate:"2026-11-25", status:"Order Completed",
   lines:[["102",2,20.40],["115",2,30.30],["125",1,59.85],["104",5,16.20]],
   track:[["2026-11-24T16:00"],["2026-11-24T16:21"],["2026-11-24T19:38"],["2026-11-25T13:53"]]},
  {presale:"900131", orderDate:"2026-11-26", deliveryDate:"2026-11-27", status:"Order Completed",
   lines:[["101",3,28.78],["690",2,34.50]],
   track:[["2026-11-26T11:05"],["2026-11-26T13:40"],["2026-11-26T18:12"],["2026-11-27T10:31"]]},
  {presale:"900147", orderDate:"2026-11-30", deliveryDate:"2026-12-01", status:"Order Placed",
   lines:[["113",4,30.15],["148",1,62.50],["143",2,44.40]],
   track:[["2026-11-30T09:12"]]}
];
NF.COMPANY = {name:"Natural Foods Inc.", phone:"(718) 673-0900", email:"orders@naturalfoodsinc.com",
  address:["159 Hanse Ave,","Freeport,","NY 11520, United States"]};
