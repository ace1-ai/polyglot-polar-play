export type Phrase = { key: string; text: string; roman?: string };

export const PHRASE_KEYS = [
  "hello", "thanks", "yes", "no", "please", "sorry",
  "howmuch", "toilet", "help", "bye", "water", "delicious",
  "airport", "station", "ticket", "taxi", "hotel", "wifi",
  "menu", "bill", "doctor", "police", "left", "right",
] as const;

export type PhraseKey = (typeof PHRASE_KEYS)[number];

export type Language = {
  code: string;
  flag: string;
  native: string;
  names: Record<string, string>; // ui lang -> display name
  speech?: string;
  rtl?: boolean;
  phrases: Phrase[];
};

const RAW: Record<string, string[]> = {
  gl: ["Ola","Grazas","Si","Non","Por favor","Desculpe","Canto custa?","Onde está o baño?","Axuda!","Adeus","Auga","Está moi bo"],
  cy: ["Helo","Diolch","Ie","Na","Os gwelwch yn dda","Mae'n ddrwg gen i","Faint yw e?","Ble mae'r toiled?","Help!","Hwyl fawr","Dŵr","Blasus iawn"],
  gd: ["Halò","Tapadh leat","Tha","Chan eil","Mas e do thoil e","Tha mi duilich","Dè a' phrìs?","Càite a bheil an taigh-beag?","Cuidich mi!","Mar sin leat","Uisge","Blasta"],
  nv: ["Yáʼátʼééh","Ahéheeʼ","Aooʼ","Dooda","T'áá shǫǫdí","Shą́ą́ʼ","Díkwíí bááh ílį́?","Háádéé chʼąąʼ?","Shíká anilyeed!","Hágoónee'","Tó","Łikan"],
  qu: ["Allillanchu","Sulpayki","Arí","Manam","Allichu","Pampachaway","Hayk'atac?","Maypim hisp'ana wasi?","Yanapay!","Tupananchikkama","Yaku","Misk'im"],
  hing: ["Hello ji","Thank you yaar","Haan","Nahi","Please na","Sorry yaar","Kitne ka hai?","Washroom kahan hai?","Help karo!","Bye, phir milte hain","Paani","Bahut tasty hai"],
  kl: ["Aluu","Qujanaq","Aap","Naagga","Qinnuigaanga","Utoqqatserpunga","Qanoq akeqarpa?","Anartarfik sumiippa?","Ikiunnga!","Baaj","Imeq","Mamarpoq"],
  fi: ["Hei","Kiitos","Kyllä","Ei","Ole hyvä","Anteeksi","Paljonko se maksaa?","Missä on vessa?","Apua!","Näkemiin","Vesi","Herkullista"],
  da: ["Hej","Tak","Ja","Nej","Vær så venlig","Undskyld","Hvor meget koster det?","Hvor er toilettet?","Hjælp!","Farvel","Vand","Lækkert"],
  aa: ["Asalaamu aleekum","Gadda haysu","Yeey","Maleey","Isin kee","Dambi","Ikkah limo?","Haanu garab aytu?","Yoo catay!","Nagay","Lee","Meqe"],
  rw: ["Muraho","Murakoze","Yego","Oya","Mbabarira","Mumbabarire","Ni angahe?","Ubwiherero buri he?","Mfasha!","Murabeho","Amazi","Biraryoshye"],
  ber: ["ⴰⵣⵓⵍ|Azul","ⵜⴰⵏⵎⵎⵉⵔⵜ|Tanmmirt","ⵢⴰⵀ|Yah","ⵓⵀⵓ|Uhu","ⵎⴰ ⵜⵔⵉⴷ|Ma trid","ⵙⵙⵓⵔⴼ ⵢⵉ|Ssurf yi","ⵎⵏⵏⴰⵡ ⴰⵢⴰ?|Mennaw aya?","ⵎⴰⵏⵉ ⵜⵍⵍⴰ ⵜⴰⵙⵉⵍⴰ?|Mani tella tasila?","ⵄⴰⵡⵏ ⵢⵉ!|Ɛawn yi!","ⴰⵔ ⵜⵉⵎⵍⵉⵍⵜ|Ar timlilt","ⴰⵎⴰⵏ|Aman","ⵉⵥⵉⴹ|Iẓiḍ"],
  am: ["ሰላም|Selam","አመሰግናለሁ|Ameseginalehu","አዎ|Awo","አይ|Ay","እባክህ|Ebakih","ይቅርታ|Yikirta","ስንት ነው?|Sint new?","መጸዳጃ ቤት የት ነው?|Mets'edaja bet yet new?","እርዳታ!|Erdata!","ደህና ሁን|Dehna hun","ውሃ|Wiha","ጣፋጭ ነው|T'afach' new"],
  so: ["Salaan","Mahadsanid","Haa","Maya","Fadlan","Iga raali noqo","Waa imisa?","Musqushu xaggee ayay ku taal?","I caawi!","Nabadgelyo","Biyo","Waa macaan"],
  ti: ["ሰላም|Selam","የቐንየለይ|Yeqenyeley","እወ|Iwe","ኣይፋል|Ayfal","በጃኻ|Bejaxa","ይቕሬታ|Yiqreta","ክንደይ እዩ?|Kindey iyu?","ሽቓቕ ኣበይ ኣሎ?|Shiqaq abey alo?","ሓገዝ!|Hagez!","ደሓን ኩን|Dehan kun","ማይ|May","ጥዑም እዩ|T'i'um iyu"],
  zu: ["Sawubona","Ngiyabonga","Yebo","Cha","Ngicela","Uxolo","Kubiza malini?","Iphi indlu yangasese?","Ngisizeni!","Sala kahle","Amanzi","Kumnandi"],
  af: ["Hallo","Dankie","Ja","Nee","Asseblief","Jammer","Hoeveel kos dit?","Waar is die toilet?","Help!","Totsiens","Water","Heerlik"],
  es419: ["¡Hola!","¡Gracias!","Sí","No","Por favor","Disculpe","¿Cuánto cuesta?","¿Dónde está el baño?","¡Ayuda!","¡Chao!","Agua","¡Qué rico!"],
  ptbr: ["Oi!","Valeu!","Sim","Não","Por favor","Desculpa","Quanto custa?","Cadê o banheiro?","Socorro!","Tchau!","Água","Que delícia!"],
  tk: ["Salam","Sag boluň","Hawa","Ýok","Haýyş","Bagyşlaň","Näçe manat?","Hajathana nirede?","Kömek ediň!","Hoş galyň","Suw","Tagamly"],
  be: ["Вітаю|vitaju","Дзякуй|dziakuj","Так|tak","Не|nie","Калі ласка|kali laska","Прабачце|prabačcie","Колькі каштуе?|kolki kaštuje?","Дзе туалет?|dzie tualiet?","Дапамажыце!|dapamažycie!","Да пабачэння|da pabačennia","Вада|vada","Смачна|smačna"],
  et: ["Tere","Aitäh","Jah","Ei","Palun","Vabandust","Kui palju see maksab?","Kus on tualett?","Appi!","Head aega","Vesi","Maitsev"],
  lv: ["Sveiki","Paldies","Jā","Nē","Lūdzu","Atvainojiet","Cik tas maksā?","Kur ir tualete?","Palīgā!","Uz redzēšanos","Ūdens","Garšīgi"],
  lt: ["Labas","Ačiū","Taip","Ne","Prašau","Atsiprašau","Kiek tai kainuoja?","Kur yra tualetas?","Padėkite!","Viso gero","Vanduo","Skanu"],
  yue: ["你好|néih hóu","多謝|dō jeh","係|haih","唔係|m̀h haih","唔該|m̀h gōi","對唔住|deui m̀h jyuh","幾多錢？|géi dō chín?","洗手間喺邊度？|sái sáu gāan hái bīn douh?","救命！|gau mehng!","再見|joi gin","水|séui","好味|hóu meih"],
  ug: ["ياخشىمۇسىز|yaxshimusiz","رەھمەت|rehmet","ھەئە|he'e","ياق|yaq","مەرھەمەت|merhemet","كەچۈرۈڭ|kechürüng","قانچە پۇل؟|qanche pul?","ھاجەتخانا نەدە؟|hajetxana nede?","ياردەم!|yardem!","خەير خوش|xeyr xosh","سۇ|su","مەززىلىك|mezzilik"],
  bo: ["བཀྲ་ཤིས་བདེ་ལེགས།|tashi delek","ཐུགས་རྗེ་ཆེ།|thuk je che","རེད།|red","མ་རེད།|ma red","གནང་རོགས།|nang rok","དགོངས་དག|gong da","ག་ཚོད་རེད།|ga tsö re?","གསང་སྤྱོད་ག་པར་ཡོད།|sang chö kapar yö?","རོགས་རམ།|rok ram!","བཞུགས་གནང་།|shu nang","ཆུ|chu","ཞིམ་པོ|shimpo"],
  nan: ["你好|lí-hó","多謝|to-siā","是|sī","毋是|m̄-sī","拜託|pài-thok","歹勢|pháinn-sè","偌濟錢？|guā-tsē tsînn?","便所佇佗位？|piān-sóo tī tó-uī?","救人喔！|kiù-lâng ooh!","再會|tsài-huē","水|tsuí","好食|hó-tsia̍h"],
  ar: ["مرحبا|marhaban","شكرا|shukran","نعم|na'am","لا|laa","من فضلك|min fadlik","عفوا|afwan","بكم هذا؟|bikam hadha?","أين الحمام؟|ayna al-hammam?","النجدة!|an-najda!","مع السلامة|ma'a as-salama","ماء|maa'","لذيذ|ladheedh"],
  en: ["Hello","Thank you","Yes","No","Please","Excuse me","How much is it?","Where is the toilet?","Help!","Goodbye","Water","Delicious"],
  es: ["Hola","Gracias","Sí","No","Por favor","Perdón","¿Cuánto cuesta?","¿Dónde está el baño?","¡Ayuda!","Adiós","Agua","Delicioso"],
  fr: ["Bonjour","Merci","Oui","Non","S'il vous plaît","Excusez-moi","C'est combien ?","Où sont les toilettes ?","Au secours !","Au revoir","Eau","Délicieux"],
  de: ["Hallo","Danke","Ja","Nein","Bitte","Entschuldigung","Wie viel kostet das?","Wo ist die Toilette?","Hilfe!","Auf Wiedersehen","Wasser","Lecker"],
  zh: ["你好|nǐ hǎo","谢谢|xièxie","是|shì","不|bù","请|qǐng","对不起|duìbuqǐ","多少钱？|duōshao qián?","洗手间在哪里？|xǐshǒujiān zài nǎlǐ?","救命！|jiùmìng!","再见|zàijiàn","水|shuǐ","好吃|hǎochī"],
  ru: ["Привет|privet","Спасибо|spasibo","Да|da","Нет|net","Пожалуйста|pozhaluysta","Извините|izvinite","Сколько стоит?|skolko stoit?","Где туалет?|gde tualet?","Помогите!|pomogite!","До свидания|do svidaniya","Вода|voda","Вкусно|vkusno"],
  ja: ["こんにちは|konnichiwa","ありがとう|arigatou","はい|hai","いいえ|iie","お願いします|onegaishimasu","すみません|sumimasen","いくらですか？|ikura desu ka?","トイレはどこですか？|toire wa doko desu ka?","助けて！|tasukete!","さようなら|sayounara","水|mizu","おいしい|oishii"],
  ko: ["안녕하세요|annyeonghaseyo","감사합니다|gamsahamnida","네|ne","아니요|aniyo","주세요|juseyo","실례합니다|sillyehamnida","얼마예요?|eolmayeyo?","화장실이 어디예요?|hwajangsiri eodiyeyo?","도와주세요!|dowajuseyo!","안녕히 가세요|annyeonghi gaseyo","물|mul","맛있어요|masisseoyo"],
  hi: ["नमस्ते|namaste","धन्यवाद|dhanyavaad","हाँ|haan","नहीं|nahin","कृपया|kripya","माफ़ कीजिए|maaf kijiye","यह कितने का है?|yeh kitne ka hai?","शौचालय कहाँ है?|shauchalay kahan hai?","मदद!|madad!","अलविदा|alvida","पानी|paani","स्वादिष्ट|swadisht"],
  pt: ["Olá","Obrigado","Sim","Não","Por favor","Desculpe","Quanto custa?","Onde fica o banheiro?","Socorro!","Adeus","Água","Delicioso"],
  nl: ["Hallo","Dank je","Ja","Nee","Alsjeblieft","Sorry","Hoeveel kost het?","Waar is het toilet?","Help!","Tot ziens","Water","Lekker"],
  it: ["Ciao","Grazie","Sì","No","Per favore","Scusi","Quanto costa?","Dov'è il bagno?","Aiuto!","Arrivederci","Acqua","Delizioso"],
  no: ["Hei","Takk","Ja","Nei","Vær så snill","Unnskyld","Hvor mye koster det?","Hvor er toalettet?","Hjelp!","Ha det","Vann","Deilig"],
  tr: ["Merhaba","Teşekkürler","Evet","Hayır","Lütfen","Affedersiniz","Bu ne kadar?","Tuvalet nerede?","İmdat!","Hoşça kal","Su","Lezzetli"],
  fa: ["سلام|salaam","ممنون|mamnoon","بله|bale","نه|na","لطفا|lotfan","ببخشید|bebakhshid","چند است؟|chand ast?","دستشویی کجاست؟|dastshuyi kojast?","کمک!|komak!","خداحافظ|khodahafez","آب|aab","خوشمزه|khoshmaze"],
  sw: ["Jambo","Asante","Ndiyo","Hapana","Tafadhali","Samahani","Ni bei gani?","Choo kiko wapi?","Msaada!","Kwaheri","Maji","Tamu"],
  pl: ["Cześć","Dziękuję","Tak","Nie","Proszę","Przepraszam","Ile to kosztuje?","Gdzie jest toaleta?","Pomocy!","Do widzenia","Woda","Pyszne"],
  hu: ["Szia","Köszönöm","Igen","Nem","Kérem","Elnézést","Mennyibe kerül?","Hol van a mosdó?","Segítség!","Viszlát","Víz","Finom"],
  hr: ["Bok","Hvala","Da","Ne","Molim","Oprostite","Koliko košta?","Gdje je WC?","Upomoć!","Doviđenja","Voda","Ukusno"],
  uz: ["Salom","Rahmat","Ha","Yo'q","Iltimos","Kechirasiz","Bu qancha turadi?","Hojatxona qayerda?","Yordam bering!","Xayr","Suv","Mazali"],
  cs: ["Ahoj","Děkuji","Ano","Ne","Prosím","Promiňte","Kolik to stojí?","Kde je záchod?","Pomoc!","Na shledanou","Voda","Chutné"],
  uk: ["Привіт|pryvit","Дякую|diakuiu","Так|tak","Ні|ni","Будь ласка|bud laska","Вибачте|vybachte","Скільки коштує?|skilky koshtuie?","Де туалет?|de tualet?","Допоможіть!|dopomozhit!","До побачення|do pobachennia","Вода|voda","Смачно|smachno"],
  el: ["Γειά σου|geia sou","Ευχαριστώ|efharisto","Ναι|ne","Όχι|ohi","Παρακαλώ|parakalo","Συγγνώμη|signomi","Πόσο κάνει;|poso kani?","Πού είναι η τουαλέτα;|pou ine i toualeta?","Βοήθεια!|voithia!","Αντίο|adio","Νερό|nero","Νόστιμο|nostimo"],
  mn: ["Сайн байна уу|sain baina uu","Баярлалаа|bayarlalaa","Тийм|tiim","Үгүй|ugui","Гуйя|guiya","Уучлаарай|uuchlaarai","Хэд вэ?|khed ve?","Ариун цэврийн өрөө хаана байна?|ariun tsevriin oroo khaana baina?","Туслаарай!|tuslaarai!","Баяртай|bayartai","Ус|us","Амттай|amttai"],
  bg: ["Здравей|zdravey","Благодаря|blagodarya","Да|da","Не|ne","Моля|molya","Извинете|izvinete","Колко струва?|kolko struva?","Къде е тоалетната?|kade e toaletnata?","Помощ!|pomosht!","Довиждане|dovizhdane","Вода|voda","Вкусно|vkusno"],
  sk: ["Ahoj","Ďakujem","Áno","Nie","Prosím","Prepáčte","Koľko to stojí?","Kde je toaleta?","Pomoc!","Dovidenia","Voda","Chutné"],
  vi: ["Xin chào","Cảm ơn","Vâng","Không","Làm ơn","Xin lỗi","Bao nhiêu tiền?","Nhà vệ sinh ở đâu?","Cứu với!","Tạm biệt","Nước","Ngon"],
  th: ["สวัสดี|sawatdee","ขอบคุณ|khop khun","ใช่|chai","ไม่|mai","กรุณา|karuna","ขอโทษ|kho thot","ราคาเท่าไหร่|rakha thaorai?","ห้องน้ำอยู่ที่ไหน|hongnam yu thinai?","ช่วยด้วย|chuai duai!","ลาก่อน|la kon","น้ำ|nam","อร่อย|aroi"],
  lo: ["ສະບາຍດີ|sabaidee","ຂອບໃຈ|khop chai","ແມ່ນ|maen","ບໍ່|bo","ກະລຸນາ|kaluna","ຂໍໂທດ|kho thot","ລາຄາເທົ່າໃດ|lakha thaodai?","ຫ້ອງນ້ຳຢູ່ໃສ|hongnam yu sai?","ຊ່ວຍດ້ວຍ|suay duay!","ລາກ່ອນ|la kon","ນ້ຳ|nam","ແຊບ|saep"],
  ur: ["السلام علیکم|assalamu alaikum","شکریہ|shukriya","جی ہاں|ji haan","نہیں|nahin","براہ کرم|barah karam","معاف کیجیے|maaf kijiye","یہ کتنے کا ہے؟|yeh kitne ka hai?","باتھ روم کہاں ہے؟|bathroom kahan hai?","مدد!|madad!","خدا حافظ|khuda hafiz","پانی|paani","مزیدار|mazedaar"],
  sq: ["Përshëndetje","Faleminderit","Po","Jo","Ju lutem","Më falni","Sa kushton?","Ku është banja?","Ndihmë!","Mirupafshim","Ujë","I shijshëm"],
  hy: ["Բարև|barev","Շնորհակալություն|shnorhakalutyun","Այո|ayo","Ոչ|voch","Խնդրում եմ|khndrum em","Ներողություն|neroghutyun","Ի՞նչ արժե|inch arzhe?","Զուգարանը որտե՞ղ է|zugarany vortegh e?","Օգնությու՛ն|ognutyun!","Ցտեսություն|tstesutyun","Ջուր|jur","Համեղ|hamegh"],
  ka: ["გამარჯობა|gamarjoba","მადლობა|madloba","კი|ki","არა|ara","გთხოვთ|gtkhovt","უკაცრავად|ukatsravad","რა ღირს?|ra ghirs?","სად არის ტუალეტი?|sad aris tualeti?","დახმარება!|dakhmareba!","ნახვამდის|nakhvamdis","წყალი|tsqali","გემრიელი|gemrieli"],
  ha: ["Sannu","Na gode","Eh","A'a","Don Allah","Yi hakuri","Nawa ne?","Ina bandaki?","Taimako!","Sai anjima","Ruwa","Mai dadi"],
  sv: ["Hej","Tack","Ja","Nej","Snälla","Ursäkta","Hur mycket kostar det?","Var är toaletten?","Hjälp!","Hej då","Vatten","Gott"],
  tet: ["Bondia","Obrigadu","Sin","Lae","Favór ida","Deskulpa","Folin hira?","Sintina iha ne'ebé?","Tulun!","Adeus","Bee","Midar"],
  az: ["Salam","Təşəkkür edirəm","Bəli","Xeyr","Zəhmət olmasa","Bağışlayın","Bu neçəyədir?","Tualet haradadır?","Kömək edin!","Sağ olun","Su","Dadlı"],
  id: ["Halo","Terima kasih","Ya","Tidak","Tolong","Maaf","Berapa harganya?","Di mana toilet?","Tolong!","Sampai jumpa","Air","Enak"],
  tpi: ["Gude","Tenkyu","Yes","Nogat","Plis","Sori","Hamas long en?","Smolhaus i stap we?","Halivim mi!","Gutbai","Wara","Switpela"],
  he: ["שלום|shalom","תודה|toda","כן|ken","לא|lo","בבקשה|bevakasha","סליחה|slicha","כמה זה עולה?|kama ze ole?","איפה השירותים?|eifo hasherutim?","הצילו!|hatsilu!","להתראות|lehitraot","מים|maim","טעים|taim"],
  gn: ["Mba'éichapa","Aguyje","Heẽ","Nahániri","Ikatúpa","Ñyrõ","Hepypa?","Moõpa oĩ sanitário?","Pytyvõ!","Jajotopata","Y","He"],
  tt: ["Исәнмесез|isänmesez","Рәхмәт|rähmät","Әйе|äye","Юк|yuk","Зинһар|zinhar","Гафу итегез|gafu itegez","Бу күпме тора?|bu küpme tora?","Бәдрәф кайда?|bädräf qayda?","Ярдәм итегез!|yardäm itegez!","Сау булыгыз|saw bulygyz","Су|su","Тәмле|tämle"],
  tl: ["Kumusta","Salamat","Oo","Hindi","Pakiusap","Paumanhin","Magkano ito?","Nasaan ang banyo?","Saklolo!","Paalam","Tubig","Masarap"],
  km: ["សួស្តី|suostei","អរគុណ|arkun","បាទ/ចាស|baat/chaa","ទេ|te","សូម|som","សុំទោស|som toh","តម្លៃប៉ុន្មាន?|tamlai ponman?","បង្គន់នៅឯណា?|bangkon nov ae na?","ជួយផង!|chuoy phong!","លាហើយ|lea haey","ទឹក|tuk","ឆ្ងាញ់|chngañ"],
  tg: ["Салом|salom","Ташаккур|tashakkur","Ҳа|ha","Не|ne","Лутфан|lutfan","Бубахшед|bubakhshed","Чанд пул аст?|chand pul ast?","Ҳоҷатхона куҷост?|hojatkhona kujost?","Кумак кунед!|kumak kuned!","Хайр|khayr","Об|ob","Бомазза|bomazza"],
  si: ["ආයුබෝවන්|ayubowan","ස්තූතියි|stutiyi","ඔව්|ow","නැහැ|naha","කරුණාකර|karunakara","සමාවෙන්න|samavenna","මිල කීයද?|mila kiyada?","වැසිකිළිය කොහෙද?|wasikiliya koheda?","උදව් කරන්න!|udaw karanna!","ගිහින් එන්නම්|gihin ennam","වතුර|wathura","රසයි|rasai"],
  ky: ["Салам|salam","Рахмат|rahmat","Ооба|ooba","Жок|jok","Сураныч|suranych","Кечиресиз|kechiresiz","Канча турат?|kancha turat?","Даараткана кайда?|daaratkana kaida?","Жардам бериңиз!|jardam beringiz!","Кош болуңуз|kosh bolunguz","Суу|suu","Даамдуу|daamduu"],
  ku: ["Silav","Spas","Erê","Na","Ji kerema xwe","Bibore","Ev çend e?","Destav li ku ye?","Alîkarî!","Bi xatirê te","Av","Bi tam"],
  pap: ["Bon dia","Danki","Sí","No","Por fabor","Despensa","Kuantu ta kosta?","Unda tin baño?","Yudansa!","Ayó","Awa","Delisioso"],
  jam: ["Wah gwaan","Tank yu","Yeh man","No man","Pliiz","Beg yu pardon","Ow much dis cost?","Weh di bat'room deh?","Elp mi!","Waak gud","Wata","Nyam gud"],
  sl: ["Živjo","Hvala","Da","Ne","Prosim","Oprostite","Koliko stane?","Kje je stranišče?","Na pomoč!","Nasvidenje","Voda","Okusno"],
  ta: ["வணக்கம்|vanakkam","நன்றி|nandri","ஆம்|aam","இல்லை|illai","தயவுசெய்து|thayavuseithu","மன்னிக்கவும்|mannikkavum","இது எவ்வளவு?|idhu evvalavu?","கழிவறை எங்கே?|kazhivarai enge?","உதவி!|udhavi!","போய் வருகிறேன்|poi varugiren","தண்ணீர்|thanneer","சுவையானது|suvaiyaanadhu"],
  ig: ["Ndewo","Daalụ","Ee","Mba","Biko","Ndo","Ego ole ka ọ bụ?","Ebee ka mposi dị?","Nyere m aka!","Ka ọ dị","Mmiri","Ọ tọrọ ụtọ"],
  fo: ["Halló","Takk fyri","Ja","Nei","Gerið so væl","Orsaka","Hvat kostar tað?","Hvar er vesi?","Hjálp!","Farvæl","Vatn","Gott"],
  is: ["Halló","Takk","Já","Nei","Vinsamlegast","Afsakið","Hvað kostar þetta?","Hvar er klósettið?","Hjálp!","Bless","Vatn","Ljúffengt"],
  la: ["Salve","Gratias tibi","Ita","Non","Quaeso","Ignosce mihi","Quanti constat?","Ubi est latrina?","Auxilium!","Vale","Aqua","Delectabile"],
  eu: ["Kaixo","Eskerrik asko","Bai","Ez","Mesedez","Barkatu","Zenbat balio du?","Non dago komuna?","Lagundu!","Agur","Ura","Goxoa"],
  mt: ["Bonġu","Grazzi","Iva","Le","Jekk jogħġbok","Skużani","Kemm jiswa?","Fejn hu t-tojlit?","Ajjut!","Saħħa","Ilma","Tajjeb"],
  sr: ["Здраво|zdravo","Хвала|hvala","Да|da","Не|ne","Молим|molim","Извините|izvinite","Колико кошта?|koliko košta?","Где је тоалет?|gde je toalet?","Упомоћ!|upomoć!","Довиђења|doviđenja","Вода|voda","Укусно|ukusno"],
  ca: ["Hola","Gràcies","Sí","No","Si us plau","Perdoni","Quant costa?","On és el lavabo?","Ajuda!","Adéu","Aigua","Deliciós"],
  mk: ["Здраво|zdravo","Благодарам|blagodaram","Да|da","Не|ne","Ве молам|ve molam","Извинете|izvinete","Колку чини?|kolku chini?","Каде е тоалетот?|kade e toaletot?","Помош!|pomosh!","Довидување|doviduvanje","Вода|voda","Вкусно|vkusno"],
  my: ["မင်္ဂလာပါ|mingalaba","ကျေးဇူးတင်ပါတယ်|kyay zu tin ba deh","ဟုတ်ကဲ့|hoke keh","မဟုတ်ဘူး|ma hoke bu","ကျေးဇူးပြု၍|kyay zu pyu ywe","တောင်းပန်ပါတယ်|taung pan ba deh","ဘယ်လောက်လဲ|bae lauk leh?","အိမ်သာ ဘယ်မှာလဲ|ein tha bae hma leh?","ကူညီပါ!|ku nyi ba!","သွားတော့မယ်|thwa daw meh","ရေ|ye","အရသာရှိတယ်|a ya tha shi deh"],
  afb: ["السلام عليكم|is-salaam alaykum","مشكور|mashkoor","إي|ee","لا|la","لو سمحت|law samaht","العفو|il-afu","بكم هذا؟|bicham hadha?","وين الحمام؟|wain il-hammam?","النجدة!|in-najda!","في أمان الله|fi aman illah","ماي|may","زين واجد|zain wayid"],
  arz: ["إزيك|izzayyak","شكرا|shukran","أيوه|aywa","لأ|la","من فضلك|min fadlak","آسف|aasif","بكام ده؟|bikam da?","الحمام فين؟|il-hammam fein?","إلحقوني!|ilhaquni!","سلام|salaam","مية|mayya","حلو أوي|helw awi"],
  apc: ["مرحبا|marhaba","شكرا|shukran","إيه|eh","لا|la","لو سمحت|law samaht","بعتذر|ba'tizir","قديش حقو؟|addesh ha'o?","وين الحمام؟|wein il-hammam?","إلحقوني!|ilha'uni!","بخاطرك|bikhatrak","مي|may","طيب كتير|tayyeb ktir"],
  bn: ["নমস্কার|nomoskar","ধন্যবাদ|dhonnobad","হ্যাঁ|hyan","না|na","দয়া করে|doya kore","দুঃখিত|dukkhito","এটার দাম কত?|etar dam koto?","টয়লেট কোথায়?|toilet kothay?","সাহায্য করুন!|shahajjo korun!","বিদায়|biday","পানি|pani","সুস্বাদু|shushadu"],
  dz: ["ཀུ་ཟུ་ཟང་པོ་ལ།|kuzu zangpo la","བཀའ་དྲིན་ཆེ།|kadrin chhe","ཨིན།|in","མེན།|men","ཞུ།|zhu","དགོངས་མ་ཚོམ།|gongma tshom","འདི་ག་དེམ་ཅིག་མོ།|di gadem chi mo?","ཆབ་གསང་ག་ཏེ་མོ།|chabsang gate mo?","གྲོགས་རམ།|drogram!","ལོག་འཛོམས།|log jam","ཆུ|chhu","ཞིམ་ཏོང་ཏོ།|zhimtongto"],
  prs: ["سلام|salaam","تشکر|tashakor","بلی|bale","نی|ne","لطفاً|lotfan","ببخشید|bebakhshed","قیمتش چند است؟|qeematash chand ast?","تشناب کجاست؟|tashnab kojast?","کمک!|komak!","خدا حافظ|khoda hafez","آب|aab","مزه‌دار|maza-dar"],
  ps: ["سلام|salaam","مننه|manana","هو|ho","نه|na","مهرباني وکړئ|mehrabani wukrey","بخښنه غواړم|bakhkhena ghwaram","دا څو دی؟|da tso di?","تشناب چیرته دی؟|tashnab cherta di?","مرسته!|marasta!","خدای پامان|khoday paman","اوبه|obe","خوندور|khwandawar"],
  hwc: ["Howzit","Mahalo","Yeah","Nah","Please","Sorry ah","How much dis?","Wea da bathroom?","Help!","Shoots, laters","Wata","Broke da mout"],
  ht: ["Bonjou","Mèsi","Wi","Non","Souple","Eskize m","Konbyen sa ye?","Kote twalèt la?","Anmwe!","Orevwa","Dlo","Bon gou"],
  gcl: ["Wah gwaan","Tanks","Yes","No","Pleez","Sorry","How much dis?","Weh di toilet deh?","Help!","Later","Wata","Sweet bad"],
  gyn: ["Hello bai","Tanks","Yes","No","Pleez","Sorry","How much dis cost?","Way de toilet deh?","Help!","Latah","Wata","Sweet fuh so"],
  ga: ["Dia duit","Go raibh maith agat","Tá","Níl","Le do thoil","Gabh mo leithscéal","Cé mhéad atá air?","Cá bhfuil an leithreas?","Cabhair!","Slán","Uisce","Blasta"],
  yi: ["שלום עליכם|sholem aleykhem","אַ דאַנק|a dank","יאָ|yo","ניין|neyn","זײַט אַזוי גוט|zayt azoy gut","אַנטשולדיקט|antshuldikt","וויפֿל קאָסט דאָס?|vifl kost dos?","וווּ איז דער קלאָזעט?|vu iz der klozet?","העלפֿט!|helft!","זײַ געזונט|zay gezunt","וואַסער|vaser","געשמאַק|geshmak"],
  jv: ["Sugeng rawuh","Matur nuwun","Inggih","Boten","Mangga","Nyuwun sewu","Pinten regine?","Kamar cilik wonten pundi?","Tulung!","Sugeng tindak","Banyu","Eca"],
};

type Meta = { flag: string; native: string; ko: string; en: string; zh: string; ja: string; speech?: string; rtl?: boolean };

// Extra travel vocabulary: airport, station, ticket, taxi, hotel, wifi, menu, bill, doctor, police, left, right
const RAW2: Record<string, string[]> = {
  gl: ["Aeroporto","Estación","Billete","Taxi","Hotel","Wi-Fi","Menú","A conta","Médico","Policía","Esquerda","Dereita"],
  cy: ["Maes awyr","Gorsaf","Tocyn","Tacsi","Gwesty","Wi-Fi","Bwydlen","Y bil","Meddyg","Heddlu","Chwith","De"],
  gd: ["Port-adhair","Stèisean","Tiogaid","Tagsaidh","Taigh-òsta","Wi-Fi","Clàr-bìdh","An cunntas","Dotair","Poileas","Clì","Deas"],
  nv: ["Chidí naatʼaʼí haazbaaʼ","Kooʼ naʼałbąąsii","Naaltsoos","Chidí","Kin","Wi-Fi","Chʼiyáán","Béeso","Azeeʼííʼlíní","Siláo","Nishʼnáájí","Nishnáájí"],
  qu: ["Antanka pampa","Estación","Boleto","Taxi","Samana wasi","Wi-Fi","Mikhuy","Cuenta","Hampiq","Policía","Lloq'e","Paña"],
  hing: ["Airport","Station","Ticket","Taxi","Hotel","Wi-Fi","Menu","Bill de do","Doctor","Police","Left side","Right side"],
  kl: ["Mittarfik","Unittarfik","Billetsi","Taxa","Hotelli","Wi-Fi","Nerisassat allattorsimaffiat","Akiligassaq","Nakorsaq","Politiit","Saamerleq","Talerperleq"],
  fi: ["Lentokenttä","Asema","Lippu","Taksi","Hotelli","Wi-Fi","Ruokalista","Lasku","Lääkäri","Poliisi","Vasen","Oikea"],
  da: ["Lufthavn","Station","Billet","Taxa","Hotel","Wi-Fi","Menukort","Regningen","Læge","Politi","Venstre","Højre"],
  aa: ["Xayyaara buxa","Istaashin","Tikeet","Taksi","Hoteel","Wi-Fi","Menu","Hisaab","Dakaatar","Poolis","Gura","Midga"],
  rw: ["Ikibuga cy'indege","Sitasiyo","Itike","Tagisi","Hoteli","Wi-Fi","Urutonde rw'ibiryo","Inyemezabuguzi","Muganga","Polisi","Ibumoso","Iburyo"],
  ber: ["ⴰⵏⵙⴰ ⵏ ⵜⵙⵏⵓⴼⵍⵉⵡⵉⵏ|Ansa n tsnuflawin","ⴰⵡⵜⵓⵔ|Awtur","ⵜⴰⵜⵉⴽⵉⵜ|Tatikit","ⵜⴰⴽⵙⵉ|Taksi","ⴰⵙⵏⵙ|Asens","Wi-Fi|Wi-Fi","ⵜⴰⵍⴳⴰⵎⵜ|Talgamt","ⵜⴰⴼⴰⵜⵓⵔⵜ|Tafaturt","ⴰⵎⵙⴳⵏⴰⴼ|Amsegnaf","ⵜⵉⵏⴹⴰⵡⵜ|Tinḍawt","ⵥⵥⵍⴰⵎ|Ẓẓelam","ⴰⴼⴰⵙⵉ|Afasi"],
  am: ["አውሮፕላን ማረፊያ|Awroplan marefiya","ጣቢያ|T'abiya","ትኬት|Tiket","ታክሲ|Taksi","ሆቴል|Hotel","ዋይፋይ|Wayfay","ምሳ|Misa","ሂሳብ|Hisab","ሐኪም|Hakim","ፖሊስ|Polis","ግራ|Gira","ቀኝ|Qeny"],
  so: ["Garoonka diyaaradaha","Saldhig","Tigidh","Tagsi","Hudheel","Wi-Fi","Qado","Biilka","Dhakhtar","Booliis","Bidix","Midig"],
  ti: ["መዕርፎ ነፈርቲ|Me'rfo neferti","መደበር|Medeber","ትኬት|Tiket","ታክሲ|Taksi","ሆቴል|Hotel","ዋይፋይ|Wayfay","ምሳሕ|Misah","ሕሳብ|Hisab","ሓኪም|Hakim","ፖሊስ|Polis","ጸጋም|Tsegam","የማን|Yeman"],
  zu: ["Isikhumulo sezindiza","Isiteshi","Ithikithi","Itekisi","Ihhotela","I-Wi-Fi","Ukudla kwasemini","Isikweletu","Udokotela","Amaphoyisa","Kwesobunxele","Kwesokudla"],
  af: ["Lughawe","Stasie","Kaartjie","Taxi","Hotel","Wi-Fi","Middagete","Die rekening","Dokter","Polisie","Links","Regs"],
  es419: ["Aeropuerto","Estación","Boleto","Taxi","Hotel","Wifi","Almuerzo","La cuenta","Farmacia","Policía","Izquierda","Derecha"],
  ptbr: ["Aeroporto","Rodoviária","Passagem","Táxi","Hotel","Wi-Fi","Almoço","A conta","Farmácia","Polícia","Esquerda","Direita"],
  tk: ["Howa menzili","Menzil","Bilet","Taksi","Myhmanhana","Wi-Fi","Nahar sanawy","Hasap","Lukman","Polisiýa","Çep","Sag"],
  be: ["Аэрапорт|aeraport","Станцыя|stancyja","Білет|bilet","Таксі|taksi","Гасцініца|hascinica","Wi-Fi|wai-fai","Меню|meniu","Рахунак|rachunak","Доктар|doktar","Міліцыя|milicyja","Улева|ulieva","Управа|uprava"],
  et: ["Lennujaam","Jaam","Pilet","Takso","Hotell","Wi-Fi","Menüü","Arve","Arst","Politsei","Vasak","Parem"],
  lv: ["Lidosta","Stacija","Biļete","Taksometrs","Viesnīca","Wi-Fi","Ēdienkarte","Rēķins","Ārsts","Policija","Pa kreisi","Pa labi"],
  lt: ["Oro uostas","Stotis","Bilietas","Taksi","Viešbutis","Wi-Fi","Meniu","Sąskaita","Gydytojas","Policija","Kairė","Dešinė"],
  yue: ["機場|gēi chèuhng","車站|chē jaahm","飛|fēi","的士|dīk sí","酒店|jáu dim","無線網絡|mòuh sin móhng lok","餐牌|chāan páai","埋單|màaih dāan","醫生|yī sāng","警察|gíng chaat","左|jó","右|yauh"],
  ug: ["ئايرودروم|ayrodrom","بېكەت|béket","بېلەت|bélet","تاكسى|taksi","مېھمانخانا|méhmanxana","سىمسىز تور|simsiz tor","تىزىملىك|tizimlik","ھېساب|hésab","دوختۇر|doxtur","ساقچى|saqchi","سول|sol","ئوڭ|ong"],
  bo: ["གནམ་ཐང་།|nam thang","འབབ་ཚུགས།|bap tsuk","འགྲོ་བྱང་།|dro jang","རླངས་འཁོར།|lang khor","མགྲོན་ཁང་།|drön khang","ཝའི་ཧྥའི།|wai fai","ཟས་ཐོ།|se to","རྩིས་ཐོ།|tsi to","སྨན་པ།|men pa","ཉེན་རྟོག་པ།|nyen tok pa","གཡོན།|yön","གཡས།|yä"],
  nan: ["飛行場|hui-hîng-tiûnn","車頭|tshia-thâu","車票|tshia-phiò","計程車|kè-tîng-tshia","旅社|lú-siā","無線網路|bô-suànn bāng-lōo","菜單|tshài-tuann","數單|siàu-tuann","醫生|i-sing","警察|kíng-tshat","倒手爿|tò-tshiú-pîng","正手爿|tsiànn-tshiú-pîng"],
  ar: ["مطار|matar","محطة|mahatta","تذكرة|tathkara","تاكسي|taksi","فندق|funduq","واي فاي|wai fai","قائمة الطعام|qa'imat at-ta'am","الفاتورة|al-fatura","طبيب|tabib","شرطة|shurta","يسار|yasar","يمين|yamin"],
  en: ["Airport","Station","Ticket","Taxi","Hotel","Wi-Fi","Menu","The bill","Doctor","Police","Left","Right"],
  es: ["Aeropuerto","Estación","Billete","Taxi","Hotel","Wifi","Menú","La cuenta","Médico","Policía","Izquierda","Derecha"],
  fr: ["Aéroport","Gare","Billet","Taxi","Hôtel","Wi-Fi","Menu","L'addition","Médecin","Police","Gauche","Droite"],
  de: ["Flughafen","Bahnhof","Ticket","Taxi","Hotel","WLAN","Speisekarte","Die Rechnung","Arzt","Polizei","Links","Rechts"],
  zh: ["机场|jīchǎng","车站|chēzhàn","车票|chēpiào","出租车|chūzūchē","酒店|jiǔdiàn","无线网|wúxiànwǎng","菜单|càidān","账单|zhàngdān","医生|yīshēng","警察|jǐngchá","左边|zuǒbian","右边|yòubian"],
  ru: ["Аэропорт|aeroport","Вокзал|vokzal","Билет|bilet","Такси|taksi","Отель|otel","Вай-фай|vay-fay","Меню|menyu","Счёт|schyot","Врач|vrach","Полиция|politsiya","Налево|nalevo","Направо|napravo"],
  ja: ["空港|kuukou","駅|eki","切符|kippu","タクシー|takushii","ホテル|hoteru","ワイファイ|waifai","メニュー|menyuu","お会計|okaikei","医者|isha","警察|keisatsu","左|hidari","右|migi"],
  ko: ["공항|gonghang","역|yeok","표|pyo","택시|taeksi","호텔|hotel","와이파이|waipai","메뉴|menyu","계산서|gyesanseo","의사|uisa","경찰|gyeongchal","왼쪽|oenjjok","오른쪽|oreunjjok"],
  hi: ["हवाई अड्डा|hawai adda","स्टेशन|steshan","टिकट|tikat","टैक्सी|taiksi","होटल|hotal","वाई-फाई|wai-fai","मेन्यू|menyu","बिल|bil","डॉक्टर|doctor","पुलिस|pulis","बाएँ|baayen","दाएँ|daayen"],
  pt: ["Aeroporto","Estação","Bilhete","Táxi","Hotel","Wi-Fi","Cardápio","A conta","Médico","Polícia","Esquerda","Direita"],
  nl: ["Luchthaven","Station","Kaartje","Taxi","Hotel","Wifi","Menukaart","De rekening","Dokter","Politie","Links","Rechts"],
  it: ["Aeroporto","Stazione","Biglietto","Taxi","Hotel","Wi-Fi","Menù","Il conto","Medico","Polizia","Sinistra","Destra"],
  no: ["Flyplass","Stasjon","Billett","Taxi","Hotell","Wi-Fi","Meny","Regningen","Lege","Politi","Venstre","Høyre"],
  tr: ["Havalimanı","İstasyon","Bilet","Taksi","Otel","Wi-Fi","Menü","Hesap","Doktor","Polis","Sol","Sağ"],
  fa: ["فرودگاه|forudgah","ایستگاه|istgah","بلیت|belit","تاکسی|taksi","هتل|hotel","وای‌فای|wai-fai","منو|meno","صورتحساب|surat-hesab","دکتر|doktor","پلیس|polis","چپ|chap","راست|rast"],
  sw: ["Uwanja wa ndege","Kituo","Tikiti","Teksi","Hoteli","Wi-Fi","Menyu","Bili","Daktari","Polisi","Kushoto","Kulia"],
  pl: ["Lotnisko","Dworzec","Bilet","Taksówka","Hotel","Wi-Fi","Menu","Rachunek","Lekarz","Policja","Lewo","Prawo"],
  hu: ["Repülőtér","Állomás","Jegy","Taxi","Szálloda","Wi-Fi","Étlap","A számla","Orvos","Rendőrség","Balra","Jobbra"],
  hr: ["Zračna luka","Kolodvor","Karta","Taksi","Hotel","Wi-Fi","Jelovnik","Račun","Liječnik","Policija","Lijevo","Desno"],
  uz: ["Aeroport","Bekat","Chipta","Taksi","Mehmonxona","Wi-Fi","Menyu","Hisob","Shifokor","Politsiya","Chap","O'ng"],
  cs: ["Letiště","Nádraží","Jízdenka","Taxi","Hotel","Wi-Fi","Jídelní lístek","Účet","Lékař","Policie","Vlevo","Vpravo"],
  uk: ["Аеропорт|aeroport","Вокзал|vokzal","Квиток|kvytok","Таксі|taksi","Готель|hotel","Вай-фай|vay-fay","Меню|menyu","Рахунок|rakhunok","Лікар|likar","Поліція|politsiya","Ліворуч|livoruch","Праворуч|pravoruch"],
  el: ["Αεροδρόμιο|aerodromio","Σταθμός|stathmos","Εισιτήριο|isitirio","Ταξί|taxi","Ξενοδοχείο|xenodohio","Wi-Fi|wai-fai","Μενού|menou","Λογαριασμός|logariasmos","Γιατρός|giatros","Αστυνομία|astynomia","Αριστερά|aristera","Δεξιά|dexia"],
  mn: ["Нисэх буудал|niseh buudal","Өртөө|ortoo","Тасалбар|tasalbar","Такси|taksi","Зочид буудал|zochid buudal","Вай-фай|wai-fai","Цэс|tses","Тооцоо|tootsoo","Эмч|emch","Цагдаа|tsagdaa","Зүүн|zuun","Баруун|baruun"],
  bg: ["Летище|letishte","Гара|gara","Билет|bilet","Такси|taksi","Хотел|hotel","Уай-фай|uay-fay","Меню|menyu","Сметката|smetkata","Лекар|lekar","Полиция|politsiya","Ляво|lyavo","Дясно|dyasno"],
  sk: ["Letisko","Stanica","Lístok","Taxík","Hotel","Wi-Fi","Jedálny lístok","Účet","Lekár","Polícia","Vľavo","Vpravo"],
  vi: ["Sân bay","Ga","Vé","Taxi","Khách sạn","Wi-Fi","Thực đơn","Hóa đơn","Bác sĩ","Cảnh sát","Bên trái","Bên phải"],
  th: ["สนามบิน|sanambin","สถานี|sathani","ตั๋ว|tua","แท็กซี่|thaeksi","โรงแรม|rongraem","ไวไฟ|waifai","เมนู|menu","บิล|bin","หมอ|mor","ตำรวจ|tamruat","ซ้าย|sai","ขวา|khwa"],
  lo: ["ສະໜາມບິນ|sanambin","ສະຖານີ|sathani","ປີ້|pi","ແທັກຊີ|thaeksi","ໂຮງແຮມ|honghaem","ໄວຟາຍ|waifai","ເມນູ|menu","ໃບບິນ|bai bin","ໝໍ|mo","ຕຳຫຼວດ|tamluat","ຊ້າຍ|sai","ຂວາ|khwa"],
  ur: ["ہوائی اڈا|hawai adda","اسٹیشن|station","ٹکٹ|tikat","ٹیکسی|taiksi","ہوٹل|hotal","وائی فائی|wai fai","مینو|menyu","بل|bil","ڈاکٹر|doctor","پولیس|pulis","بائیں|baayen","دائیں|daayen"],
  sq: ["Aeroporti","Stacioni","Bileta","Taksi","Hoteli","Wi-Fi","Menyja","Fatura","Mjeku","Policia","Majtas","Djathtas"],
  hy: ["Օդանավակայան|odanavakayan","Կայարան|kayaran","Տոմս|toms","Տաքսի|taksi","Հյուրանոց|hyuranots","Վայ-ֆայ|vay-fay","Ճաշացանկ|chashatsank","Հաշիվ|hashiv","Բժիշկ|bzhishk","Ոստիկանություն|vostikanutyun","Ձախ|dzakh","Աջ|aj"],
  ka: ["აეროპორტი|aeroporti","სადგური|sadguri","ბილეთი|bileti","ტაქსი|taksi","სასტუმრო|sastumro","ვაი-ფაი|vai-fai","მენიუ|meniu","ანგარიში|angarishi","ექიმი|ekimi","პოლიცია|politsia","მარცხნივ|martskhniv","მარჯვნივ|marjvniv"],
  ha: ["Filin jirgin sama","Tasha","Tikiti","Tasi","Otal","Wi-Fi","Menu","Lissafi","Likita","'Yan sanda","Hagu","Dama"],
  sv: ["Flygplats","Station","Biljett","Taxi","Hotell","Wi-Fi","Meny","Notan","Läkare","Polis","Vänster","Höger"],
  tet: ["Aeroportu","Estasaun","Bilhete","Taksi","Otel","Wi-Fi","Menu","Konta","Doutór","Polísia","Karuk","Loos"],
  az: ["Hava limanı","Stansiya","Bilet","Taksi","Otel","Wi-Fi","Menyu","Hesab","Həkim","Polis","Sol","Sağ"],
  id: ["Bandara","Stasiun","Tiket","Taksi","Hotel","Wi-Fi","Menu","Bon","Dokter","Polisi","Kiri","Kanan"],
  tpi: ["Balus ples","Steson","Tiket","Teksi","Hotel","Wi-Fi","Menyu","Bil","Dokta","Polis","Lephan","Raithan"],
  he: ["שדה תעופה|sde teufa","תחנה|tachana","כרטיס|kartis","מונית|monit","מלון|malon","וויי-פיי|wai-fai","תפריט|tafrit","חשבון|kheshbon","רופא|rofe","משטרה|mishtara","שמאלה|smola","ימינה|yamina"],
  gn: ["Aeropuerto","Estasión","Tikéte","Táxi","Hotél","Wi-Fi","Menú","Kuenta","Pohãnohára","Tahachi","Asu goty","Akatú goty"],
  tt: ["Аэропорт|aeroport","Вокзал|vokzal","Билет|bilet","Такси|taksi","Кунакханә|qunaqxanä","Вай-фай|vay-fay","Меню|menyu","Хисап|xisap","Табиб|tabib","Полиция|politsiya","Сулга|sulga","Уңга|uñga"],
  tl: ["Paliparan","Istasyon","Tiket","Taksi","Hotel","Wi-Fi","Menu","Bayarin","Doktor","Pulis","Kaliwa","Kanan"],
  km: ["អាកាសយានដ្ឋាន|akasyeanhdthan","ស្ថានីយ|sthaniy","សំបុត្រ|sambot","តាក់ស៊ី|taksi","សណ្ឋាគារ|santhakea","វ៉ាយហ្វាយ|wifi","ម៉ឺនុយ|menu","វិក្កយបត្រ|vikkayabath","វេជ្ជបណ្ឌិត|vejjabandet","ប៉ូលិស|polis","ឆ្វេង|chveng","ស្តាំ|sdam"],
  tg: ["Фурудгоҳ|furudgoh","Истгоҳ|istgoh","Чипта|chipta","Такси|taksi","Меҳмонхона|mehmonkhona","Вай-фай|vay-fay","Меню|menyu","Ҳисоб|hisob","Духтур|dukhtur","Полис|polis","Чап|chap","Рост|rost"],
  si: ["ගුවන් තොටුපළ|guwan thotupala","දුම්රියපොළ|dumriyapola","ටිකට්|tikat","කුලී රථය|kuli rathaya","හෝටලය|hotalaya","වයිෆයි|wifi","මෙනුව|menuwa","බිල|bila","වෛද්‍යවරයා|vaidyavaraya","පොලිසිය|polisiya","වම|wama","දකුණ|dakuna"],
  ky: ["Аэропорт|aeroport","Бекет|beket","Билет|bilet","Такси|taksi","Мейманкана|meymankana","Вай-фай|vay-fay","Меню|menyu","Эсеп|esep","Дарыгер|daryger","Милиция|militsiya","Сол|sol","Оң|ong"],
  ku: ["Balafirgeh","Stasyon","Bilêt","Taksî","Otêl","Wi-Fi","Menû","Hesab","Bijîşk","Polîs","Çep","Rast"],
  pap: ["Aeropuerto","Stashon","Beshete","Taksi","Hotel","Wi-Fi","Menu","Kuenta","Dokter","Polis","Robes","Drechi"],
  jam: ["Erport","Stiechan","Tikit","Taxi","Otel","Wi-Fi","Menyu","Bill","Dokta","Poliis","Lef","Rait"],
  sl: ["Letališče","Postaja","Vozovnica","Taksi","Hotel","Wi-Fi","Jedilnik","Račun","Zdravnik","Policija","Levo","Desno"],
  ta: ["விமான நிலையம்|vimana nilaiyam","நிலையம்|nilaiyam","டிக்கெட்|ticket","டாக்சி|taxi","விடுதி|viduthi","வைஃபை|wifi","மெனு|menu","கட்டணப் பட்டியல்|kattana pattiyal","மருத்துவர்|maruthuvar","காவல்துறை|kavalthurai","இடது|idathu","வலது|valathu"],
  ig: ["Ọdụ ụgbọelu","Ọdụ ụgbọ","Tiketi","Tagzi","Họtel","Wi-Fi","Menu","Ụgwọ","Dọkịta","Ndị uwe ojii","Aka ekpe","Aka nri"],
  fo: ["Flogvøllur","Støð","Ferðaseðil","Taxa","Hotell","Wi-Fi","Matseðil","Rokningin","Lækni","Politi","Vinstru","Høgru"],
  is: ["Flugvöllur","Stöð","Miði","Leigubíll","Hótel","Wi-Fi","Matseðill","Reikningurinn","Læknir","Lögregla","Vinstri","Hægri"],
  la: ["Aeroportus","Statio","Tessera","Raeda meritoria","Deversorium","Rete sine filo","Index ciborum","Ratio","Medicus","Vigiles","Sinistra","Dextra"],
  eu: ["Aireportua","Geltokia","Txartela","Taxia","Hotela","Wi-Fi","Menua","Kontua","Medikua","Polizia","Ezkerra","Eskuina"],
  mt: ["Ajruport","Stazzjon","Biljett","Taxi","Lukanda","Wi-Fi","Menu","Il-kont","Tabib","Pulizija","Xellug","Lemin"],
  sr: ["Аеродром|aerodrom","Станица|stanica","Карта|karta","Такси|taksi","Хотел|hotel","Вај-фај|vaj-faj","Јеловник|jelovnik","Рачун|račun","Лекар|lekar","Полиција|policija","Лево|levo","Десно|desno"],
  ca: ["Aeroport","Estació","Bitllet","Taxi","Hotel","Wi-Fi","Menú","El compte","Metge","Policia","Esquerra","Dreta"],
  mk: ["Аеродром|aerodrom","Станица|stanica","Билет|bilet","Такси|taksi","Хотел|hotel","Вај-фај|vaj-faj","Мени|meni","Сметка|smetka","Лекар|lekar","Полиција|policija","Лево|levo","Десно|desno"],
  my: ["လေဆိပ်|lay seik","ဘူတာ|bu ta","လက်မှတ်|let hmat","တက္ကစီ|te ka si","ဟိုတယ်|ho te","ဝိုင်ဖိုင်|wai fai","မီနူး|mi nu","ငွေစာရင်း|ngwe sa yin","ဆရာဝန်|sa ya wun","ရဲ|yeh","ဘယ်|bae","ညာ|nya"],
  afb: ["مطار|mataar","محطة|mahatta","تذكرة|tathkara","تاكسي|taksi","فندق|funduq","واي فاي|wai fai","منيو|menu","الحساب|il-hisaab","دكتور|daktor","شرطة|shurta","يسار|yasaar","يمين|yameen"],
  arz: ["مطار|mataar","محطة|mahatta","تذكرة|tazkara","تاكسي|taksi","فندق|fondo'","واي فاي|wai fai","المنيو|il-menu","الحساب|il-hesab","دكتور|doktor","بوليس|bolis","شمال|shemal","يمين|yemeen"],
  apc: ["مطار|mataar","محطة|mahatta","تذكرة|tazkara","تكسي|taksi","فندق|funduq","واي فاي|wai fai","منيو|menu","الحساب|il-hsab","دكتور|doktor","شرطة|shurta","شمال|shmal","يمين|yameen"],
  bn: ["বিমানবন্দর|bimanbondor","স্টেশন|station","টিকিট|tikit","ট্যাক্সি|taxi","হোটেল|hotel","ওয়াই-ফাই|wifi","মেনু|menu","বিল|bil","ডাক্তার|daktar","পুলিশ|pulish","বাম|bam","ডান|dan"],
  dz: ["གནམ་ཐང་།|namthang","འབབ་ཚུགས།|babtshug","འཛུལ་ཤོག|dzulshog","བརླ་འཁོར།|lakhor","མགྲོན་ཁང་།|dronkhang","ཝའི་ཕའི།|wai fai","ཟས་ཐོ།|zatho","རྩིས་ཐོ།|tsitho","སྨན་པ།|menpa","འགག་སྡོད།|gagdoe","གཡོན།|yoen","གཡས།|yae"],
  prs: ["میدان هوایی|maidan-e hawayi","ایستگاه|istgah","تکت|tikit","تکسی|taksi","هوتل|hotel","وای‌فای|wai-fai","منو|menu","بل|bil","داکتر|daktar","پولیس|polis","چپ|chap","راست|raast"],
  ps: ["هوايي ډګر|hawayi dagar","دریځ|dariz","ټکټ|tikit","ټکسي|taksi","هوټل|hotal","وای فای|wai fai","مینو|menu","بل|bil","ډاکټر|daktar","پولیس|polis","کیڼ|kin","ښي|khi"],
  hwc: ["Erpot","Steshan","Tikit","Taxi","Hotel","Wi-Fi","Menu","Da bill","Docta","Police","Left","Right"],
  ht: ["Ayewopò","Estasyon","Tikè","Taksi","Otèl","Wi-Fi","Meni","Fakti a","Doktè","Lapolis","Agoch","Adwat"],
  gcl: ["Erport","Stashan","Tikit","Taxi","Hotel","Wi-Fi","Menu","Di bill","Dacta","Police","Lef","Right"],
  gyn: ["Erport","Stashan","Tikit","Taxi","Hotel","Wi-Fi","Menu","De bill","Dacta","Police","Lef","Right"],
  ga: ["Aerfort","Stáisiún","Ticéad","Tacsaí","Óstán","Wi-Fi","Biachlár","An bille","Dochtúir","Na Gardaí","Ar chlé","Ar dheis"],
  yi: ["פֿליפּלאַץ|flifplats","סטאַנציע|stantsye","בילעט|bilet","טאַקסי|taksi","האָטעל|hotel","וויי-פֿיי|wai-fai","מעניו|menyu","דער חשבון|der kheshbn","דאָקטער|dokter","פּאָליציי|politsey","לינקס|links","רעכטס|rekhts"],
  jv: ["Bandara","Stasiun","Karcis","Taksi","Hotel","Wi-Fi","Daftar dhaharan","Bon","Dhokter","Pulisi","Kiwa","Tengen"],
};

const META: Record<string, Meta> = {
  gl: { flag: "🇪🇸", native: "Galego", ko: "갈리시아어", en: "Galician", zh: "加利西亚语", ja: "ガリシア語", speech: "gl-ES" },
  cy: { flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", native: "Cymraeg", ko: "웨일스어", en: "Welsh", zh: "威尔士语", ja: "ウェールズ語", speech: "cy-GB" },
  gd: { flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", native: "Gàidhlig", ko: "스코틀랜드 게일어", en: "Scottish Gaelic", zh: "苏格兰盖尔语", ja: "スコットランド・ゲール語", speech: "gd-GB" },
  nv: { flag: "🇺🇸", native: "Diné bizaad", ko: "나바호어", en: "Navajo", zh: "纳瓦霍语", ja: "ナバホ語" },
  qu: { flag: "🇵🇪", native: "Runasimi", ko: "케추아어", en: "Quechua", zh: "克丘亚语", ja: "ケチュア語", speech: "qu-PE" },
  am: { flag: "🇪🇹", native: "አማርኛ", ko: "암하라어", en: "Amharic", zh: "阿姆哈拉语", ja: "アムハラ語" },
  so: { flag: "🇸🇴", native: "Soomaali", ko: "소말리어", en: "Somali", zh: "索马里语", ja: "ソマリ語" },
  ti: { flag: "🇪🇷", native: "ትግርኛ", ko: "티그리냐어", en: "Tigrinya", zh: "提格利尼亚语", ja: "ティグリニャ語" },
  fi: { flag: "🇫🇮", native: "Suomi", ko: "핀란드어", en: "Finnish", zh: "芬兰语", ja: "フィンランド語", speech: "fi-FI" },
  da: { flag: "🇩🇰", native: "Dansk", ko: "덴마크어", en: "Danish", zh: "丹麦语", ja: "デンマーク語", speech: "da-DK" },
  aa: { flag: "🇩🇯", native: "Qafaraf", ko: "아파르어", en: "Afar", zh: "阿法尔语", ja: "アファル語", speech: "aa-ET" },
  rw: { flag: "🇷🇼", native: "Ikinyarwanda", ko: "르완다어", en: "Kinyarwanda", zh: "卢旺达语", ja: "ルワンダ語", speech: "rw-RW" },
  ber: { flag: "ⵣ", native: "ⵜⴰⵎⴰⵣⵉⵖⵜ", ko: "베르베르어", en: "Berber (Tamazight)", zh: "柏柏尔语", ja: "ベルベル語", speech: "zgh-MA" },
  hing: { flag: "🇮🇳", native: "Hinglish", ko: "힝글리시", en: "Hinglish", zh: "印度式英语", ja: "ヒングリッシュ", speech: "en-IN" },
  kl: { flag: "🇬🇱", native: "Kalaallisut", ko: "그린란드어", en: "Greenlandic", zh: "格陵兰语", ja: "グリーンランド語", speech: "kl-GL" },
  zu: { flag: "🇿🇦", native: "isiZulu", ko: "줄루어", en: "Zulu", zh: "祖鲁语", ja: "ズールー語", speech: "zu-ZA" },
  af: { flag: "🇿🇦", native: "Afrikaans", ko: "아프리칸스어", en: "Afrikaans", zh: "南非荷兰语", ja: "アフリカーンス語", speech: "af-ZA" },
  es419: { flag: "🇲🇽", native: "Español latinoamericano", ko: "중남미 스페인어", en: "Latin American Spanish", zh: "拉美西班牙语", ja: "中南米スペイン語", speech: "es-MX" },
  ptbr: { flag: "🇧🇷", native: "Português brasileiro", ko: "브라질 포르투갈어", en: "Brazilian Portuguese", zh: "巴西葡萄牙语", ja: "ブラジルポルトガル語", speech: "pt-BR" },
  tk: { flag: "🇹🇲", native: "Türkmençe", ko: "투르크멘어", en: "Turkmen", zh: "土库曼语", ja: "トルクメン語" },
  be: { flag: "🇧🇾", native: "Беларуская", ko: "벨라루스어", en: "Belarusian", zh: "白俄罗斯语", ja: "ベラルーシ語", speech: "be-BY" },
  et: { flag: "🇪🇪", native: "Eesti", ko: "에스토니아어", en: "Estonian", zh: "爱沙尼亚语", ja: "エストニア語", speech: "et-EE" },
  lv: { flag: "🇱🇻", native: "Latviešu", ko: "라트비아어", en: "Latvian", zh: "拉脱维亚语", ja: "ラトビア語", speech: "lv-LV" },
  lt: { flag: "🇱🇹", native: "Lietuvių", ko: "리투아니아어", en: "Lithuanian", zh: "立陶宛语", ja: "リトアニア語", speech: "lt-LT" },
  yue: { flag: "🇭🇰", native: "廣東話", ko: "광둥어", en: "Cantonese", zh: "粤语", ja: "広東語", speech: "zh-HK" },
  ug: { flag: "🏵️", native: "ئۇيغۇرچە", ko: "신장 위구르어", en: "Uyghur", zh: "维吾尔语", ja: "ウイグル語", rtl: true },
  bo: { flag: "🏔️", native: "བོད་སྐད།", ko: "티베트어", en: "Tibetan", zh: "藏语", ja: "チベット語" },
  nan: { flag: "🇹🇼", native: "臺灣話", ko: "대만어", en: "Taiwanese Hokkien", zh: "台语", ja: "台湾語", speech: "zh-TW" },
  ar: { flag: "🇸🇦", native: "العربية", ko: "아랍어", en: "Arabic", zh: "阿拉伯语", ja: "アラビア語", speech: "ar-SA", rtl: true },
  en: { flag: "🇺🇸", native: "English", ko: "영어", en: "English", zh: "英语", ja: "英語", speech: "en-US" },
  es: { flag: "🇪🇸", native: "Español", ko: "스페인어", en: "Spanish", zh: "西班牙语", ja: "スペイン語", speech: "es-ES" },
  fr: { flag: "🇫🇷", native: "Français", ko: "프랑스어", en: "French", zh: "法语", ja: "フランス語", speech: "fr-FR" },
  de: { flag: "🇩🇪", native: "Deutsch", ko: "독일어", en: "German", zh: "德语", ja: "ドイツ語", speech: "de-DE" },
  zh: { flag: "🇨🇳", native: "中文", ko: "중국어", en: "Chinese", zh: "中文", ja: "中国語", speech: "zh-CN" },
  ru: { flag: "🇷🇺", native: "Русский", ko: "러시아어", en: "Russian", zh: "俄语", ja: "ロシア語", speech: "ru-RU" },
  ja: { flag: "🇯🇵", native: "日本語", ko: "일본어", en: "Japanese", zh: "日语", ja: "日本語", speech: "ja-JP" },
  ko: { flag: "🇰🇷", native: "한국어", ko: "한국어", en: "Korean", zh: "韩语", ja: "韓国語", speech: "ko-KR" },
  hi: { flag: "🇮🇳", native: "हिन्दी", ko: "힌디어", en: "Hindi", zh: "印地语", ja: "ヒンディー語", speech: "hi-IN" },
  pt: { flag: "🇵🇹", native: "Português", ko: "포르투갈어", en: "Portuguese", zh: "葡萄牙语", ja: "ポルトガル語", speech: "pt-PT" },
  nl: { flag: "🇳🇱", native: "Nederlands", ko: "네덜란드어", en: "Dutch", zh: "荷兰语", ja: "オランダ語", speech: "nl-NL" },
  it: { flag: "🇮🇹", native: "Italiano", ko: "이탈리아어", en: "Italian", zh: "意大利语", ja: "イタリア語", speech: "it-IT" },
  no: { flag: "🇳🇴", native: "Norsk", ko: "노르웨이어", en: "Norwegian", zh: "挪威语", ja: "ノルウェー語", speech: "nb-NO" },
  tr: { flag: "🇹🇷", native: "Türkçe", ko: "튀르키예어", en: "Turkish", zh: "土耳其语", ja: "トルコ語", speech: "tr-TR" },
  fa: { flag: "🇮🇷", native: "فارسی", ko: "이란어(페르시아어)", en: "Persian", zh: "波斯语", ja: "ペルシア語", speech: "fa-IR", rtl: true },
  sw: { flag: "🇹🇿", native: "Kiswahili", ko: "스와힐리어", en: "Swahili", zh: "斯瓦希里语", ja: "スワヒリ語", speech: "sw-KE" },
  pl: { flag: "🇵🇱", native: "Polski", ko: "폴란드어", en: "Polish", zh: "波兰语", ja: "ポーランド語", speech: "pl-PL" },
  hu: { flag: "🇭🇺", native: "Magyar", ko: "헝가리어", en: "Hungarian", zh: "匈牙利语", ja: "ハンガリー語", speech: "hu-HU" },
  hr: { flag: "🇭🇷", native: "Hrvatski", ko: "크로아티아어", en: "Croatian", zh: "克罗地亚语", ja: "クロアチア語", speech: "hr-HR" },
  uz: { flag: "🇺🇿", native: "O'zbekcha", ko: "우즈베크어", en: "Uzbek", zh: "乌兹别克语", ja: "ウズベク語" },
  cs: { flag: "🇨🇿", native: "Čeština", ko: "체코어", en: "Czech", zh: "捷克语", ja: "チェコ語", speech: "cs-CZ" },
  uk: { flag: "🇺🇦", native: "Українська", ko: "우크라이나어", en: "Ukrainian", zh: "乌克兰语", ja: "ウクライナ語", speech: "uk-UA" },
  el: { flag: "🇬🇷", native: "Ελληνικά", ko: "그리스어", en: "Greek", zh: "希腊语", ja: "ギリシャ語", speech: "el-GR" },
  mn: { flag: "🇲🇳", native: "Монгол", ko: "몽골어", en: "Mongolian", zh: "蒙古语", ja: "モンゴル語" },
  bg: { flag: "🇧🇬", native: "Български", ko: "불가리아어", en: "Bulgarian", zh: "保加利亚语", ja: "ブルガリア語", speech: "bg-BG" },
  sk: { flag: "🇸🇰", native: "Slovenčina", ko: "슬로바키아어", en: "Slovak", zh: "斯洛伐克语", ja: "スロバキア語", speech: "sk-SK" },
  vi: { flag: "🇻🇳", native: "Tiếng Việt", ko: "베트남어", en: "Vietnamese", zh: "越南语", ja: "ベトナム語", speech: "vi-VN" },
  th: { flag: "🇹🇭", native: "ไทย", ko: "태국어", en: "Thai", zh: "泰语", ja: "タイ語", speech: "th-TH" },
  lo: { flag: "🇱🇦", native: "ລາວ", ko: "라오스어", en: "Lao", zh: "老挝语", ja: "ラオス語" },
  ur: { flag: "🇵🇰", native: "اردو", ko: "우르두어", en: "Urdu", zh: "乌尔都语", ja: "ウルドゥー語", speech: "ur-PK", rtl: true },
  sq: { flag: "🇦🇱", native: "Shqip", ko: "알바니아어", en: "Albanian", zh: "阿尔巴尼亚语", ja: "アルバニア語" },
  hy: { flag: "🇦🇲", native: "Հայերեն", ko: "아르메니아어", en: "Armenian", zh: "亚美尼亚语", ja: "アルメニア語" },
  ka: { flag: "🇬🇪", native: "ქართული", ko: "조지아어", en: "Georgian", zh: "格鲁吉亚语", ja: "ジョージア語" },
  ha: { flag: "🇳🇬", native: "Hausa", ko: "하우사어", en: "Hausa", zh: "豪萨语", ja: "ハウサ語" },
  sv: { flag: "🇸🇪", native: "Svenska", ko: "스웨덴어", en: "Swedish", zh: "瑞典语", ja: "スウェーデン語", speech: "sv-SE" },
  tet: { flag: "🇹🇱", native: "Tetun", ko: "태툼어", en: "Tetum", zh: "德顿语", ja: "テトゥン語" },
  az: { flag: "🇦🇿", native: "Azərbaycan", ko: "아제르바이잔어", en: "Azerbaijani", zh: "阿塞拜疆语", ja: "アゼルバイジャン語" },
  id: { flag: "🇮🇩", native: "Bahasa Indonesia", ko: "인도네시아어", en: "Indonesian", zh: "印尼语", ja: "インドネシア語", speech: "id-ID" },
  tpi: { flag: "🇵🇬", native: "Tok Pisin", ko: "톡피진어", en: "Tok Pisin", zh: "托克皮辛语", ja: "トクピシン語" },
  he: { flag: "🇮🇱", native: "עברית", ko: "히브리어", en: "Hebrew", zh: "希伯来语", ja: "ヘブライ語", speech: "he-IL", rtl: true },
  gn: { flag: "🇵🇾", native: "Avañe'ẽ", ko: "과라니어", en: "Guarani", zh: "瓜拉尼语", ja: "グアラニー語" },
  tt: { flag: "🇷🇺", native: "Татарча", ko: "타타르어", en: "Tatar", zh: "鞑靼语", ja: "タタール語" },
  tl: { flag: "🇵🇭", native: "Filipino", ko: "필리핀어", en: "Filipino", zh: "菲律宾语", ja: "フィリピン語" },
  km: { flag: "🇰🇭", native: "ភាសាខ្មែរ", ko: "크메르어", en: "Khmer", zh: "高棉语", ja: "クメール語", speech: "km-KH" },
  tg: { flag: "🇹🇯", native: "Тоҷикӣ", ko: "타지크어", en: "Tajik", zh: "塔吉克语", ja: "タジク語" },
  si: { flag: "🇱🇰", native: "සිංහල", ko: "싱할라어", en: "Sinhala", zh: "僧伽罗语", ja: "シンハラ語", speech: "si-LK" },
  ky: { flag: "🇰🇬", native: "Кыргызча", ko: "키르기스어", en: "Kyrgyz", zh: "吉尔吉斯语", ja: "キルギス語" },
  ku: { flag: "🇹🇷", native: "Kurdî", ko: "쿠르드어", en: "Kurdish", zh: "库尔德语", ja: "クルド語" },
  pap: { flag: "🇦🇼", native: "Papiamentu", ko: "파피아멘토어", en: "Papiamento", zh: "帕皮阿门托语", ja: "パピアメント語" },
  jam: { flag: "🇯🇲", native: "Patwa", ko: "자메이카 파투아어", en: "Jamaican Patois", zh: "牙买加土语", ja: "ジャマイカ・パトワ語" },
  sl: { flag: "🇸🇮", native: "Slovenščina", ko: "슬로베니아어", en: "Slovenian", zh: "斯洛文尼亚语", ja: "スロベニア語", speech: "sl-SI" },
  ta: { flag: "🇮🇳", native: "தமிழ்", ko: "타밀어", en: "Tamil", zh: "泰米尔语", ja: "タミル語", speech: "ta-IN" },
  ig: { flag: "🇳🇬", native: "Igbo", ko: "이보어", en: "Igbo", zh: "伊博语", ja: "イボ語" },
  fo: { flag: "🇫🇴", native: "Føroyskt", ko: "페로제도어", en: "Faroese", zh: "法罗语", ja: "フェロー語" },
  is: { flag: "🇮🇸", native: "Íslenska", ko: "아이슬란드어", en: "Icelandic", zh: "冰岛语", ja: "アイスランド語", speech: "is-IS" },
  la: { flag: "🏛️", native: "Latina", ko: "라틴어", en: "Latin", zh: "拉丁语", ja: "ラテン語" },
  eu: { flag: "🏴", native: "Euskara", ko: "바스크어", en: "Basque", zh: "巴斯克语", ja: "バスク語", speech: "eu-ES" },
  mt: { flag: "🇲🇹", native: "Malti", ko: "몰타어", en: "Maltese", zh: "马耳他语", ja: "マルタ語" },
  sr: { flag: "🇷🇸", native: "Српски", ko: "세르비아어", en: "Serbian", zh: "塞尔维亚语", ja: "セルビア語", speech: "sr-RS" },
  ca: { flag: "🎗️", native: "Català", ko: "카탈루냐어", en: "Catalan", zh: "加泰罗尼亚语", ja: "カタルーニャ語", speech: "ca-ES" },
  mk: { flag: "🇲🇰", native: "Македонски", ko: "북마케도니아어", en: "Macedonian", zh: "马其顿语", ja: "マケドニア語", speech: "mk-MK" },
  my: { flag: "🇲🇲", native: "မြန်မာဘာသာ", ko: "미얀마어", en: "Burmese", zh: "缅甸语", ja: "ミャンマー語", speech: "my-MM" },
  afb: { flag: "🇦🇪", native: "خليجي", ko: "걸프 아랍어", en: "Gulf Arabic", zh: "海湾阿拉伯语", ja: "湾岸アラビア語", rtl: true },
  arz: { flag: "🇪🇬", native: "مصري", ko: "이집트 아랍어", en: "Egyptian Arabic", zh: "埃及阿拉伯语", ja: "エジプトアラビア語", rtl: true },
  apc: { flag: "🇱🇧", native: "شامي", ko: "레반틴 아랍어", en: "Levantine Arabic", zh: "黎凡特阿拉伯语", ja: "レバント・アラビア語", rtl: true },
  bn: { flag: "🇧🇩", native: "বাংলা", ko: "벵골어", en: "Bengali", zh: "孟加拉语", ja: "ベンガル語", speech: "bn-BD" },
  dz: { flag: "🇧🇹", native: "རྫོང་ཁ", ko: "종카어", en: "Dzongkha", zh: "宗卡语", ja: "ゾンカ語" },
  prs: { flag: "🇦🇫", native: "دری", ko: "다리어", en: "Dari", zh: "达里语", ja: "ダリー語", rtl: true },
  ps: { flag: "🇦🇫", native: "پښتو", ko: "파슈토어", en: "Pashto", zh: "普什图语", ja: "パシュトー語", rtl: true },
  hwc: { flag: "🇺🇸", native: "Pidgin", ko: "하와이 크리올어", en: "Hawaiian Creole", zh: "夏威夷克里奥尔语", ja: "ハワイ・クレオール語" },
  ht: { flag: "🇭🇹", native: "Kreyòl", ko: "아이티 크리올어", en: "Haitian Creole", zh: "海地克里奥尔语", ja: "ハイチ・クレオール語" },
  gcl: { flag: "🇬🇩", native: "Grenadian Creole", ko: "그레나다 크리올어", en: "Grenadian Creole", zh: "格林纳达克里奥尔语", ja: "グレナダ・クレオール語" },
  gyn: { flag: "🇬🇾", native: "Creolese", ko: "가이아나 크리올어", en: "Guyanese Creole", zh: "圭亚那克里奥尔语", ja: "ガイアナ・クレオール語" },
  ga: { flag: "🇮🇪", native: "Gaeilge", ko: "아일랜드어", en: "Irish", zh: "爱尔兰语", ja: "アイルランド語", speech: "ga-IE" },
  yi: { flag: "🕎", native: "ייִדיש", ko: "이디시어", en: "Yiddish", zh: "意第绪语", ja: "イディッシュ語", rtl: true },
  jv: { flag: "🇮🇩", native: "Basa Jawa", ko: "자바어", en: "Javanese", zh: "爪哇语", ja: "ジャワ語", speech: "jv-ID" },
};

const SPEECH: Record<string, string> = {
  en:"en-US",ja:"ja-JP",es:"es-ES",fr:"fr-FR",de:"de-DE",zh:"zh-CN",ru:"ru-RU",ko:"ko-KR",ar:"ar-SA",hi:"hi-IN",pt:"pt-PT",nl:"nl-NL",it:"it-IT",no:"nb-NO",nb:"nb-NO",tr:"tr-TR",fa:"fa-IR",sw:"sw-KE",pl:"pl-PL",hu:"hu-HU",hr:"hr-HR",uz:"uz-UZ",cs:"cs-CZ",uk:"uk-UA",el:"el-GR",mn:"mn-MN",bg:"bg-BG",sk:"sk-SK",vi:"vi-VN",th:"th-TH",lo:"lo-LA",ur:"ur-PK",sq:"sq-AL",hy:"hy-AM",ka:"ka-GE",ha:"ha-NG",sv:"sv-SE",az:"az-AZ",id:"id-ID",tl:"fil-PH",fil:"fil-PH",he:"he-IL",km:"km-KH",tg:"tg-TJ",si:"si-LK",ky:"ky-KG",ku:"ku-TR",sl:"sl-SI",ta:"ta-IN",ig:"ig-NG",fo:"fo-FO",is:"is-IS",la:"la",eu:"eu-ES",mt:"mt-MT",sr:"sr-RS",ca:"ca-ES",yue:"zh-HK",nan:"zh-TW",ug:"ug-CN",bo:"bo-CN",et:"et-EE",lv:"lv-LV",lt:"lt-LT",mk:"mk-MK",my:"my-MM",bn:"bn-BD",ps:"ps-AF",prs:"fa-AF",arz:"ar-EG",afb:"ar-KW",apc:"ar-LB",ga:"ga-IE",yi:"yi",jv:"jv-ID",tk:"tk-TM",be:"be-BY",ht:"ht-HT",am:"am-ET",so:"so-SO",ti:"ti-ER",zu:"zu-ZA",af:"af-ZA",
};

export const LANGUAGES: Language[] = Object.keys(META).map((code) => {
  const m = { ...META[code]!, speech: META[code]!.speech ?? SPEECH[code] ?? code };
  return {
    code,
    flag: m.flag,
    native: m.native,
    ...(m.speech ? { speech: m.speech } : {}),
    ...(m.rtl ? { rtl: m.rtl } : {}),
    names: { ko: m.ko, en: m.en, zh: m.zh, ja: m.ja, es: m.en, de: m.en, fr: m.en, ar: m.en, ru: m.en, id: m.en },
    phrases: [...RAW[code]!, ...(RAW2[code] ?? [])].map((raw, i) => {
      const [text, roman] = raw.split("|");
      return { key: PHRASE_KEYS[i]!, text: text!, ...(roman ? { roman } : {}) };
    }),
  };
});

export const getLanguage = (code: string) => LANGUAGES.find((l) => l.code === code);

export const langName = (l: Language, ui: string) => l.names[ui] ?? l.names["en"] ?? l.native;

export type Unit = { id: string; icon: string; phraseIdx: number[] };

export const UNITS: Unit[] = [
  { id: "unit_greetings", icon: "👋", phraseIdx: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { id: "unit_basics", icon: "🧊", phraseIdx: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
  { id: "unit_out", icon: "🧭", phraseIdx: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
  { id: "unit_survival", icon: "🆘", phraseIdx: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] },
  { id: "unit_transport", icon: "✈️", phraseIdx: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22] },
  { id: "unit_stay", icon: "🏨", phraseIdx: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0] },
  { id: "unit_dining", icon: "🍽️", phraseIdx: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2] },
  { id: "unit_emergency", icon: "🚑", phraseIdx: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4] },
  { id: "unit_directions", icon: "🗺️", phraseIdx: [16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6] },
  { id: "unit_shopping", icon: "🛍️", phraseIdx: [18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6, 7, 8] },
  { id: "unit_culture", icon: "🎎", phraseIdx: [20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  { id: "unit_money", icon: "💰", phraseIdx: [22, 23, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  { id: "unit_friends", icon: "🤝", phraseIdx: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { id: "unit_health", icon: "💊", phraseIdx: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
  { id: "unit_review", icon: "🏅", phraseIdx: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
];

/** 가을 이벤트 한정판 언어 (이벤트 기간에만 획득 가능) */
export const EVENT_DAY_LANGS = ["fo", "is", "la", "mt"] as const;

/** 폴라링고 패스 보상 언어 (레벨 달성 시 해금) */
export const PASS_LANGS: { code: string; level: number; xp: number }[] = [];

/** 🇨🇳 중국 이벤트 한정판 언어 (레슨 완료 수로 해금) */
export const CHINA_EVENT_LANGS = ["yue", "ug", "bo", "nan"] as const;

/** 🇪🇪🇱🇻🇱🇹 트리오 발트 이벤트 한정판 언어 (연속 3일 출석) */
/** 🍂 가을 이벤트 레슨 보상 한정판 언어 */
export const AUTUMN_LESSON_LANGS = ["mk", "my", "ky"] as const;

export const BALTIC_LANGS = ["et", "lv", "lt"] as const;

/** 🛒 상점 언어: 레슨 7개 완료마다 1개씩 교환 가능 */
export const SHOP_LANGS = ["afb","arz","apc","bn","dz","prs","ps","hwc","ht","gcl","gyn","ga","yi","jv","fi","da","kl"] as const;

/** 🔗 공유 보상 한정판 언어: 공유하면 투르크멘어, 공유 링크로 들어오면 벨라루스어 */
export const VIEW_LANGS = ["es419", "ptbr", "ht", "ga"] as const;
export const SHARE_LANG = "tk";
export const REFERRAL_LANG = "be";

/** 💰 유료 VIP 한정판 언어: 맛보기 1문제 후 잠금, VIP 패스($4.99)로 해제 */
export const VIP_LANGS = ["sr", "eu", "ca"] as const;

// TODO: 실제 Gumroad 상품 주소로 바꿔주세요.
export const GUMROAD_URL = "https://ro-vip.gumroad.com/l/polalingo-vip";

/** 결제 후 사용자가 입력하면 잠금이 풀리는 VIP 패스 코드 */
export const VIP_PASS_CODES = ["POLARVIP", "RO-VIP-2026", "POLALINGO-VIP"];

export const isVipLang = (code: string) => (VIP_LANGS as readonly string[]).includes(code);

export const LIMITED_CODES: string[] = [
  "gl", "qu", "nv", "cy",
  SHARE_LANG,
  "es419",
  "zu",
  "af",
  "am",
  "so",
  "ti",
  "aa",
  "rw",
  "ber",
  "ptbr",
  REFERRAL_LANG,
  ...BALTIC_LANGS,
  ...EVENT_DAY_LANGS,
  ...PASS_LANGS.map((p) => p.code),
  ...CHINA_EVENT_LANGS,
  ...AUTUMN_LESSON_LANGS,
  ...SHOP_LANGS,
  ...VIP_LANGS,
];


export const SHOP_LESSONS_PER_TOKEN = 7;

export const isLimited = (code: string) => LIMITED_CODES.includes(code);
