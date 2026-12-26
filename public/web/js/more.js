/* Ready-made itineraries (1, 2 and 3 days in every city, plus routes through neighbouring cities) and the Top 10 lists. */
/* Some places only carry a state or country as their area; the city name says more */
Object.values(DATA).forEach(c=>[...c.places,...c.food].forEach(p=>{if(!p.area||["India","India and Pakistan",c.state].includes(p.area))p.area=c.name;else if(/^old city$/i.test(p.area))p.area="Old City"}));
UNESCO["agra:tajmahal"]=["Taj Mahal",1983];
const ROUTES=[
 ["golden","The Golden Triangle",[["delhi",2],["agra",1],["jaipur",2]],"Mughal Delhi, the Taj Mahal and Jaipur's forts, in one easy loop."],
 ["rajasthan","Royal Rajasthan",[["jaipur",2],["jodhpur",1],["jaisalmer",2],["udaipur",2]],"Pink city, blue city, golden city and the lakes of Udaipur."],
 ["gujarat","Across Gujarat",[["ahmedabad",2],["vadodara",1],["surat",1]],"Stepwells, a maharaja's palace and Surat's legendary food."],
 ["ganga","Along the Ganga",[["lucknow",1],["varanasi",2]],"Nawabi kebabs and monuments, then sunrise on the ghats."],
 ["himalaya","Punjab to the hills",[["amritsar",1],["chandigarh",1],["shimla",2]],"The Golden Temple, a modernist city and cool Himalayan air."],
 ["south","Palaces and coffee",[["bengaluru",2],["mysuru",1]],"Gardens and tiffin rooms, then the royal city of Mysuru."],
 ["coromandel","The Coromandel coast",[["chennai",2],["puducherry",1],["madurai",2]],"Temples, a French quarter by the sea and mighty Meenakshi."],
 ["kerala","Madurai to Kochi",[["madurai",1],["kochi",2]],"From temple towers over the hills to Kerala's old spice port."],
 ["bengal","Kolkata and Darjeeling",[["kolkata",2],["darjeeling",2]],"Trams and sweets, then tea gardens under Kangchenjunga."],
 ["east","Kolkata and Bhubaneswar",[["kolkata",2],["bhubaneswar",2]],"The old capital, then Odisha's city of temples."],
 ["konkan","Mumbai to Goa",[["mumbai",2],["panjim",2]],"City lights and sea forts, then churches and beaches."],
 ["deccan","Hyderabad and Bengaluru",[["hyderabad",2],["bengaluru",2]],"Charminar and biryani, then parks, palaces and filter coffee."]];
const routeName=L=>L.length<2?L[0]:L.slice(0,-1).join(", ")+" and "+L[L.length-1];
(function(){
  const plan=(id,city,days,title,desc,legs)=>FEATURED.push({id,type:"plan",city,days,legs,kicker:legs?"Neighbouring cities":"Ready-made itinerary",title,desc,photo:cKey(city)});
  ROUTES.forEach(([id,t,legs,d])=>{legs=legs.filter(l=>DATA[l[0]]);if(legs.length>1){const n=legs.reduce((a,l)=>a+l[1],0);plan("route-"+id,legs[0][0],n,`${t}: ${n} days`,`${routeName(legs.map(l=>DATA[l[0]].name))}. ${d}`,legs)}});
  const has=(a,b)=>FEATURED.some(f=>f.legs&&f.legs.length===2&&f.legs.some(l=>l[0]===a)&&f.legs.some(l=>l[0]===b)),C=Object.keys(DATA),mid=Object.fromEntries(C.map(c=>[c,centroid(DATA[c].places)]));
  C.forEach(c=>{const d=DATA[c],have=FEATURED.filter(f=>f.type==="plan"&&f.city===c&&!f.legs).map(f=>f.days);
    if(d.places.length>=5)[[1,`Short on time? The best of ${d.name}, morning to dinner.`],[2,`The big sights on day one, neighbourhoods and food on day two.`],[3,`An unhurried look at ${d.name}, with time for its quieter corners.`]].forEach(([n,t])=>{if(!have.includes(n)&&(n<3||d.places.length>=10))plan(`days${n}-${c}`,c,n,`${d.name} in ${n} day${n>1?"s":""}`,t)});
    C.filter(x=>x!==c).map(x=>[hav(mid[c],mid[x]),x]).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([km,x])=>{if(km<350&&!has(c,x))plan(`pair-${c}-${x}`,c,3,`${d.name} and ${DATA[x].name} in 3 days`,`Two days in ${d.name}, then on to ${DATA[x].name}, about ${roadKm(c,x)} km away.`,[[c,2],[x,1]])})});
  ART.unshift(
   {id:"x-india10",tag:"top",kicker:"Top 10",title:"Top 10 places in India",photo:"p-agra-tajmahal",intro:"If you only see ten places in India, start here: a marble tomb, a golden temple, desert forts and a river city.",items:()=>pls([["agra","tajmahal"],["jaipur","amber"],["varanasi","dashashwamedhg"],["amritsar","goldentempleco"],["madurai","meenakshiamman"],["jaisalmer","jaisalmerfort"],["mysuru","mysorepalace"],["delhi","qutub"],["udaipur","picholalake"],["mumbai","gateway"]])});
  ART.splice(2,0,{id:"x-sacred10",tag:"temples",kicker:"Top 10",title:"Top 10 sacred places in India",photo:"p-amritsar-goldentempleco",intro:"Temples, a gurudwara, a mosque and the stupa where Buddhism began. Dress modestly, and go early or at evening prayers.",items:()=>pls([["amritsar","goldentempleco"],["madurai","meenakshiamman"],["varanasi","dashashwamedhg"],["bhubaneswar","lingarajatempl"],["varanasi","dhamekhstupa"],["delhi","jamamasjid"],["udaipur","jagdishtemple"],["chennai","kapaleeshwarar"],["kolkata","dakshineswarka"],["kochi","stfrancischurc"]])});
  const pal=ART.find(a=>a.id==="x-palaces-india");if(pal){pal.intro="Hilltop forts, lake palaces and a palace lit by thousands of bulbs: royal India, city by city.";pal.tag="top";pal.kicker="Top 10";pal.items=()=>pls([["jaipur","amber"],["jodhpur","mehrangarhfort"],["mysuru","mysorepalace"],["jaisalmer","jaisalmerfort"],["udaipur","udaipurcitypal"],["delhi","redfort"],["agra","agrafort"],["hyderabad","golconda"],["jaipur","hawa"],["jodhpur","umaidbhawanpal"]])}
})();
/* Straight-line distance stretched to a typical road distance, so it is only ever shown as "about" */
function roadKm(a,b){return Math.round(hav(centroid(DATA[a].places),centroid(DATA[b].places))*1.28/10)*10}
const hopText=(a,b)=>{const k=roadKm(a,b);return `${DATA[a].name} to ${DATA[b].name}, about ${k} km${k>450?". Best by train or flight":""}`};
const planTrips=f=>f.legs?f.legs.map(([c,n])=>templateTrip({id:f.id+"-"+c,city:c,days:n})):[templateTrip(f)];
/* Every ready-made itinerary that visits a city: single-city ones first, then the routes */
const plansFor=c=>FEATURED.filter(f=>f.type==="plan"&&(f.city===c||(f.legs||[]).some(l=>l[0]===c))).sort((a,b)=>(a.legs?10:0)+a.days-(b.legs?10:0)-b.days);
function sumEst(T){const E=T.map(t=>estimate(t)),s=k=>E.reduce((a,e)=>a+e[k],0),n=T.reduce((a,t)=>a+t.days.length,0);return{low:s("low"),high:s("high"),tickets:s("tickets"),food:s("food"),travel:s("travel"),people:1,perDay:r50((s("low")+s("high"))/2/n)}}
