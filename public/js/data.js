/* Musafir city data: cities, places, restaurants, dishes and planner settings.
   Loaded before app.js. */

/* ================= Curated city data (unchanged content) ================= */
const CATS={
  heritage:{label:"History & heritage",short:"Heritage",icon:"fort",tone:"marigold"},
  markets:{label:"Shopping & markets",short:"Markets",icon:"bag",tone:"rose"},
  nature:{label:"Nature & views",short:"Nature",icon:"leaf",tone:"leaf"},
  art:{label:"Art & culture",short:"Art",icon:"art",tone:"accent"},
  spiritual:{label:"Temples & spiritual",short:"Spiritual",icon:"diya",tone:"marigold"},
  experiences:{label:"Local experiences",short:"Experiences",icon:"star",tone:"rose"},
  nightlife:{label:"Evenings out",short:"Evenings",icon:"moon",tone:"accent"}
};
const INTERESTS=[["heritage","History & heritage"],["food","Food & street food"],["markets","Shopping & markets"],["nature","Nature & views"],["art","Art & culture"],["spiritual","Temples & spiritual"],["experiences","Local experiences"],["nightlife","Evenings out"]];
const GROUPS=[["solo","Solo"],["couple","Couple"],["family","Family with kids"],["seniors","With elders"],["friends","Friends"],["business","Work trip"]];
const PACES={relaxed:{label:"Relaxed",sub:"About 3 stops a day, late start",per:3,start:570},balanced:{label:"Balanced",sub:"About 4 stops a day",per:4,start:540},packed:{label:"Packed",sub:"5 stops, early start",per:5,start:480}};
const BUDGETS={1:{label:"₹",name:"Shoestring",sub:"Shoestring: free sights, street food",range:"",note:"Free sights and street food."},2:{label:"₹₹",name:"Comfortable",sub:"Comfortable: tickets and sit-down meals",range:"",note:"Tickets and sit-down meals."},3:{label:"₹₹₹",name:"Treat yourself",sub:"Treat yourself: palaces, fine dining",range:"",note:"Palaces, shows and fine dining."}};
const DIETS=[["veg","Vegetarian","Pure-veg places only"],["jain","Jain","No onion, garlic or root vegetables"],["vegan","Vegan","No dairy; we flag what to ask for"],["egg","Eggetarian","Vegetarian plus eggs"],["nonveg","Non-vegetarian","Everything is on the table"]];
const ALL=["solo","couple","family","friends","business"];

/* City data is fetched online at launch (see boot.js and /data). */
const DATA=MUSAFIR.data;
const SOON=MUSAFIR.soon;


/* ================= Phase 1.2 cities ================= */



/* ================= Phase 1.3 data expansion: more sites, gems, restaurants and dishes ================= */
const _P=(id,name,cat,area,lat,lng,open,close,dur,best,price,fee,fl,desc,tip,fit)=>Object.assign({id,name,cat,area,lat,lng,open,close,dur,best,price,fee:fee??undefined,fit:fit||ALL,desc,tip},fee===null&&price>0?{feeTBC:1}:{},fl.includes("g")?{gem:1}:{},fl.includes("m")?{must:1}:{},fl.includes("s")?{steps:1}:{});
const _F=(id,name,area,lat,lng,hrs,diet,type,meals,price,dish,nv)=>({id,name,area,lat,lng,hours:hrs.split("|").map(h=>h.split("-")),diet,type,meals:meals.split(","),price,dish,nv:nv?nv.split(","):[]});
const _D=(name,veg,desc,more,at)=>({name,veg,desc,more,at,where:""});







/* merge */


/* ================= Phase 1.4: Surat and Vadodara ================= */
const GU_PHRASES=[
 {g:"Greetings",en:"Hello, how are you?",local:"કેમ છો?",tr:"Kem chho?"},
 {g:"Greetings",en:"I'm fine",local:"મજામાં",tr:"Majama"},
 {g:"Greetings",en:"Thank you",local:"આભાર",tr:"Aabhar"},
 {g:"Food",en:"Is this vegetarian?",local:"આ શાકાહારી છે?",tr:"Aa shakahari chhe?"},
 {g:"Food",en:"Less spicy, please",local:"ઓછું તીખું કરજો",tr:"Ochhu tikhu karjo"},
 {g:"Food",en:"Very tasty!",local:"બહુ સરસ!",tr:"Bahu saras!"},
 {g:"Getting around",en:"Where is ___?",local:"___ ક્યાં છે?",tr:"___ kya chhe?"},
 {g:"Shopping",en:"How much is this?",local:"આ કેટલાનું છે?",tr:"Aa ketla nu chhe?"},
 {g:"Shopping",en:"Please reduce the price a little",local:"થોડું ઓછું કરો",tr:"Thodu ochhu karo"}
];


const REGIONS={North:["jaipur","delhi","Amritsar","Varanasi","Udaipur","Jodhpur","Jaisalmer"],West:["ahmedabad","surat","vadodara","mumbai","Pune","Panjim"],Central:["Indore"],South:["bengaluru","chennai","Hyderabad"],East:["Kolkata"]};
const CAT_TONE={heritage:"peach",markets:"coral",nature:"sage",art:"lav",spiritual:"butter",experiences:"blue",nightlife:"lav"};
const CAT_ICON={heritage:"landmark",markets:"bag",nature:"leaf",art:"palette",spiritual:"diya",experiences:"ticket",nightlife:"moon"};

