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

const DATA={
 jaipur:{
  id:"jaipur",name:"Jaipur",state:"Rajasthan",tag:"Pink City forts, bazaars and dal baati",
  intro:"Jaipur's walled old city was laid out on a grid in 1727. Forts line the Aravalli ridge above it, and the bazaars below still trade in block prints, gems and juttis.",
  lang:"hi",langName:"Hindi, with Rajasthani greetings",
  places:[
   {id:"amber",name:"Amber Fort",cat:"heritage",area:"Amer",lat:26.9855,lng:75.8513,open:"08:00",close:"17:30",dur:150,best:"morning",price:2,must:1,fit:ALL,desc:"Hilltop palace-fort of the Kachwaha rulers. The Sheesh Mahal mirror hall is the highlight.",tip:"Arrive at opening to beat the heat and the tour buses."},
   {id:"jaigarh",name:"Jaigarh Fort",cat:"heritage",area:"Amer",lat:26.9851,lng:75.8456,open:"09:00",close:"16:30",dur:90,best:"any",price:2,fit:["solo","couple","friends","family"],desc:"Military fort above Amber, home to the Jaivana cannon and long rampart walks.",tip:"Pair it with Amber Fort; they sit on the same ridge."},
   {id:"panna",name:"Panna Meena ka Kund",cat:"heritage",area:"Amer",lat:26.9864,lng:75.8547,open:"07:00",close:"18:00",dur:30,best:"any",price:0,gem:1,fit:ALL,desc:"A 16th-century stepwell with criss-cross stairs, a short walk from Amber Fort.",tip:"Photos are welcome, but climbing the steps is not allowed."},
   {id:"jalmahal",name:"Jal Mahal viewpoint",cat:"nature",area:"Amer Road",lat:26.9535,lng:75.8462,open:"06:00",close:"22:00",dur:30,best:"any",price:0,fit:ALL,desc:"A palace that sits in Man Sagar Lake, seen from the lakeside promenade.",tip:"Stop on the way back from Amber for golden-hour light."},
   {id:"hawa",name:"Hawa Mahal",cat:"heritage",area:"Old city",lat:26.9239,lng:75.8267,open:"09:00",close:"16:30",dur:45,best:"morning",price:1,must:1,fit:ALL,desc:"Five-storey sandstone facade with 953 small windows, built so royal women could watch street life.",tip:"For the classic photo, go to a rooftop cafe across the road."},
   {id:"citypalace",name:"City Palace",cat:"heritage",area:"Old city",lat:26.9258,lng:75.8237,open:"09:30",close:"17:00",dur:120,best:"any",price:3,must:1,fit:ALL,desc:"Still home to the royal family. Museums of textiles and arms, and the four painted gates of Pritam Niwas Chowk.",tip:"The peacock gate courtyard is best before noon."},
   {id:"jantar",name:"Jantar Mantar",cat:"heritage",area:"Old city",lat:26.9248,lng:75.8246,open:"09:00",close:"16:30",dur:60,best:"any",price:1,must:1,fit:ALL,desc:"UNESCO-listed 18th-century observatory. Its giant sundial reads local time to about two seconds.",tip:"A guide makes the instruments make sense. Go on a sunny day."},
   {id:"albert",name:"Albert Hall Museum",cat:"art",area:"Ram Niwas Garden",lat:26.9116,lng:75.8195,open:"09:00",close:"17:00",dur:90,best:"any",price:1,fit:["solo","couple","family","business"],desc:"Indo-Saracenic museum in Ram Niwas Garden, with miniature paintings, carpets and an Egyptian mummy.",tip:"The building is lit up after dark, and Masala Chowk is right next door."},
   {id:"nahargarh",name:"Nahargarh Fort",cat:"nature",area:"Nahargarh ridge",lat:26.9373,lng:75.8155,open:"10:00",close:"17:30",dur:90,best:"sunset",price:1,fit:["solo","couple","friends"],desc:"Ridge-top fort with the widest view over the city.",tip:"Stay for sunset, and arrange your ride back down before dark."},
   {id:"galta",name:"Galtaji Temple",cat:"spiritual",area:"Galta",lat:26.9174,lng:75.8586,open:"06:00",close:"20:00",dur:75,best:"morning",price:0,fit:["solo","couple","friends","family"],desc:"Temple complex in a gorge with natural spring-fed tanks, known as the monkey temple.",tip:"Keep food out of sight. The monkeys will take it."},
   {id:"johari",name:"Johari Bazaar",cat:"markets",area:"Old city",lat:26.9206,lng:75.8272,open:"11:00",close:"21:00",dur:90,best:"any",price:1,must:1,fit:ALL,desc:"The old city's market for jewellery, bandhej tie-dye and block-printed fabric.",tip:"Bargain politely. Opening at about half the quoted price is normal."},
   {id:"bapu",name:"Bapu Bazaar",cat:"markets",area:"Old city",lat:26.9168,lng:75.8205,open:"11:00",close:"21:00",dur:75,best:"any",price:1,fit:ALL,desc:"Juttis, textiles and handicrafts at local prices.",tip:"Check the stitching on juttis before you pay."},
   {id:"patrika",name:"Patrika Gate",cat:"art",area:"Jawahar Circle",lat:26.8417,lng:75.8044,open:"08:00",close:"20:00",dur:30,best:"morning",price:0,gem:1,fit:ALL,desc:"A gateway where every wall and arch is painted with Rajasthani motifs.",tip:"Early morning means soft light and an empty frame."},
   {id:"jkk",name:"Jawahar Kala Kendra",cat:"art",area:"JLN Marg",lat:26.8977,lng:75.8091,open:"10:00",close:"22:00",dur:60,best:"any",price:0,gem:1,fit:["solo","couple","friends","business"],desc:"Arts centre designed by Charles Correa, with galleries, theatre and a busy cafe.",tip:"Check the noticeboard for evening performances."},
   {id:"chokhi",name:"Chokhi Dhani",cat:"experiences",area:"Tonk Road",lat:26.7678,lng:75.836,open:"17:00",close:"23:00",dur:180,best:"evening",price:3,dinner:1,fit:["family","friends","couple","business"],desc:"A recreated Rajasthani village with folk dance, puppetry, camel rides and a large thali dinner.",tip:"Dinner is part of the ticket, so the plan skips a separate dinner."},
   {id:"sisodia",name:"Sisodia Rani Garden",cat:"nature",area:"Agra Road",lat:26.9036,lng:75.8648,open:"08:00",close:"18:00",dur:45,best:"any",price:1,gem:1,fit:["couple","family","solo"],desc:"Terraced 18th-century garden with fountains and murals of Radha and Krishna.",tip:"Quiet on weekday mornings."},
   {id:"palladio",name:"Bar Palladio",cat:"nightlife",area:"Narain Niwas",lat:26.8885,lng:75.8104,open:"18:00",close:"23:30",dur:90,best:"evening",price:3,fit:["couple","friends","business"],desc:"An Italian bar in blue-painted rooms inside the gardens of Narain Niwas Palace.",tip:"Book a garden table on weekends."}
  ],
  food:[
   {id:"lmb",name:"LMB (Laxmi Mishthan Bhandar)",area:"Johari Bazaar",lat:26.9223,lng:75.8264,hours:[["08:00","23:00"]],diet:"veg",type:"Thali",meals:["lunch","dinner"],price:2,dish:"Rajasthani thali, ghewar"},
   {id:"rawat",name:"Rawat Mishthan Bhandar",area:"Station Road",lat:26.918,lng:75.794,hours:[["06:00","22:00"]],diet:"veg",type:"Snacks & sweets",meals:["lunch"],price:1,dish:"Pyaaz kachori, mawa kachori"},
   {id:"masala",name:"Masala Chowk",area:"Ram Niwas Garden",lat:26.9126,lng:75.82,hours:[["12:00","23:00"]],diet:"veg",type:"Street food",meals:["lunch","dinner"],price:1,dish:"Many of the city's well-known stalls in one open-air court"},
   {id:"tapri",name:"Tapri Central",area:"C-Scheme",lat:26.907,lng:75.805,hours:[["08:00","23:00"]],diet:"veg",type:"Cafe",meals:["lunch","dinner"],price:2,dish:"Chai, maggi and snacks with a view of Central Park"},
   {id:"handi",name:"Handi",area:"MI Road",lat:26.9165,lng:75.81,hours:[["12:00","23:00"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Laal maas and tandoori"},
   {id:"spice",name:"Spice Court",area:"Civil Lines",lat:26.9045,lng:75.793,hours:[["11:00","23:00"]],diet:"both",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Jungli maas, dal baati churma"}
  ],
  dishes:[
   {name:"Dal baati churma",veg:1,desc:"Baked wheat balls dunked in ghee, with lentils and sweet crumbled churma.",where:"LMB, Chokhi Dhani"},
   {name:"Pyaaz kachori",veg:1,desc:"Flaky fried pastry filled with spiced onion. A breakfast staple.",where:"Rawat Mishthan Bhandar"},
   {name:"Gatte ki sabzi",veg:1,desc:"Gram-flour dumplings in a tangy yoghurt curry.",where:"Most Rajasthani thalis"},
   {name:"Mirchi bada",veg:1,desc:"Large green chilli stuffed with potato and fried in batter.",where:"Street stalls in the old city"},
   {name:"Ghewar",veg:1,desc:"Honeycomb-like disc of fried batter soaked in syrup, best around Teej in the monsoon.",where:"LMB"},
   {name:"Lassi in a kulhad",veg:1,desc:"Thick sweet lassi served in a clay cup.",where:"Lassiwala, MI Road"},
   {name:"Laal maas",veg:0,desc:"Fiery mutton curry coloured with Mathania red chillies.",where:"Handi, Spice Court"}
  ],
  phrases:[
   {g:"Greetings",en:"Hello (respectful Rajasthani greeting)",local:"खम्मा घणी",tr:"Khamma ghani"},
   {g:"Greetings",en:"Thank you",local:"धन्यवाद / शुक्रिया",tr:"Dhanyavaad / Shukriya"},
   {g:"Food",en:"Is this vegetarian?",local:"क्या यह शाकाहारी है?",tr:"Kya yeh shakahari hai?"},
   {g:"Food",en:"Please make it less spicy",local:"कम तीखा बनाना",tr:"Kam teekha banana"},
   {g:"Food",en:"No onion or garlic, please",local:"प्याज़-लहसुन मत डालना",tr:"Pyaaz-lahsun mat daalna"},
   {g:"Getting around",en:"Where is ___?",local:"___ कहाँ है?",tr:"___ kahan hai?"},
   {g:"Getting around",en:"Please go by the meter",local:"मीटर से चलिए",tr:"Meter se chaliye"},
   {g:"Shopping",en:"How much is this?",local:"यह कितने का है?",tr:"Yeh kitne ka hai?"},
   {g:"Shopping",en:"Please lower the price a little",local:"थोड़ा कम कीजिए",tr:"Thoda kam kijiye"}
  ],
  tips:[
   "October to March is the comfortable season. Summer afternoons regularly pass 40°C, so plan forts for early morning.",
   "A composite ticket covers several monuments, including Amber Fort, Hawa Mahal, Jantar Mantar and Albert Hall, for two days.",
   "Remove shoes before entering temples, and cover shoulders and knees.",
   "Bargaining is expected in bazaars but not in fixed-price government emporiums.",
   "Agree the auto fare before you sit, or use an app cab."
  ]
 },
 ahmedabad:{
  id:"ahmedabad",name:"Ahmedabad",state:"Gujarat",tag:"Pols, stepwells and food after dark",
  intro:"India's first UNESCO World Heritage City. Carved wooden pol houses, 15th-century mosques, Gandhi's ashram on the Sabarmati, and food markets that run past midnight.",
  lang:"gu",langName:"Gujarati",
  places:[
   {id:"walk",name:"Old City Heritage Walk",cat:"heritage",area:"Old city",lat:23.0267,lng:72.5953,open:"08:00",close:"10:30",dur:150,best:"morning",fixed:1,price:1,must:1,fit:["solo","couple","friends","family","business"],desc:"Municipal walk through pols, carved havelis, temples and hidden courtyards, ending near Jama Masjid.",tip:"Starts around 8 am from the Swaminarayan Temple in Kalupur. Book a day ahead."},
   {id:"ashram",name:"Sabarmati Ashram",cat:"heritage",area:"Sabarmati",lat:23.0607,lng:72.5808,open:"08:30",close:"18:30",dur:90,best:"any",price:0,must:1,fit:ALL,desc:"Gandhi's home from 1917 to 1930, and the starting point of the Dandi March.",tip:"The museum galleries take longer than you'd think. Allow time."},
   {id:"adalaj",name:"Adalaj Stepwell",cat:"heritage",area:"Adalaj",lat:23.1667,lng:72.58,open:"06:00",close:"18:00",dur:60,best:"morning",price:0,must:1,fit:ALL,desc:"Five-storey stepwell from 1499, carved with Hindu, Jain and Islamic motifs.",tip:"Morning light falls deep into the well."},
   {id:"sidi",name:"Sidi Saiyyed Mosque",cat:"heritage",area:"Old city",lat:23.0272,lng:72.5806,open:"07:00",close:"18:00",dur:20,best:"any",price:0,must:1,fit:ALL,desc:"Its carved stone jaali of an intertwined tree is the city's emblem.",tip:"Dress modestly. The jaali reads best from outside."},
   {id:"bhadra",name:"Bhadra Fort & Teen Darwaza",cat:"heritage",area:"Old city",lat:23.0236,lng:72.5807,open:"09:00",close:"17:00",dur:45,best:"any",price:0,fit:ALL,desc:"Citadel from the city's founding in 1411, with the triple gateway just east of it.",tip:"The lanes around Teen Darwaza are a busy street market."},
   {id:"dadaharir",name:"Dada Harir Stepwell",cat:"heritage",area:"Asarwa",lat:23.0425,lng:72.6025,open:"08:00",close:"18:00",dur:40,best:"any",price:0,gem:1,fit:["solo","couple","friends"],desc:"A quieter stepwell from the same era as Adalaj, with far fewer visitors.",tip:"Go late morning, when light reaches the lower levels."},
   {id:"hutheesing",name:"Hutheesing Jain Temple",cat:"spiritual",area:"Delhi Darwaza",lat:23.0402,lng:72.5888,open:"09:00",close:"19:00",dur:45,best:"any",price:0,fit:ALL,desc:"White-marble Jain temple from 1848 with 52 shrines around the main hall.",tip:"Leather items, including belts, stay outside."},
   {id:"riverfront",name:"Riverfront & Atal Bridge",cat:"nature",area:"Riverfront",lat:23.0267,lng:72.575,open:"09:00",close:"21:00",dur:75,best:"sunset",price:1,fit:ALL,desc:"A promenade along the Sabarmati and a foot bridge shaped like a kite.",tip:"Evenings are cooler, and the bridge lights up after dark."},
   {id:"kankaria",name:"Kankaria Lakefront",cat:"experiences",area:"Maninagar",lat:22.9973,lng:72.6015,open:"09:00",close:"22:00",dur:120,best:"evening",price:1,fit:["family","friends","couple"],desc:"Lake promenade with a toy train, zoo and food stalls. Liveliest after sunset.",tip:"Weekend evenings get crowded; weekdays are calmer."},
   {id:"science",name:"Gujarat Science City",cat:"experiences",area:"Sola",lat:23.079,lng:72.495,open:"10:00",close:"20:00",dur:180,best:"any",price:2,fit:["family","friends"],desc:"Large science park with an aquatics gallery and a robotics gallery.",tip:"Buy gallery tickets online to skip the queue."},
   {id:"lawgarden",name:"Law Garden Night Market",cat:"markets",area:"Navrangpura",lat:23.0261,lng:72.559,open:"18:00",close:"23:00",dur:60,best:"evening",price:1,must:1,fit:ALL,desc:"Stalls of mirror-work chaniya cholis, embroidery and oxidised jewellery.",tip:"Prices open high. Bargain with a smile."},
   {id:"kite",name:"Kite Museum, Sanskar Kendra",cat:"art",area:"Paldi",lat:23.0157,lng:72.5715,open:"10:00",close:"18:00",dur:45,best:"any",price:0,gem:1,fit:["family","solo","couple"],desc:"A collection of kites in a building designed by Le Corbusier, in a city that lives for Uttarayan.",tip:"Look at the building itself, not just the kites."},
   {id:"akshardham",name:"Akshardham, Gandhinagar",cat:"spiritual",area:"Gandhinagar",lat:23.229,lng:72.673,open:"10:00",close:"19:30",dur:120,best:"any",price:0,fit:["family","couple"],desc:"Sandstone temple complex set in large gardens, about 30 km from the city.",tip:"Closed on Mondays. Phones and bags go in the cloakroom."}
  ],
  food:[
   {id:"agashiye",name:"Agashiye, House of MG",area:"Lal Darwaja",lat:23.0249,lng:72.5826,hours:[["12:00","15:30"],["19:00","23:00"]],diet:"veg",jain:1,type:"Thali",meals:["lunch","dinner"],price:3,dish:"Rooftop Gujarati thali"},
   {id:"chandravilas",name:"Chandravilas",area:"Gandhi Road",lat:23.0265,lng:72.59,hours:[["07:00","22:00"]],diet:"veg",type:"Snacks & sweets",meals:["lunch"],price:1,dish:"Fafda-jalebi, served here for over a century"},
   {id:"manek",name:"Manek Chowk night market",area:"Old city",lat:23.024,lng:72.588,hours:[["20:00","25:00"]],diet:"veg",type:"Street food",meals:["dinner"],price:1,dish:"Pav bhaji, chocolate sandwich, ice gola"},
   {id:"gopi",name:"Gopi Dining Hall",area:"Ellisbridge",lat:23.0222,lng:72.5714,hours:[["11:00","15:00"],["19:00","22:30"]],diet:"veg",jain:1,type:"Thali",meals:["lunch","dinner"],price:2,dish:"Unlimited Gujarati thali"},
   {id:"swati",name:"Swati Snacks",area:"Law Garden",lat:23.031,lng:72.556,hours:[["12:00","23:00"]],diet:"veg",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Panki, handvo, dahi batata puri"},
   {id:"bhatiyar",name:"Bhatiyar Gali",area:"Bhadra",lat:23.0228,lng:72.5832,hours:[["18:00","25:00"]],diet:"nonveg",type:"Street food",meals:["dinner"],price:1,dish:"Kebabs, nihari and bun maska"}
  ],
  dishes:[
   {name:"Fafda-jalebi",veg:1,desc:"Crisp gram-flour strips with hot jalebi. The Sunday breakfast ritual.",where:"Chandravilas"},
   {name:"Gujarati thali",veg:1,desc:"Dal, kadhi, shaak, rotli, rice and farsan, refilled until you stop them.",where:"Agashiye, Gopi Dining Hall"},
   {name:"Undhiyu",veg:1,desc:"Slow-cooked winter vegetables with fenugreek dumplings, eaten around Uttarayan.",where:"Thali places from November to February"},
   {name:"Khaman",veg:1,desc:"Soft, spongy gram-flour cake tempered with mustard seeds and chillies.",where:"Any farsan shop"},
   {name:"Handvo",veg:1,desc:"Savoury lentil-rice cake with a crisp crust.",where:"Swati Snacks"},
   {name:"Manek Chowk chocolate sandwich",veg:1,desc:"Grilled sandwich layered with grated chocolate. Late-night only.",where:"Manek Chowk"},
   {name:"Kebabs at Bhatiyar Gali",veg:0,desc:"Mutton and chicken kebabs grilled in the lane behind Bhadra.",where:"Bhatiyar Gali"}
  ],
  phrases:[
   {g:"Greetings",en:"Hello, how are you?",local:"કેમ છો?",tr:"Kem chho?"},
   {g:"Greetings",en:"I'm fine",local:"મજામાં",tr:"Majama"},
   {g:"Greetings",en:"Thank you",local:"આભાર",tr:"Aabhar"},
   {g:"Food",en:"Less spicy, please",local:"ઓછું તીખું",tr:"Ochhu tikhu"},
   {g:"Food",en:"Is this Jain?",local:"આ જૈન છે?",tr:"Aa Jain chhe?"},
   {g:"Food",en:"Enough, thank you",local:"બસ",tr:"Bas"},
   {g:"Getting around",en:"Where is ___?",local:"___ ક્યાં છે?",tr:"___ kya chhe?"},
   {g:"Getting around",en:"Please go by the meter",local:"મીટર પ્રમાણે ચલાવો",tr:"Meter pramane chalavo"},
   {g:"Shopping",en:"How much is this?",local:"આ કેટલાનું છે?",tr:"Aa ketla nu chhe?"}
  ],
  tips:[
   "Gujarat is a dry state. Alcohol is not sold without a permit, so evenings centre on food and markets.",
   "Many restaurants are pure vegetarian, and most can make Jain food (no onion, garlic or root vegetables).",
   "Pols are residential neighbourhoods. Keep your voice down and ask before photographing people.",
   "Uttarayan on 14 January fills every rooftop with kites. Book early if you're visiting then.",
   "April to June is extremely hot. Keep sightseeing to mornings and evenings."
  ]
 }
};
const SOON=["Kolkata","Udaipur","Varanasi","Amritsar","Kochi","Mumbai","Delhi","Bengaluru","Surat"];


/* ================= Phase 1.2 cities ================= */
Object.assign(DATA,{
 mumbai:{
  id:"mumbai",name:"Mumbai",state:"Maharashtra",tag:"Sea air, Gothic arches and vada pav",
  intro:"Seven islands stitched into one city. Victorian Gothic stations, Art Deco seafronts, ancient cave temples across the harbour, and street food on every corner.",
  lang:"mr",langName:"Marathi, with Hindi spoken everywhere",
  places:[
   {id:"gateway",name:"Gateway of India",cat:"heritage",area:"Colaba",lat:18.922,lng:72.8347,open:"06:00",close:"23:00",dur:30,best:"morning",price:0,must:1,fit:ALL,desc:"Basalt arch on the harbour, finished in 1924 to mark the visit of King George V.",tip:"Come early before the crowds. Ferries to Elephanta leave from the jetty here."},
   {id:"elephanta",name:"Elephanta Caves",cat:"heritage",area:"Elephanta Island",lat:18.9633,lng:72.9315,open:"09:00",close:"17:30",dur:240,best:"morning",price:1,fee:300,steps:1,must:1,fit:["solo","couple","friends","family"],desc:"Rock-cut cave temples to Shiva from the 5th–6th century, an hour's ferry ride across the harbour.",tip:"Closed on Mondays. The fee covers entry and the return ferry from the Gateway."},
   {id:"csmt",name:"Chhatrapati Shivaji Maharaj Terminus",cat:"heritage",area:"Fort",lat:18.9398,lng:72.8355,open:"07:00",close:"22:00",dur:30,best:"evening",price:0,must:1,fit:ALL,desc:"Victorian Gothic railway station completed in 1888 and still one of India's busiest.",tip:"It's lit up after dark. Photograph it from across the road near the BMC building."},
   {id:"kalaghoda",name:"Kala Ghoda Art District",cat:"art",area:"Fort",lat:18.9286,lng:72.832,open:"10:00",close:"20:00",dur:90,best:"any",price:0,gem:1,fit:["solo","couple","friends","business"],desc:"Galleries, cafes and colonial facades, with the Jehangir Art Gallery at its heart.",tip:"In February the Kala Ghoda Arts Festival fills these streets."},
   {id:"csmvs",name:"CSMVS Museum",cat:"art",area:"Fort",lat:18.9269,lng:72.8326,open:"10:15",close:"18:00",dur:120,best:"any",price:2,fee:150,fit:ALL,desc:"The old Prince of Wales Museum, with Indian sculpture, miniatures and a domed Indo-Saracenic building.",tip:"The audio guide is worth it for the miniature painting galleries."},
   {id:"marine",name:"Marine Drive",cat:"nature",area:"Marine Lines",lat:18.9432,lng:72.8231,open:"06:00",close:"23:30",dur:60,best:"sunset",price:0,must:1,fit:ALL,desc:"A 3.6 km seafront curve lined with Art Deco buildings, nicknamed the Queen's Necklace for its lights.",tip:"Walk it at sunset and stay till the streetlights come on."},
   {id:"haji",name:"Haji Ali Dargah",cat:"spiritual",area:"Tardeo",lat:18.9827,lng:72.8089,open:"05:30",close:"22:00",dur:60,best:"any",price:0,fit:ALL,desc:"A 15th-century shrine on an islet, reached by a causeway that floods at high tide.",tip:"Check tide times before you go. Cover your head inside."},
   {id:"siddhivinayak",name:"Siddhivinayak Temple",cat:"spiritual",area:"Prabhadevi",lat:19.0169,lng:72.8303,open:"05:30",close:"22:00",dur:60,best:"morning",price:0,fit:ALL,desc:"Mumbai's best-loved Ganesh temple, busiest on Tuesdays.",tip:"Avoid Tuesdays unless you enjoy long queues."},
   {id:"bandra",name:"Bandra Fort & Bandstand",cat:"nature",area:"Bandra West",lat:19.042,lng:72.8197,open:"06:00",close:"21:00",dur:60,best:"sunset",price:0,gem:1,fit:["couple","friends","solo"],desc:"A 17th-century Portuguese fort ruin and a seaside promenade with views of the Sea Link.",tip:"Pair it with the street art and cafes of Chapel Road nearby."},
   {id:"colaba",name:"Colaba Causeway",cat:"markets",area:"Colaba",lat:18.9195,lng:72.8318,open:"10:30",close:"21:00",dur:75,best:"any",price:1,must:1,fit:ALL,desc:"Street stalls of jewellery, clothes and curios under colonial arcades.",tip:"Bargain hard. Leopold Cafe is a few steps away for a break."},
   {id:"crawford",name:"Crawford Market",cat:"markets",area:"Fort",lat:18.9474,lng:72.8343,open:"11:00",close:"20:00",dur:75,best:"any",price:0,fit:["solo","friends","couple"],desc:"A Norman-Gothic market hall from 1869, with friezes designed by Rudyard Kipling's father.",tip:"Come in the mango season, April to June, for the Alphonso stalls."},
   {id:"banganga",name:"Banganga Tank",cat:"heritage",area:"Walkeshwar",lat:18.9466,lng:72.793,open:"06:00",close:"21:00",dur:45,best:"morning",price:0,gem:1,fit:["solo","couple"],desc:"An old temple tank ringed by shrines and steps, a quiet pocket in the city.",tip:"Mornings are calm, with locals feeding the ducks and fish."},
   {id:"dhobi",name:"Mahalaxmi Dhobi Ghat",cat:"experiences",area:"Mahalaxmi",lat:18.9827,lng:72.8248,open:"06:00",close:"18:00",dur:30,best:"morning",price:0,gem:1,fit:["solo","friends"],desc:"The world's biggest open-air laundry, seen from the bridge above.",tip:"View it from the Mahalaxmi station bridge. Ask before photographing people up close."},
   {id:"sgnp",name:"Kanheri Caves, National Park",cat:"nature",area:"Borivali",lat:19.2147,lng:72.9106,open:"07:30",close:"18:30",dur:210,best:"morning",price:1,fee:100,steps:1,gem:1,fit:["solo","friends","couple"],desc:"Forest inside the city limits, with over 100 Buddhist caves cut into the hills.",tip:"Start early, carry water, and take the park bus to the caves."},
   {id:"kamala",name:"Kamala Mills",cat:"nightlife",area:"Lower Parel",lat:19.004,lng:72.827,open:"19:00",close:"23:30",dur:120,best:"evening",price:3,fit:["couple","friends","business"],desc:"Old textile mills turned into a cluster of bars, breweries and restaurants.",tip:"Weekends are packed, so book a table."}
  ],
  food:[
   {id:"kyani",name:"Kyani & Co.",area:"Marine Lines",lat:18.9447,lng:72.8296,hours:[["07:00","21:00"]],diet:"both",type:"Cafe",meals:["breakfast","snacks","lunch"],price:1,dish:"Bun maska, Irani chai and akuri, since 1904",nv:[]},
   {id:"ashok",name:"Ashok Vada Pav",area:"Dadar",lat:19.0256,lng:72.8364,hours:[["11:00","21:00"]],diet:"veg",type:"Street food",meals:["lunch","snacks"],price:1,dish:"The vada pav many Mumbaikars swear by"},
   {id:"chowpatty",name:"Girgaon Chowpatty stalls",area:"Girgaon",lat:18.9548,lng:72.8139,hours:[["16:00","23:30"]],diet:"veg",type:"Street food",meals:["snacks","dinner"],price:1,dish:"Bhel puri, pav bhaji and kulfi on the beach"},
   {id:"thaker",name:"Shree Thaker Bhojanalay",area:"Kalbadevi",lat:18.9497,lng:72.829,hours:[["11:00","15:30"],["19:00","22:30"]],diet:"veg",jain:1,type:"Thali",meals:["lunch","dinner"],price:2,dish:"Unlimited Gujarati thali"},
   {id:"britannia",name:"Britannia & Co.",area:"Ballard Estate",lat:18.9339,lng:72.8392,hours:[["11:30","16:00"]],diet:"both",type:"Restaurant",meals:["lunch"],price:2,dish:"Parsi berry pulao and sali boti",nv:["chicken","mutton"]},
   {id:"trishna",name:"Trishna",area:"Kala Ghoda",lat:18.9298,lng:72.8326,hours:[["12:00","15:30"],["18:30","23:30"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:3,dish:"Butter garlic crab and Koliwada prawns",nv:["seafood"]},
   {id:"leopold",name:"Leopold Cafe",area:"Colaba",lat:18.9228,lng:72.8317,hours:[["07:30","23:30"]],diet:"both",type:"Cafe",meals:["breakfast","lunch","dinner","snacks"],price:2,dish:"Cold beer and fish and chips since 1871",nv:["seafood","chicken"]},
   {id:"cafemadras",name:"Café Madras",area:"Matunga",lat:19.0275,lng:72.8553,hours:[["07:00","22:30"]],diet:"veg",type:"Cafe",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Rava dosa and filter coffee since 1940"},
   {id:"aaswad",name:"Aaswad",area:"Dadar",lat:19.0189,lng:72.8423,hours:[["07:00","23:00"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Award-winning misal pav and Maharashtrian snacks"}
  ],
  dishes:[
   {name:"Vada pav",veg:1,desc:"Spiced potato fritter in a soft bun with dry garlic chutney. Mumbai's everyday lunch.",where:"Ashok Vada Pav"},
   {name:"Pav bhaji",veg:1,desc:"Buttery mashed vegetable curry with toasted buns, born in the cotton mill districts.",where:"Girgaon Chowpatty stalls"},
   {name:"Bhel puri",veg:1,desc:"Puffed rice, sev, onion and tangy chutneys tossed to order.",where:"Girgaon Chowpatty stalls"},
   {name:"Misal pav",veg:1,desc:"Fiery sprouted-bean curry topped with farsan, eaten with pav.",where:"Aaswad, Dadar"},
   {name:"Bun maska and chai",veg:1,desc:"Buttered bun dunked in sweet Irani chai at an old Parsi cafe.",where:"Kyani & Co."},
   {name:"Bombil fry",veg:0,desc:"Bombay duck, a soft local fish, coated in semolina and fried crisp.",where:"Trishna and Malvani restaurants"},
   {name:"Berry pulao",veg:0,desc:"Parsi rice with chicken or mutton and tart Iranian barberries.",where:"Britannia & Co."}
  ],
  phrases:[
   {g:"Greetings",en:"Hello",local:"नमस्कार",tr:"Namaskar"},
   {g:"Greetings",en:"Thank you",local:"धन्यवाद",tr:"Dhanyavaad"},
   {g:"Greetings",en:"How are you?",local:"कसे आहात?",tr:"Kase aahat?"},
   {g:"Food",en:"Is this vegetarian?",local:"हे शाकाहारी आहे का?",tr:"He shakahari aahe ka?"},
   {g:"Food",en:"Less spicy, please",local:"कमी तिखट करा",tr:"Kami tikhat kara"},
   {g:"Getting around",en:"Where is ___?",local:"___ कुठे आहे?",tr:"___ kuthe aahe?"},
   {g:"Getting around",en:"Please go by the meter",local:"मीटरप्रमाणे चला",tr:"Meter-pramane chala"},
   {g:"Shopping",en:"How much is this?",local:"हे कितीला आहे?",tr:"He kitila aahe?"},
   {g:"Shopping",en:"Please lower the price a little",local:"थोडं कमी करा",tr:"Thoda kami kara"}
  ],
  tips:[
   "Local trains are the fastest way around, but avoid them between 8–11 am and 5–8 pm. Women's coaches are marked.",
   "June to September is monsoon. Streets can flood, so keep plans flexible.",
   "Black-and-yellow taxis and autos run on meters. Autos aren't allowed in south Mumbai.",
   "Elephanta Caves are closed on Mondays.",
   "The sea along the city beaches isn't safe for swimming."
  ]
 },
 delhi:{
  id:"delhi",name:"Delhi",state:"Delhi",tag:"Mughal tombs, old bazaars and parathas",
  intro:"A capital rebuilt again and again. Mughal forts and tombs, the lanes of Old Delhi, Lutyens' wide avenues and some of India's best street food.",
  lang:"hi",langName:"Hindi",
  places:[
   {id:"redfort",name:"Red Fort",cat:"heritage",area:"Old Delhi",lat:28.6562,lng:77.241,open:"09:30",close:"16:30",dur:120,best:"morning",price:1,fee:50,must:1,fit:ALL,desc:"Shah Jahan's red sandstone citadel, finished in 1648, where India's flag is raised every Independence Day.",tip:"Closed on Mondays. Buy tickets online to skip the counter queue."},
   {id:"jamamasjid",name:"Jama Masjid",cat:"spiritual",area:"Old Delhi",lat:28.6507,lng:77.2334,open:"07:00",close:"18:30",dur:45,best:"morning",price:0,must:1,fit:ALL,desc:"One of India's largest mosques, with a courtyard that holds 25,000 people.",tip:"Dress modestly. Visitors are kept out during prayer times."},
   {id:"chandnichowk",name:"Chandni Chowk",cat:"markets",area:"Old Delhi",lat:28.6506,lng:77.2303,open:"10:00",close:"20:00",dur:120,best:"any",price:1,must:1,fit:ALL,desc:"Old Delhi's main bazaar, with lanes of spices, silver, wedding cards and snacks.",tip:"Take a cycle rickshaw through the lanes. Many shops close on Sundays."},
   {id:"humayun",name:"Humayun's Tomb",cat:"heritage",area:"Nizamuddin",lat:28.5933,lng:77.2507,open:"06:00",close:"18:00",dur:90,best:"morning",price:1,fee:40,must:1,fit:ALL,desc:"The 1570 garden tomb that inspired the Taj Mahal.",tip:"Late afternoon light on the red sandstone is the best."},
   {id:"qutub",name:"Qutub Minar",cat:"heritage",area:"Mehrauli",lat:28.5245,lng:77.1855,open:"07:00",close:"17:00",dur:90,best:"morning",price:1,fee:40,must:1,fit:ALL,desc:"A 73 m victory tower begun around 1199, with a 1,600-year-old iron pillar beside it.",tip:"Combine it with the ruins of Mehrauli Archaeological Park next door."},
   {id:"indiagate",name:"India Gate",cat:"heritage",area:"Kartavya Path",lat:28.6129,lng:77.2295,open:"06:00",close:"23:00",dur:45,best:"evening",price:0,must:1,fit:ALL,desc:"War memorial arch at the end of Kartavya Path, crowded with families every evening.",tip:"Come after dark when it's lit up, and grab an ice cream from the carts."},
   {id:"lotus",name:"Lotus Temple",cat:"spiritual",area:"Kalkaji",lat:28.5535,lng:77.2588,open:"09:00",close:"17:30",dur:60,best:"any",price:0,fit:ALL,desc:"A Bahá'í house of worship shaped like a white marble lotus, open to people of every faith.",tip:"Closed on Mondays. Silence is kept inside."},
   {id:"akshardham",name:"Akshardham",cat:"spiritual",area:"Yamuna bank",lat:28.6127,lng:77.2773,open:"10:00",close:"18:30",dur:150,best:"any",price:0,fit:["family","couple"],desc:"A vast carved temple complex with gardens, boat ride and an evening water show.",tip:"Closed on Mondays. Phones and bags go in the cloakroom."},
   {id:"lodhi",name:"Lodhi Garden",cat:"nature",area:"Lodhi Road",lat:28.5931,lng:77.2197,open:"06:00",close:"19:30",dur:60,best:"morning",price:0,fit:ALL,desc:"Leafy park scattered with 15th-century tombs, loved by morning walkers.",tip:"The Lodhi Colony street art district is a short walk away."},
   {id:"agrasen",name:"Agrasen ki Baoli",cat:"heritage",area:"Connaught Place",lat:28.6264,lng:77.225,open:"07:00",close:"18:00",dur:30,best:"any",price:0,gem:1,steps:1,fit:["solo","couple","friends"],desc:"A 14th-century stepwell hidden between office blocks near Connaught Place.",tip:"Mornings are quiet. The steps are steep, so take care."},
   {id:"nizamuddin",name:"Nizamuddin Dargah",cat:"spiritual",area:"Nizamuddin West",lat:28.5913,lng:77.2419,open:"05:00",close:"22:30",dur:60,best:"evening",price:0,gem:1,fit:["solo","couple","friends"],desc:"Sufi shrine where qawwali singers perform in the courtyard, especially on Thursday evenings.",tip:"Go on a Thursday after sunset for the qawwali. Cover your head."},
   {id:"mehrauli",name:"Mehrauli Archaeological Park",cat:"heritage",area:"Mehrauli",lat:28.5197,lng:77.1866,open:"06:00",close:"18:00",dur:90,best:"morning",price:0,gem:1,fit:["solo","couple"],desc:"Over a hundred monuments, tombs and stepwells scattered through woodland.",tip:"Wear good shoes; paths are rough. Pair with Qutub Minar."},
   {id:"dillihaat",name:"Dilli Haat",cat:"markets",area:"INA",lat:28.573,lng:77.2077,open:"10:30",close:"22:00",dur:90,best:"evening",price:1,fee:30,fit:ALL,desc:"Open-air craft market with stalls from every state, plus regional food counters.",tip:"Prices are fixed at many stalls. The food court is great for a Northeast Indian meal."},
   {id:"museum",name:"National Museum",cat:"art",area:"Janpath",lat:28.6118,lng:77.2195,open:"10:00",close:"18:00",dur:120,best:"any",price:1,fee:20,fit:["solo","family","couple","business"],desc:"Five thousand years of Indian art, from Harappan seals to Mughal miniatures.",tip:"Closed on Mondays. Start with the Harappan gallery."},
   {id:"hauzkhas",name:"Hauz Khas Village",cat:"nightlife",area:"Hauz Khas",lat:28.5535,lng:77.194,open:"11:00",close:"23:30",dur:120,best:"evening",price:2,fit:["couple","friends","business"],desc:"Medieval ruins and a lake, surrounded by cafes, boutiques and bars.",tip:"See the ruins and lake at sunset, then stay for dinner."},
   {id:"cp",name:"Connaught Place",cat:"markets",area:"Central Delhi",lat:28.6315,lng:77.2167,open:"11:00",close:"22:00",dur:90,best:"any",price:2,fit:ALL,desc:"Georgian-style colonnades in two rings, packed with shops, cafes and restaurants.",tip:"Janpath market on the south side is good for bargains."}
  ],
  food:[
   {id:"paranthe",name:"Paranthe Wali Gali",area:"Chandni Chowk",lat:28.656,lng:77.2302,hours:[["09:00","22:00"]],diet:"veg",type:"Street food",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Deep-fried parathas stuffed with everything from potato to rabdi"},
   {id:"jalebiwala",name:"Old Famous Jalebi Wala",area:"Dariba Kalan",lat:28.6564,lng:77.2316,hours:[["09:00","22:00"]],diet:"veg",type:"Snacks & sweets",meals:["breakfast","snacks"],price:1,dish:"Fat desi-ghee jalebis since 1884"},
   {id:"karims",name:"Karim's",area:"Jama Masjid",lat:28.6496,lng:77.2337,hours:[["09:00","23:30"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Mutton korma and nihari since 1913",nv:["mutton","chicken"]},
   {id:"saravana",name:"Saravana Bhavan",area:"Connaught Place",lat:28.6326,lng:77.2196,hours:[["08:00","22:30"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner"],price:2,dish:"Dosas, thalis and filter coffee"},
   {id:"andhra",name:"Andhra Bhavan Canteen",area:"Ashoka Road",lat:28.6181,lng:77.2266,hours:[["12:00","15:30"],["19:30","22:00"]],diet:"both",type:"Thali",meals:["lunch","dinner"],price:1,dish:"Bottomless Andhra thali, with chicken fry on the side",nv:["chicken"]},
   {id:"bukhara",name:"Bukhara",area:"Chanakyapuri",lat:28.597,lng:77.173,hours:[["12:30","14:45"],["19:00","23:45"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:3,dish:"Dal Bukhara and tandoori raan",nv:["mutton","chicken"]},
   {id:"haldirams",name:"Haldiram's",area:"Connaught Place",lat:28.6327,lng:77.2195,hours:[["08:00","23:00"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Chole bhature, chaat and North Indian thalis"},
   {id:"nathus",name:"Nathu's Sweets",area:"Bengali Market",lat:28.6297,lng:77.2335,hours:[["08:00","23:00"]],diet:"veg",type:"Snacks & sweets",meals:["snacks","dinner"],price:1,dish:"Aloo chaat, golgappe and Delhi sweets"}
  ],
  dishes:[
   {name:"Chole bhature",veg:1,desc:"Fluffy fried bread with spicy chickpea curry. The classic Delhi breakfast.",where:"Sita Ram Diwan Chand, Paharganj"},
   {name:"Paratha",veg:1,desc:"Stuffed flatbreads fried in ghee, with potato, paneer or even banana.",where:"Paranthe Wali Gali"},
   {name:"Aloo chaat",veg:1,desc:"Crisp fried potato tossed with chutneys, lime and chaat masala.",where:"Bengali Market stalls"},
   {name:"Daulat ki chaat",veg:1,desc:"Airy whipped milk foam with saffron, sold only on winter mornings.",where:"Street vendors in Chandni Chowk"},
   {name:"Jalebi",veg:1,desc:"Spirals of fried batter soaked in syrup, eaten hot.",where:"Old Famous Jalebi Wala"},
   {name:"Butter chicken",veg:0,desc:"Tandoori chicken in a buttery tomato gravy, created in Delhi.",where:"Moti Mahal, Daryaganj"},
   {name:"Nihari",veg:0,desc:"Slow-cooked mutton stew, eaten for breakfast in Old Delhi.",where:"Karim's"}
  ],
  phrases:[
   {g:"Greetings",en:"Hello",local:"नमस्ते",tr:"Namaste"},
   {g:"Greetings",en:"Thank you",local:"शुक्रिया",tr:"Shukriya"},
   {g:"Food",en:"Is this vegetarian?",local:"क्या यह शाकाहारी है?",tr:"Kya yeh shakahari hai?"},
   {g:"Food",en:"Please make it less spicy",local:"कम तीखा बनाना",tr:"Kam teekha banana"},
   {g:"Getting around",en:"Where is the metro station?",local:"मेट्रो स्टेशन कहाँ है?",tr:"Metro station kahan hai?"},
   {g:"Getting around",en:"Please go by the meter",local:"मीटर से चलिए",tr:"Meter se chaliye"},
   {g:"Getting around",en:"Stop here, please",local:"यहीं रोक दीजिए",tr:"Yahin rok dijiye"},
   {g:"Shopping",en:"How much is this?",local:"यह कितने का है?",tr:"Yeh kitne ka hai?"},
   {g:"Shopping",en:"Please lower the price a little",local:"थोड़ा कम कीजिए",tr:"Thoda kam kijiye"}
  ],
  tips:[
   "The Metro is the easiest way around, with women-only coaches at the front of every train.",
   "November to January brings fog and smog. Check the air quality before planning long outdoor days.",
   "Many monuments and museums close on Mondays, including the Red Fort.",
   "Old Delhi's lanes are best on foot or by cycle rickshaw.",
   "Dress modestly at Jama Masjid and Nizamuddin, and cover your head."
  ]
 },
 bengaluru:{
  id:"bengaluru",name:"Bengaluru",state:"Karnataka",tag:"Gardens, palaces and filter coffee",
  intro:"A mild, green city on the Deccan plateau. Old gardens and a Tudor-style palace, legendary breakfast joints and a buzzing craft-beer scene.",
  lang:"kn",langName:"Kannada",
  places:[
   {id:"lalbagh",name:"Lalbagh Botanical Garden",cat:"nature",area:"Lalbagh",lat:12.9507,lng:77.5848,open:"06:00",close:"19:00",dur:90,best:"morning",price:1,fee:30,must:1,fit:ALL,desc:"A 240-acre garden begun by Hyder Ali, with a Victorian glasshouse at its centre.",tip:"The January and August flower shows fill the glasshouse."},
   {id:"cubbon",name:"Cubbon Park",cat:"nature",area:"CBD",lat:12.9763,lng:77.5929,open:"06:00",close:"18:00",dur:60,best:"morning",price:0,must:1,fit:ALL,desc:"The city's green lung, with bamboo groves and red colonial buildings.",tip:"Sunday mornings are car-free and full of joggers and dogs."},
   {id:"palace",name:"Bangalore Palace",cat:"heritage",area:"Vasanth Nagar",lat:12.9987,lng:77.5921,open:"10:00",close:"17:30",dur:90,best:"any",price:3,fee:300,must:1,fit:ALL,desc:"A Tudor-style palace from 1887 modelled on Windsor Castle, built for the Wodeyar kings.",tip:"Take the audio guide. Photography inside costs extra."},
   {id:"tipu",name:"Tipu Sultan's Summer Palace",cat:"heritage",area:"Chamarajpet",lat:12.9593,lng:77.5737,open:"08:30",close:"17:30",dur:45,best:"any",price:1,fee:25,fit:ALL,desc:"A teak palace from 1791 with painted arches, where Tipu Sultan spent his summers.",tip:"Combine it with the Venkataramana temple next door."},
   {id:"vidhana",name:"Vidhana Soudha",cat:"heritage",area:"CBD",lat:12.9791,lng:77.5913,open:"06:00",close:"21:00",dur:20,best:"evening",price:0,fit:ALL,desc:"Karnataka's granite legislature building, seen from outside.",tip:"It's lit up on Sunday evenings and public holidays."},
   {id:"bull",name:"Bull Temple",cat:"spiritual",area:"Basavanagudi",lat:12.9425,lng:77.5681,open:"06:00",close:"20:00",dur:45,best:"morning",price:0,fit:ALL,desc:"A 16th-century temple with a giant monolithic Nandi bull.",tip:"Come in November for the groundnut fair, Kadalekai Parishe."},
   {id:"iskcon",name:"ISKCON Temple",cat:"spiritual",area:"Rajajinagar",lat:13.0098,lng:77.5511,open:"07:15",close:"20:30",dur:60,best:"evening",price:0,fit:ALL,desc:"A hilltop temple complex with glass and gold towers.",tip:"Evening aarti is the liveliest time to visit."},
   {id:"krmarket",name:"KR Market",cat:"markets",area:"City Market",lat:12.9655,lng:77.5767,open:"05:00",close:"20:00",dur:60,best:"morning",price:0,gem:1,fit:["solo","friends"],desc:"The city's old flower and vegetable market, a riot of jasmine and marigold.",tip:"Go before 8 am for the flower trade at its busiest."},
   {id:"commercial",name:"Commercial Street",cat:"markets",area:"Shivajinagar",lat:12.9822,lng:77.6083,open:"10:30",close:"21:00",dur:90,best:"any",price:1,fit:ALL,desc:"Narrow shopping street for clothes, shoes and silver.",tip:"Weekday afternoons are easier than weekends."},
   {id:"ngma",name:"National Gallery of Modern Art",cat:"art",area:"Palace Road",lat:12.9906,lng:77.5874,open:"10:00",close:"17:00",dur:90,best:"any",price:1,fee:20,gem:1,fit:["solo","couple","business"],desc:"Modern Indian art in a restored colonial mansion and garden.",tip:"Closed on Mondays. The cafe in the garden is a nice stop."},
   {id:"vitm",name:"Visvesvaraya Museum",cat:"experiences",area:"Kasturba Road",lat:12.9752,lng:77.5964,open:"09:30",close:"18:00",dur:120,best:"any",price:1,fee:85,fit:["family","friends"],desc:"Hands-on science and technology museum, a hit with kids.",tip:"Weekday mornings bring school groups. Afternoons are calmer."},
   {id:"ulsoor",name:"Ulsoor Lake",cat:"nature",area:"Ulsoor",lat:12.9817,lng:77.6186,open:"06:00",close:"20:00",dur:45,best:"morning",price:0,gem:1,fit:["solo","couple","family"],desc:"A lake with small islands and a walking path near MG Road.",tip:"Pedal boats are available most days."},
   {id:"churchst",name:"Church Street & MG Road",cat:"nightlife",area:"CBD",lat:12.9752,lng:77.6047,open:"11:00",close:"23:30",dur:120,best:"evening",price:2,fit:["couple","friends","business"],desc:"Bookshops, cafes and pubs on a cobbled street in the city centre.",tip:"Most bars close around 1 am. Book ahead on Fridays."},
   {id:"nandi",name:"Nandi Hills",cat:"nature",area:"Chikkaballapur",lat:13.3702,lng:77.6835,open:"06:00",close:"18:00",dur:240,best:"morning",price:1,fee:20,gem:1,fit:["couple","friends","solo"],desc:"A hill fort about 60 km north, famous for sunrise above the clouds.",tip:"Leave Bengaluru by 4:30 am to catch sunrise. Weekends are crowded."}
  ],
  food:[
   {id:"mtr",name:"Mavalli Tiffin Rooms (MTR)",area:"Lalbagh Road",lat:12.9551,lng:77.5855,hours:[["06:30","11:00"],["12:30","21:00"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner"],price:2,dish:"Rava idli, invented here, and a full South Indian meal"},
   {id:"ctr",name:"Central Tiffin Room (CTR)",area:"Malleshwaram",lat:13.0002,lng:77.5698,hours:[["07:30","12:30"],["16:00","21:00"]],diet:"veg",type:"Cafe",meals:["breakfast","snacks"],price:1,dish:"Benne masala dosa dripping with butter"},
   {id:"vidyarthi",name:"Vidyarthi Bhavan",area:"Basavanagudi",lat:12.9445,lng:77.5713,hours:[["06:30","11:30"],["14:00","20:00"]],diet:"veg",type:"Cafe",meals:["breakfast","snacks"],price:1,dish:"Crisp masala dosa since 1943 (closed Fridays)"},
   {id:"vvpuram",name:"VV Puram Food Street",area:"Basavanagudi",lat:12.9488,lng:77.5747,hours:[["17:00","23:30"]],diet:"veg",type:"Street food",meals:["snacks","dinner"],price:1,dish:"Holige, akki roti and gulkand ice cream"},
   {id:"meghana",name:"Meghana Foods",area:"Koramangala",lat:12.9352,lng:77.6145,hours:[["12:00","23:30"]],diet:"both",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Andhra-style chicken biryani",nv:["chicken","mutton"]},
   {id:"toit",name:"Toit",area:"Indiranagar",lat:12.9791,lng:77.6408,hours:[["12:00","23:30"]],diet:"both",type:"Restaurant",meals:["lunch","dinner"],price:3,dish:"House-brewed beer and wood-fired pizza",nv:["chicken"]},
   {id:"rameshwaram",name:"Rameshwaram Cafe",area:"Indiranagar",lat:12.9784,lng:77.6402,hours:[["06:30","23:30"]],diet:"veg",type:"Cafe",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Ghee podi idli and crisp dosas"},
   {id:"shivaji",name:"Shivaji Military Hotel",area:"Jayanagar",lat:12.925,lng:77.5838,hours:[["07:00","15:00"]],diet:"nonveg",type:"Restaurant",meals:["breakfast","lunch"],price:1,dish:"Donne biryani since 1924",nv:["mutton","chicken"]}
  ],
  dishes:[
   {name:"Masala dosa",veg:1,desc:"Crisp rice crepe with spiced potato, served with chutney and sambar.",where:"Vidyarthi Bhavan"},
   {name:"Rava idli",veg:1,desc:"Semolina idli created at MTR during wartime rice shortages.",where:"Mavalli Tiffin Rooms (MTR)"},
   {name:"Benne dosa",veg:1,desc:"Thick, butter-soaked dosa from Davangere, Bengaluru-style.",where:"Central Tiffin Room (CTR)"},
   {name:"Bisi bele bath",veg:1,desc:"Hot rice, lentils and vegetables cooked with a tamarind spice mix.",where:"Mavalli Tiffin Rooms (MTR)"},
   {name:"Filter coffee",veg:1,desc:"Strong chicory coffee with frothy milk, poured between tumbler and dabara.",where:"Any darshini"},
   {name:"Ragi mudde",veg:1,desc:"Finger-millet balls eaten with spicy saaru. A Karnataka staple.",where:"Local military hotels"},
   {name:"Donne biryani",veg:0,desc:"Herby mutton or chicken biryani served in a leaf cup.",where:"Shivaji Military Hotel"}
  ],
  phrases:[
   {g:"Greetings",en:"Hello",local:"ನಮಸ್ಕಾರ",tr:"Namaskara"},
   {g:"Greetings",en:"Thank you",local:"ಧನ್ಯವಾದಗಳು",tr:"Dhanyavaadagalu"},
   {g:"Greetings",en:"How are you?",local:"ಹೇಗಿದ್ದೀರಾ?",tr:"Hegiddira?"},
   {g:"Food",en:"Is this vegetarian?",local:"ಇದು ಸಸ್ಯಾಹಾರಿನಾ?",tr:"Idu sasyaharina?"},
   {g:"Food",en:"Less spicy, please",local:"ಕಡಿಮೆ ಖಾರ",tr:"Kadime khaara"},
   {g:"Getting around",en:"Where is ___?",local:"___ ಎಲ್ಲಿದೆ?",tr:"___ ellide?"},
   {g:"Getting around",en:"Please go by the meter",local:"ಮೀಟರ್ ಹಾಕಿ",tr:"Meter haaki"},
   {g:"Shopping",en:"How much is this?",local:"ಇದು ಎಷ್ಟು?",tr:"Idu eshtu?"},
   {g:"Shopping",en:"Please lower the price a little",local:"ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ",tr:"Swalpa kadime maadi"}
  ],
  tips:[
   "Traffic is heavy at rush hour. Use Namma Metro where you can.",
   "The weather is mild all year. Carry a light jacket for evenings from November to January.",
   "Autos often ask for a fixed fare. Insist on the meter or book through an app.",
   "Vidyarthi Bhavan is closed on Fridays, and many museums on Mondays.",
   "Pubs usually close around 1 am, earlier than in Mumbai or Delhi."
  ]
 },
 chennai:{
  id:"chennai",name:"Chennai",state:"Tamil Nadu",tag:"Temples, a long beach and filter coffee",
  intro:"Temple towns and a British fort grown into one city on the Bay of Bengal. Towering gopurams, a sweeping beach, Carnatic music and banana-leaf meals.",
  lang:"ta",langName:"Tamil",
  places:[
   {id:"marina",name:"Marina Beach",cat:"nature",area:"Marina",lat:13.05,lng:80.2824,open:"05:00",close:"22:00",dur:60,best:"sunset",price:0,must:1,fit:ALL,desc:"One of the world's longest city beaches, alive with kites, stalls and evening walkers.",tip:"Strong currents make swimming unsafe. Come for sunrise or the evening crowd."},
   {id:"kapaleeshwarar",name:"Kapaleeshwarar Temple",cat:"spiritual",area:"Mylapore",lat:13.0337,lng:80.2697,open:"05:30",close:"21:30",dur:60,best:"morning",price:0,must:1,fit:ALL,desc:"A Shiva temple with a towering painted gopuram at the heart of old Mylapore.",tip:"The temple closes around midday. Walk the Mylapore lanes and tank afterwards."},
   {id:"fortstgeorge",name:"Fort St. George",cat:"heritage",area:"George Town",lat:13.0796,lng:80.2873,open:"09:00",close:"17:00",dur:90,best:"morning",price:1,fee:25,must:1,fit:ALL,desc:"The East India Company's first major fortress in India, with a museum and St Mary's Church.",tip:"The museum is closed on Fridays."},
   {id:"santhome",name:"San Thome Basilica",cat:"spiritual",area:"Santhome",lat:13.0333,lng:80.2778,open:"06:00",close:"21:00",dur:45,best:"any",price:0,fit:ALL,desc:"A white neo-Gothic basilica built over the tomb of St Thomas the Apostle.",tip:"Pair it with the Kapaleeshwarar temple, a short walk away."},
   {id:"govtmuseum",name:"Government Museum",cat:"art",area:"Egmore",lat:13.0699,lng:80.2565,open:"09:30",close:"17:00",dur:120,best:"any",price:1,fee:15,fit:["solo","family","couple"],desc:"One of India's oldest museums, with a world-class collection of Chola bronzes.",tip:"Closed on Fridays. Head straight for the bronze gallery."},
   {id:"mahabalipuram",name:"Mahabalipuram",cat:"heritage",area:"Mamallapuram",lat:12.6169,lng:80.1993,open:"06:00",close:"18:00",dur:240,best:"morning",price:1,fee:40,must:1,fit:ALL,desc:"The Shore Temple and rock-cut rathas carved by the Pallavas in the 7th–8th centuries.",tip:"It's about 55 km south. Leave early and drive down the coastal ECR."},
   {id:"dakshinachitra",name:"DakshinaChitra",cat:"art",area:"Muttukadu",lat:12.8253,lng:80.242,open:"10:00",close:"18:00",dur:120,best:"any",price:1,fee:150,gem:1,fit:["family","couple","solo"],desc:"A living museum of rebuilt traditional homes and crafts from across South India.",tip:"Closed on Tuesdays. It's on the way to Mahabalipuram."},
   {id:"elliots",name:"Elliot's Beach",cat:"nature",area:"Besant Nagar",lat:12.9989,lng:80.2726,open:"05:00",close:"22:00",dur:60,best:"evening",price:0,gem:1,fit:["couple","friends","family"],desc:"A calmer beach than Marina, lined with cafes and the Ashtalakshmi temple.",tip:"Evenings are lively, with food stalls along the promenade."},
   {id:"parthasarathy",name:"Parthasarathy Temple",cat:"spiritual",area:"Triplicane",lat:13.054,lng:80.277,open:"06:00",close:"21:00",dur:45,best:"morning",price:0,fit:ALL,desc:"An 8th-century Vishnu temple in the old Triplicane quarter.",tip:"Try the filter coffee at Ratna Cafe nearby."},
   {id:"tnagar",name:"T. Nagar",cat:"markets",area:"T. Nagar",lat:13.0418,lng:80.2341,open:"10:00",close:"21:30",dur:90,best:"any",price:1,fit:ALL,desc:"Chennai's shopping hub for silk saris, gold and everything in between.",tip:"Ranganathan Street is packed on weekends. Go on a weekday."},
   {id:"kalakshetra",name:"Kalakshetra",cat:"art",area:"Thiruvanmiyur",lat:12.9891,lng:80.2595,open:"08:30",close:"17:00",dur:90,best:"morning",price:1,fee:100,gem:1,fit:["solo","couple"],desc:"A celebrated school of Bharatanatyam and Carnatic music on a leafy campus.",tip:"Check the schedule for performances. December is festival season."},
   {id:"crocbank",name:"Madras Crocodile Bank",cat:"experiences",area:"ECR",lat:12.7437,lng:80.2475,open:"09:00",close:"17:30",dur:120,best:"morning",price:1,fee:100,fit:["family","friends"],desc:"A reptile conservation centre with crocodiles, turtles and snakes.",tip:"Closed on Mondays. Stop here on the drive to Mahabalipuram."},
   {id:"semmozhi",name:"Semmozhi Poonga",cat:"nature",area:"Teynampet",lat:13.0498,lng:80.2508,open:"10:00",close:"19:00",dur:60,best:"any",price:1,fee:10,gem:1,fit:["family","couple","solo"],desc:"A botanical garden in the city centre with themed gardens and a small lake.",tip:"A shady break between T. Nagar and Mylapore."}
  ],
  food:[
   {id:"ratna",name:"Ratna Cafe",area:"Triplicane",lat:13.056,lng:80.277,hours:[["07:00","23:00"]],diet:"veg",type:"Cafe",meals:["breakfast","lunch","dinner","snacks"],price:1,dish:"Idli swimming in sambar"},
   {id:"murugan",name:"Murugan Idli Shop",area:"T. Nagar",lat:13.0405,lng:80.2335,hours:[["07:00","23:00"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner"],price:1,dish:"Soft idlis with four chutneys"},
   {id:"saravana",name:"Saravana Bhavan",area:"Mylapore",lat:13.0337,lng:80.268,hours:[["07:00","22:30"]],diet:"veg",type:"Thali",meals:["breakfast","lunch","dinner"],price:2,dish:"South Indian meals on a banana leaf"},
   {id:"jannal",name:"Jannal Kadai",area:"Mylapore",lat:13.034,lng:80.27,hours:[["16:00","20:30"]],diet:"veg",type:"Street food",meals:["snacks"],price:1,dish:"Bajji and bonda passed through a window"},
   {id:"buhari",name:"Buhari Hotel",area:"Anna Salai",lat:13.0662,lng:80.2665,hours:[["11:00","23:30"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Chicken 65, said to be invented here",nv:["chicken","mutton"]},
   {id:"kumarakom",name:"Kumarakom",area:"Nungambakkam",lat:13.0612,lng:80.2391,hours:[["12:00","15:30"],["19:00","23:00"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:3,dish:"Kerala fish curry and prawn roast",nv:["seafood","chicken"]},
   {id:"sangeetha",name:"Sangeetha Veg Restaurant",area:"T. Nagar",lat:13.0432,lng:80.2398,hours:[["07:00","22:30"]],diet:"veg",type:"Restaurant",meals:["breakfast","lunch","dinner"],price:2,dish:"Mini tiffin and Chennai-style meals"},
   {id:"ponnusamy",name:"Ponnusamy Hotel",area:"Egmore",lat:13.0726,lng:80.2587,hours:[["12:00","15:30"],["19:00","23:00"]],diet:"nonveg",type:"Restaurant",meals:["lunch","dinner"],price:2,dish:"Chettinad chicken and mutton chukka",nv:["chicken","mutton"]}
  ],
  dishes:[
   {name:"Idli and sambar",veg:1,desc:"Steamed rice cakes soaked in lentil-vegetable sambar.",where:"Ratna Cafe"},
   {name:"Ven pongal",veg:1,desc:"Rice and lentils cooked with ghee, pepper and cashews. The Sunday breakfast.",where:"Saravana Bhavan"},
   {name:"Filter coffee",veg:1,desc:"Strong decoction with frothy milk, poured from a height to cool.",where:"Ratna Cafe"},
   {name:"Sundal",veg:1,desc:"Chickpeas tossed with coconut and curry leaves, sold on the beach.",where:"Marina Beach stalls"},
   {name:"Bajji",veg:1,desc:"Banana, chilli or onion fritters in gram-flour batter.",where:"Jannal Kadai"},
   {name:"Chicken 65",veg:0,desc:"Spicy, crisp fried chicken, a Chennai invention.",where:"Buhari Hotel"},
   {name:"Chettinad chicken",veg:0,desc:"Peppery chicken curry from the Chettinad region, rich with roasted spices.",where:"Ponnusamy Hotel"}
  ],
  phrases:[
   {g:"Greetings",en:"Hello",local:"வணக்கம்",tr:"Vanakkam"},
   {g:"Greetings",en:"Thank you",local:"நன்றி",tr:"Nandri"},
   {g:"Greetings",en:"How are you?",local:"எப்படி இருக்கீங்க?",tr:"Eppadi irukeenga?"},
   {g:"Food",en:"Is this vegetarian?",local:"இது சைவமா?",tr:"Idhu saivama?"},
   {g:"Food",en:"Less spicy, please",local:"காரம் கம்மியா",tr:"Kaaram kammiya"},
   {g:"Getting around",en:"Where is ___?",local:"___ எங்கே?",tr:"___ enge?"},
   {g:"Getting around",en:"Please go by the meter",local:"மீட்டர் போடுங்க",tr:"Meter podunga"},
   {g:"Shopping",en:"How much is this?",local:"இது எவ்வளவு?",tr:"Idhu evvalavu?"},
   {g:"Shopping",en:"Please lower the price a little",local:"கொஞ்சம் குறைங்க",tr:"Konjam kuraiynga"}
  ],
  tips:[
   "October to December brings the northeast monsoon and heavy rain.",
   "December and January are the Margazhi music and dance season, with concerts across the city.",
   "Remove footwear at temples and dress conservatively.",
   "The sea at Marina is rough. Enjoy the beach but don't swim.",
   "The Metro and suburban trains are good for longer hops. Insist on the meter in autos."
  ]
 }
});
SOON.splice(0,SOON.length,"Varanasi","Amritsar","Indore","Pune","Hyderabad","Panjim","Kolkata","Udaipur","Jaisalmer","Jodhpur");

/* ================= Phase 1.3 data expansion: more sites, gems, restaurants and dishes ================= */
const _P=(id,name,cat,area,lat,lng,open,close,dur,best,price,fee,fl,desc,tip,fit)=>Object.assign({id,name,cat,area,lat,lng,open,close,dur,best,price,fee:fee??undefined,fit:fit||ALL,desc,tip},fee===null&&price>0?{feeTBC:1}:{},fl.includes("g")?{gem:1}:{},fl.includes("m")?{must:1}:{},fl.includes("s")?{steps:1}:{});
const _F=(id,name,area,lat,lng,hrs,diet,type,meals,price,dish,nv)=>({id,name,area,lat,lng,hours:hrs.split("|").map(h=>h.split("-")),diet,type,meals:meals.split(","),price,dish,nv:nv?nv.split(","):[]});
const _D=(name,veg,desc,more,at)=>({name,veg,desc,more,at,where:""});
const XDATA={};
XDATA.jaipur={
 places:[
  _P("birla","Birla Mandir","spiritual","Tilak Nagar",26.8921,75.8155,"08:00","20:00",40,"evening",0,0,"","A white marble Lakshmi-Narayan temple at the foot of Moti Dungri, finished in 1988.","It glows after dark. Shoes off at the gate."),
  _P("motidungri","Moti Dungri Ganesh Temple","spiritual","Tilak Nagar",26.8919,75.8164,"05:00","21:30",40,"morning",0,0,"","Jaipur's favourite Ganesh temple, below a small hilltop palace.","Wednesdays are crowded. Combine with Birla Mandir next door."),
  _P("govinddevji","Govind Dev Ji Temple","spiritual","City Palace complex",26.9285,75.8235,"04:30","21:30",45,"morning",0,0,"","Krishna temple inside the City Palace gardens, with seven daily darshans and devotional singing.","Check darshan times at the gate; doors close between them."),
  _P("rajmandir","Raj Mandir Cinema","experiences","MI Road",26.9155,75.81,"11:00","23:30",180,"evening",1,250,"","A meringue-pink 1976 movie palace where Bollywood is watched with full audience participation.","Book a Hindi blockbuster in the evening for the full experience."),
  _P("tripolia","Tripolia & Chandpole Bazaars","markets","Old City",26.9246,75.8205,"11:00","20:30",75,"any",0,0,"m","The old city's busiest bazaars for lac bangles, brass, textiles and kitchenware.","Most shops close on Sundays."),
  _P("vidyadhar","Vidyadhar Garden","nature","Ghat ki Guni",26.8935,75.8653,"08:00","18:00",45,"morning",1,50,"","A Mughal-style garden named after Jaipur's city planner, with pavilions, fountains and a lake.","A calm stop on the road to Galtaji."),
  _P("jawahar","Jawahar Circle Garden","nature","Malviya Nagar",26.841,75.802,"05:00","22:00",60,"evening",0,0,"","One of Asia's largest circular parks, with a musical fountain and a rose garden.","Come after 6 PM for the fountain show."),
  _P("isarlat","Isarlat (Swargasuli)","heritage","Tripolia Bazaar",26.9239,75.8216,"09:00","16:30",40,"morning",1,50,"gs","A 1749 victory tower you can climb for the best view over the pink city rooftops.","The entry is down a lane behind the shops. The stairs are steep and narrow.",["solo","couple","friends"]),
  _P("gaitore","Gaitore ki Chhatriyan","heritage","Nahargarh Road",26.9454,75.8439,"09:00","17:00",45,"morning",1,50,"g","Carved marble cenotaphs of Jaipur's maharajas in a quiet valley below Nahargarh.","Almost empty most mornings, and good for photos."),
  _P("anokhi","Anokhi Museum of Hand Printing","art","Amer",26.9878,75.8521,"10:30","16:30",60,"any",1,80,"g","A restored haveli showing how Rajasthan's block prints are carved, dyed and printed, with live demos.","Closed on Mondays. Pair it with Amber Fort.",["solo","couple","friends","family"]),
  _P("sanganer","Sanganer block-print workshops","experiences","Sanganer",26.8194,75.786,"10:00","17:00",120,"morning",0,0,"g","The village where Jaipur's block-printed textiles are made, with workshops you can watch and try.","Go on a weekday when the printers are working.",["solo","couple","friends"]),
  _P("kanak","Kanak Vrindavan Garden","nature","Amer Road",26.96,75.846,"08:00","18:00",40,"morning",0,0,"g","Terraced gardens and Krishna temples in the valley on the way to Amer.","A good stop on the drive back from Jal Mahal."),
  _P("chulgiri","Chulgiri Jain Temple","spiritual","Jaipur–Agra road",26.9068,75.878,"06:00","19:00",75,"sunset",0,0,"gs","A hilltop Jain temple reached by about 400 steps, with sweeping views of Jaipur.","Sunset is beautiful. Carry water.",["solo","couple","friends"])
 ],
 food:[
  _F("niros","Niro's","MI Road",26.9154,75.8104,"10:00-23:00","both","Restaurant","lunch,dinner",2,"Jaipur's 1949 classic for laal maas, tandoori and Indian-Chinese","chicken,mutton"),
  _F("chokhidhani","Chokhi Dhani","Tonk Road",26.7686,75.8358,"17:00-23:00","veg","Thali","dinner",2,"A recreated Rajasthani village with folk shows and a dal baati thali served on the floor"),
  _F("gulabji","Gulab Ji Chai","MI Road",26.9165,75.8105,"06:30-22:00","veg","Street food","breakfast,snacks",1,"A roadside chai stall with buttered bun and a queue at all hours"),
  _F("kulfi","Pandit Kulfi","Hawa Mahal Road",26.9233,75.8265,"10:00-23:00","veg","Sweets","snacks,dinner",1,"Thick kesar-pista kulfi and rabdi in clay pots"),
  _F("samrat","Samrat Restaurant","Chandpole",26.9265,75.8137,"07:30-22:30","veg","Street food","breakfast,lunch,snacks",1,"Kachori, samosa and mirchi bada in a busy old-city canteen"),
  _F("kanha","Kanha Sweets","MI Road",26.9136,75.804,"08:00-23:00","veg","Sweets","breakfast,lunch,snacks,dinner",1,"Mawa kachori, ghewar and quick Rajasthani meals"),
  _F("natraj","Natraj Restaurant","MI Road",26.9157,75.8088,"09:00-23:00","veg","Thali","lunch,dinner",2,"A long-running veg restaurant famous for its Rajasthani thali and dal baati"),
  _F("peacock","Peacock Rooftop Restaurant","Hathroi Fort",26.9145,75.798,"08:00-23:00","both","Restaurant","breakfast,lunch,dinner",2,"Rooftop dining with Rajasthani curries and fort views","chicken,mutton"),
  _F("suvarna","Suvarna Mahal","Rambagh Palace",26.8986,75.8085,"19:00-23:00","both","Fine dining","dinner",3,"Royal Rajasthani dinners in the palace's gilded old ballroom","chicken,mutton"),
  _F("anokhicafe","Anokhi Cafe","C-Scheme",26.9061,75.8037,"10:00-19:30","veg","Cafe","breakfast,lunch,snacks",2,"Salads, quiche and fresh bread above the Anokhi store"),
  _F("baradari","Baradari","City Palace",26.9256,75.8236,"11:00-23:00","both","Restaurant","lunch,dinner",3,"Rajasthani and continental dishes in the City Palace courtyard","chicken,mutton"),
  _F("ad1135","1135 AD","Amber Fort",26.9855,75.8513,"12:30-22:30","both","Fine dining","lunch,dinner",3,"Royal Rajasthani dining inside Amber Fort's Jaleb Chowk","chicken,mutton"),
  _F("sanjay","Sanjay Omelette","Gopalbari",26.9142,75.798,"17:00-23:30","both","Street food","snacks,dinner",1,"Dozens of egg dishes from a single legendary griddle","egg"),
  _F("jmk","Jaipur Modern Kitchen","Sardar Patel Marg",26.9036,75.7995,"09:00-22:30","veg","Cafe","breakfast,lunch,dinner",2,"Modern Indian and global plates with millets and local produce")
 ],
 dishes:[
  _D("Ker sangri",1,"A tangy desert dish of dried ker berries and sangri beans, cooked with spices and oil.","Ker and sangri grow wild in the Thar desert and were dried to last through long summers. The berries are sour, the beans are chewy, and the dish is cooked with red chilli, dry mango and yoghurt. It keeps for days, which is why it travelled in tiffins across Rajasthan. Eat it with bajra roti or puri.",["chokhidhani","natraj","lmb","suvarna"]),
  _D("Mawa kachori",1,"A fried pastry stuffed with sweet mawa and nuts, soaked in sugar syrup.","Jodhpur claims it, but Jaipur's sweet shops sell it everywhere. The crust is flaky and fried slowly in ghee, then filled with reduced milk, dry fruit and cardamom and dipped in syrup. It is rich, so one is enough for two.",["rawat","kanha","lmb"]),
  _D("Kesar kulfi",1,"Slow-reduced milk frozen with saffron and pistachio, served in a clay pot.","Kulfi is made by boiling milk for hours until it thickens, then freezing it in moulds without churning, which makes it dense. Jaipur's version is loaded with saffron and pistachio and often served with rabdi on top. The old-city lanes near Hawa Mahal are full of kulfi shops on summer nights.",["kulfi","lmb","masala"])
 ],
 info:[
  ["The dish every Rajasthani grows up on. Baati is a hard wheat roll baked in coals or an oven, cracked open and drenched in ghee. It comes with panchmel dal, made from five lentils, and churma, crushed baati sweetened with jaggery or sugar. It was made for travellers and soldiers because it kept well.",["chokhidhani","natraj","lmb","masala"]],
  ["Jaipur's breakfast. Rawat's version, opened in the 1980s near Polo Victory, made it famous. The pastry is fried slowly so it stays crisp, and the onion filling is spiced with fennel and chilli. Eat it hot with tamarind and mint chutneys, ideally before 10 AM when batches come out fastest.",["rawat","samrat","kanha","masala"]],
  ["Gatte are dumplings of gram flour, boiled, sliced and simmered in a spiced yoghurt gravy. The dish comes from the desert, where fresh vegetables were scarce and gram flour stood in for them. It's a staple of every Rajasthani thali.",["lmb","natraj","chokhidhani","peacock"]],
  ["A large green chilli stuffed with spiced potato, dipped in gram-flour batter and fried. It is less fiery than it looks, because the seeds come out first. Jodhpur made it famous, and Jaipur's kachori shops serve it alongside pyaaz kachori.",["rawat","samrat","masala","kanha"]],
  ["A honeycomb disc of fried batter soaked in sugar syrup and topped with rabdi, made mostly around Teej and Raksha Bandhan in the monsoon. LMB and the old-city sweet shops make it fresh in July and August, and sell it in tins the rest of the year.",["lmb","rawat","kanha"]],
  ["Thick, sweet lassi set in an unglazed clay cup, which keeps it cold and adds an earthy taste. It's topped with malai and sometimes saffron. The original Lassiwala on MI Road has several copycats on the same stretch, so look for the oldest one.",["lmb","kanha","rawat","masala"]],
  ["A fiery mutton curry from the Rajput hunting tradition, coloured red by Mathania chillies. It was once made with wild boar or deer. The meat is cooked slowly with ghee, garlic and whole spices, then finished with smoke from a hot coal. Eat it with bajra roti.",["handi","niros","suvarna","ad1135"]]
 ]
};
XDATA.ahmedabad={
 places:[
  _P("jamamasjid","Jama Masjid, Ahmedabad","spiritual","Manek Chowk",23.0241,72.5878,"06:00","20:00",40,"morning",0,0,"m","Sultan Ahmed Shah's 1424 mosque, with 260 carved pillars that blend Hindu, Jain and Islamic design.","Dress modestly. The tombs of Ahmed Shah and his queens are next door."),
  _P("teendarwaza","Teen Darwaza","heritage","Bhadra",23.0243,72.5838,"00:00","23:59",25,"evening",0,0,"","A triple gateway from 1415 at the heart of the old city, now ringed by a bustling street market.","The night market around it is liveliest after 7 PM."),
  _P("calico","Calico Museum of Textiles","art","Shahibaug",23.0445,72.5774,"10:30","12:30",150,"morning",0,0,"m","One of the world's finest textile collections, shown on guided tours in a carved haveli.","Free, but tours are limited. Closed Wednesdays and public holidays; no phones inside.",["solo","couple","friends"]),
  _P("sarkhej","Sarkhej Roza","heritage","Sarkhej",22.9877,72.5003,"09:00","18:00",75,"any",0,0,"","A 15th-century mosque, tomb and palace complex by a stepped lake, called the Acropolis of Ahmedabad.","Late afternoon light on the lake is lovely."),
  _P("swaminarayan","Swaminarayan Temple, Kalupur","spiritual","Kalupur",23.0287,72.5946,"06:00","20:00",45,"morning",0,0,"","The first Swaminarayan temple, built in 1822, painted in bright colours and carved in Burmese teak.","The Heritage Walk starts here at 8 AM."),
  _P("iima","IIM Ahmedabad old campus","art","Vastrapur",23.0326,72.537,"09:00","17:00",60,"any",0,0,"","Louis Kahn's brick campus of arches and circles, a landmark of modern architecture.","Visitors need permission at the gate. Weekends are easier.",["solo","couple","friends","business"]),
  _P("atal","Atal Bridge","nature","Riverfront",23.0262,72.5745,"09:00","22:00",40,"evening",1,30,"","A kite-shaped glass and steel footbridge across the Sabarmati, lit up at night.","Combine with an evening walk along the riverfront."),
  _P("vastrapur","Vastrapur Lake","nature","Vastrapur",23.039,72.526,"06:00","22:00",45,"evening",0,0,"","A popular lakeside park in the new city, with walking paths and food stalls.","Evenings are lively with families."),
  _P("autoworld","Auto World Vintage Car Museum","experiences","Kathwada",23.0583,72.6873,"08:00","21:00",90,"any",2,100,"","Over a hundred vintage cars, from Rolls-Royces to maharajas' Cadillacs.","A good rainy-day stop, but it's out on the eastern edge of the city."),
  _P("ranirupmati","Rani Rupmati Mosque","heritage","Mirzapur",23.0378,72.5871,"07:00","19:00",30,"morning",0,0,"g","A 15th-century mosque with carved minarets, a fine mix of Hindu and Islamic design.","Quiet in the mornings.",["solo","couple"]),
  _P("sanskar","Sanskar Kendra","art","Paldi",23.0168,72.5715,"10:00","17:30",45,"any",0,0,"g","Le Corbusier's city museum on stilts, with the kite and city history galleries.","Pair it with a riverfront walk."),
  _P("vechaar","Vechaar Utensils Museum","art","Vishalla",22.9894,72.5374,"17:00","22:00",60,"evening",1,50,"g","Thousands of brass, copper and bronze utensils from across India, next to Vishalla restaurant.","Visit before dinner at Vishalla."),
  _P("sidibashir","Sidi Bashir Mosque (Shaking Minarets)","heritage","Kalupur",23.0207,72.5996,"08:00","18:00",30,"any",0,0,"g","Twin minarets built so that shaking one makes the other sway too.","You can't climb them, but the story is a good one.",["solo","couple","friends","family"]),
  _P("gufa","Amdavad ni Gufa","art","University Area",23.0378,72.549,"16:00","20:00",45,"evening",0,0,"g","An underground gallery by architect B.V. Doshi and artist M.F. Husain, with mosaic-covered domes.","There's a cafe next door."),
  _P("ahmadshah","Ahmad Shah's Mosque","heritage","Bhadra",23.0225,72.5797,"07:00","19:00",30,"morning",0,0,"g","The city's oldest mosque, from 1414, built as the sultan's private prayer hall.","Easy to combine with Bhadra Fort.",["solo","couple"]),
  _P("ranisipri","Rani Sipri Mosque","heritage","Astodia",23.0151,72.5928,"07:00","19:00",30,"morning",0,0,"g","A small 1514 mosque with some of the city's most delicate stone carving.","Ask the caretaker if it's closed.",["solo","couple"]),
  _P("manekburj","Manek Burj","heritage","Ellis Bridge",23.0234,72.5714,"00:00","23:59",15,"any",0,0,"g","The foundation bastion where Ahmedabad was founded in 1411.","It sits in a traffic circle, so view it from the riverfront.",["solo","couple","friends"])
 ],
 food:[
  _F("das","Das Khaman","Lal Darwaja",23.03,72.56,"07:00-22:00","veg","Street food","breakfast,snacks",1,"Fluffy khaman and nylon khaman since the 1920s"),
  _F("induben","Induben Khakhrawala","Navrangpura",23.041,72.559,"09:00-21:00","veg","Sweets","snacks",1,"Khakhra, thepla and Gujarati snacks to take away"),
  _F("vishalla","Vishalla","Vasna",22.9894,72.5374,"19:00-23:00","veg","Thali","dinner",2,"A village-style dinner of Kathiawadi food, eaten on the floor by lantern light"),
  _F("gordhan","Gordhan Thal","Bodakdev",23.0375,72.513,"11:00-15:30|19:00-23:00","veg","Thali","lunch,dinner",2,"Unlimited Gujarati and Rajasthani thali"),
  _F("rajwadu","Rajwadu","Jivraj Park",22.9945,72.532,"11:30-15:30|19:00-23:00","veg","Thali","lunch,dinner",3,"A village-themed thali with seasonal undhiyu"),
  _F("jasuben","Jasuben Shah Pizza","Law Garden",23.0365,72.5605,"10:00-23:00","veg","Street food","snacks,dinner",1,"Ahmedabad's cult desi pizza with a sweet tomato sauce"),
  _F("lucky","New Lucky Restaurant","Lal Darwaja",23.024,72.58,"06:00-23:00","veg","Cafe","breakfast,snacks",1,"Chai and maska bun beside old graves in the dining room"),
  _F("raipurbhajia","Raipur Bhajia House","Raipur",23.017,72.59,"08:00-22:00","veg","Street food","breakfast,snacks",1,"Methi na gota and fafda since 1950"),
  _F("asharfi","Asharfi Kulfi","Kalupur",23.029,72.596,"10:00-23:00","veg","Sweets","snacks,dinner",1,"Malai kulfi with falooda"),
  _F("honest","Honest Restaurant","Law Garden",23.028,72.558,"10:00-23:30","veg","Street food","lunch,snacks,dinner",1,"Pav bhaji and sandwiches"),
  _F("havmor","Havmor Ice Cream Parlour","Navrangpura",23.035,72.556,"10:00-23:30","veg","Sweets","snacks,dinner",1,"The city's own ice cream brand since 1944"),
  _F("sankalp","Sankalp","Ashram Road",23.035,72.565,"11:00-23:00","veg","Restaurant","lunch,dinner",2,"The South Indian chain that started in Ahmedabad, known for its long dosas"),
  _F("bbq","Barbeque Nation","SG Highway",23.027,72.507,"12:00-15:30|18:30-23:00","both","Restaurant","lunch,dinner",2,"Grill-at-table kebabs and buffets","chicken,mutton,seafood"),
  _F("pakwan","Pakwan Dining Hall","CG Road",23.0337,72.5605,"11:00-15:30|19:00-23:00","veg","Thali","lunch,dinner",2,"Gujarati thali and Kathiyawadi khichdi")
 ],
 dishes:[
  _D("Methi na gota",1,"Fluffy fenugreek fritters, best eaten hot with kadhi or green chutney on a rainy day.","Gota are made from coarse gram flour, fresh methi, green chilli and a pinch of sugar, and they puff up when fried. The Raipur Bhajia House has been making them since 1950, and on monsoon evenings the queue snakes onto the road.",["raipurbhajia","chandravilas","gopi"]),
  _D("Khandvi",1,"Silky gram-flour rolls tempered with mustard seeds, coconut and coriander.","Khandvi is made by cooking gram flour with buttermilk until it thickens, spreading it thin and rolling it up. Getting it right is a test of a Gujarati cook. It's eaten as a snack or alongside a thali.",["swati","induben","das"]),
  _D("Thepla",1,"Soft spiced flatbread made with fenugreek, the Gujarati travel food.","Theplas keep for days, so every Gujarati family packs them for trains and trips. They're made with wheat flour, methi, turmeric and yoghurt and eaten with pickle, curd or chhundo, a sweet mango relish.",["induben","swati","gopi"])
 ],
 info:[
  ["Ahmedabad's Sunday breakfast. Fafda is a crisp strip of gram-flour dough, eaten with sweet jalebi, fried green chillies and a papaya relish. Queues form outside sweet shops from 7 AM, especially on Dussehra, when the city eats crores of rupees' worth in one day.",["chandravilas","das","raipurbhajia"]],
  ["An unlimited platter of dal, kadhi, three or four vegetables, rotli, rice, farsan and a sweet, refilled until you stop. Gujarati food balances sweet, sour and spicy in every meal. Lunch thalis are the best value.",["agashiye","gordhan","rajwadu","vishalla","pakwan"]],
  ["A winter dish of yam, sweet potato, beans, raw banana and methi muthiya, slow-cooked in a pot. Traditionally the pot was buried upside down in a fire, which gave it its name: undhu means upside down. Look for it from December to February, especially around Uttarayan.",["vishalla","rajwadu","gordhan","agashiye"]],
  ["Steamed gram-flour cake, light and spongy, tempered with mustard seeds and green chillies and topped with a sweet-sour syrup. Das Khaman has been the name for it since the 1920s.",["das","induben","chandravilas"]],
  ["A savoury cake of rice, lentils and bottle gourd, baked or pan-fried until crisp. It's one of the few Gujarati dishes made from a fermented batter, and it's the kind of thing grandmothers make for tea.",["swati","induben","gopi"]],
  ["Manek Chowk's after-dark invention: grilled bread stacked with cheese, chocolate and butter. It shouldn't work, but it does. The square turns from jewellery market to food court around 9 PM.",["manek","honest","jasuben"]],
  ["Bhatiyar Gali, behind Teen Darwaza, is the old city's meat lane, with seekh kebabs, nalli nihari and biryani from small family kitchens. Ahmedabad is largely vegetarian, so non-veg options are fewer than in other cities.",["bhatiyar","bbq"]]
 ]
};
XDATA.mumbai={
 places:[
  _P("juhu","Juhu Beach","nature","Juhu",19.0988,72.8267,"06:00","23:00",75,"sunset",0,0,"m","Mumbai's long city beach, busy with families, kites and pav bhaji stalls at sunset.","Swimming isn't safe. Eat at the stalls near the Juhu Tara Road end."),
  _P("manibhavan","Mani Bhavan","heritage","Gamdevi",18.9599,72.8118,"09:30","17:30",60,"any",1,20,"","The house where Gandhi stayed on his Bombay visits, now a museum with dioramas and his room.","Small but moving. Closed on some public holidays."),
  _P("rajabai","Rajabai Clock Tower & Mumbai University","heritage","Fort",18.9297,72.8297,"10:00","17:00",30,"any",0,0,"","A Gothic Revival clock tower from 1878, modelled on Big Ben, above the university's grand library.","View it from the Oval Maidan, which also shows off the Art Deco buildings opposite."),
  _P("pagoda","Global Vipassana Pagoda","spiritual","Gorai",19.2286,72.8053,"09:00","19:00",120,"morning",0,0,"","A gold meditation dome as big as a cathedral, built without pillars, on Mumbai's northern shore.","Take the ferry from Gorai jetty. There are free 10-minute meditation sessions inside."),
  _P("mahalaxmi","Mahalaxmi Temple","spiritual","Breach Candy",18.9772,72.8072,"06:00","22:00",40,"morning",0,0,"","The city's goddess of wealth, in a seafront temple near Haji Ali.","Navratri brings enormous crowds."),
  _P("mountmary","Mount Mary Basilica","spiritual","Bandra West",19.0465,72.8225,"06:00","20:00",40,"any",0,0,"","A hilltop church where people of every faith come to pray, with a fair every September.","Combine with Bandstand and Bandra Fort."),
  _P("hanging","Hanging Gardens & Kamala Nehru Park","nature","Malabar Hill",18.9568,72.805,"05:00","21:00",60,"morning",0,0,"","Terraced gardens with topiary animals and views over Marine Drive.","The Boot House in Kamala Nehru Park is a children's favourite."),
  _P("bhaudaji","Dr. Bhau Daji Lad Museum","art","Byculla",18.979,72.8355,"10:00","18:00",75,"any",1,100,"","Mumbai's oldest museum, a restored Victorian jewel box of gilded ceilings and city history.","Closed on Wednesdays. The zoo garden outside is Rani Baug."),
  _P("chorbazaar","Chor Bazaar","markets","Mutton Street",18.96,72.827,"11:00","19:30",90,"any",0,0,"","The 'thieves' market', crammed with antiques, film posters, brass and vintage parts.","Closed on Fridays. Bargain hard and check authenticity."),
  _P("tajhotel","Taj Mahal Palace","heritage","Colaba",18.9217,72.833,"00:00","23:59",30,"evening",0,0,"m","The 1903 hotel facing the Gateway, one of Mumbai's most recognisable buildings.","Have a coffee at the Sea Lounge for a peek inside."),
  _P("khotachiwadi","Khotachiwadi","heritage","Girgaon",18.956,72.818,"09:00","19:00",45,"morning",0,0,"g","A village of 19th-century East Indian wooden houses with verandas, tucked inside Girgaon.","Residents live here, so walk quietly and ask before photographing.",["solo","couple"]),
  _P("sassoon","Sassoon Dock","experiences","Colaba",18.9135,72.825,"05:00","09:00",45,"morning",0,0,"g","Mumbai's oldest dock, where Koli fisherfolk land and auction the morning catch.","Go early. It's smelly and slippery, so wear old shoes. Photography is restricted.",["solo","friends"]),
  _P("synagogue","Keneseth Eliyahoo Synagogue","heritage","Kala Ghoda",18.929,72.832,"10:00","17:00",30,"any",0,0,"g","A sky-blue 1884 synagogue with stained glass, restored in 2019.","Carry ID; security checks at the gate. Closed on Saturdays.",["solo","couple"]),
  _P("worlifort","Worli Fort","heritage","Worli Koliwada",19.023,72.815,"07:00","19:00",40,"sunset",0,0,"g","A small 1675 British fort overlooking the Sea Link, reached through a fishing village.","Sunset views of the Sea Link are lovely.",["solo","couple","friends"]),
  _P("afghan","Afghan Church","heritage","Navy Nagar, Colaba",18.906,72.815,"09:00","17:00",30,"any",0,0,"g","An 1858 Gothic church built to remember soldiers of the First Afghan War.","It's in a naval area, so carry ID.",["solo","couple"])
 ],
 food:[
  _F("bademiya","Bademiya","Colaba",18.9235,72.8318,"19:00-02:00","nonveg","Street food","dinner",1,"Late-night seekh kebabs, baida roti and boti rolls behind the Taj","chicken,mutton,egg"),
  _F("mahesh","Mahesh Lunch Home","Fort",18.9338,72.8338,"11:30-16:00|18:30-23:30","nonveg","Restaurant","lunch,dinner",3,"Mangalorean seafood: butter garlic crab, prawn gassi and bombil fry","seafood,chicken"),
  _F("gajalee","Gajalee","Vile Parle East",19.099,72.846,"11:30-15:45|18:30-23:30","nonveg","Restaurant","lunch,dinner",3,"Malvani seafood, famous for tandoori crab and bombil","seafood,chicken"),
  _F("sardar","Sardar Pav Bhaji","Tardeo",18.97,72.814,"11:00-02:00","veg","Street food","lunch,snacks,dinner",1,"Pav bhaji swimming in Amul butter"),
  _F("cannon","Cannon Pav Bhaji","CSMT",18.9405,72.835,"11:00-23:00","veg","Street food","lunch,snacks,dinner",1,"A tiny stall opposite CSMT with a cult following"),
  _F("swati","Swati Snacks","Tardeo",18.9705,72.814,"11:00-22:30","veg","Restaurant","lunch,snacks,dinner",2,"Gujarati street food done neatly: panki, sev puri and sabudana khichdi"),
  _F("ramashraya","Ram Ashraya","Matunga",19.027,72.855,"05:00-21:00","veg","Restaurant","breakfast,lunch,snacks",1,"South Indian breakfasts from 5 AM: pineapple sheera and neer dosa"),
  _F("pancham","Pancham Puriwala","CSMT",18.9408,72.8355,"08:00-22:00","veg","Restaurant","breakfast,lunch,dinner",1,"Puri bhaji since 1848, by the station"),
  _F("jimmyboy","Jimmy Boy","Fort",18.933,72.835,"11:00-23:00","both","Restaurant","lunch,dinner",2,"Parsi wedding food: patra ni machhi, sali boti and berry pulao","chicken,mutton,seafood"),
  _F("olympia","Olympia Coffee House","Colaba",18.922,72.8315,"07:00-23:30","both","Cafe","breakfast,lunch,dinner",1,"An old Irani cafe known for its kheema pav","mutton,egg"),
  _F("prakash","Prakash Shakahari Upahar","Dadar",19.019,72.842,"06:30-21:30","veg","Restaurant","breakfast,lunch,snacks",1,"Maharashtrian snacks: sabudana vada, misal and piyush"),
  _F("vinay","Vinay Health Home","Girgaon",18.954,72.8195,"07:00-21:30","veg","Restaurant","breakfast,lunch,snacks",1,"Misal pav and thalipeeth since 1937"),
  _F("elco","Elco Pani Puri Centre","Bandra West",19.0545,72.834,"11:00-23:00","veg","Street food","snacks,dinner",1,"Hygienic pani puri, bhel and pav bhaji on Hill Road"),
  _F("yazdani","Yazdani Bakery","Fort",18.9348,72.8361,"07:00-18:00","veg","Cafe","breakfast,snacks",1,"A 1953 Irani bakery: brun maska and apple pie")
 ],
 dishes:[
  _D("Kheema pav",0,"Spiced minced mutton with peas, mopped up with soft buttered pav.","Kheema pav is the Irani cafe breakfast: mince slow-cooked with onion, ginger and garam masala, often with a fried egg on top. The old cafes of Colaba and Fort serve it from early morning to workers and office-goers.",["olympia","kyani","leopold"]),
  _D("Prawns koliwada",0,"Prawns in a spicy, tangy batter, deep-fried until crisp.","Named after the Koliwadas, the old fishing villages of Mumbai's original Koli people. The batter uses gram flour, Kashmiri chilli and ajwain. It's the city's favourite seafood starter with a cold drink.",["gajalee","mahesh","trishna"]),
  _D("Sabudana vada",1,"Crisp patties of tapioca pearls, potato and peanuts, eaten on fasting days and every other day too.","Sabudana vada is Maharashtrian fasting food: no grains, so tapioca and potato stand in. It's crisp outside and chewy inside, and it's served with sweet curd or green chutney. Dadar's old canteens make some of the best.",["prakash","aaswad","swati"])
 ],
 info:[
  ["Mumbai's everyday lunch, born outside Dadar station in the 1960s when Ashok Vaidya started selling batata vada in a bun to mill workers. It costs less than a cup of coffee and comes with dry garlic chutney and a fried green chilli.",["ashok","aaswad","prakash"]],
  ["Pav bhaji was created for the textile mill workers, who needed a fast, filling meal after their shifts. Leftover vegetables were mashed on a griddle with butter and spices and eaten with toasted pav. Today it's served everywhere from beach stalls to restaurants.",["sardar","cannon","chowpatty","elco"]],
  ["The beach snack of Chowpatty and Juhu: puffed rice, sev, potato, onion and three chutneys tossed together in a paper cone and eaten quickly before it goes soft.",["chowpatty","swati","elco"]],
  ["Misal is a spicy sprouted-moth curry topped with farsan, onion and lemon, eaten with pav. Each Maharashtrian city has its own style; Mumbai's old Girgaon and Dadar canteens serve a fiery Kolhapuri-leaning version.",["aaswad","vinay","prakash"]],
  ["Mumbai's Irani cafes were opened by Zoroastrian migrants from Iran in the early 1900s. Their signature is bun maska, a soft bun split and slathered with butter, dipped into sweet milky chai. Many cafes have closed, so the survivors are worth a visit.",["kyani","yazdani","olympia"]],
  ["Bombil is Bombay duck, a soft fish found off the coast. It's split, coated in rava and chilli, and fried until crisp. The name probably comes from the old mail trains that smelled of dried fish: the Bombay Dak.",["trishna","mahesh","gajalee"]],
  ["A Parsi pulao with saffron rice, chicken or mutton, fried onions and tart dried barberries. Britannia's version, made from a family recipe, is one of the city's most famous plates.",["britannia","jimmyboy"]]
 ]
};
XDATA.delhi={
 places:[
  _P("rashtrapati","Rashtrapati Bhavan & Kartavya Path","heritage","Raisina Hill",28.6143,77.1994,"09:30","16:00",120,"morning",1,50,"m","The President's residence by Edwin Lutyens, at the head of the grand avenue to India Gate.","Book a slot online for the house and Mughal Gardens. The gardens are open in spring."),
  _P("banglasahib","Gurudwara Bangla Sahib","spiritual","Connaught Place",28.6262,77.2091,"00:00","23:59",60,"any",0,0,"m","Delhi's best-known gurudwara, with a golden dome, a sacred pool and a free kitchen for all.","Cover your head; scarves are provided. Have a meal at the langar."),
  _P("puranaqila","Purana Qila","heritage","Mathura Road",28.6096,77.2437,"07:00","17:00",75,"morning",1,30,"","A 16th-century fort with massive gates, a mosque and a boating lake.","The evening sound and light show tells Delhi's story."),
  _P("safdarjung","Safdarjung's Tomb","heritage","Jor Bagh",28.5893,77.2106,"07:00","17:00",45,"sunset",1,30,"","The last great Mughal garden tomb, from 1754.","Quieter than Humayun's Tomb, with lovely late light."),
  _P("rajghat","Raj Ghat","heritage","Ring Road",28.6406,77.2495,"06:00","18:00",40,"morning",0,0,"","A black marble platform marking the place of Mahatma Gandhi's cremation, in a peaceful park.","Shoes off. Combine with the Gandhi museum across the road."),
  _P("khanmarket","Khan Market","markets","Rabindra Nagar",28.6,77.227,"10:30","22:30",90,"evening",1,0,"","Delhi's poshest little market, with bookshops, boutiques and cafes upstairs.","Faqir Chand's bookshop has been here since 1951."),
  _P("sundernursery","Sunder Nursery","nature","Nizamuddin",28.5933,77.2443,"07:00","19:00",90,"morning",1,35,"","A restored Mughal garden park with tombs, lotus pools and a bird-filled nursery.","Weekend markets and concerts are often held here."),
  _P("tughlaqabad","Tughlaqabad Fort","heritage","Tughlaqabad",28.5134,77.2603,"07:00","17:00",90,"morning",1,25,"g","The ruined walls of a 14th-century city, left abandoned within years after a Sufi saint's curse.","Wear good shoes; it's rough ground and very sunny.",["solo","couple","friends"]),
  _P("ferozshah","Feroz Shah Kotla","heritage","Bahadur Shah Zafar Marg",28.6362,77.2453,"07:00","17:00",60,"any",1,25,"g","Ruins of the 14th-century city of Firozabad, with an Ashokan pillar and a tradition of letters to djinns.","Thursday afternoons, people leave written prayers here for the djinns.",["solo","couple","friends"]),
  _P("majnu","Majnu ka Tilla","experiences","North Delhi",28.702,77.227,"10:00","22:00",90,"any",0,0,"g","Delhi's Tibetan colony, with momos, thukpa, prayer flags and cafes along narrow lanes.","Laphing, a cold noodle dish, is the thing to try."),
  _P("dolls","Shankar's International Dolls Museum","art","ITO",28.629,77.24,"10:00","18:00",45,"any",1,25,"g","Over 6,000 dolls from 85 countries, collected by cartoonist K. Shankar Pillai.","Closed on Mondays.",["family","solo","couple"]),
  _P("khirki","Khirki Mosque","heritage","Saket",28.53,77.219,"07:00","18:00",30,"morning",0,0,"g","A fortress-like 14th-century mosque with latticed windows, hidden in an urban village.","Few visitors, so you may have it to yourself.",["solo","couple"]),
  _P("begumpur","Begumpur Mosque","heritage","Malviya Nagar",28.539,77.205,"07:00","18:00",30,"morning",0,0,"g","A huge 14th-century congregational mosque, now quiet and atmospheric.","Combine with Khirki Mosque nearby.",["solo","couple"]),
  _P("dariba","Dariba Kalan","markets","Chandni Chowk",28.6542,77.2321,"11:00","19:00",45,"any",0,0,"g","A Mughal-era lane of silversmiths and attar perfume shops off Chandni Chowk.","Gulabsingh Johrimal's 1816 attar shop is worth finding.",["solo","couple","friends"])
 ],
 food:[
  _F("motimahal","Moti Mahal","Daryaganj",28.644,77.24,"12:00-23:30","both","Restaurant","lunch,dinner",2,"The 1947 restaurant credited with inventing butter chicken and dal makhani","chicken,mutton"),
  _F("aljawahar","Al Jawahar","Jama Masjid",28.6505,77.2335,"07:00-23:30","nonveg","Restaurant","breakfast,lunch,dinner",1,"Mutton korma, nihari and tandoori near Karim's","chicken,mutton"),
  _F("kakedihatti","Kake Di Hatti","Fatehpuri",28.656,77.223,"11:00-23:00","veg","Restaurant","lunch,dinner",1,"Giant stuffed naans and dal makhani"),
  _F("sitaram","Sita Ram Diwan Chand","Paharganj",28.644,77.213,"08:00-18:00","veg","Street food","breakfast,lunch",1,"Chole bhature since 1950, often sold out by afternoon"),
  _F("shabrati","Haji Shabrati Nihari Wale","Chitli Qabar",28.6475,77.237,"06:00-10:00|17:00-22:00","nonveg","Street food","breakfast,dinner",1,"Slow-cooked nihari in the early morning","mutton"),
  _F("natrajdb","Natraj Dahi Bhalle","Chandni Chowk",28.6565,77.231,"10:30-22:30","veg","Street food","snacks",1,"Dahi bhalle and aloo tikki since 1940"),
  _F("gulati","Gulati","Pandara Road",28.605,77.231,"12:00-23:30","both","Restaurant","lunch,dinner",3,"Punjabi classics: butter chicken, dal and kebabs","chicken,mutton,seafood"),
  _F("kuremal","Kuremal Mohan Lal Kulfi","Chawri Bazar",28.648,77.228,"10:00-22:30","veg","Sweets","snacks,dinner",1,"Kulfi stuffed into whole fruits: mango, pomegranate and orange"),
  _F("bengalisweet","Bengali Sweet House","Bengali Market",28.629,77.234,"08:00-23:00","veg","Sweets","breakfast,lunch,snacks,dinner",1,"Chaat, chole bhature and sweets"),
  _F("rajinder","Rajinder Da Dhaba","Safdarjung Enclave",28.565,77.196,"18:00-23:30","nonveg","Street food","dinner",1,"Galouti, chicken tikka and butter chicken, served on the street","chicken,mutton"),
  _F("khanchacha","Khan Chacha","Khan Market",28.6,77.227,"12:00-23:00","nonveg","Street food","lunch,snacks,dinner",2,"Seekh and chicken tikka rolls","chicken,mutton"),
  _F("khemchand","Khemchand Daulat ki Chaat","Chandni Chowk",28.656,77.231,"08:00-14:00","veg","Street food","breakfast,snacks",1,"Winter-only cloud-light milk foam, sold from a cart"),
  _F("roshan","Roshan di Kulfi","Karol Bagh",28.651,77.19,"10:00-23:30","veg","Sweets","snacks,dinner",1,"Kulfi faluda and chole bhature")
 ],
 dishes:[
  _D("Dahi bhalle",1,"Soft lentil dumplings soaked in sweet yoghurt and topped with chutneys and spices.","Dahi bhalle are urad dal fritters soaked in water until spongy, then drowned in chilled whisked curd with tamarind chutney, roasted cumin and chilli. Natraj in Chandni Chowk has sold them since 1940 and still draws long queues.",["natrajdb","haldirams","bengalisweet","nathus"]),
  _D("Kulfi",1,"Dense frozen milk dessert, sometimes stuffed inside a whole mango or pomegranate.","Delhi's kulfi shops reduce milk for hours with sugar and cardamom before freezing it. Kuremal, in business since 1906, freezes it inside hollowed-out fruits. Roshan's in Karol Bagh serves it with faluda.",["kuremal","roshan","haldirams"]),
  _D("Seekh kebab & rolls",0,"Minced meat kebabs grilled on skewers, often wrapped in a paratha with onion and chutney.","Delhi's kebab culture comes from the Mughal kitchens of Old Delhi. Seekh kebabs are minced mutton or chicken with spices, pressed onto skewers and grilled over coal. Roll them in a roomali roti or paratha for a meal on the go.",["khanchacha","karims","aljawahar","bukhara"])
 ],
 info:[
  ["Fluffy fried bhature with spicy chickpea curry, Delhi's favourite heavy breakfast. Punjabi families brought it to Delhi after Partition in 1947, and it became a staple of the city's dhabas and sweet shops.",["sitaram","haldirams","nathus","bengalisweet"]],
  ["Paranthe Wali Gali in Chandni Chowk has been frying stuffed parathas in ghee since the 1870s, with fillings from potato to rabdi and banana. Elsewhere in Delhi, parathas are griddle-cooked with butter and eaten with curd and pickle.",["paranthe","kakedihatti","haldirams"]],
  ["Cubes of potato fried until crisp and tossed with chaat masala, lemon, chutneys and chilli. It's the simplest of Delhi's chaats and one of the best.",["nathus","bengalisweet","natrajdb"]],
  ["A winter-only Old Delhi dessert of milk whipped by hand into a light foam overnight, set by the morning dew and topped with saffron, sugar and pistachio. It melts the moment you eat it, and vendors sell out by noon. Available from roughly November to February.",["khemchand"]],
  ["Old Famous Jalebi Wala has been frying fat, ghee-soaked jalebis since 1884. Delhi's jalebis are thicker and juicier than in other cities, and they're often eaten hot with rabdi.",["jalebiwala","haldirams","bengalisweet","nathus"]],
  ["Butter chicken was created at Moti Mahal in the 1950s, when tandoori chicken leftovers were simmered in a tomato, butter and cream gravy. It's now Delhi's best-known dish worldwide. Eat it with butter naan.",["motimahal","gulati","rajinder"]],
  ["Nihari is a mutton stew slow-cooked overnight and eaten at dawn after morning prayers in Old Delhi. The name comes from nahar, the Arabic for day. It's rich, spicy and topped with ginger and lemon, and best with khamiri roti.",["shabrati","karims","aljawahar"]]
 ]
};
XDATA.bengaluru={
 places:[
  _P("stmary","St. Mary's Basilica","spiritual","Shivajinagar",12.9845,77.605,"06:00","20:00",40,"any",0,0,"","The city's oldest church, a Gothic basilica whose September feast draws huge crowds.","Combine with the Russell Market food lanes nearby."),
  _P("fort","Bangalore Fort","heritage","KR Market",12.9629,77.576,"08:30","17:30",30,"morning",0,0,"","What's left of Kempe Gowda's 1537 mud fort, rebuilt in stone by Hyder Ali.","Small, so combine with Tipu's Summer Palace and KR Market."),
  _P("gavi","Gavi Gangadhareshwara Temple","spiritual","Gavipuram",12.9483,77.564,"07:00","20:00",40,"any",0,0,"","A cave temple carved into rock, where the sun lights the Shiva linga each year on Makar Sankranti.","Mid-January brings huge crowds for the sunlight event."),
  _P("bannerghatta","Bannerghatta Biological Park","nature","Bannerghatta",12.8,77.577,"09:30","17:00",240,"morning",2,150,"","A national park on the city's edge, with a lion and tiger safari and a butterfly park.","Closed on Tuesdays. Allow half a day; it's about an hour from the centre.",["family","friends","couple"]),
  _P("ubcity","UB City","markets","Vittal Mallya Road",12.9718,77.596,"11:00","23:00",90,"evening",3,0,"","The city's luxury mall and dining court, with rooftop bars and terraces.","Best for evening drinks and dinner.",["couple","friends","business"]),
  _P("sankey","Sankey Tank","nature","Malleshwaram",13.009,77.574,"06:00","20:00",45,"morning",0,0,"","A lake built in 1882 to supply water to the city, now ringed by a jogging path.","Early mornings are lovely and full of birds."),
  _P("hal","HAL Aerospace Museum","experiences","Old Airport Road",12.952,77.681,"09:00","17:00",90,"any",1,50,"","India's aviation story, with old fighter jets and helicopters on display outdoors.","Good with kids. Closed on Mondays.",["family","friends","solo"]),
  _P("mgroad","MG Road & Brigade Road","markets","MG Road",12.974,77.607,"11:00","23:00",90,"evening",1,0,"","The city's central high street, with shops, old pubs and the metro above.","Evenings are buzzing. Walk down to Church Street from here."),
  _P("venkatappa","Venkatappa Art Gallery & Government Museum","art","Kasturba Road",12.974,77.596,"10:00","17:00",75,"any",1,20,"","One of India's oldest museums, with Hoysala sculpture, and a gallery of K. Venkatappa's work next door.","Closed on Mondays. It's right by Cubbon Park."),
  _P("planetarium","Jawaharlal Nehru Planetarium","experiences","Sri T. Chowdaiah Road",12.985,77.589,"10:30","17:30",60,"any",1,75,"","Sky theatre shows in English and Kannada, plus science exhibits.","Check show timings; they run a few times a day.",["family","friends","solo"]),
  _P("rangoli","Rangoli Metro Art Center","art","MG Road",12.975,77.606,"10:00","20:00",30,"any",0,0,"g","A free gallery and performance space below the MG Road metro, with local art shows.","Look for weekend craft markets.",["solo","couple","friends"]),
  _P("malleshwaram","Malleshwaram 8th Cross","markets","Malleshwaram",13.004,77.57,"09:00","21:00",75,"morning",0,0,"g","Old Bengaluru's bazaar street of flower sellers, silk sarees, temples and darshinis.","Pair it with breakfast at Veena Stores or CTR."),
  _P("imemuseum","Indian Music Experience Museum","art","JP Nagar",12.901,77.587,"10:00","18:00",120,"any",2,250,"g","An interactive museum of Indian music, from Carnatic to film songs, with instruments to play.","Closed on Mondays. Great for music lovers and families."),
  _P("ragigudda","Ragigudda Anjaneya Temple","spiritual","Jayanagar",12.915,77.588,"06:00","21:00",40,"sunset",0,0,"gs","A hilltop Hanuman temple on a rocky outcrop, with views over south Bengaluru.","There are steps up to the shrine."),
  _P("dharmaraya","Sri Dharmaraya Swamy Temple","spiritual","Thigalarpet",12.963,77.578,"06:00","20:00",30,"any",0,0,"g","An 800-year-old temple and the heart of the Bengaluru Karaga festival.","The Karaga procession happens on the full moon in March or April.",["solo","couple"]),
  _P("avenueroad","Avenue Road book street","markets","Chickpet",12.968,77.578,"10:00","20:00",60,"any",0,0,"g","Old Bengaluru's second-hand book lane, packed with textbooks, novels and rare finds.","Sunday is busiest.",["solo","couple","friends"])
 ],
 food:[
  _F("brahmins","Brahmin's Coffee Bar","Basavanagudi",12.944,77.57,"06:00-12:00|15:00-19:30","veg","Restaurant","breakfast,snacks",1,"Idli, vada, khara bath and filter coffee, eaten standing"),
  _F("veena","Veena Stores","Malleshwaram",13.001,77.57,"07:00-12:30|16:00-20:30","veg","Street food","breakfast,snacks",1,"Soft idli and vada with coconut chutney"),
  _F("koshys","Koshy's","St Marks Road",12.973,77.6,"09:00-23:00","both","Cafe","breakfast,lunch,dinner",2,"A 1940 cafe of writers and politicians, with fish and chips and appam","chicken,mutton,seafood"),
  _F("nagarjuna","Nagarjuna","Residency Road",12.97,77.608,"12:00-16:00|19:00-23:00","both","Restaurant","lunch,dinner",2,"Andhra meals on a banana leaf and fiery chicken biryani","chicken,mutton,seafood"),
  _F("empire","Empire Restaurant","Church Street",12.975,77.605,"11:00-01:00","both","Restaurant","lunch,dinner",1,"Ghee rice, Kerala parotta and kebabs till late","chicken,mutton"),
  _F("janatha","Hotel Janatha","Malleshwaram",13.005,77.571,"07:00-12:00|15:30-21:00","veg","Restaurant","breakfast,snacks",1,"Crisp masala dosa and filter coffee"),
  _F("airlines","Airlines Hotel","Lavelle Road",12.97,77.597,"06:30-22:30","veg","Restaurant","breakfast,lunch,snacks,dinner",1,"Masala dosa and coffee under a banyan tree since 1968"),
  _F("cornerhouse","Corner House","Residency Road",12.969,77.604,"11:00-23:30","veg","Sweets","snacks,dinner",1,"Death by Chocolate, the city's famous sundae"),
  _F("hallimane","Halli Mane","Malleshwaram",13.004,77.569,"07:00-22:30","veg","Restaurant","breakfast,lunch,dinner",1,"Village-style Karnataka food: ragi mudde and akki roti"),
  _F("truffles","Truffles","St Marks Road",12.969,77.602,"11:00-23:00","both","Cafe","lunch,dinner",2,"Bengaluru's favourite burger cafe","chicken,mutton"),
  _F("fanoos","Hotel Fanoos","Frazer Town",12.999,77.613,"12:00-01:00","nonveg","Restaurant","lunch,dinner",1,"Shawarma, kebabs and biryani in the city's Ramzan food street","chicken,mutton"),
  _F("taaza","Taaza Thindi","Jayanagar",12.93,77.58,"06:30-12:00|16:00-21:00","veg","Street food","breakfast,snacks",1,"Quick tiffin: thatte idli, bisi bele bath and kesari bath"),
  _F("srikrishna","Sri Krishna Sweets","Indiranagar",12.978,77.64,"09:00-22:00","veg","Sweets","snacks",1,"Melt-in-the-mouth Mysore pak")
 ],
 dishes:[
  _D("Mysore pak",1,"A rich sweet of gram flour, ghee and sugar, either crumbly or soft and fudgy.","Mysore pak was invented in the kitchens of the Mysore Palace in the 1930s by the royal cook Kakasura Madappa. The old style is porous and crumbly; the newer soft version is almost pure ghee. Every Bengaluru sweet shop has its own take.",["srikrishna","mtr"]),
  _D("Akki roti",1,"Rice-flour flatbread with onion, dill and chilli, patted out by hand and cooked on a griddle.","Akki roti is home food across Karnataka. The dough is pressed thin on a banana leaf, cooked slowly and eaten with chutney or ennegai, a stuffed brinjal curry.",["hallimane","taaza"]),
  _D("Chow chow bath",1,"A breakfast pair of spicy khara bath and sweet kesari bath, served side by side.","Chow chow means mixed. Khara bath is spicy semolina upma with vegetables, and kesari bath is saffron semolina halwa. Together they're the classic Bengaluru breakfast plate.",["brahmins","mtr","airlines","taaza"])
 ],
 info:[
  ["Bengaluru's masala dosa is crisp, reddish from a chutney smeared inside, and filled with a soft potato palya. Vidyarthi Bhavan has been making it since 1943 and still serves it on plates balanced along the waiter's arm.",["vidyarthi","ctr","mtr","janatha"]],
  ["Rava idli was born during the Second World War, when rice was scarce and MTR started steaming semolina instead. It's soft, studded with cashews and curry leaves, and served with sagu and ghee.",["mtr","airlines","ctr"]],
  ["Benne means butter in Kannada, and this dosa is crisp outside, soft inside and dripping with it. The style comes from Davanagere, but Bengaluru's CTR made its own version famous.",["ctr","vidyarthi","rameshwaram"]],
  ["A one-pot dish of rice, lentils and vegetables cooked with tamarind and a special spice powder, finished with ghee and boondi. The name means hot lentil rice.",["mtr","airlines","taaza"]],
  ["South Indian filter coffee is brewed slowly through a metal filter, mixed with hot milk and sugar, and frothed by pouring it from a height between a tumbler and a davara. Bengaluru's old darshinis serve it in steel tumblers.",["brahmins","mtr","vidyarthi","airlines"]],
  ["Balls of finger-millet dough, swallowed rather than chewed, and dipped in sambar, saaru or a spicy chicken curry. It's farmers' food that keeps you going for hours and is very healthy.",["hallimane","shivaji"]],
  ["Biryani served in a leaf bowl, made with short-grain jeera samba rice and lots of green herbs. The military hotels started serving it to soldiers and workers decades ago.",["shivaji","meghana","nagarjuna","fanoos"]]
 ]
};
XDATA.chennai={
 places:[
  _P("valluvar","Valluvar Kottam","heritage","Nungambakkam",13.05,80.241,"08:00","18:00",45,"any",1,20,"","A memorial to the poet Thiruvalluvar, with a 39-metre stone chariot.","His 1,330 couplets are carved into the walls."),
  _P("vivekananda","Vivekananda House","heritage","Marina",13.049,80.28,"10:00","19:00",45,"any",1,20,"","The old Ice House where Swami Vivekananda stayed in 1897, now a museum.","Closed on Wednesdays. Across the road from the beach."),
  _P("thousandlights","Thousand Lights Mosque","spiritual","Anna Salai",13.059,80.256,"05:00","21:00",30,"any",0,0,"","A many-domed mosque named after the thousand lamps once lit in its assembly hall.","Non-Muslim visitors are welcome outside prayer times. Dress modestly."),
  _P("theosophical","Theosophical Society Gardens","nature","Adyar",13.012,80.269,"08:30","10:00",75,"morning",0,0,"","Peaceful gardens on the Adyar estuary, home to the famous Adyar banyan tree.","Open only briefly in the morning (and some afternoons). Closed on Sundays.",["solo","couple","family"]),
  _P("guindy","Guindy National Park","nature","Guindy",13.004,80.233,"09:00","17:30",90,"morning",1,30,"","A rare national park inside a city, with blackbuck, spotted deer and a snake park next door.","Closed on Tuesdays.",["family","solo","friends"]),
  _P("highcourt","Madras High Court","heritage","Parrys",13.087,80.287,"10:00","17:00",30,"any",0,0,"","An 1892 Indo-Saracenic court complex, one of the largest in the world.","View it from outside; heritage tours run on some days."),
  _P("vadapalani","Vadapalani Murugan Temple","spiritual","Vadapalani",13.052,80.212,"05:30","21:00",45,"morning",0,0,"","A popular Murugan temple and a favourite for weddings.","Dress modestly."),
  _P("ashtalakshmi","Ashtalakshmi Temple","spiritual","Besant Nagar",12.998,80.273,"06:30","21:00",40,"evening",0,0,"","A multi-tiered temple to the eight forms of Lakshmi, beside the sea.","Combine with an evening at Elliot's Beach."),
  _P("pondybazaar","Pondy Bazaar","markets","T. Nagar",13.041,80.24,"10:00","22:00",75,"evening",0,0,"","A pedestrianised shopping street for clothes, accessories and street food.","Evenings are buzzing."),
  _P("lighthouse","Marina Lighthouse","experiences","Marina",13.04,80.279,"10:00","17:00",40,"any",1,50,"","A working lighthouse with a viewing gallery high above the Marina.","Closed on Mondays. Lift to the top."),
  _P("railmuseum","Chennai Rail Museum","experiences","Perambur",13.11,80.22,"10:00","17:30",75,"any",1,50,"","Steam engines and old coaches in an outdoor museum, with a toy train ride.","Closed on Mondays. Good with kids.",["family","friends"]),
  _P("cholamandal","Cholamandal Artists' Village","art","Injambakkam",12.838,80.248,"10:00","18:00",75,"any",1,50,"g","An artists' commune by the sea, started in 1966, with galleries and studios.","On the East Coast Road, so combine with DakshinaChitra.",["solo","couple","friends"]),
  _P("kasimedu","Kasimedu fishing harbour","experiences","Royapuram",13.128,80.295,"04:30","08:00",60,"morning",0,0,"g","Chennai's busiest fish market at dawn, with boats landing tuna, seer fish and crabs.","Go very early and wear shoes you don't mind getting wet.",["solo","friends"]),
  _P("armenian","Armenian Church","heritage","George Town",13.093,80.29,"09:30","14:30",30,"any",0,0,"g","A quiet 1772 church with a free-standing bell tower, a reminder of Madras's Armenian traders.","Small and peaceful.",["solo","couple"]),
  _P("georgetown","George Town","markets","George Town",13.095,80.286,"10:00","20:00",90,"morning",0,0,"g","The old 'Black Town' of Madras, a grid of wholesale markets, temples and colonial buildings.","Join a heritage walk to make sense of it.",["solo","friends","couple"]),
  _P("marundeeswarar","Marundeeswarar Temple","spiritual","Thiruvanmiyur",12.984,80.26,"05:30","21:00",40,"morning",0,0,"g","An ancient Shiva temple linked to healing, praised in Tamil hymns over 1,000 years old.","Dress modestly.",["solo","couple","family"]),
  _P("tholkappia","Tholkappia Poonga (Adyar Eco Park)","nature","Adyar",13.016,80.261,"07:00","10:00",60,"morning",1,20,"g","A restored wetland on the Adyar creek with birdwatching trails.","Opening hours are short; book or check ahead.",["solo","couple","family"])
 ],
 food:[
  _F("karpagambal","Karpagambal Mess","Mylapore",13.034,80.269,"06:30-21:30","veg","Restaurant","breakfast,lunch,snacks,dinner",1,"Old Mylapore tiffin: pongal, adai avial and filter coffee"),
  _F("rayars","Rayar's Mess","Mylapore",13.033,80.268,"06:30-10:00|15:30-20:00","veg","Street food","breakfast,snacks",1,"A tiny cash-only canteen for idli, pongal and coffee"),
  _F("kalathi","Kalathi Rose Milk","Mylapore",13.0335,80.2695,"10:00-22:00","veg","Sweets","snacks",1,"Chilled rose milk, a Chennai institution near Kapaleeshwarar"),
  _F("anjappar","Anjappar","Nungambakkam",13.061,80.241,"12:00-16:00|19:00-23:00","nonveg","Restaurant","lunch,dinner",2,"Chettinad pepper chicken and mutton chukka","chicken,mutton,seafood"),
  _F("juniorkuppanna","Junior Kuppanna","T. Nagar",13.043,80.235,"12:00-16:00|19:00-23:00","nonveg","Restaurant","lunch,dinner",2,"Kongu-style meals on a banana leaf and kothu parotta","chicken,mutton,egg"),
  _F("dakshin","Dakshin","Guindy",13.01,80.221,"12:30-15:00|19:00-23:30","both","Fine dining","lunch,dinner",3,"Fine South Indian dining from all four southern states","chicken,mutton,seafood"),
  _F("amethyst","Amethyst","Royapettah",13.052,80.26,"10:00-23:00","both","Cafe","breakfast,lunch,dinner",3,"A garden cafe in a colonial bungalow","chicken,egg"),
  _F("marinasundal","Marina Beach sundal stalls","Marina",13.05,80.282,"16:00-22:00","veg","Street food","snacks",1,"Sundal, murukku and bajji from beach carts"),
  _F("grandsweets","Grand Sweets & Snacks","Adyar",13.006,80.257,"07:00-21:00","veg","Sweets","breakfast,lunch,snacks",1,"Puliyodarai, murukku and South Indian sweets to take away"),
  _F("velu","Velu Military Hotel","Teynampet",13.05,80.235,"12:00-16:00|19:00-23:00","nonveg","Restaurant","lunch,dinner",1,"No-frills military hotel for mutton biryani and chicken fry","chicken,mutton"),
  _F("mathsya","Mathsya","Egmore",13.079,80.26,"07:00-22:30","veg","Restaurant","breakfast,lunch,dinner",1,"Udupi-style meals and adai avial"),
  _F("a2b","A2B (Adyar Ananda Bhavan)","T. Nagar",13.04,80.234,"07:00-22:30","veg","Restaurant","breakfast,lunch,snacks,dinner",1,"Reliable tiffin, meals and sweets")
 ],
 dishes:[
  _D("Kothu parotta",0,"Shredded flaky parotta stir-fried on a hot griddle with egg, meat or vegetables and salna.","The name comes from kothu, to mince. The cook chops the parotta on the griddle with two steel blades, making a rhythmic clanging you can hear down the street. It started in Madurai and is now everywhere in Chennai at night.",["juniorkuppanna","velu","anjappar"]),
  _D("Rose milk",1,"Chilled milk sweetened with rose syrup, Chennai's pink summer cooler.","Every Chennai kid grew up on rose milk. Kalathi's near the Kapaleeshwarar Temple has served it since 1945, and on hot afternoons the counter is three deep.",["kalathi","a2b"]),
  _D("Adai avial",1,"A thick lentil-and-rice dosa served with avial, a coconut and mixed-vegetable stew.","Adai is protein-rich and slightly coarse, made from several lentils, rice and red chilli. Avial is a mild Kerala-style curry of vegetables in coconut and curd. Together they're a classic Mylapore tiffin.",["mathsya","karpagambal","saravana","sangeetha"])
 ],
 info:[
  ["Chennai's breakfast: soft steamed rice-and-lentil cakes with sambar and coconut chutney. Ratna Cafe in Triplicane is famous for drowning them in sambar, and Murugan Idli Shop for keeping them soft with four chutneys.",["ratna","murugan","saravana","sangeetha"]],
  ["Rice and moong dal cooked soft, tempered with black pepper, cumin, cashews and ghee. It's served as temple prasadam and as a breakfast across Tamil Nadu, especially in the month of Margazhi.",["rayars","karpagambal","saravana","a2b"]],
  ["Chennai's coffee is made with chicory-blended powder in a brass filter. It's served frothy in a tumbler and davara. Mylapore's old messes still make it the traditional way.",["karpagambal","saravana","ratna","a2b"]],
  ["Chickpeas or lentils tempered with mustard, curry leaves and coconut, sold in paper cones on the beach. It's also a temple offering during Navaratri.",["marinasundal"]],
  ["Slices of chilli, onion or raw banana dipped in gram-flour batter and fried. Jannal Kadai serves them through a window in Mylapore, and Marina's carts serve them at sunset.",["jannal","marinasundal"]],
  ["Born at Buhari Hotel in 1965, chicken 65 is deep-fried chicken spiced with chilli, ginger and curry leaves. Nobody agrees on why it's called 65, but every Chennai restaurant serves it.",["buhari","anjappar","juniorkuppanna","velu"]],
  ["Chettinad food comes from the Chettiar merchant community of southern Tamil Nadu, famous for freshly ground spices like kalpasi (stone flower), marathi mokku and black pepper. Their chicken curry is aromatic, hot and deep brown.",["ponnusamy","anjappar","velu","dakshin"]]
 ]
};
/* merge */
Object.entries(XDATA).forEach(([cid,x])=>{const d=DATA[cid];if(!d)return;d.places.push(...x.places);d.food.push(...x.food);
  (x.info||[]).forEach(([more,at],i)=>{if(d.dishes[i])Object.assign(d.dishes[i],{more,at})});d.dishes.push(...x.dishes);
  d.dishes.forEach(dd=>{if(dd.at&&dd.at.length&&!dd.where)dd.where=dd.at.map(id=>(d.food.find(f=>f.id===id)||{}).name).filter(Boolean).slice(0,2).join(" or ")})});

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
Object.assign(DATA,{
 surat:{id:"surat",name:"Surat",state:"Gujarat",tag:"Diamonds, textiles and the best street food in Gujarat",
  intro:"A trading port since the Mughals, now the city that cuts most of the world's diamonds and weaves its saris. Locals say 'Surat nu jaman, Kashi nu maran': eat in Surat, die in Kashi.",
  lang:"gu",langName:"Gujarati, with a distinct Surti accent",
  places:[
   _P("castle","Surat Castle","heritage","Chowk",21.1959,72.8183,"10:00","18:00",60,"morning",1,null,"m","A 1540s fort on the Tapi, built against Portuguese raids and restored in 2022 with a small museum.","Closed on Mondays. The rooftop looks over the river and old city."),
   _P("dumas","Dumas Beach","nature","Dumas",21.0756,72.7128,"06:00","21:00",90,"sunset",0,0,"m","A black-sand beach on the Arabian Sea, famous for tomato bhajia stalls and its ghost stories.","Swimming isn't safe. Come for sunset and leave before dark."),
   _P("dutchgarden","Dutch Garden","heritage","Nanpura",21.1874,72.8158,"06:00","21:00",40,"evening",0,0,"","A riverside garden around old Dutch tombs, a reminder of Surat's 17th-century trading houses.","Pleasant in the evening along the Tapi."),
   _P("gopitalav","Gopi Talav","heritage","Gopipura",21.1895,72.829,"09:00","21:00",45,"evening",1,null,"","A 1510 lake built by a merchant named Gopi, restored as a park with lights and boating.","Evenings have a light show."),
   _P("sciencecentre","Surat Science Centre","experiences","City Light",21.162,72.7906,"10:30","17:30",120,"any",1,null,"","Science galleries, a planetarium and the Sardar Vallabhbhai Patel museum under one roof.","Closed on Mondays. Good with kids.",["family","friends","solo"]),
   _P("aquarium","Jagdish Chandra Bose Aquarium","experiences","Adajan",21.1945,72.7935,"10:00","19:00",60,"any",1,null,"","A large public aquarium with marine and freshwater galleries.","Closed on Mondays. Weekends are crowded.",["family","friends","couple"]),
   _P("ambikaniketan","Ambika Niketan Temple","spiritual","Athwalines",21.1795,72.8061,"06:00","21:00",40,"evening",0,0,"","A riverside temple to Goddess Ambika, busy during Navratri.","Pair it with the Athwalines food stalls."),
   _P("iskcon","ISKCON Surat","spiritual","Jahangirpura",21.2155,72.7856,"04:30","21:00",45,"evening",0,0,"","A large Radha-Krishna temple by the Tapi with a Govinda's restaurant.","The evening aarti around 7 PM is lively."),
   _P("chintamani","Chintamani Jain Temple","spiritual","Shahpore",21.196,72.823,"06:00","20:00",40,"morning",0,0,"","A 17th-century Jain temple known for its painted wooden ceilings and carved panels.","Leather is not allowed inside."),
   _P("swaminarayan","BAPS Swaminarayan Mandir","spiritual","Adajan",21.1925,72.796,"07:00","20:00",40,"evening",0,0,"","A carved stone temple with gardens and an evening aarti.","Dress modestly; phones may need to be deposited."),
   _P("sarthana","Sarthana Nature Park","nature","Sarthana",21.226,72.914,"09:00","17:00",120,"morning",1,null,"","Surat's zoo and nature park, with big cats, birds and shaded walking paths.","Closed on Mondays.",["family","friends"]),
   _P("riverfront","Tapi Riverfront","nature","Adajan",21.199,72.8,"06:00","22:00",45,"evening",0,0,"","A promenade along the Tapi with views of the city's bridges.","Evenings are breezy and busy with families."),
   _P("athwalines","Athwalines Chowpati","experiences","Athwalines",21.181,72.807,"17:00","23:30",75,"evening",0,0,"m","The riverside strip where Surat goes out to eat: chaat, ice dish, cold coco and corn.","Go hungry after 7 PM."),
   _P("chauta","Chauta Bazaar","markets","Chowk",21.1955,72.824,"10:00","21:00",75,"any",0,0,"m","The old city's bazaar for clothes, steel utensils and the famous ghari sweet shops.","Combine with Surat Castle next door."),
   _P("textile","Ring Road Textile Markets","markets","Ring Road",21.188,72.842,"10:00","19:00",90,"any",0,0,"","Hundreds of wholesale shops selling saris and fabric by the metre; Surat makes much of India's synthetic cloth.","Mostly wholesale, but many shops sell single pieces."),
   _P("hirabazaar","Mahidharpura Hira Bazaar","experiences","Mahidharpura",21.198,72.831,"10:00","13:00",30,"morning",0,0,"","The street diamond market, where traders deal in paper packets of stones on the pavement.","Watch from a distance; it's a working market, not a show."),
   _P("diamondbourse","Surat Diamond Bourse","experiences","Khajod",21.1338,72.7432,"10:00","18:00",30,"any",0,0,"","One of the world's largest office buildings, opened in 2023 for the diamond trade.","Visitors usually see it from outside; entry needs permission.",["solo","business","friends"]),
   _P("sanjeevkumar","Sanjeev Kumar Auditorium","art","Pal",21.1885,72.785,"10:00","21:00",60,"evening",1,null,"","A striking modern auditorium named after the Surat-born film actor, with plays and concerts.","Check what's on before you go.",["couple","friends","solo"]),
   _P("amazia","Amazia Water Park","experiences","Magdalla",21.129,72.789,"11:00","18:00",240,"any",3,null,"","A large water park with slides and wave pools, popular in summer.","Book online ahead on weekends.",["family","friends"]),
   _P("dandi","Dandi Salt March Memorial","heritage","Dandi (45 km)",20.889,72.802,"09:00","18:00",120,"morning",1,null,"m","The memorial where Gandhi's 1930 Salt March ended, with statues of the 80 marchers and solar salt pans.","A half-day trip south of Surat. Closed on Mondays."),
   _P("cemeteries","English & Dutch Cemeteries","heritage","Katargam",21.207,72.828,"09:00","17:00",45,"morning",0,0,"g","Grand 17th-century tombs of European merchants, among the oldest colonial graves in India.","Ask the caretaker to open the gate.",["solo","couple"]),
   _P("mughalsarai","Mughal Sarai","heritage","Chowk",21.1938,72.827,"10:00","17:00",20,"any",0,0,"g","A 1644 travellers' inn for Haj pilgrims, now the municipal office.","View the facade; it's a working office inside.",["solo","couple"]),
   _P("atashbehram","Modi Atash Behram","spiritual","Saiyedpura",21.201,72.829,"07:00","19:00",20,"morning",0,0,"g","An 1823 Parsi fire temple, a reminder of Surat's old Parsi community.","Non-Parsis can't enter, but the street of Parsi houses around it is lovely.",["solo","couple"]),
   _P("gopipura","Gopipura Jain lanes","heritage","Gopipura",21.1915,72.825,"07:00","20:00",60,"morning",0,0,"g","Narrow lanes of old Jain temples and wooden havelis in Surat's oldest quarter.","Best on foot in the morning; finish with locho nearby.",["solo","couple","friends"]),
   _P("bhagal","Bhagal old-city food lanes","experiences","Bhagal",21.196,72.826,"18:00","23:30",75,"evening",0,0,"g","Old Surat's evening food streets, busiest during Ramzan, with kebabs, khausa and sweets.","Go with an appetite and small change.",["friends","solo","couple"]),
   _P("rander","Rander old town","heritage","Rander",21.221,72.793,"09:00","19:00",60,"morning",0,0,"g","A riverside town older than Surat itself, with an old Jama Masjid and a Burmese food tradition.","Try khausa, the Burmese noodle dish brought back by traders.",["solo","friends"]),
   _P("suvali","Suvali Beach","nature","Suvali",21.06,72.64,"07:00","18:30",90,"sunset",0,0,"g","A quiet beach beyond the port, with dark sand and casuarina trees.","There are few facilities; carry water.",["couple","friends","solo"]),
   _P("ubharat","Ubharat Beach","nature","Ubharat",21.023,72.714,"07:00","18:30",90,"sunset",0,0,"g","A calmer beach than Dumas, lined with casuarina groves.","Good for a weekday sunset.",["couple","friends","family"]),
   _P("hazira","Hazira mangroves","nature","Hazira",21.095,72.64,"07:00","18:00",60,"morning",0,0,"g","Mangrove creeks and birdlife at the mouth of the Tapi, near the industrial port.","Early mornings are best for birds.",["solo","friends"]),
   _P("gaviyar","Gaviyar Lake","nature","Gaviyar",21.126,72.76,"06:30","18:30",60,"morning",0,0,"g","A wetland on the city's edge that draws migratory birds in winter.","Bring binoculars, November to February.",["solo","couple"])
  ],
  food:[
   _F("janilocho","Jani Locho & Khaman House","Gopipura",21.1925,72.8255,"07:00-21:30","veg","Street food","breakfast,snacks",1,"The name for locho, a soft steamed gram-flour dish"),
   _F("jalaramlocho","Jalaram Locho & Rasawala Khaman","Chowk",21.19,72.822,"07:00-21:00","veg","Street food","breakfast,snacks",1,"Locho, rasawala khaman and sev khamani"),
   _F("gopallocho","Gopal Locho","Nanpura",21.186,72.818,"07:00-21:00","veg","Street food","breakfast,snacks",1,"Locho and sev khamani"),
   _F("surtikhaman","Surti Khaman & Farsan Mart","Bhagal",21.195,72.826,"07:00-21:30","veg","Street food","breakfast,snacks",1,"Sev khamani, khaman and farsan"),
   _F("gdada","G Dada","Varachha",21.205,72.845,"11:00-22:00","veg","Restaurant","lunch,dinner",1,"Surti undhiyu, especially in winter"),
   _F("jalaramkhichdi","Jalaram Khichdi","Athwa",21.183,72.811,"11:00-23:00","veg","Restaurant","lunch,dinner",1,"Khichdi, kadhi and undhiyu"),
   _F("harikrushna","Harikrushna Restaurant","Majura Gate",21.183,72.82,"11:00-15:30|19:00-23:00","veg","Thali","lunch,dinner",2,"Gujarati meals and seasonal undhiyu"),
   _F("kansar","Kansar Gujarati Thali","Majura Gate",21.181,72.821,"11:00-15:30|19:00-23:00","veg","Thali","lunch,dinner",2,"Unlimited Surti-Gujarati thali"),
   _F("jamnadas","Jamnadas Ghariwala","Chauta Bazaar",21.1955,72.8235,"08:00-22:00","veg","Sweets","snacks",1,"Ghari, the ghee-rich Surti sweet, since 1838"),
   _F("chirag","Chirag Nankhatai","Gopipura",21.192,72.826,"09:00-21:00","veg","Sweets","snacks",1,"Fresh nankhatai biscuits from a wood oven"),
   _F("aone","A-One Cold Coco","Chowk Bazar",21.196,72.822,"11:00-23:30","veg","Sweets","snacks,dinner",1,"Thick, chilled Surti cold coco"),
   _F("maakhanbhog","Maakhan Bhog","Chowk Bazar",21.1958,72.8222,"10:00-23:00","veg","Sweets","snacks,dinner",1,"Sweets and the pista lounge drink"),
   _F("mahesh","Mahesh Pav Bhaji","Ghod Dod Road",21.177,72.807,"17:00-23:30","veg","Street food","snacks,dinner",1,"Buttery pav bhaji"),
   _F("rajuchacha","Raju Chacha Vada Pav","Adajan",21.195,72.795,"11:00-22:30","veg","Street food","snacks",1,"Surat's favourite vada pav"),
   _F("kutchiking","Kutchi King","Varachha",21.208,72.842,"10:00-22:30","veg","Street food","snacks",1,"Hot bhajia and dabeli"),
   _F("dattatrey","Dattatrey Ponk Vada","Adajan",21.197,72.8,"16:00-22:00","veg","Street food","snacks",1,"Ponk vada, mostly in winter"),
   _F("motiram","Motiram Khaja","Chowk",21.1952,72.8228,"09:00-21:00","veg","Sweets","snacks",1,"Flaky Surti khaja"),
   _F("dumasbhajia","Dumas beach bhajia stalls","Dumas",21.0765,72.7135,"16:00-21:00","veg","Street food","snacks",1,"Tameta bhajia (stuffed tomato fritters) and roasted corn"),
   _F("khausa","Rander Road khausa stalls","Rander Road",21.215,72.795,"18:00-23:30","both","Street food","dinner",1,"Khausa, the Burmese-style noodle dish, with egg or chicken","egg,chicken"),
   _F("chowpati","Surat Chowpati stalls","Near Surat Castle",21.1965,72.8178,"17:00-23:30","veg","Street food","snacks,dinner",1,"Alu puri, ponk and ice dish by the river"),
   _F("bbqsurat","Barbeque Nation","Vesu",21.145,72.775,"12:00-15:30|18:30-23:00","both","Restaurant","lunch,dinner",2,"Grill-at-table kebabs and buffets","chicken,mutton,seafood")
  ],
  dishes:[
   _D("Locho",1,"A soft, steamed gram-flour dish topped with butter, sev, onion and a special masala.","Locho was born when a batch of khaman batter went wrong and came out loose and gooey; Surat liked it better. It's eaten for breakfast, topped with oil or butter, spiced powder, sev and onion, with green chutney and fried chillies on the side.",["janilocho","jalaramlocho","gopallocho","surtikhaman"]),
   _D("Surti undhiyu",1,"Surat's winter one-pot of yam, beans, baby brinjal and methi dumplings, greener and spicier than Ahmedabad's.","Surti undhiyu uses fresh green garlic, coriander and coconut and is cooked upside down in an earthen pot. Families queue for it on Uttarayan (14 January), and shops sell it by the kilo all winter.",["gdada","jalaramkhichdi","harikrushna","kansar"]),
   _D("Ghari",1,"A rich round sweet of puri dough filled with mawa and dry fruit, coated in ghee.","Ghari was created in 1857, legend says, to give energy to soldiers in the revolt. It's eaten on Chandani Padvo, the day after Sharad Purnima, when Surat buys tonnes of it in one day.",["jamnadas","maakhanbhog","motiram"]),
   _D("Sev khamani",1,"Crumbled khaman tossed with garlic, chilli, pomegranate and fine sev.","Sev khamani turns leftover khaman into a tangy, sweet and spicy snack. It's a Surti speciality served from morning to night.",["jalaramlocho","gopallocho","surtikhaman"]),
   _D("Rasawala khaman",1,"Soft khaman soaked in a thin, sweet-sour curry.","Surat's twist on khaman: pieces swim in a tangy gravy, and you eat them with a spoon. It's a breakfast favourite.",["jalaramlocho","surtikhaman","janilocho"]),
   _D("Ponk vada",1,"Crisp fritters made with ponk, tender green sorghum available only in winter.","Ponk is roasted sorghum grain picked young in December and January. Surat celebrates it with ponk nagars, temporary food courts serving ponk with lemon-pepper sev and garlic chutney, and ponk vada.",["dattatrey","chowpati"]),
   _D("Alu puri",1,"Flat puris topped with spiced peas, chutney and sev.","Surti alu puri is a flat, crisp puri covered with a peas and potato mixture, chutneys and onion. It's a cheap evening snack sold across the old city.",["chowpati","surtikhaman"]),
   _D("Cold coco",1,"A thick, chocolatey chilled drink, a Surti summer ritual.","Cold coco is milk thickened with cocoa and sugar, then chilled until almost a shake. Chowk Bazar's shops serve it in tall glasses late into the night.",["aone","maakhanbhog","chowpati"]),
   _D("Khausa",0,"A Burmese-style noodle dish with a coconut curry and crunchy toppings.","Surat's Muslim traders who worked in Burma (Myanmar) brought back khow suey, which became khausa. It's served with boiled egg or chicken, fried garlic, onions and lemon, mainly around Rander.",["khausa"]),
   _D("Tameta bhajia",1,"Tomato slices stuffed with spice, dipped in batter and fried, sold on Dumas beach.","Dumas beach is lined with stalls frying bhajia of tomato, potato and chilli. Eat them with green chutney as the sun goes down.",["dumasbhajia","kutchiking"])
  ],
  phrases:GU_PHRASES,
  tips:[
   "Gujarat is a dry state. Alcohol isn't sold without a permit.",
   "Surat's street food is mostly vegetarian; non-veg food is easiest to find in Rander and Bhagal.",
   "December to February is ponk season and the best time for food lovers.",
   "Avoid Dumas beach after dark; it's poorly lit.",
   "Autos rarely use meters. Agree the fare first or use a ride app."
  ]},
 vadodara:{id:"vadodara",name:"Vadodara",state:"Gujarat",tag:"A maharaja's city of palaces, gardens and Garba",
  intro:"Baroda was the capital of the Gaekwads, one of India's richest princely states, and their reformist king left palaces, a university, museums and gardens. It's also the home of Gujarat's biggest Navratri Garba.",
  lang:"gu",langName:"Gujarati",
  places:[
   _P("laxmivilas","Laxmi Vilas Palace","heritage","Moti Baug",22.2943,73.1913,"09:30","17:00",120,"morning",2,250,"m","Built in 1890 for Maharaja Sayajirao III, four times the size of Buckingham Palace and still the royal family's home.","Closed on Mondays. The audio tour covers the Durbar Hall and armoury."),
   _P("fatehsingh","Maharaja Fatehsingh Museum","art","Laxmi Vilas grounds",22.2928,73.1925,"10:30","17:30",75,"any",2,null,"","Once the palace school, now a museum of Raja Ravi Varma paintings and European art.","Closed on Mondays. Combine with Laxmi Vilas Palace."),
   _P("sayajibaug","Sayaji Baug","nature","Kala Ghoda",22.3112,73.19,"06:00","22:00",90,"morning",0,0,"m","A 113-acre park from 1879, with a zoo, a toy train, a planetarium and the Baroda Museum.","The toy train is a hit with children."),
   _P("barodamuseum","Baroda Museum & Picture Gallery","art","Sayaji Baug",22.3105,73.1915,"10:30","17:00",90,"any",1,null,"m","Sayajirao's museum of sculpture, Mughal miniatures, European paintings and an Egyptian mummy.","Closed on Mondays."),
   _P("planetarium","Sardar Patel Planetarium","experiences","Sayaji Baug",22.3122,73.1895,"10:30","17:30",45,"any",1,null,"","A planetarium in Sayaji Baug with shows in Gujarati, Hindi and English.","Check show times at the gate.",["family","friends"]),
   _P("kirtimandir","Kirti Mandir","heritage","Vishwamitri",22.2935,73.1985,"10:00","17:00",30,"any",0,0,"","The Gaekwad royal memorial from 1936, with murals by Nandalal Bose.","Opening hours vary; check locally."),
   _P("nyaymandir","Nyay Mandir","heritage","Mandvi",22.299,73.206,"10:00","18:00",20,"any",0,0,"","An Indo-Saracenic court building from 1896, modelled on a Byzantine design.","Admire it from the square outside."),
   _P("khanderao","Khanderao Market","heritage","Raopura",22.3008,73.2015,"09:00","20:00",30,"any",0,0,"","A 1906 market built like a palace, with a vegetable market behind its grand facade.","Mornings are busiest and most colourful."),
   _P("sursagar","Sursagar Lake","nature","Dandia Bazar",22.3005,73.204,"06:00","22:00",45,"evening",0,0,"m","A central lake with a 111-foot gold-covered statue of Shiva in the middle.","It's lit up beautifully at night."),
   _P("mandvigate","Mandvi Gate","heritage","Mandvi",22.3006,73.2085,"00:00","23:59",20,"evening",0,0,"","The 18th-century gate at the heart of the old walled city.","The market lanes around it come alive in the evening."),
   _P("mangalbazaar","Mangal Bazaar","markets","Mandvi",22.3,73.207,"10:00","21:00",75,"evening",0,0,"","A crowded bazaar for clothes, bangles and Navratri outfits.","Bargain; prices start high."),
   _P("msu","MS University Faculty of Arts","heritage","Sayajigunj",22.3125,73.183,"09:00","17:00",30,"any",0,0,"","A domed 1881 building, one of India's finest Indo-Saracenic designs and home to a famous fine-arts school.","It's a working campus; walk the grounds respectfully.",["solo","couple","friends"]),
   _P("kalaghoda","Kala Ghoda Circle","heritage","Kala Ghoda",22.309,73.1885,"00:00","23:59",15,"any",0,0,"","The 'black horse' statue of Sayajirao III at the gate of Sayaji Baug.","Quick photo stop on the way to the park."),
   _P("eme","EME Temple","spiritual","Fatehgunj",22.322,73.158,"06:30","20:30",40,"any",0,0,"m","A Dakshinamurthy temple built by the Army's engineers in 1966 and clad in aluminium.","It's inside a cantonment; carry ID."),
   _P("iskconvdr","ISKCON Vadodara","spiritual","Gotri",22.32,73.14,"04:30","20:30",40,"evening",0,0,"","A white marble Krishna temple with evening kirtans.","Aarti times are posted at the gate."),
   _P("makarpura","Makarpura Palace","heritage","Makarpura",22.254,73.19,"09:00","17:00",20,"any",0,0,"","An Italian Renaissance-style palace, now an Air Force training school.","Seen from outside only."),
   _P("ajwa","Ajwa-Nimeta Garden","nature","Ajwa (25 km)",22.38,73.4,"10:00","20:00",120,"evening",1,null,"","A garden by the Ajwa reservoir, known for its evening musical fountains.","Fountain shows are on weekend evenings; check timings."),
   _P("champaner","Champaner-Pavagadh Archaeological Park","heritage","Champaner (50 km)",22.4866,73.535,"08:00","18:00",300,"morning",1,25,"ms","A UNESCO-listed city of 15th-century mosques, forts and stepwells at the foot of Pavagadh hill.","Start with the Jami Masjid. Combine with the Pavagadh ropeway."),
   _P("pavagadh","Pavagadh Kalika Mata Temple","spiritual","Pavagadh (50 km)",22.461,73.516,"05:00","19:00",180,"morning",1,null,"s","A hilltop Shakti temple reached by ropeway and steps, one of Gujarat's holiest sites.","Navratri crowds are huge. Use the ropeway."),
   _P("statueofunity","Statue of Unity","experiences","Kevadia (90 km)",21.838,73.7191,"08:00","18:00",300,"morning",3,null,"m","The world's tallest statue, 182 metres, of Sardar Vallabhbhai Patel on the Narmada.","Closed on Mondays. Book viewing-gallery tickets online in advance."),
   _P("aurobindo","Sri Aurobindo Ashram","spiritual","Dandia Bazar",22.307,73.199,"09:00","17:00",40,"morning",0,0,"g","The house where Sri Aurobindo lived from 1894 to 1906 while working for the Baroda state.","Quiet reading room and garden.",["solo","couple"]),
   _P("navlakhi","Navlakhi Stepwell","heritage","Laxmi Vilas grounds",22.2925,73.1905,"09:30","17:00",30,"morning",0,0,"gs","A 16th-century stepwell inside the palace grounds.","Ask at the palace gate; access is with the palace ticket.",["solo","couple"]),
   _P("tambekar","Tambekar Wada","heritage","Raopura",22.2995,73.2095,"10:30","17:30",30,"any",0,0,"g","A 19th-century haveli with Maratha-era murals of battles and Krishna stories.","Closed on Mondays. Look up at the painted walls.",["solo","couple"]),
   _P("sevasi","Sevasi Stepwell","heritage","Sevasi",22.318,73.121,"08:00","18:00",30,"morning",0,0,"gs","A small 16th-century stepwell on the city's western edge.","Rarely visited, so you may have it to yourself.",["solo","couple"]),
   _P("hajira","Hajira Maqbara","heritage","Pratapnagar",22.2845,73.2045,"08:00","18:00",30,"morning",0,0,"g","A Mughal-era tomb of Qutbuddin Muhammad Khan, a governor under Akbar.","Small but elegant.",["solo","couple"]),
   _P("pratapvilas","Pratap Vilas Palace","heritage","Lalbaug",22.288,73.165,"09:00","17:00",20,"any",0,0,"g","An elaborate 1914 palace, now the Railway Staff College.","Seen from outside unless you have permission.",["solo","couple"]),
   _P("ratribazaar","Karelibaug Ratri Bazaar","experiences","Karelibaug",22.321,73.205,"18:00","23:59",75,"evening",0,0,"g","A late-night food market of stalls selling everything from sev usal to pizza.","Busiest after 9 PM.",["friends","family","couple"]),
   _P("dabhoi","Dabhoi Fort","heritage","Dabhoi (30 km)",22.13,73.41,"08:00","18:00",120,"morning",0,0,"g","A 13th-century fort town whose Hira Bhagol gate is covered in carvings.","Combine with Sankheda on the same day trip.",["solo","couple","friends"]),
   _P("sankheda","Sankheda furniture village","experiences","Sankheda (50 km)",22.17,73.58,"10:00","17:00",120,"any",0,0,"g","The village where Gujarat's lacquered teak furniture is turned and painted by hand.","Weekdays are best to see craftsmen at work.",["solo","couple"]),
   _P("jambughoda","Jambughoda Wildlife Sanctuary","nature","Jambughoda (80 km)",22.35,73.72,"07:00","18:00",240,"morning",1,null,"g","Dry deciduous forest with lakes, leopards, sloth bears and birdlife.","Stay overnight at a forest lodge for the best chance of wildlife.",["friends","couple","solo"])
  ],
  food:[
   _F("mahakali","Jai Mahakali Sev Usal","Kirti Stambh",22.299,73.203,"08:00-22:00","veg","Street food","breakfast,lunch,snacks",1,"The city's most famous sev usal with pav"),
   _F("jalaramsev","Shree Jalaram Sev Usal","Raopura",22.3,73.205,"08:00-21:30","veg","Street food","breakfast,snacks",1,"Spicy sev usal"),
   _F("rajasthanice","Rajasthan Ice Cream","Kirti Stambh",22.2991,73.2031,"11:00-23:30","veg","Sweets","snacks,dinner",1,"Unusual flavours like jamun, guava and ginger-honey"),
   _F("kathiawadi","Kathiyawadi Khadki","Raopura",22.301,73.208,"11:00-15:00|19:00-23:00","veg","Thali","lunch,dinner",2,"Kathiawadi thali with bajra rotla and garlic chutney"),
   _F("vishal","Vishal Samosa Sandwich","Alkapuri",22.311,73.168,"09:00-22:00","veg","Street food","snacks",1,"Samosa sandwiches and sev sandwiches"),
   _F("mannshanti","Mann Shanti Handwa & Dhokla House","Karelibaug",22.32,73.205,"08:00-21:00","veg","Street food","breakfast,snacks",1,"Multigrain handvo and dhokla"),
   _F("delhichaat","Delhi Chaat Corner","Karelibaug",22.3201,73.2051,"16:00-23:00","veg","Street food","snacks",1,"Pani puri with ragda"),
   _F("jaymaruti","Jay Maruti Nandan Soda Shop","Diwalipura",22.295,73.165,"10:00-23:00","veg","Street food","snacks",1,"Vimto and tulsi sodas"),
   _F("tamtam","Shriram Tamtamwala","Raopura",22.3015,73.206,"07:30-21:00","veg","Street food","breakfast,snacks",1,"Tamtam, a spicy khaman"),
   _F("kalindi","Kalindi Masala Puff","Mandvi",22.3008,73.208,"09:00-21:00","veg","Street food","snacks",1,"Masala puff with chutney"),
   _F("rajupatti","Raju Patti Samosa","Fatehgunj",22.318,73.183,"09:00-21:00","veg","Street food","snacks",1,"Thin patti samosas"),
   _F("bhaibhai","Bhai Bhai Dabeli","Panigate",22.3,73.219,"10:00-22:00","veg","Street food","snacks",1,"Dabeli near Panigate"),
   _F("milan","Milan's Live Dhokla & Masala Chaas","Old city",22.303,73.204,"08:00-21:00","veg","Street food","breakfast,snacks",1,"Fresh dhokla and masala buttermilk"),
   _F("duliram","Duliram Pedawala","Raopura",22.3005,73.2045,"08:00-22:00","veg","Sweets","snacks",1,"Baroda's famous pedas since the early 1900s"),
   _F("jagdish","Jagdish Farsan","Raopura",22.302,73.205,"09:00-21:00","veg","Sweets","snacks",1,"Lilo chevdo and bhakharwadi"),
   _F("mandap","Mandap","Alkapuri",22.3125,73.17,"11:30-15:30|19:00-23:00","veg","Thali","lunch,dinner",2,"A long-running Gujarati thali restaurant"),
   _F("canara","Canara Coffee House","Raopura",22.302,73.207,"07:00-21:30","veg","Restaurant","breakfast,lunch,snacks",1,"Old-style South Indian tiffin and coffee"),
   _F("rajuomelette","Raju Omelette","Karelibaug",22.322,73.207,"17:00-23:30","both","Street food","snacks,dinner",1,"Dozens of egg dishes, including the butter crush omelette","egg"),
   _F("sursagarstalls","Sursagar evening stalls","Sursagar",22.3008,73.2045,"17:00-23:00","veg","Street food","snacks,dinner",1,"Dabeli, pav bhaji and ice gola by the lake"),
   _F("bbqvdr","Barbeque Nation","Alkapuri",22.31,73.165,"12:00-15:30|18:30-23:00","both","Restaurant","lunch,dinner",2,"Grill-at-table kebabs and buffets","chicken,mutton,seafood")
  ],
  dishes:[
   _D("Sev usal",1,"A fiery pea curry topped with sev and onion, eaten with pav. Vadodara's signature breakfast.","Sev usal is Vadodara's answer to Mumbai's misal: white peas cooked in a spicy, oily gravy, poured over pav and topped with crunchy sev. Mahakali near Kirti Stambh is the name everyone mentions.",["mahakali","jalaramsev"]),
   _D("Lilo chevdo",1,"A sweet-spicy mix of fried potato straws, green chilli and nuts.","Lilo (green) chevdo gets its colour from green chillies and coriander. Vadodara's farsan shops sell it by the kilo, and visitors carry boxes home.",["jagdish"]),
   _D("Pedas",1,"Soft milk fudge flavoured with cardamom and saffron.","Duliram's pedas have been Vadodara's gift box for more than a century. The milk is reduced slowly over a wood fire, which gives them a caramel note.",["duliram"]),
   _D("Handvo",1,"A savoury multigrain cake of rice, lentils and bottle gourd, crisp at the edges.","Handvo is baked or cooked in a pan until the outside crisps. Vadodara's version from Karelibaug is made with several grains and served with green chutney.",["mannshanti","milan"]),
   _D("Tamtam",1,"Khaman crumbled and tossed in a hot, spicy tempering.","Tamtam is Vadodara's spicy khaman: the soft sponge is broken up and mixed with a fiery garlic and chilli tadka.",["tamtam","milan"]),
   _D("Samosa sandwich",1,"A crushed samosa pressed between bread with chutney and sev.","Vadodara's sandwich stalls put a whole samosa inside buttered bread with green chutney, then toast it. It's cheap, filling and very local.",["vishal","rajupatti"]),
   _D("Dabeli",1,"A spiced potato filling with peanuts and pomegranate in a soft bun.","Dabeli comes from Kutch, but Vadodara's stalls near Panigate and Sursagar serve some of the best. The filling is sweet and spicy, topped with masala peanuts and sev.",["bhaibhai","sursagarstalls"]),
   _D("Masala puff",1,"Flaky puff pastry stuffed with spicy potato.","Kalindi's masala puff is a bakery-style snack that has a cult following in the old city.",["kalindi"]),
   _D("Kathiawadi thali",1,"Bajra rotla, sev tameta, garlic chutney and buttermilk: the rustic thali of Saurashtra.","Kathiawadi food is spicier and earthier than Gujarati thalis elsewhere, with millet breads, ringan no olo (smoked brinjal) and lots of garlic.",["kathiawadi","mandap"]),
   _D("Butter crush omelette",0,"An over-the-top omelette loaded with butter, cheese and spices.","Raju Omelette started as a cart and now serves dozens of egg dishes. The butter crush omelette is the one people come for.",["rajuomelette"])
  ],
  phrases:GU_PHRASES,
  tips:[
   "Navratri (September–October) brings Gujarat's biggest Garba. Book stays months ahead.",
   "Gujarat is a dry state. Alcohol isn't sold without a permit.",
   "Many of the best sights are day trips: Champaner-Pavagadh and the Statue of Unity.",
   "Laxmi Vilas Palace and most museums close on Mondays.",
   "April to June is very hot; plan outdoor sights for early morning."
  ]}
});

const REGIONS={North:["jaipur","delhi","Amritsar","Varanasi","Udaipur","Jodhpur","Jaisalmer"],West:["ahmedabad","surat","vadodara","mumbai","Pune","Panjim"],Central:["Indore"],South:["bengaluru","chennai","Hyderabad"],East:["Kolkata"]};
const CAT_TONE={heritage:"peach",markets:"coral",nature:"sage",art:"lav",spiritual:"butter",experiences:"blue",nightlife:"lav"};
const CAT_ICON={heritage:"landmark",markets:"bag",nature:"leaf",art:"palette",spiritual:"diya",experiences:"ticket",nightlife:"moon"};

