/* Flat cut sign letter builder (custom-sign-letters page only). */
(function(){
    var $=function(s,c){return (c||document).querySelector(s);};
    var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
    var toast=function(t){window.LASC.toast(t);};
    // ---------- build & price: flat cut letters ----------
    // Pricing ported from LA Sign Co's flat cut letter estimator (losangelesigncompany.com/wp-content/uploads/lasc-app/):
    // Gemini 2026 list price per upper-case letter, less dealer discount, times LASC markup.
    var D={"tables":{"ALU_LIST":{"1/8":{"1":20,"2":21,"3":27,"4":36,"5":42,"6":51,"7":62,"8":65,"9":69,"10":75,"11":83,"12":87,"13":95,"14":104,"15":115,"16":121,"17":133,"18":137,"19":152,"20":172,"21":188,"22":205,"23":223,"24":273,"25":292,"26":318,"27":342,"28":368,"29":395,"30":422},"1/4":{"1":20,"2":21,"3":27,"4":36,"5":42,"6":51,"7":62,"8":65,"9":69,"10":75,"11":83,"12":87,"13":95,"14":104,"15":115,"16":121,"17":133,"18":137,"19":152,"20":172,"21":188,"22":205,"23":223,"24":273,"25":292,"26":318,"27":342,"28":368,"29":395,"30":422},"3/8":{"2":35,"3":41,"4":54,"5":63,"6":68,"7":85,"8":90,"9":100,"10":107,"11":115,"12":125,"13":134,"14":148,"15":166,"16":184,"17":199,"18":217,"19":235,"20":253,"21":271,"22":291,"23":312,"24":327,"25":348,"26":369,"27":395,"28":419,"29":442,"30":469},"1/2":{"2":47,"3":56,"4":65,"5":74,"6":83,"7":92,"8":97,"9":109,"10":115,"11":131,"12":145,"13":164,"14":183,"15":200,"16":220,"17":249,"18":274,"19":297,"20":327,"21":356,"22":385,"23":412,"24":439,"25":467,"26":497,"27":528,"28":561,"29":591,"30":626},"3/4":{"2":53,"3":62,"4":69,"5":80,"6":95,"7":116,"8":133,"9":151,"10":172,"11":195,"12":223,"13":252,"14":280,"15":312,"16":350,"17":394,"18":436,"19":479,"20":523,"21":571,"22":618,"23":665,"24":715,"25":749,"26":792,"27":831,"28":873,"29":918,"30":965},"1":{"2":62,"3":68,"4":78,"5":92,"6":106,"7":128,"8":152,"9":183,"10":217,"11":253,"12":289,"13":330,"14":373,"15":413,"16":464,"17":517,"18":571,"19":638,"20":712,"21":786,"22":862,"23":942,"24":1027,"25":1094,"26":1165,"27":1238,"28":1311,"29":1383,"30":1467}},"SS_LIST":{"1/4":{"2":39,"3":45,"4":56,"5":66,"6":77,"7":93,"8":107,"9":120,"10":132,"11":150,"12":168,"13":185,"14":203,"15":222,"16":254,"17":285,"18":320,"19":351,"20":389,"21":425,"22":464,"23":504,"24":546,"25":572,"26":596,"27":623,"28":645,"29":672,"30":698},"3/8":{"2":54,"3":59,"4":77,"5":89,"6":104,"7":122,"8":134,"9":152,"10":171,"11":191,"12":215,"13":234,"14":258,"15":284,"16":314,"17":341,"18":369,"19":401,"20":432,"21":465,"22":500,"23":534,"24":570,"25":615,"26":654,"27":696,"28":735,"29":776,"30":815},"1/2":{"2":75,"3":84,"4":108,"5":123,"6":143,"7":165,"8":192,"9":218,"10":243,"11":273,"12":300,"13":335,"14":368,"15":405,"16":444,"17":495,"18":543,"19":582,"20":630,"21":677,"22":729,"23":779,"24":831,"25":893,"26":953,"27":1013,"28":1068,"29":1127,"30":1189}},"BRASS_LIST":{"1/4":{"1":35,"2":46,"3":52,"4":62,"5":79,"6":92,"7":111,"8":130,"9":151,"10":171,"11":197,"12":224,"13":254,"14":286,"15":321,"16":357,"17":395,"18":435,"19":475,"20":530,"21":579,"22":632,"23":687,"24":743,"25":793,"26":847,"27":903,"28":959,"29":1016,"30":1078},"3/8":{"2":60,"3":69,"4":82,"5":104,"6":127,"7":150,"8":180,"9":213,"10":248,"11":281,"12":317,"13":357,"14":401,"15":450,"16":502,"17":557,"18":614,"19":675,"20":752,"21":818,"22":886,"23":957,"24":1024,"25":1084,"26":1149,"27":1216,"28":1280,"29":1347,"30":1424},"1/2":{"2":64,"3":70,"4":107,"5":131,"6":156,"7":181,"8":220,"9":265,"10":317,"11":374,"12":437,"13":504,"14":573,"15":650,"16":733,"17":824,"18":917,"19":1012,"20":1160,"21":1274,"22":1387,"23":1504,"24":1626,"25":1742,"26":1870,"27":1997,"28":2126,"29":2256,"30":2407}},"ACR_LIST":{"1/8":{"1":7,"2":8,"3":9,"4":10,"5":11,"6":12,"7":14,"8":16,"9":19,"10":23,"11":25,"12":29,"13":32,"14":36,"15":40,"16":43,"17":47,"18":51,"19":55,"20":61,"21":67,"22":73,"23":79,"24":85,"25":92,"26":98,"27":104,"28":110,"29":116,"30":123},"1/4":{"1":9,"2":10,"3":11,"4":13,"5":14,"6":16,"7":19,"8":23,"9":27,"10":32,"11":36,"12":40,"13":45,"14":51,"15":57,"16":62,"17":68,"18":74,"19":80,"20":86,"21":93,"22":106,"23":114,"24":122,"25":130,"26":139,"27":148,"28":156,"29":163,"30":171,"31":180,"32":190,"33":201,"34":212,"35":223,"36":234,"37":246,"38":258,"39":271,"40":282,"42":307,"44":335,"46":363,"48":393},"3/8":{"1":11,"2":15,"3":19,"4":20,"5":22,"6":26,"7":28,"8":33,"9":37,"10":42,"11":46,"12":52,"13":59,"14":67,"15":74,"16":82,"17":87,"18":96,"19":103,"20":115,"21":126,"22":135,"23":148,"24":161,"25":172,"26":185,"27":196,"28":211,"29":223,"30":238,"31":253,"32":269,"33":284,"34":301,"35":316,"36":334,"37":351,"38":369,"39":386,"40":404,"42":441,"44":478,"46":515,"48":554},"1/2":{"2":19,"3":21,"4":25,"5":27,"6":31,"7":34,"8":40,"9":46,"10":51,"11":57,"12":65,"13":76,"14":84,"15":87,"16":97,"17":105,"18":114,"19":127,"20":139,"21":150,"22":163,"23":178,"24":192,"25":207,"26":220,"27":237,"28":253,"29":268,"30":287,"31":304,"32":324,"33":344,"34":361,"35":382,"36":400,"37":423,"38":444,"39":465,"40":488,"42":531,"44":577,"46":620,"48":668},"3/4":{"2":22,"3":25,"4":28,"5":30,"6":35,"7":39,"8":47,"9":53,"10":59,"11":68,"12":77,"13":88,"14":97,"15":103,"16":112,"17":122,"18":134,"19":146,"20":162,"21":176,"22":190,"23":207,"24":223,"25":240,"26":258,"27":276,"28":294,"29":314,"30":334,"31":353,"32":373,"33":391,"34":412,"35":431,"36":451,"37":475,"38":500,"39":525,"40":549,"42":597,"44":647,"46":698,"48":751},"1":{"2":29,"3":32,"4":38,"5":41,"6":48,"7":56,"8":67,"9":74,"10":85,"11":93,"12":107,"13":122,"14":136,"15":143,"16":157,"17":170,"18":187,"19":205,"20":225,"21":244,"22":269,"23":291,"24":314,"25":337,"26":362,"27":386,"28":413,"29":439,"30":468,"31":493,"32":522,"33":549,"34":578,"35":603,"36":632,"37":668,"38":700,"39":733,"40":768,"42":837,"44":908,"46":979,"48":1052},"1-1/2":{"2":50,"3":57,"4":68,"5":73,"6":86,"7":100,"8":116,"9":133,"10":151,"11":169,"12":193,"13":219,"14":244,"15":258,"16":282,"17":309,"18":339,"19":370,"20":406,"21":442,"22":481,"23":524,"24":564,"25":607,"26":652,"27":695,"28":744,"29":791,"30":840,"31":887,"32":938,"33":999,"34":1038,"35":1083,"36":1136,"37":1186,"38":1260,"39":1321,"40":1383,"42":1505,"44":1634,"46":1762,"48":1892}},"PVC_LIST":{"1/4":{"2":7,"3":8,"4":9,"5":10,"6":11,"7":13,"8":16,"9":18,"10":22,"11":24,"12":27,"13":31,"14":35,"15":39,"16":42,"17":46,"18":50,"19":54,"20":58,"21":63,"22":72,"23":78,"24":83,"25":88,"26":95,"27":101,"28":106,"29":111,"30":116,"31":122,"32":129,"33":137,"34":144,"35":152,"36":159,"37":167,"38":175,"39":184,"40":192,"42":209,"44":228,"46":247,"48":267},"3/8":{"2":10,"3":13,"4":14,"5":15,"6":18,"7":19,"8":22,"9":25,"10":29,"11":31,"12":35,"13":40,"14":46,"15":50,"16":56,"17":59,"18":65,"19":70,"20":78,"21":86,"22":92,"23":101,"24":109,"25":117,"26":126,"27":133,"28":143,"29":152,"30":162,"31":172,"32":183,"33":193,"34":205,"35":215,"36":227,"37":239,"38":251,"39":262,"40":275,"42":300,"44":325,"46":350,"48":377},"1/2":{"2":12,"3":14,"4":16,"5":18,"6":20,"7":22,"8":26,"9":30,"10":33,"11":37,"12":43,"13":50,"14":55,"15":57,"16":64,"17":69,"18":75,"19":83,"20":91,"21":98,"22":107,"23":117,"24":126,"25":136,"26":144,"27":155,"28":166,"29":176,"30":188,"31":199,"32":213,"33":226,"34":237,"35":251,"36":262,"37":277,"38":291,"39":305,"40":320,"42":348,"44":379,"46":407,"48":438},"3/4":{"3":18,"4":21,"5":22,"6":26,"7":29,"8":34,"9":39,"10":43,"11":49,"12":56,"13":64,"14":70,"15":75,"16":81,"17":88,"18":97,"19":106,"20":117,"21":127,"22":137,"23":150,"24":161,"25":173,"26":186,"27":199,"28":212,"29":227,"30":241,"31":255,"32":269,"33":282,"34":297,"35":311,"36":325,"37":342,"38":360,"39":378,"40":396,"42":430,"44":466,"46":503,"48":541},"1":{"3":24,"4":28,"5":30,"6":35,"7":41,"8":49,"9":54,"10":62,"11":67,"12":78,"13":88,"14":98,"15":103,"16":114,"17":123,"18":135,"19":148,"20":162,"21":176,"22":194,"23":210,"24":227,"25":243,"26":261,"27":278,"28":298,"29":317,"30":337,"31":355,"32":376,"33":396,"34":417,"35":435,"36":456,"37":481,"38":504,"39":528,"40":553,"42":603,"44":654,"46":705,"48":758},"1-1/2":{"3":42,"4":49,"5":53,"6":62,"7":72,"8":84,"9":96,"10":109,"11":122,"12":139,"13":158,"14":176,"15":186,"16":204,"17":223,"18":245,"19":267,"20":293,"21":319,"22":347,"23":378,"24":407,"25":438,"26":470,"27":501,"28":536,"29":570,"30":605,"31":639,"32":676,"33":720,"34":748,"35":780,"36":818,"37":854,"38":908,"39":952,"40":996,"42":1084,"44":1177,"46":1269,"48":1363}}},"finishes":{"metal-alu":[{"id":"brushed","name":"Brushed","priceMultiplier":1.0,"studs":false},{"id":"painted","name":"Painted","priceMultiplier":1.0,"studs":false},{"id":"polished","name":"Polished","priceMultiplier":1.75,"studs":true},{"id":"ano-clear","name":"Clear Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-champagne","name":"Champagne Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-gold","name":"Gold Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-ltbronze","name":"Light Bronze Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-mdbronze","name":"Medium Bronze Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-dkbronze","name":"Dark Bronze Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"ano-black","name":"Black Anodized (Brushed)","priceMultiplier":1.25,"studs":true},{"id":"pano-clear","name":"Clear Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-champagne","name":"Champagne Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-gold","name":"Gold Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-ltbronze","name":"Light Bronze Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-mdbronze","name":"Medium Bronze Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-dkbronze","name":"Dark Bronze Anodized (Polished)","priceMultiplier":2.0,"studs":true},{"id":"pano-black","name":"Black Anodized (Polished)","priceMultiplier":2.0,"studs":true}],"metal-ss":[{"id":"ss304b","name":"Brushed (Alloy 304)","priceMultiplier":1.0,"studs":false},{"id":"ss304p","name":"Polished (Alloy 304)","priceMultiplier":1.5,"studs":true},{"id":"ss316b","name":"Brushed (Alloy 316)","priceMultiplier":1.3,"studs":false},{"id":"ss316p","name":"Polished (Alloy 316)","priceMultiplier":1.8,"studs":true}],"metal-brass":[{"id":"brass-b","name":"Brushed Brass","priceMultiplier":1.0,"studs":false},{"id":"bronze-b","name":"Brushed Bronze","priceMultiplier":1.0,"studs":false},{"id":"brass-p","name":"Polished Brass","priceMultiplier":1.5,"studs":true},{"id":"bronze-p","name":"Polished Bronze","priceMultiplier":1.5,"studs":true},{"id":"ox-br-lt","name":"Light Oxidized Brass","priceMultiplier":1.15,"studs":false},{"id":"ox-br-md","name":"Medium Oxidized Brass","priceMultiplier":1.15,"studs":false},{"id":"ox-br-dk","name":"Dark Oxidized Brass","priceMultiplier":1.15,"studs":false},{"id":"ox-bz-lt","name":"Light Oxidized Bronze","priceMultiplier":1.15,"studs":false},{"id":"ox-bz-md","name":"Medium Oxidized Bronze","priceMultiplier":1.15,"studs":false},{"id":"ox-bz-dk","name":"Dark Oxidized Bronze","priceMultiplier":1.15,"studs":false},{"id":"pat-verde-br","name":"Verde Patina Brass","priceMultiplier":1.3,"studs":false},{"id":"pat-turq-br","name":"Turquoise Patina Brass","priceMultiplier":1.3,"studs":false},{"id":"pat-verde-bz","name":"Verde Patina Bronze","priceMultiplier":1.3,"studs":false},{"id":"pat-turq-bz","name":"Turquoise Patina Bronze","priceMultiplier":1.3,"studs":false},{"id":"copper-b","name":"Brushed Copper","priceMultiplier":1.45,"thick":["1/8","1/4","3/8"],"studs":false}],"acrylic":[{"id":"acr-paint","name":"Painted","priceMultiplier":1.0,"studs":false},{"id":"acr-pblack","name":"Pigmented Gloss Black","priceMultiplier":0.8,"thick":["1/8","1/4","3/8","1/2"],"studs":false},{"id":"acr-pwhite","name":"Pigmented Gloss White","priceMultiplier":0.8,"thick":["1/8","1/4","3/8","1/2"],"studs":false},{"id":"acr-clear","name":"Clear Acrylic","priceMultiplier":0.8,"studs":false}],"pvc":[{"id":"pvc-paint","name":"Painted","priceMultiplier":1.0,"studs":false}]},"paints":[{"name":"White","code":"5687","hex":"#f2f4f5"},{"name":"Ivory","code":"2718","hex":"#f0dec7"},{"name":"Desert Sand","code":"4660","hex":"#f2d4c3"},{"name":"Grey","code":"0209","hex":"#9a9ea6"},{"name":"Dove Grey","code":"4310","hex":"#717a86"},{"name":"Safety Green","code":"8090","hex":"#c7d12d"},{"name":"Lemon Yellow","code":"2037","hex":"#fcd819"},{"name":"Yellow","code":"2000","hex":"#fcd61a"},{"name":"Citrus Yellow","code":"0217","hex":"#fcd01f"},{"name":"Sundance Yellow","code":"0218","hex":"#fbc32b"},{"name":"Mango","code":"0254","hex":"#f8a431"},{"name":"Orange","code":"2119","hex":"#f15b48"},{"name":"Red-Orange","code":"2662","hex":"#ec3144"},{"name":"Rampart Orange","code":"0256","hex":"#ee4346"},{"name":"Red","code":"2793","hex":"#d52b43"},{"name":"Brick Red","code":"1875","hex":"#b23043"},{"name":"Black Cherry","code":"2280","hex":"#80282c"},{"name":"Maroon","code":"2240","hex":"#7a2f3e"},{"name":"Magenta","code":"2410","hex":"#d72c91"},{"name":"Purple","code":"2287","hex":"#423d58"},{"name":"Violet Toner","code":"0246","hex":"#5357ae"},{"name":"Midnight Blue","code":"2767","hex":"#383c47"},{"name":"Dark Blue","code":"2050","hex":"#305296"},{"name":"Medium Blue","code":"2860","hex":"#2b57a6"},{"name":"Blue","code":"3000","hex":"#2977c3"},{"name":"Light Blue","code":"2648","hex":"#2c7bc0"},{"name":"Marine Reef Blue","code":"5425","hex":"#95acc7"},{"name":"Teal Blue","code":"3210","hex":"#3492ac"},{"name":"Spring Green","code":"3555","hex":"#189e42"},{"name":"Emerald Green","code":"0222","hex":"#3d8d5f"},{"name":"Federal Green","code":"0259","hex":"#3b6b5b"},{"name":"Light Green","code":"2108","hex":"#395d49"},{"name":"Dark Green","code":"2030","hex":"#3c524c"},{"name":"Hunter Green","code":"2162","hex":"#41474a"},{"name":"Brilliant Gold","code":"0400","hex":"#f9cc94"},{"name":"Metallic Gold","code":"2756","hex":"#cda190"},{"name":"Aztec Gold","code":"0401","hex":"#e6957b"},{"name":"Copper","code":"0253","hex":"#a66773"},{"name":"Aztec Copper","code":"0402","hex":"#bb5659"},{"name":"Brown","code":"2418","hex":"#4e4344"},{"name":"Medium Bronze","code":"0312","hex":"#745d59"},{"name":"Old Copper","code":"0314","hex":"#565055"},{"name":"Duranodic Bronze","code":"3130","hex":"#5c595e"},{"name":"Dark Oxide","code":"1315","hex":"#3f4046"},{"name":"Legacy Bronze","code":"4195","hex":"#46484f"},{"name":"Metallic Silver","code":"8886","hex":"#ceced6"},{"name":"Platinum Grey","code":"8808","hex":"#ceced6"},{"name":"Black","code":"2025","hex":"#313336"}]};
    var LIST={'metal-alu':D.tables.ALU_LIST,'metal-ss':D.tables.SS_LIST,'metal-brass':D.tables.BRASS_LIST,'acrylic':D.tables.ACR_LIST,'pvc':D.tables.PVC_LIST};
    var DEALER=0.40,MARKUP=2.50;
    var THICK={'1/8':.125,'1/4':.25,'3/8':.375,'1/2':.5,'3/4':.75,'1':1,'1-1/2':1.5};
    var THICK_L={'1/8':'1/8','1/4':'1/4','3/8':'3/8','1/2':'1/2','3/4':'3/4','1':'1','1-1/2':'1 1/2'};
    var MAT_NAME={'metal-alu':'Aluminum','metal-ss':'Stainless Steel','metal-brass':'Brass/Bronze','acrylic':'Acrylic','pvc':'PVC'};
    var MAT_NOTES={
      'metal-alu':'Aluminum: indoor or outdoor. Polished and anodized finishes need stud mounting.',
      'metal-ss':'Stainless steel: indoor or outdoor. Alloy 316 is best near the ocean. Polished finishes need stud mounting.',
      'metal-brass':'Brass and bronze: indoor or outdoor. Copper is available up to 3/8" thick. Polished finishes need stud mounting.',
      'acrylic':'Acrylic: indoor or outdoor. Pigmented black and white are available up to 1/2" thick, clear in every thickness.',
      'pvc':'PVC: interior only, and painted in any color. Metallic and anodized finishes are not available for PVC.'
    };
    var MOUNTS=[
      {id:'stud-spacer',name:'Stud and Spacer mounting',note:'Included · drill pattern included. Letters float off the wall (most popular).'},
      {id:'flush-stud',name:'Flush Stud mounting',note:'Included · drill pattern included. Letters sit flat against the wall.'},
      {id:'vhb-tape',name:'Double sided tape',note:'Interior use only · not for polished or anodized finishes.'},
      {id:'rail',name:'Rail mount',note:'Custom quote · additional charges apply.',quote:true},
      {id:'angle',name:'Angle bracket',note:'Custom quote · additional charges apply.',quote:true}
    ];
    var FONTS=[
      {n:'Helvetica Bold',f:"'Arimo'",w:700},{n:'Helvetica Bold Extended',f:"'Archivo Black'",w:400},
      {n:'Futura Bold',f:"'Jost'",w:700},{n:'Univers 67',f:"'Roboto Condensed'",w:700},
      {n:'Standard Block',f:"'Oswald'",w:600},{n:'Eurostyle Bold Extended',f:"'Michroma'",w:400,up:true},
      {n:'Copperplate',f:"'Cinzel'",w:600,up:true},{n:'Times Bold',f:"'Tinos'",w:700},
      {n:'Garamond Bold',f:"'EB Garamond'",w:700},{n:'Brush Script',f:"'Kaushan Script'",w:400}
    ];
    var PAINTED=['painted','acr-paint','pvc-paint'];
    var blackIdx=Math.max(0,D.paints.map(function(p){return p.name;}).indexOf('Black'));
    var E={usage:'interior',mat:'metal-alu',fin:'brushed',font:0,thk:'1/2',h:'8',mount:'stud-spacer',install:false,paint:blackIdx,view:'front'};

    var r2=function(x){return Math.round((x+Number.EPSILON)*100)/100;};
    var sellOf=function(list){return r2(list*(1-DEALER)*MARKUP);};
    var cents=function(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});};
    var SMALL=/^[,.\-–—'’‘]$/;
    var PRICED=/^[\p{L}\p{N}&@#!?"“”\/()+:;$%*,.\-–—'’‘]$/u;
    var charMult=function(c){if(/^\s$/.test(c))return 0;if(SMALL.test(c))return .33;if(c!==c.toUpperCase()&&c===c.toLowerCase())return .75;return 1;};
    var lines=function(){return $$('#line1, #extra-lines input').map(function(i){return i.value.trim();}).filter(Boolean);};
    var finList=function(){return D.finishes[E.mat].filter(function(f){return !f.thick||f.thick.indexOf(E.thk)>-1;});};
    var curFin=function(){var l=finList();return l.filter(function(f){return f.id===E.fin;})[0]||l[0];};
    var curMount=function(){return MOUNTS.filter(function(m){return m.id===E.mount;})[0];};
    var qty=function(){var q=Math.floor(Number($('#qty').value));return isFinite(q)&&q>=1?Math.min(999,q):1;};

    var priceFor=function(){
      var m=curMount(),f=curFin();
      if(E.usage==='exterior'&&E.mat==='pvc')return {quote:'PVC is interior only'};
      if(E.usage==='exterior'&&E.mount==='vhb-tape')return {quote:'Tape mounting is interior only'};
      if(m.quote)return {quote:m.name+' is quoted by our team'};
      if(E.h==='custom')return {quote:'Larger letters are available by custom quote'};
      var row=LIST[E.mat][E.thk],base=row&&row[E.h];
      if(!base)return {quote:'This size is quoted by our team'};
      var text=lines().join(' ');
      if(FONTS[E.font].up||+E.h===1)text=text.toUpperCase();
      if(Array.from(text).some(function(c){return !/^\s$/.test(c)&&!PRICED.test(c);}))return {quote:'Special characters and symbols are quoted by our team'};
      var units=Array.from(text).reduce(function(t,c){return t+charMult(c);},0);
      if(units<=0)return {empty:true};
      var list=r2(base*units*f.priceMultiplier);
      return {sell:sellOf(list)*qty()};
    };

    // preview colour per finish
    var HUES={clear:'#C4C8CD',champagne:'#D9C7A0',gold:'#D4AE55',ltbronze:'#A98B66',mdbronze:'#7D5F42',dkbronze:'#4C3828',black:'#2B2B2E'};
    var mix=function(hex,t){var n=parseInt(hex.slice(1),16),c=[n>>16,n>>8&255,n&255].map(function(v){return Math.round(t>0?v+(255-v)*t:v*(1+t));});return 'rgb('+c.join(',')+')';};
    var look=function(id){
      if(PAINTED.indexOf(id)>-1)return ['paint',D.paints[E.paint].hex];
      var m=id.match(/^(p?)ano-(.+)$/);if(m)return [m[1]?'polished':'brushed',HUES[m[2]]];
      return ({brushed:['brushed','#C4C8CD'],polished:['polished','#C9CDD2'],ss304b:['brushed','#C4C8CD'],ss316b:['brushed','#BFC4C9'],ss304p:['polished','#C9CDD2'],ss316p:['polished','#C4C9CE'],
        'brass-b':['brushed','#CFA94E'],'brass-p':['polished','#D9B45C'],'bronze-b':['brushed','#A9733F'],'bronze-p':['polished','#B07B45'],
        'ox-br-lt':['brushed','#A88745'],'ox-br-md':['brushed','#7E6230'],'ox-br-dk':['brushed','#4F3D1F'],'ox-bz-lt':['brushed','#8F6A45'],'ox-bz-md':['brushed','#6A4B30'],'ox-bz-dk':['brushed','#3F2D1E'],
        'pat-verde-br':['patina','#6E9C7E'],'pat-turq-br':['patina','#4DAAA0'],'pat-verde-bz':['patina','#5F8A6E'],'pat-turq-bz':['patina','#469C93'],'copper-b':['brushed','#C2714A'],
        'acr-pblack':['gloss','#141416'],'acr-pwhite':['gloss','#F5F5F3'],'acr-clear':['clear','#DCE8EE']})[id]||['brushed','#C4C8CD'];
    };
    var surface=function(){
      var l=look(curFin().id),t=l[0],h=l[1],bg;
      if(t==='brushed')bg='repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 1px,rgba(0,0,0,0) 1px 3px),linear-gradient(180deg,'+mix(h,.45)+' 0%,'+h+' 45%,'+mix(h,.25)+' 58%,'+mix(h,-.3)+' 100%)';
      else if(t==='polished')bg='linear-gradient(180deg,'+mix(h,.75)+' 0%,'+mix(h,-.2)+' 38%,'+mix(h,.8)+' 50%,'+mix(h,-.45)+' 62%,'+mix(h,.35)+' 100%)';
      else if(t==='gloss')bg='linear-gradient(180deg,'+mix(h,.3)+' 0%,'+h+' 42%,'+h+' 100%)';
      else if(t==='patina')bg='radial-gradient(circle at 25% 35%,'+mix(h,.35)+',rgba(0,0,0,0) 40%),radial-gradient(circle at 75% 70%,'+mix(h,-.3)+',rgba(0,0,0,0) 45%),linear-gradient(180deg,'+mix(h,.15)+','+mix(h,-.15)+')';
      else if(t==='clear')bg='linear-gradient(180deg,rgba(255,255,255,.85),rgba(190,212,224,.55))';
      else bg='linear-gradient(180deg,'+mix(h,.08)+','+mix(h,-.08)+')';
      var edge=t==='clear'?'rgba(140,165,180,.7)':mix(h,-.45),n={'1/8':1,'1/4':2,'3/8':2,'1/2':3,'3/4':4,'1':5,'1-1/2':6}[E.thk],fl=[];
      for(var i=0;i<n;i++)fl.push('drop-shadow(1px 1px 0 '+edge+')');
      fl.push(E.mount==='stud-spacer'||E.mount==='rail'||E.mount==='angle'?'drop-shadow(6px 10px 9px rgba(0,0,0,.26))':'drop-shadow(2px 4px 4px rgba(0,0,0,.3))');
      return {bg:bg,filter:fl.join(' ')};
    };

    // options
    var fill=function(sel,opts,val){sel.innerHTML=opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===val?' selected':'')+(o[2]?' disabled':'')+'>'+o[1]+'</option>';}).join('');};
    var syncOptions=function(){
      var t=LIST[E.mat],thks=Object.keys(t).sort(function(a,b){return THICK[a]-THICK[b];});
      if(thks.indexOf(E.thk)<0)E.thk=thks.indexOf('1/2')>-1?'1/2':thks[0];
      fill($('#o-t'),thks.map(function(k){return [k,THICK_L[k]+' inch'];}),E.thk);
      var hs=Object.keys(t[E.thk]).map(Number).sort(function(a,b){return a-b;});
      var maxH=hs[hs.length-1];
      if(E.h!=='custom'&&hs.indexOf(+E.h)<0)E.h=String(hs.reduce(function(p,c){return Math.abs(c-E.h)<Math.abs(p-E.h)?c:p;}));
      fill($('#o-h'),hs.map(function(h){return [String(h),h+' inch'+(h===1?' (upper case only)':'')];}).concat([['custom','Larger than '+maxH+' inch (custom quote)']]),E.h);
      var fl=finList();if(!fl.some(function(f){return f.id===E.fin;}))E.fin=fl[0].id;
      fill($('#o-fin'),fl.map(function(f){return [f.id,f.name+(f.priceMultiplier!==1?' ('+(f.priceMultiplier>1?'+':'')+Math.round((f.priceMultiplier-1)*100)+'%)':'')];}),E.fin);
      var f=curFin();
      if(f.studs&&E.mount==='vhb-tape')E.mount='stud-spacer';
      fill($('#o-mount'),MOUNTS.map(function(m){return [m.id,m.name,m.id==='vhb-tape'&&(f.studs||E.usage==='exterior')];}),E.mount);
      $('#mat-note').textContent=MAT_NOTES[E.mat];
      $('#finish-note').textContent=fl.length===1?fl[0].name+' is the only finish for this material. Pick your color below.':fl.length+' finishes available for this material and thickness.';
      $('#size-note').textContent=thks.length+' thicknesses from '+THICK_L[thks[0]]+'" to '+THICK_L[thks[thks.length-1]]+'". At this thickness, the online calculator covers letters '+hs[0]+'" to '+maxH+'" tall. Larger sizes are available by custom quote.';
      $('#mount-note').textContent=curMount().note;
      $('#paint-wrap').hidden=PAINTED.indexOf(E.fin)<0;
      var p=D.paints[E.paint];$('#paint-name').innerHTML='Paint color: <b>'+p.name+'</b> · '+p.code+'. Need an exact brand color? Mention it in your quote request and we match it at no extra cost.';
      $$('#paints button').forEach(function(b,i){b.classList.toggle('on',i===E.paint);});
      $('#o-metal').hidden=E.mat.indexOf('metal')!==0;
      $$('#o-mat .mcard').forEach(function(b){b.classList.toggle('on',b.dataset.v===(E.mat.indexOf('metal')===0?'metal':E.mat));});
      $$('#o-metal button').forEach(function(b){b.classList.toggle('on',b.dataset.v===E.mat);});
      $$('#o-usage button').forEach(function(b){b.classList.toggle('on',b.dataset.v===E.usage);});
    };

    var update=function(){
      var fnt=FONTS[E.font],ls=lines(),s=surface(),pv=$('#pv'),stage=$('#stage');
      var shown=ls.length?ls:['YOUR SIGN'];
      pv.innerHTML=shown.map(function(l){return '<span class="pv-line"></span>';}).join('');
      var big=E.h==='custom',hN=big?36:+E.h;
      var px=Math.min(120,26+hN*4.2);
      $$('.pv-line',pv).forEach(function(el,i){
        el.textContent=fnt.up?shown[i].toUpperCase():shown[i];
        el.style.fontFamily=fnt.f;el.style.fontWeight=fnt.w;el.style.fontSize=px+'px';
        el.style.backgroundImage=s.bg;el.style.filter=s.filter;el.style.opacity=ls.length?1:.45;
      });
      var widest=Math.max.apply(null,$$('.pv-line',pv).map(function(el){return el.scrollWidth;}));
      var max=stage.clientWidth*.78,maxH=stage.clientHeight*.62/shown.length/1.12;
      var k=Math.min(1,max/widest,maxH/px);
      if(k<1)$$('.pv-line',pv).forEach(function(el){el.style.fontSize=Math.max(14,Math.floor(px*k))+'px';});
      var longest=ls.length?Math.max.apply(null,ls.map(function(l){return l.replace(/\s/g,'').length;})):13,w=Math.round(longest*hN*.65);
      $('#ruler-h').textContent=big?'custom':'≈'+w+'"'+(w>=48?' ('+(Math.round(w/12*10)/10)+' ft)':'');
      $('#ruler-v').textContent=big?'custom':E.h+'"';
      $('#est-cap').textContent=MAT_NAME[E.mat]+' · '+THICK_L[E.thk]+' inch thick · '+curFin().name+' · '+curMount().name;
      $('#upnote').hidden=!fnt.up;
      $('#font-name').textContent=fnt.n;var fs=$('#font-sample');fs.style.fontFamily=fnt.f;fs.style.fontWeight=fnt.w;fs.textContent=fnt.up?'ABCDEFG 123':'ABCDEFG abc 123';
      $$('#font-list button').forEach(function(b,i){b.classList.toggle('on',i===E.font);});
      var r=priceFor(),tot=$('#total'),btn=$('#add-cart span');
      E.price=r.sell||0;E.quote=r.quote||'';
      if(r.quote){tot.className='q';tot.textContent=r.quote+'.';$('#price-note').textContent='Send us your design and we will reply with a price within 1 business day.';btn.textContent='Request a quote';}
      else if(r.empty){tot.className='';tot.textContent='Add your text';$('#price-note').textContent='Enter your text to see a price';btn.textContent='Add to cart';}
      else{tot.className='';tot.textContent=cents(r.sell);$('#price-note').textContent='Plus shipping and applicable tax'+(+E.h>=30?' · Oversized shipping applies':'')+' · Confirmed before production · Estimate valid for 30 days';btn.textContent='Add to cart';}
    };
    var refresh=function(){syncOptions();update();};

    // wiring
    $('#line1').addEventListener('input',update);
    $('#addline').addEventListener('click',function(){
      var box=$('#extra-lines');if(box.children.length>=2)return;
      var row=document.createElement('div');row.className='xline';
      row.innerHTML='<input class="field" type="text" maxlength="40" placeholder="Line '+(box.children.length+2)+'" aria-label="Extra line"><button type="button" aria-label="Remove line"><svg class="i"><use href="#i-close"/></svg></button>';
      box.appendChild(row);row.querySelector('input').addEventListener('input',update);
      row.querySelector('button').addEventListener('click',function(){row.remove();$('#addline').hidden=false;update();});
      $('#addline').hidden=box.children.length>=2;row.querySelector('input').focus();update();
    });
    $$('#o-usage button').forEach(function(b){b.addEventListener('click',function(){E.usage=b.dataset.v;refresh();});});
    $$('#o-mat .mcard').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v;E.mat=v==='metal'?(E.mat.indexOf('metal')===0?E.mat:'metal-alu'):v;refresh();});});
    $$('#o-metal button').forEach(function(b){b.addEventListener('click',function(){E.mat=b.dataset.v;refresh();});});
    $('#o-fin').addEventListener('change',function(e){E.fin=e.target.value;refresh();});
    $('#o-t').addEventListener('change',function(e){E.thk=e.target.value;refresh();});
    $('#o-h').addEventListener('change',function(e){E.h=e.target.value;refresh();});
    $('#o-mount').addEventListener('change',function(e){E.mount=e.target.value;refresh();});
    $$('#o-install button').forEach(function(b){b.addEventListener('click',function(){E.install=b.dataset.v==='yes';$$('#o-install button').forEach(function(x){x.classList.toggle('on',x===b);});});});
    $('#qty').addEventListener('input',update);
    $('#qty-dn').addEventListener('click',function(){$('#qty').value=Math.max(1,qty()-1);update();});
    $('#qty-up').addEventListener('click',function(){$('#qty').value=Math.min(999,qty()+1);update();});
    $$('.views button').forEach(function(b){b.addEventListener('click',function(){$('#stage').dataset.view=b.dataset.view;$$('.views button').forEach(function(x){x.classList.toggle('on',x===b);});});});
    $('#paints').innerHTML=D.paints.map(function(p){return '<button type="button" title="'+p.name+' · '+p.code+'" aria-label="'+p.name+'" style="background:'+p.hex+'"></button>';}).join('');
    $$('#paints button').forEach(function(b,i){b.addEventListener('click',function(){E.paint=i;refresh();});});
    var dd=$('#fontdd');
    $('#font-list').innerHTML=FONTS.map(function(f){return '<li><button type="button" role="option"><span>'+f.n+(f.up?'<small>UPPERCASE ONLY</small>':'')+'</span><em style="font-family:'+f.f.replace(/"/g,'')+';font-weight:'+f.w+'">'+(f.up?'ABCDEFG':'ABCDEFG abc')+'</em></button></li>';}).join('');
    dd.querySelector('button').addEventListener('click',function(){dd.classList.toggle('open');});
    $$('#font-list button').forEach(function(b,i){b.addEventListener('click',function(){E.font=i;dd.classList.remove('open');update();});});
    document.addEventListener('click',function(e){if(!dd.contains(e.target))dd.classList.remove('open');});
    window.addEventListener('resize',update);

    var preset=function(p){if(LIST[p]){E.mat=p;refresh();}};
    $$('[data-preset]').forEach(function(a){a.addEventListener('click',function(){preset(a.dataset.preset);});});

    refresh();
    if(document.fonts&&document.fonts.ready){document.fonts.ready.then(update);}

    $('#add-cart').addEventListener('click',function(){
      if(E.quote){location.hash='#contact';return;}
      if(!E.price){toast('Type your sign text first.');$('#line1').focus();return;}
      var s=surface(),fnt=FONTS[E.font],q=qty();
      window.LASC.addToCart({text:lines().join(' / '),total:E.price,bg:s.bg,font:fnt.f,weight:fnt.w,install:E.install,
        spec:MAT_NAME[E.mat]+' · '+curFin().name+(PAINTED.indexOf(E.fin)>-1?' ('+D.paints[E.paint].name+')':'')+' · '+E.h+'" tall · '+THICK_L[E.thk]+'" thick · '+fnt.n+' · '+curMount().name+' · '+(E.usage==='exterior'?'Exterior':'Interior')+(q>1?' · '+q+' sets':'')});
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape')dd.classList.remove('open');});
    var qm=new URLSearchParams(location.search).get('mat');if(qm)preset(qm);

    // ---------- save design, email estimate, PDF quote ----------
    var KEY='lasc-letter-design';
    var escH=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};
    var snapshot=function(){return {lines:lines(),usage:E.usage,mat:E.mat,fin:E.fin,font:E.font,thk:E.thk,h:E.h,mount:E.mount,install:E.install,paint:E.paint,qty:qty()};};
    var restore=function(d){
      if(!d||!LIST[d.mat])return false;
      ['usage','mat','fin','font','thk','h','mount','install','paint'].forEach(function(k){if(d[k]!==undefined)E[k]=d[k];});
      $('#line1').value=(d.lines&&d.lines[0])||'';
      $('#extra-lines').innerHTML='';$('#addline').hidden=false;
      (d.lines||[]).slice(1,3).forEach(function(t){$('#addline').click();var ins=$$('#extra-lines input');ins[ins.length-1].value=t;});
      $('#qty').value=d.qty||1;
      $$('#o-install button').forEach(function(x){x.classList.toggle('on',x.dataset.v===(E.install?'yes':'no'));});
      refresh();return true;
    };
    $('#save-design').addEventListener('click',function(){
      try{localStorage.setItem(KEY,JSON.stringify(snapshot()));toast('Design saved on this device. Come back any time to finish it.');}
      catch(e){toast('This browser could not save the design.');}
    });
    if(!qm){try{if(restore(JSON.parse(localStorage.getItem(KEY)||'null')))toast('Welcome back. Your saved design is loaded.');}catch(e){}}
    var ef=$('#email-form');
    $('#email-est').addEventListener('click',function(){ef.hidden=!ef.hidden;if(!ef.hidden)$('#est-email').focus();});
    ef.addEventListener('submit',function(e){
      e.preventDefault();var v=$('#est-email').value.trim();
      if(!/^\S+@\S+\.\S+$/.test(v)){toast('Please enter a valid email address.');$('#est-email').focus();return;}
      ef.hidden=true;toast('Estimate sent to '+v+'. It is valid for 30 days. (Mockup: at launch this emails your PDF quote.)');
    });
    // share link: the design travels inside the link itself (?d=...)
    var enc=function(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
    var dec=function(t){t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return JSON.parse(decodeURIComponent(escape(atob(t))));};
    var shareURL=function(){return location.href.split(/[?#]/)[0]+'?d='+enc(snapshot());};
    $('#share-design').addEventListener('click',function(){
      var u=shareURL();
      var done=function(){toast('Link copied. Anyone with the link can open this design.');};
      if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(u).then(done,function(){window.prompt('Copy this link to share your design:',u);});}
      else window.prompt('Copy this link to share your design:',u);
    });
    var sd=new URLSearchParams(location.search).get('d');
    if(sd){try{if(restore(dec(sd)))toast('Shared design loaded. Edit it, save it or order it.');}catch(e){toast('This design link could not be opened.');}}

    // PDF quote: generated in the browser and downloaded as a file (jsPDF loads only when needed)
    var JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    var loadPDF=function(cb){
      if(window.jspdf)return cb();
      var sc=document.createElement('script');sc.src=JSPDF;sc.onload=cb;sc.onerror=function(){toast('The PDF tool could not load. Please check your connection.');};
      document.head.appendChild(sc);
    };
    var logoData=function(cb){
      var im=new Image();im.onload=function(){try{var cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;cv.getContext('2d').drawImage(im,0,0);cb(cv.toDataURL('image/png'));}catch(e){cb(null);}};
      im.onerror=function(){cb(null);};im.src='img/logo-black.png';
    };
    var plain=function(t){return String(t).replace(/[–—]/g,'-').replace(/[“”]/g,'"').replace(/[‘’]/g,"'");};
    var quoteData=function(){
      var d=new Date(),pad=function(n){return (n<10?'0':'')+n;},until=new Date(d.getTime()+30*864e5);
      var fmt=function(x){return x.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});};
      var fnt=FONTS[E.font],ls=lines();
      return {no:'LASC-'+String(d.getFullYear()).slice(2)+pad(d.getMonth()+1)+pad(d.getDate())+'-'+Math.floor(1000+Math.random()*9000),
        date:fmt(d),until:fmt(until),link:shareURL(),
        price:E.quote?'Custom quote':(E.price?cents(E.price):'Add your text to see a price'),quoteReason:E.quote||'',
        rows:[['Sign text',ls.length?ls.join(' / '):'Not entered yet'],['Location',E.usage==='exterior'?'Exterior':'Interior'],['Material',MAT_NAME[E.mat]],
          ['Finish',curFin().name+(PAINTED.indexOf(E.fin)>-1?' ('+D.paints[E.paint].name+' '+D.paints[E.paint].code+')':'')],['Font',fnt.n],
          ['Letter height',E.h==='custom'?'Custom size':E.h+' inch'],['Thickness',THICK_L[E.thk]+' inch'],['Mounting',curMount().name],['Sets',String(qty())],
          ['Installation quote','Requested: '+(E.install?'Yes':'No')]]};
    };
    window.LASC.quoteData=quoteData;
    var buildPDF=function(q,logo){
      var doc=new window.jspdf.jsPDF({unit:'pt',format:'letter'}),W=612,M=48,y;
      if(logo)doc.addImage(logo,'PNG',M,40,92,62.5);else{doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('LOS ANGELES SIGN COMPANY',M,70);}
      doc.setFont('helvetica','bold');doc.setFontSize(20);doc.setTextColor(17,17,17);doc.text('QUOTE',W-M,58,{align:'right'});
      doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(85,85,85);
      doc.text(q.no,W-M,74,{align:'right'});doc.text('Issued '+q.date,W-M,88,{align:'right'});
      doc.setFont('helvetica','bold');doc.setTextColor(179,54,14);doc.text('Valid until '+q.until,W-M,102,{align:'right'});
      doc.setDrawColor(216,67,21);doc.setLineWidth(2.5);doc.line(M,116,W-M,116);
      y=146;doc.setTextColor(17,17,17);doc.setFontSize(12);doc.text('FLAT CUT SIGN LETTERS',M,y);y+=14;
      doc.setFontSize(10.5);doc.setLineWidth(.6);doc.setDrawColor(227,225,220);
      q.rows.forEach(function(r){
        var v=doc.splitTextToSize(plain(r[1]),W-M-200),h=Math.max(1,v.length)*13+12;
        doc.setFont('helvetica','normal');doc.setTextColor(100,100,100);doc.text(r[0],M+8,y+17);
        doc.setTextColor(17,17,17);doc.text(v,200,y+17);y+=h;doc.line(M,y,W-M,y);
      });
      y+=18;doc.setFillColor(15,15,16);doc.rect(M,y,W-2*M,46,'F');
      doc.setTextColor(255,255,255);doc.setFont('helvetica','normal');doc.setFontSize(11);doc.text('Estimated price',M+16,y+28);
      doc.setFont('helvetica','bold');doc.setFontSize(q.quoteReason?13:20);doc.setTextColor(255,116,66);doc.text(plain(q.price),W-M-16,y+30,{align:'right'});
      y+=46;
      if(q.quoteReason){y+=16;doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(85,85,85);doc.text(plain(q.quoteReason)+'. We will reply with a price within 1 business day.',M,y);}
      y+=30;doc.setFont('helvetica','bold');doc.setFontSize(12);doc.setTextColor(17,17,17);doc.text('NOTES',M,y);y+=8;
      doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(51,51,51);
      ['This estimate is valid for 30 days, until '+q.until+'. Plus shipping and applicable tax. Your price is confirmed before production.',
       'After you order, our designers email your proof, typically within 2-3 business days. Nothing is made until you approve it.',
       'Typical production time is 7-14 business days, depending on material, size, finish, quantity and availability.',
       'Installation is quoted separately after we review your site conditions.'].forEach(function(t){
        var l=doc.splitTextToSize(t,W-2*M-14);y+=14;doc.text('-',M,y);doc.text(l,M+12,y);y+=(l.length-1)*13;
      });
      y+=26;doc.setFontSize(10);doc.setTextColor(17,17,17);doc.text('Open or edit this design online:',M,y);
      doc.setTextColor(179,54,14);doc.textWithLink('View your design',M+160,y,{url:q.link});
      doc.setDrawColor(227,225,220);doc.line(M,724,W-M,724);
      doc.setFontSize(9);doc.setTextColor(85,85,85);
      doc.text('Los Angeles Sign Company  |  8929 National Blvd, Los Angeles, CA 90034',M,738);
      doc.text('(310) 876-0385  |  (800) 898-8618  |  info@losangelessignco.com',M,751);
      doc.setTextColor(179,54,14);doc.text('Draft: online pricing is pending approval by Los Angeles Sign Company.',M,766);
      return doc;
    };
    window.LASC.buildPDF=function(cb){loadPDF(function(){logoData(function(lg){var q=quoteData();cb(buildPDF(q,lg),q);});});};
    $('#pdf-quote').addEventListener('click',function(){
      window.LASC.buildPDF(function(doc,q){doc.save('Los-Angeles-Sign-Company-Quote-'+q.no+'.pdf');toast('Your PDF quote is downloading. It is valid for 30 days.');});
    });
})();
