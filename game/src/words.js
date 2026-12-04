// ECHO word list: everyday words, 3-8 letters, written for this game.
// The game loads them into a Set (duplicates drop out) and an index by
// first letter, so a hint or a validity check is one lookup.
export const WORDS = [
  // A
  "able","about","above","act","add","age","ago","air","aim","all","also","amaze","ancient","anger","angle","animal","answer","ant","apple","april","arc","area","arm","army","art","ash","ask","asleep","atom","aunt","autumn","awake","award","away","awful",
  // B
  "baby","back","bad","bag","bake","ball","band","bank","bar","bare","bark","barn","base","bath","bay","beach","beam","bear","beat","beauty","bed","bee","beef","beer","before","begin","behind","believe","bell","below","belt","bench","bend","best","bet","better","beyond","big","bike","bill","bird","birth","bite","black","blade","blame","blank","blanket","blast","blaze","blend","bless","blind","block","blood","blow","blue","board","boat","body","boil","bold","bolt","bomb","bond","bone","book","boost","boot","border","born","boss","both","bottle","bottom","bowl","box","boy","brain","branch","brave","bread","break","breath","breeze","brick","bridge","bright","bring","broad","broke","brother","brown","brush","bubble","bucket","build","bulb","bulk","bullet","bunch","burn","burst","bury","bus","busy","but","buy","buzz",
  // C
  "cab","cable","cake","call","calm","came","camp","can","canal","cap","car","card","care","carry","case","cash","cast","cat","catch","cause","cave","cease","cell","cent","center","chain","chair","chalk","chance","change","chaos","chap","charge","charm","chart","chase","cheap","check","cheese","chest","chicken","chief","child","chill","chip","choice","choose","chop","church","circle","city","civil","claim","class","clean","clear","clerk","clever","click","cliff","climb","clock","close","cloth","cloud","club","clue","coach","coast","coat","code","coffee","coin","cold","collar","collect","college","color","comb","come","comfort","comic","command","comment","common","company","compare","compete","complete","complex","computer","concert","cone","connect","consider","consist","constant","contact","contain","content","contest","control","cook","cool","copy","core","corn","correct","cost","cotton","couch","could","count","country","county","couple","course","court","cover","crack","craft","crash","crazy","cream","create","credit","crew","crime","crisis","crisp","cross","crowd","crown","crucial","cruel","crush","cry","culture","cup","cure","curious","current","curtain","curve","custom","cut","cute","cycle",
  // D
  "dad","daily","dairy","damage","damp","dance","danger","dare","dark","data","date","dawn","day","dead","deal","dear","death","debate","debt","decade","decide","deck","declare","deep","deer","defeat","defect","defend","define","degree","delay","deliver","demand","demo","dense","deny","depart","depend","deposit","depth","deputy","derive","describe","desert","design","desk","despite","detail","detect","develop","device","devil","diagram","dial","diamond","diary","dice","did","die","diet","differ","dig","digital","dim","dinner","dip","direct","dirt","dirty","disaster","discount","discover","discuss","disease","dish","dismiss","display","distance","distinct","dive","divide","do","doctor","document","dog","doll","dollar","domain","donate","door","dot","double","doubt","dove","down","dozen","draft","drag","drain","drama","draw","dream","dress","drift","drink","drive","drop","drum","dry","duck","due","dull","dump","dust","duty",
  // E
  "each","eager","eagle","ear","early","earn","earth","ease","east","easy","eat","echo","edge","edit","educate","effect","effort","egg","eight","either","elbow","elder","elect","elegant","element","elephant","else","email","embrace","emerge","emotion","employ","empty","enable","end","enemy","energy","engage","engine","enjoy","enough","enter","entire","entry","equal","equip","error","escape","essay","estate","estimate","even","event","every","evidence","evil","exact","exam","example","exceed","except","excess","excite","excuse","exercise","exist","exit","expand","expect","expense","expert","explain","explode","export","expose","express","extend","extra","eye",
  // F
  "face","fact","fade","fail","fair","faith","fall","false","family","famous","fan","far","farm","fashion","fast","fat","fate","father","fault","fear","feather","feature","fee","feed","feel","fellow","fence","fever","few","fiction","field","fierce","fight","figure","file","fill","film","final","finance","find","fine","finger","finish","fire","firm","first","fish","fit","fix","flag","flame","flash","flat","flavor","flee","fleet","flesh","flight","float","flood","floor","flour","flow","flower","fluid","fly","focus","fog","fold","folk","follow","food","fool","foot","for","force","forest","forget","form","fort","fortune","forward","found","fox","frame","free","freeze","fresh","friend","from","front","frost","fruit","fuel","full","fun","fund","funny","fur","future",
  // G
  "gain","galaxy","gallery","game","gap","garden","gas","gate","gather","gave","gear","gem","gender","general","gentle","genius","genre","get","ghost","giant","gift","girl","give","glad","glass","glide","global","glory","glove","glow","goal","goat","god","gold","golf","good","got","govern","grab","grace","grade","grain","grand","grant","grape","graph","grasp","grass","grateful","grave","gray","great","green","greet","grief","grin","grip","grocery","ground","group","grow","growth","guard","guess","guest","guide","guilt","guitar","gun","guy",
  // H
  "habit","hair","half","hall","hand","handle","hang","happen","happy","hard","harm","harvest","hat","hate","have","hawk","hay","hazard","head","heal","health","hear","heart","heat","heavy","hedge","heel","height","hello","help","hence","her","hero","hidden","high","hill","hint","hip","hire","his","history","hit","hobby","hold","hole","holiday","home","honest","honor","hook","hope","horizon","horn","horse","host","hot","hotel","hour","house","how","huge","human","humor","hundred","hunt","hurry","hurt",
  // I
  "ice","icon","idea","ideal","idle","if","ill","image","imagine","impact","import","improve","inch","income","increase","indeed","index","indoor","infant","info","injury","inner","input","insect","inside","insight","insist","inspire","install","instance","instead","instrument","insult","intact","intake","integer","intend","intense","interest","internal","into","invent","invest","invite","iron","island","issue","it","item",
  // J
  "jacket","jail","jam","jar","jaw","jazz","jeans","jet","jewel","job","join","joke","joy","judge","juice","jump","june","jungle","junior","jury","just",
  // K
  "keen","keep","key","kick","kid","kill","kind","king","kiss","kit","kitchen","knee","knife","knock","know","known",
  // L
  "lab","label","labor","lack","ladder","lady","lake","lamp","land","lane","language","lantern","lap","large","laser","last","late","laugh","law","layer","lazy","lead","leaf","leak","lean","learn","least","leather","leave","led","left","leg","legal","lemon","lend","length","lens","less","lesson","let","letter","level","liar","library","lid","life","lift","light","like","limb","limit","line","link","lion","lip","liquid","list","listen","little","live","load","loan","local","lock","log","lone","long","look","loose","lord","lose","loss","lost","lot","loud","love","low","luck","lump","lunch","lung","lagoon",
  // M
  "machine","mad","magic","mail","main","major","make","male","mall","man","manage","manner","many","map","march","margin","mark","market","marriage","married","marry","mask","mass","master","match","mate","math","matter","may","maybe","mayor","meal","mean","measure","meat","media","medical","meet","melt","member","memory","mental","mention","menu","mercy","mere","merit","mess","metal","method","middle","might","mild","mile","milk","mill","mind","mine","minor","mint","minus","minute","mirror","miss","mistake","mix","mode","model","modern","modest","mom","moment","money","monitor","month","mood","moon","moral","more","morning","most","mother","motion","motor","mount","mouse","mouth","move","movie","much","mud","multiple","muscle","museum","music","must","mutual","my",
  // N
  "nail","name","narrow","nation","native","natural","nature","near","neat","neck","need","needle","neighbor","neither","nerve","net","network","never","new","news","next","nice","night","nine","no","noble","nod","noise","none","noon","nor","normal","north","nose","note","nothing","notice","notion","novel","now","number","nurse","nut",
  // O
  "oak","object","observe","obtain","obvious","occasion","occupy","ocean","odd","of","off","offer","office","officer","often","oil","old","on","once","one","only","open","opera","opinion","oppose","option","or","orange","order","organ","origin","other","ought","our","out","outer","output","outside","over","owe","own","owner",
  // P
  "pace","pack","page","pain","paint","pair","palace","pale","pan","panel","panic","paper","parent","park","part","party","pass","past","path","patient","pattern","pause","pay","peace","peach","peak","peanut","pen","pencil","people","pepper","per","perfect","perform","perhaps","period","permit","person","pet","phone","photo","phrase","pick","picture","piece","pig","pilot","pin","pink","pioneer","pipe","pit","pitch","pity","place","plain","plan","plane","planet","plant","plastic","plate","play","pleasant","please","plenty","plot","plus","pocket","poem","poet","point","pole","police","policy","polish","polite","pond","pool","poor","pop","popular","port","pose","position","possess","possible","post","pot","pound","pour","powder","power","praise","pray","precise","predict","prefer","prepare","present","press","pressure","pretty","prevent","price","pride","priest","prime","prince","print","prior","prison","private","prize","probably","problem","proceed","process","produce","profile","profit","program","progress","project","promise","prompt","proof","proper","property","propose","protect","proud","prove","provide","public","pull","pulse","pump","punch","punish","pupil","pure","purple","purpose","push","put",
  // Q
  "quality","quarter","queen","question","quick","quiet","quit","quite","quiz",
  // R
  "race","radio","rail","rain","raise","rally","ram","random","range","rank","rapid","rare","rate","rather","raw","ray","reach","react","read","ready","real","reason","recall","receive","recent","recipe","record","red","reduce","refer","reflect","reform","refuse","regard","region","regret","regular","relate","release","remain","remark","remember","remind","remote","remove","rent","repair","repeat","replace","reply","report","represent","require","rescue","research","resemble","reserve","reset","resist","resolve","resort","resource","respect","respond","rest","result","return","reveal","review","reward","rice","rich","ride","right","ring","rise","risk","river","road","roast","rob","rock","rocket","role","roll","roof","room","root","rope","rose","rough","round","route","row","royal","rub","rude","rule","run","rural","rush",
  // S
  "sad","safe","sail","salad","sale","salt","same","sand","save","say","scale","scan","scar","scare","scene","school","science","score","scout","scrap","screen","screw","sea","seal","search","season","seat","second","secret","section","see","seed","seek","seem","segment","select","sell","send","sense","sent","sentence","separate","series","serious","serve","session","set","settle","seven","several","shade","shadow","shake","shall","shame","shape","share","sharp","shave","she","sheep","sheet","shelf","shell","shift","shine","ship","shirt","shock","shoe","shoot","shop","shore","short","shot","should","shoulder","shout","show","shower","shut","shy","sick","side","sigh","sight","sign","signal","silent","silk","silly","silver","similar","simple","since","sing","single","sink","sir","sister","sit","site","six","size","skate","sketch","ski","skill","skin","skirt","sky","slave","sleep","slice","slide","slight","slim","slip","slope","slow","small","smart","smell","smile","smoke","smooth","snake","snap","snow","so","soap","social","sock","soda","soft","soil","solar","sold","solid","solve","some","son","song","soon","sorry","sort","soul","sound","soup","source","south","space","spare","speak","special","speed","spell","spend","sphere","spill","spin","spirit","split","spoke","sport","spot","spring","square","stable","staff","stage","stain","stair","stand","star","start","state","station","stay","steady","steak","steal","steam","steel","steep","stem","step","stick","still","stir","stock","stomach","stone","stop","store","storm","story","stove","straight","strange","strap","straw","stream","street","stress","stretch","strict","strike","string","strip","stroke","strong","struggle","student","studio","study","stuff","style","subject","submit","suburb","such","sudden","suffer","sugar","suggest","suit","suite","sum","summer","sun","super","supply","support","suppose","sure","surface","surge","surprise","surround","survey","survive","suspect","swap","sweet","swim","switch","swing","system",
  // T
  "table","tail","take","tale","talk","tall","tank","tap","tape","target","task","taste","tax","tea","teach","team","tear","tech","tell","temp","ten","tend","tent","term","test","text","than","thank","that","the","their","them","then","there","these","they","thick","thin","thing","think","third","this","those","though","thought","thousand","three","throat","through","throw","thumb","thus","ticket","tide","tie","tight","tiger","tile","till","time","tin","tiny","tip","tire","title","to","toast","today","toe","together","toilet","token","told","tomato","tomorrow","ton","tone","tongue","tonight","too","tool","tooth","top","topic","torch","total","touch","tough","tour","toward","towel","tower","town","toy","trace","track","trade","trail","train","trait","travel","tray","tread","treasure","treat","tree","trend","trial","tribe","trick","trip","troop","trouble","truck","true","trust","truth","try","tube","tune","tunnel","turn","twelve","twenty","twice","twin","two","type",
  // U
  "ugly","uncle","under","understand","undo","unfair","uniform","union","unit","unite","unity","universe","unless","until","up","upon","upper","upset","urban","urge","use","used","useful","user","usual","utility",
  // V
  "valid","valley","value","van","various","vast","vegetable","vehicle","vendor","venture","verb","version","very","vessel","veteran","via","victim","victory","view","village","violin","virtual","virus","visible","vision","visit","visual","vital","vivid","vocal","voice","volume","vote","voyage",
  // W
  "wage","wait","wake","walk","wall","want","war","warm","warn","wash","waste","watch","water","wave","way","we","weak","wealth","wear","weather","web","wedding","week","weigh","weight","welcome","well","west","wet","whale","what","wheat","wheel","when","where","which","while","white","who","whole","whose","why","wide","wife","wild","will","win","wind","window","wine","wing","winner","winter","wipe","wire","wise","wish","with","within","without","witness","wolf","woman","wonder","wood","wool","word","work","world","worry","worth","would","wound","wrap","wrist","write","writer","wrong",
  // X
  "xray",
  // Y
  "yard","yarn","year","yell","yellow","yes","yet","yield","yoga","young","your","youth",
  // Z
  "zero","zigzag","zone","zoo","zoom",
];

export const WORD_SET = new Set(WORDS.filter((w) => w.length >= 3));

const BY_LETTER = new Map();
for (const w of WORD_SET) {
  const first = w[0];
  if (!BY_LETTER.has(first)) BY_LETTER.set(first, []);
  BY_LETTER.get(first).push(w);
}

/** All words starting with `letter` (lowercase), in list order. */
export function wordsStartingWith(letter) {
  return BY_LETTER.get(letter) ?? [];
}

/** A valid word for the needed letter, or null when the list has none. */
export function hintFor(letter) {
  const list = wordsStartingWith(letter);
  return list.length ? list[0] : null;
}

/** A starter word: one that ends in a friendly letter and starts a long chain. */
export function starterWord() {
  const starters = ["lantern", "tunnel", "river", "tiger", "garden", "market", "silver", "planet"];
  return starters[Math.floor(Math.random() * starters.length)];
}
