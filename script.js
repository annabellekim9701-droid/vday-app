const buttons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");
const title = document.querySelector(".title");
const note = document.getElementById("specialNote");
const mango = document.getElementById("mango");
const dateElement = document.getElementById("currentDate");
const layla1 = document.getElementById("layla1");
const today = new Date();

const options = { 
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

dateElement.textContent = today.toLocaleDateString("en-US", options);


const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskContainer = document.getElementById("taskContainer");

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function saveTasks() {
  const tasks = [];

  document.querySelectorAll("#taskList li").forEach(li => {
    const text = li.querySelector("span").textContent;
    const completed = li.querySelector("input").checked;

    tasks.push({ text, completed });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];

  saved.forEach(task => {
    createTask(task.text, task.completed);
  });
}

function createTask(text, completed = false) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.textContent = text;

  if (completed) {
    span.classList.add("completed");
  }

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "✖";
  removeBtn.classList.add("remove-btn");

  checkbox.addEventListener("change", () => {
    span.classList.toggle("completed");
    saveTasks();
  });

  removeBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);

  taskList.appendChild(li);

  saveTasks();
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTask(taskText);
  taskInput.value = "";
}



buttons.forEach(button => {
  button.addEventListener("click", () => {

    const target = button.getAttribute("data-screen");

    screens.forEach(screen => screen.classList.remove("active"));
    document.getElementById(target).classList.add("active");

    if (target === "screen1") {
      title.classList.remove("hidden");
      note.classList.remove("hidden");
      mango.classList.remove("hidden");
      dateElement.classList.add("hidden");
      layla1.classList.add("hidden");
      taskContainer.classList.add("hidden");
    } else if (target === "screen2") {
      title.classList.add("hidden");
      note.classList.add("hidden");
      mango.classList.add("hidden");
      dateElement.classList.remove("hidden");
      layla1.classList.remove("hidden");
      taskContainer.classList.remove("hidden");
    } else if (target === "screen3") {
      title.classList.add("hidden");
      note.classList.add("hidden");
      mango.classList.add("hidden");
      dateElement.classList.add("hidden");
      layla1.classList.add("hidden");
      taskContainer.classList.add("hidden");
    }

  });
});
const wordleWords = [
"aback","abase","abate","abbey","abbot","abhor","abide","about","above","abyss",
"acorn","acrid","actor","acute","adage","adapt","adept","admin","admit","adobe",
"adopt","adore","adult","affix","after","again","agape","agate","agent","agile",
"aging","aglow","agony","agree","ahead","aisle","alarm","album","alert","alien",
"alike","alive","allot","allow","aloft","alone","along","aloof","aloud","alpha",
"altar","alter","amass","amber","amble","amiss","among","ample","amuse","angel",
"anger","angle","angry","angst","annex","annoy","anode","antic","anvil","aorta",
"apart","aphid","apple","apply","apron","aptly","arbor","ardor","argue","arise",
"aroma","arrow","artsy","ascot","ashen","aside","askew","assay","asset","atlas",
"atoll","atone","atria","audio","audit","avail","avert","avoid","await","awake",
"award","aware","awash","awful","awoke","axiom","azure","bacon","badge","badly",
"bagel","baker","baler","balmy","balsa","banal","banjo","barge","baron","basic",
"basin","baste","batch","bathe","baton","batty","bawdy","bayou","beach","beady",
"beard","beast","beaut","beefy","beget","begin","being","belch","belie","belly",
"below","bench","beret","berth","beset","bevel","bicep","bilge","binge","biome",
"birch","birth","black","blade","blame","bland","blank","blare","blast","blaze",
"bleak","bleat","bleed","bleep","blend","blimp","blink","bliss","block","bloke",
"blond","bloom","blown","bluff","blunt","blurb","blurt","blush","board","boast",
"bongo","bonus","booby","boost","booty","booze","boozy","borax","borne","bossy",
"bough","boxer","brace","braid","brain","brake","brand","brash","brass","brave",
"bravo","brawn","bread","break","breed","briar","bribe","bride","brief","brine",
"bring","brink","briny","brisk","broad","broke","brook","broom","broth","brown",
"brush","brute","buddy","buggy","bugle","build","built","bulge","bulky","bully",
"bunch","bunny","burly","burnt","cable","cacao","cache","cacti","cadet","camel",
"cameo","candy","canny","canoe","canon","caper","carat","cargo","carol","carry",
"carve","catch","cater","catty","caulk","cause","cease","cedar","cello","chafe",
"chain","chair","chalk","champ","chant","chaos","chard","charm","chart","chase",
"chasm","cheap","cheat","check","cheek","cheer","chest","chide","chief","child",
"chill","chime","chirp","chock","choir","choke","chord","chore","chose","chunk",
"chute","cider","cigar","cinch","circa","civic","civil","clamp","clash","class",
"clean","clear","cleft","clerk","click","cliff","climb","cling","clink","cloak",
"clock","clone","close","cloth","cloud","clove","clown","cluck","clung","coach",
"coast","cocoa","colic","colon","comet","comfy","comma","conch","condo","conic",
"coral","corer","corny","could","count","court","coven","cover","covet","cower",
"coyly","craft","cramp","crane","crank","crass","crate","crave","crawl","craze",
"crazy","creak","cream","credo","crepe","crept","crest","crime","crimp","crisp",
"croak","crone","crook","cross","crowd","crown","cruel","crumb","crush","crust",
"crypt","cubic","cumin","curio","curly","curse","curve","cyber","cynic","daddy",
"daisy","dally","dance","dandy","datum","daunt","death","debit","debug","debut",
"decal","decay","decor","decoy","decry","defer","deity","delay","delta","delve",
"denim","depot","depth","deter","detox","deuce","devil","diary","dicey","digit",
"diner","dingo","dingy","dirge","disco","ditto","ditty","dodge","dodgy","dogma",
"doing","dolly","donor","donut","dopey","doubt","dough","dowel","dowry","dozen",
"draft","drain","drape","drawn","dread","dream","drift","drill","drink","drive",
"droll","drone","drool","droop","drove","dryer","duchy","dummy","dusky","dutch",
"duvet","dwarf","dwell","dwelt",
"eager","eagle","early","earth","easel","ebony","edict","edify","egret","eight",
"eject","elate","elbow","elder","elite","elope","elude","email","embed","ember",
"empty","enact","endow","enema","enjoy","ennui","ensue","enter","epoch","epoxy",
"equal","equip","erase","erode","error","erupt","essay","ether","ethic","ethos",
"evade","event","every","evoke","exact","exalt","excel","exert","exile","exist",
"expel","extol","extra","exult",
"fable","facet","faint","faith","false","fancy","farce","fault","favor","feast",
"feign","feral","ferry","fetch","fetid","fever","fewer","fiber","field","fiend",
"fiery","fifth","fifty","filet","filly","final","finch","finer","first","fishy",
"fixer","fjord","flail","flair","flake","flaky","flame","flank","flare","flash",
"flask","flesh","flick","fling","flint","flirt","float","flock","flood","floor",
"flora","floss","flour","flout","flown","fluff","flume","flung","flunk","flute",
"flyer","foamy","focal","focus","foggy","foist","folio","folly","foray","force",
"forge","forgo","forte","forth","forty","forum","found","foyer","frail","frame",
"frank","freak","fresh","fried","frill","fritz","frock","frond","front","frost",
"froth","frown","froze","fruit","fugue","fully","fungi","funky","funny","fuzzy",
"gamer","gamma","gamut","gaudy","gauge","gaunt","gauze","gavel","gawky","gecko",
"geese","genie","genre","ghost","ghoul","giant","giddy","girth","given","gizmo",
"glade","gland","glare","glass","glaze","gleam","glean","glide","glint","gloat",
"globe","gloom","glory","glove","glyph","gnash","gnome","gofer","going","golem",
"goner","goody","gooey","goofy","goose","gorge","gouge","grace","grade","graft",
"grail","grain","grand","grant","graph","grasp","grass","grate","grave","gravy",
"great","greed","green","greet","grief","grift","grime","grimy","grind","gripe",
"groan","groin","groom","gross","group","grout","grove","growl","grown","gruel",
"gruff","guano","guard","guess","guest","guide","guild","guile","guise","gully",
"gumbo","gummy","guppy","gusty",
"habit","hairy","halve","handy","happy","hardy","harsh","haste","hatch","hater",
"haunt","haven","havoc","hazel","heady","heard","heart","heath","heave","heavy",
"hefty","heist","helix","hello","hence","heron","hilly","hinge","hippo","hitch",
"hoard","hobby","holly","homer","honey","horde","horse","hotel","hound","house",
"hovel","hover","howdy","human","humid","humor","humph","hunch","hunky","hurry",
"hutch","hyena","hyper",
"icing","ideal","idiom","idler","igloo","image","imbue","impel","inane","inbox",
"incur","index","indie","inept","inert","infer","inlay","inner","input","inter",
"intro","ionic","irate","irony","islet","issue","itchy","ivory",
"jaunt","jazzy","jelly","jerky","jewel","jiffy","joint","joker","jolly","joust",
"judge","juice","jumbo","jumpy",
"karma","kayak","kazoo","kebab","kefir","khaki","kiosk","knack","knave","knead",
"kneel","knell","knelt","knife","knock","knoll","known","koala","krill",
"label","labor","ladle","lager","lanky","lapel","lapse","large","larva","laser",
"lasso","later","lathe","latte","laugh","layer","leach","leafy","leaky","leapt",
"learn","lease","leash","least","leave","ledge","leech","leery","lefty","leggy",
"lemon","lemur","level","lever","libel","light","lilac","limbo","limit","linen",
"liner","lingo","lithe","liver","livid","llama","local","locus","lodge","lofty",
"logic","loopy","loris","loser","louse","lousy","lover","lower","lowly","loyal",
"lucid","lucky","lumpy","lunar","lunch","lunge","lurid","lusty","lying",
"macaw","macho","madam","madly","magic","magma","maize","major","maker","mambo",
"manga","mango","mania","manic","manly","manor","maple","march","marry","marsh",
"mason","masse","match","matey","matte","mauve","maxim","maybe","mayor","mealy",
"meant","medal","media","medic","melon","mercy","merge","merit","merry","metal",
"meter","metro","micro","midge","midst","might","mimic","mince","miner","minty",
"minus","mirth","miser","modal","model","modem","moist","molar","moldy","mommy",
"money","month","mooch","moose","moral","mossy","motel","motor","motto","moult",
"mount","mourn","mouse","mouth","movie","mucky","muggy","mulch","mummy","munch",
"mural","mushy","music","musty","myrrh",
"nadir","naive","nanny","nasal","nasty","natal","naval","navel","needy","neigh",
"nerdy","nerve","nervy","never","nicer","niche","night","ninja","ninth","noble",
"noise","noisy","nomad","north","novel","nudge","nurse","nylon","nymph",
"occur","ocean","octet","oddly","offal","offer","often","older","olive","omega",
"onion","onset","oomph","opera","opine","order","organ","other","otter","ought",
"ounce","outdo","outer","overt","owner","oxide","ozone",
"paint","panel","panic","papal","paper","parer","parry","party","pasta","patch",
"patio","patsy","patty","pause","peace","peach","pearl","pecan","pedal","penne",
"perch","peril","perky","pesky","petal","petty","phase","phone","phony","photo",
"piano","picky","piece","piety","pilot","pinch","piney","pinky","pinto","pious",
"piper","pique","pitch","pithy","pixel","pixie","place","plaid","plain","plait",
"plane","plank","plant","plate","plaza","plead","pleat","pluck","plumb","plump",
"plunk","point","poise","poker","polar","polka","polyp","poppy","porch","posse",
"pound","pouty","power","prank","preen","press","price","prick","pride","prime",
"primo","primp","print","prior","prism","prize","probe","prone","prong","proof",
"prose","proud","prove","prowl","proxy","prune","psalm","pulpy","pupil","purge",
"quail","quake","qualm","quark","quart","quash","queen","query","quest","queue",
"quick","quiet","quill","quilt","quirk","quite","quota","quote",
"rabid","racer","radio","rainy","raise","ramen","ranch","range","rapid","ratio",
"ratty","rayon","reach","react","ready","realm","rebel","rebus","rebut","recap",
"recur","refer","regal","relax","relay","relic","remit","renew","repay","repel",
"rerun","resin","retch","retro","retry","reuse","revel","revue","rhino","rhyme",
"rider","ridge","right","rigid","riper","risen","rival","rivet","roach","robin",
"robot","rocky","rodeo","rogue","roomy","roost","rouge","rough","round","rouse",
"route","rover","rowdy","rower","royal","ruddy","ruder","rugby","rumba","rupee",
"rusty",
"saint","salad","sally","salsa","salty","sandy","sassy","saucy","sauna","saute",
"savor","savvy","scald","scale","scant","scare","scarf","scent","scoff","scold",
"scone","scope","score","scorn","scour","scout","scowl","scram","scrap","scrub",
"scrum","sedan","seedy","segue","sense","serum","serve","seven","sever","shade",
"shaft","shake","shaky","shall","shame","shank","shape","shard","share","sharp",
"shave","shawl","shear","sheet","shelf","shell","shift","shine","shire","shirk",
"shore","shorn","short","shout","shove","shown","showy","shrub","shrug","shuck",
"shunt","shush","shyly","siege","sight","silly","since","siren","sissy","sitar",
"sixth","skate","skier","skiff","skill","skimp","skirt","skull","skunk","slang",
"slate","sleek","sleep","slice","slope","slosh","sloth","slump","slung","small",
"smart","smash","smear","smelt","smile","smirk","smite","smith","smock","smoke",
"snack","snafu","snail","snake","snaky","snare","snarl","sneak","snide","snoop",
"snort","snout","soggy","solar","solid","solve","sonic","sorry","sound","south",
"sower","space","spade","spare","spark","spasm","spate","speak","spear","speck",
"speed","spell","spelt","spend","spent","spice","spicy","spiel","spike","spill",
"spine","spiny","spire","spite","splat","split","spoil","spoke","spoof","spool",
"spoon","spore","sport","spout","spray","sprig","spurt","squat","squid","stack",
"staff","stage","staid","stain","stair","stake","stale","stall","stamp","stand",
"stare","stark","start","stash","state","stead","steam","steed","steel","steep",
"stein","stern","stick","stiff","still","stilt","sting","stink","stint","stock",
"stoic","stole","stomp","stone","stony","stood","stool","store","stork","storm",
"story","stout","stove","strap","straw","stray","strut","study","stump","stung",
"stunt","style",
"suave","suede","sugar","suite","sulky","sully","sumac","sunny","super","surer",
"surge","surly","sushi","swath","sweat","sweep","sweet","swell","swill","swine",
"swing","swirl","swish","swoon","swoop","sword","swung","syrup",
"tabby","table","taboo","tacit","tacky","taffy","taken","tally","talon","tangy",
"taper","tapir","tardy","taste","tasty","taunt","taupe","tawny","teach","teary",
"tease","teeth","tempo","tenor","tenth","tepid","terse","thank","their","theme",
"there","these","thick","thief","thigh","thing","think","third","thorn","those",
"three","threw","throb","throw","thrum","thumb","thump","thyme",
"tiara","tibia","tidal","tiger","tilde","timer","tinge","tipsy","titan","tithe",
"title","tizzy","toast","today","tonic","tooth","topaz","topic","torch","torso",
"total","totem","touch","tough","towel","tower","toxic","toxin","trace","track",
"tract","trade","trail","train","trait","trash","trawl","treat","trend","triad",
"trial","trice","trick","tripe","trite","troll","troop","trope","trout","trove",
"truck","truly","truss","trust","truth","tryst","tuber","tulip","tunic","turbo",
"tutor","twang","tweak","tweed","twice","twine","twirl","twist",
"udder","ulcer","ultra","uncle","under","undid","undue","unfed","unfit","unify",
"union","unite","unlit","unmet","untie","until","unzip","upper","upset","urban",
"usage","usher","using","usual","usurp","utter","uvula",
"vague","valet","valid","value","vapid","vault","vegan","venom","venue","verge",
"verse","verve","video","vigor","villa","vinyl","viola","viral","visor","vital",
"vivid","vixen","vodka","voice","voila","voter","vouch","vowel","vying",
"wacky","wafer","wagon","waist","waltz","waste","watch","water","waxen","weary",
"wedge","weedy","weigh","weird","whack","whale","wheat","wheel","whelp","where",
"which","whiff","while","whine","whiny","whirl","whisk","white","whole","whoop",
"whose","widen","width","wield","wince","windy","witch","witty","woken","woman",
"wooer","wordy","world","worry","worse","worst","would","wound","woven","wrath",
"wreak","wrist","write","wrong","wrote","wrung",
"yacht","yearn","yeast","yield","young","youth",
"zebra","zesty"
];

let wordleAnswer = "";
let wordleRow = 0;
let wordleCol = 0;
let wordleScore = 0;

const wordleBoard = document.getElementById("wordleBoard");
const wordleMessage = document.getElementById("wordleMessage");
const wordleScoreDisplay = document.getElementById("wordleScore");
const newWordleBtn = document.getElementById("newWordleGame");

function getRandomWordleWord() {
  return wordleWords[Math.floor(Math.random() * wordleWords.length)];
}

function createWordleBoard() {
  wordleBoard.innerHTML = "";
  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.classList.add("wordle-row");
    for (let c = 0; c < 5; c++) {
      const tile = document.createElement("div");
      tile.classList.add("wordle-tile");
      row.appendChild(tile);
    }
    wordleBoard.appendChild(row);
  }
}

function startWordleGame() {
  wordleAnswer = getRandomWordleWord();
  wordleRow = 0;
  wordleCol = 0;
  wordleMessage.textContent = "";
  createWordleBoard();
}

function checkWordleGuess() {
  const rows = document.querySelectorAll(".wordle-row");
  const tiles = rows[wordleRow].children;
  let guess = "";

  for (let i = 0; i < 5; i++) {
    guess += tiles[i].textContent.toLowerCase();
  }

  if (!wordleWords.includes(guess)) {
    wordleMessage.textContent = "Not a valid word!";
    return;
  }

  for (let i = 0; i < 5; i++) {
    if (guess[i] === wordleAnswer[i]) {
      tiles[i].classList.add("green");
    } else if (wordleAnswer.includes(guess[i])) {
      tiles[i].classList.add("yellow");
    } else {
      tiles[i].classList.add("gray");
    }
  }

  if (guess === wordleAnswer) {
    wordleScore++;
    wordleScoreDisplay.textContent = "Score: " + wordleScore;
    wordleMessage.textContent = "Correct! New word loading...";
    setTimeout(startWordleGame, 1500);
    return;
  }

  wordleRow++;
  wordleCol = 0;

  if (wordleRow === 6) {
    wordleMessage.textContent =
      "Game Over! Word was: " + wordleAnswer.toUpperCase();
    setTimeout(startWordleGame, 2000);
  }
}

document.addEventListener("keydown", function(e) {
  if (!document.getElementById("screen3").classList.contains("active")) return;

  const rows = document.querySelectorAll(".wordle-row");
  if (!rows[wordleRow]) return;

  const tiles = rows[wordleRow].children;

  if (e.key === "Backspace" && wordleCol > 0) {
    wordleCol--;
    tiles[wordleCol].textContent = "";
    return;
  }

  if (e.key === "Enter" && wordleCol === 5) {
    checkWordleGuess();
    return;
  }

  if (/^[a-zA-Z]$/.test(e.key) && wordleCol < 5) {
    tiles[wordleCol].textContent = e.key.toUpperCase();
    wordleCol++;
  }
});

newWordleBtn.addEventListener("click", startWordleGame);

startWordleGame();
loadTasks();
