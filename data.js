// Every number and label on the page lives here. Slides show in this order.
const CARDS = [
  {name:"Tournaments", tag:"Achievement 01"},
  {name:"Games on our tables", tag:"Achievement 02"},
  {name:"Joined the family", tag:"Achievement 03"},
  {name:"Order up", tag:"Achievement 04"},
  {name:"Most-hosted game", tag:"Achievement 05", tag2:"Most-hosted game"},
  {name:"Biggest single night", tag:"Achievement 06", tag2:"Biggest single night"},
  {name:"Biggest pre-releases", tag:"Top 5", title:"Biggest pre-releases", note:"Players per event. Full tables, zero sleep.",
   list:[["onepiece","OP-17 Release Events",64],["riftbound","Vendetta Pre-Rifts",62],["riftbound","Radiance Pre-Rifts",46],["magic","Reality Fracture Prerelease",44],["magic","The Hobbit Prerelease",44]]},
  {name:"Biggest showdowns", tag:"Top 5 competitive", title:"Biggest showdowns", note:"Players per event. A three-way tie at the top!",
   list:[["onepiece","Store Treasure Cup, December",26,1],["fab","ProQuest London",26,1],["pokemon","League Cup, Fall 2026",26,1],["cyberpunk","Night City Showdown",24,4],["gundam","1st Anniversary Box Tournament",23,5]]},
  {name:"Top products", tag:"Top 5", title:"Top products of the year", note:"Your most-wanted pulls of year one.",
   list:[["magic","The Hobbit Collector Boosters"],["onepiece","OP-18 The Dominance of God"],["riftbound","Origins"],["onepiece","EB-03 Heroines Edition"],["azuki","AZK-01 Gates Awakened"]]},
  {name:"New games we loved", tag:"Top 5", title:"New games we loved", note:"Ranked by event tickets sold."},
  {name:"Biggest grails", tag:"Top 5", title:"Biggest grails", note:"* Consignment. Chase cards that found a new home.", money:1,
   list:[["riftbound","GGEZ Teemo PSA 9",1050],["pokemon","Deoxys ex Spiral Force 1st Ed. (JP) PSA 9 *",1000],["pokemon","Mega Dragonite ex SIR PSA 10",790],["Weiss Schwarz","Elegg SEC Signature, NIKKE Vol. 2 *",600],["pokemon","Venusaur CD Promo (JP) PSA 9",490]]},
  {name:"Most said in the store", tag:"Achievement 12"},
  {name:"Day one", tag:"Achievement 13"},
  {name:"1st Anniversary Day", tag:"Level 2 unlocked"}
];
const LOGO_NAMES = {magic:"Magic: The Gathering",pokemon:"Pokémon",onepiece:"One Piece Card Game",riftbound:"Riftbound",fab:"Flesh and Blood",yugioh:"Yu-Gi-Oh!",lorcana:"Disney Lorcana",cyberpunk:"Cyberpunk TCG",palworld:"Palworld",echoes:"Echoes of Astra",pony:"My Little Pony",azuki:"Azuki",victory7:"Victory 7",unionarena:"Union Arena",gundam:"Gundam",dragonball:"Dragon Ball Super Fusion World",grandarchive:"Grand Archive",hololive:"Hololive",cookierun:"CookieRun: Braverse"};
// The 19 games, counted from the store's events calendar (Jan 13 to Dec 31, 2026):
// [logo, tournaments, first event month-day]. Demos and open play are not counted.
const GAMES = [["magic",113,"01-16"],["riftbound",96,"01-14"],["pokemon",82,"01-24"],["onepiece",69,"01-21"],["fab",62,"01-18"],["grandarchive",54,"01-13"],["gundam",51,"01-20"],["unionarena",51,"01-29"],["yugioh",42,"03-05"],["dragonball",40,"04-02"],["lorcana",35,"03-17"],["hololive",32,"05-22"],["azuki",26,"06-27"],["palworld",23,"07-19"],["cookierun",16,"09-20"],["pony",9,"10-15"],["victory7",8,"03-07"],["echoes",8,"11-07"],["cyberpunk",8,"10-31"]];
