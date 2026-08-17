export type Phrase = { key: string; text: string; roman?: string };

export const PHRASE_KEYS = [
  "hello", "thanks", "yes", "no", "please", "sorry",
  "howmuch", "toilet", "help", "bye", "water", "delicious",
  "airport", "station", "ticket", "taxi", "hotel", "wifi",
  "menu", "bill", "doctor", "police", "left", "right",
  "coffee", "bread", "cheap", "expensive", "open", "closed",
  "n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9", "n10",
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
  tl: ["Kumusta","Salamat","Oo","Hindi","Pakiusap","Paumanhin","Magkano ito?","Nasaan ang banyo?","Saklolo!","Paalam","Tubig","Masarap"],
};

type Meta = { flag: string; native: string; ko: string; en: string; zh: string; ja: string; speech?: string; rtl?: boolean };

// Extra travel vocabulary: airport, station, ticket, taxi, hotel, wifi, menu, bill, doctor, police, left, right
const RAW2: Record<string, string[]> = {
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
  tl: ["Paliparan","Istasyon","Tiket","Taksi","Hotel","Wi-Fi","Menu","Bayarin","Doktor","Pulis","Kaliwa","Kanan"],
};


// Cafe & shopping words: coffee, bread, cheap, expensive, open, closed
const RAW3: Record<string, string[]> = {
  ar: ["قهوة|qahwa","خبز|khubz","رخيص|rakhees","غالي|ghali","مفتوح|maftooh","مغلق|mughlaq"],
  en: ["Coffee","Bread","Cheap","Expensive","Open","Closed"],
  es: ["Café","Pan","Barato","Caro","Abierto","Cerrado"],
  fr: ["Café","Pain","Bon marché","Cher","Ouvert","Fermé"],
  de: ["Kaffee","Brot","Billig","Teuer","Geöffnet","Geschlossen"],
  zh: ["咖啡|kāfēi","面包|miànbāo","便宜|piányi","贵|guì","开门|kāimén","关门|guānmén"],
  ru: ["Кофе|kofe","Хлеб|khleb","Дёшево|dyoshevo","Дорого|dorogo","Открыто|otkryto","Закрыто|zakryto"],
  ja: ["コーヒー|koohii","パン|pan","安い|yasui","高い|takai","営業中|eigyouchuu","閉店|heiten"],
  ko: ["커피|keopi","빵|ppang","싸요|ssayo","비싸요|bissayo","열림|yeollim","닫힘|dadhim"],
  hi: ["कॉफ़ी|coffee","रोटी|roti","सस्ता|sasta","महँगा|mahanga","खुला|khula","बंद|band"],
  pt: ["Café","Pão","Barato","Caro","Aberto","Fechado"],
  nl: ["Koffie","Brood","Goedkoop","Duur","Open","Gesloten"],
  it: ["Caffè","Pane","Economico","Caro","Aperto","Chiuso"],
  no: ["Kaffe","Brød","Billig","Dyr","Åpent","Stengt"],
  tr: ["Kahve","Ekmek","Ucuz","Pahalı","Açık","Kapalı"],
  fa: ["قهوه|ghahve","نان|nan","ارزان|arzan","گران|geran","باز|baz","بسته|baste"],
  sw: ["Kahawa","Mkate","Rahisi","Ghali","Wazi","Imefungwa"],
  pl: ["Kawa","Chleb","Tani","Drogi","Otwarte","Zamknięte"],
  hu: ["Kávé","Kenyér","Olcsó","Drága","Nyitva","Zárva"],
  hr: ["Kava","Kruh","Jeftino","Skupo","Otvoreno","Zatvoreno"],
  uz: ["Qahva","Non","Arzon","Qimmat","Ochiq","Yopiq"],
  cs: ["Káva","Chléb","Levné","Drahé","Otevřeno","Zavřeno"],
  uk: ["Кава|kava","Хліб|khlib","Дешево|deshevo","Дорого|doroho","Відчинено|vidchyneno","Зачинено|zachyneno"],
  el: ["Καφές|kafes","Ψωμί|psomi","Φθηνό|fthino","Ακριβό|akrivo","Ανοιχτά|anihta","Κλειστά|klista"],
  mn: ["Кофе|kofe","Талх|talkh","Хямд|khyamd","Үнэтэй|unetei","Нээлттэй|neelttei","Хаалттай|khaalttai"],
  bg: ["Кафе|kafe","Хляб|hlyab","Евтино|evtino","Скъпо|skapo","Отворено|otvoreno","Затворено|zatvoreno"],
  sk: ["Káva","Chlieb","Lacné","Drahé","Otvorené","Zatvorené"],
  vi: ["Cà phê","Bánh mì","Rẻ","Đắt","Mở cửa","Đóng cửa"],
  th: ["กาแฟ|kafae","ขนมปัง|khanompang","ถูก|thuk","แพง|phaeng","เปิด|poet","ปิด|pit"],
  lo: ["ກາເຟ|kafe","ເຂົ້າຈີ່|khaochi","ຖືກ|thuk","ແພງ|phaeng","ເປີດ|poet","ປິດ|pit"],
  ur: ["کافی|kaafi","روٹی|roti","سستا|sasta","مہنگا|mehnga","کھلا|khula","بند|band"],
  sq: ["Kafe","Bukë","Lirë","Shtrenjtë","Hapur","Mbyllur"],
  hy: ["Սուրճ|surch","Հաց|hats","Էժան|ezhan","Թանկ|tank","Բաց|bats","Փակ|pak"],
  ka: ["ყავა|qava","პური|puri","იაფი|iapi","ძვირი|dzviri","ღიაა|ghiaa","დაკეტილია|daketilia"],
  ha: ["Kofi","Burodi","Mai rahusa","Mai tsada","A bude","A rufe"],
  sv: ["Kaffe","Bröd","Billig","Dyr","Öppet","Stängt"],
  tet: ["Kafé","Paun","Baratu","Karu","Loke","Taka"],
  az: ["Qəhvə","Çörək","Ucuz","Baha","Açıq","Bağlı"],
  id: ["Kopi","Roti","Murah","Mahal","Buka","Tutup"],
  tl: ["Kape","Tinapay","Mura","Mahal","Bukas","Sarado"],
};

// Numbers 1-10
const RAW4: Record<string, string[]> = {
  ar: ["واحد|wahid","اثنان|ithnan","ثلاثة|thalatha","أربعة|arba'a","خمسة|khamsa","ستة|sitta","سبعة|sab'a","ثمانية|thamaniya","تسعة|tis'a","عشرة|ashara"],
  en: ["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],
  es: ["Uno","Dos","Tres","Cuatro","Cinco","Seis","Siete","Ocho","Nueve","Diez"],
  fr: ["Un","Deux","Trois","Quatre","Cinq","Six","Sept","Huit","Neuf","Dix"],
  de: ["Eins","Zwei","Drei","Vier","Fünf","Sechs","Sieben","Acht","Neun","Zehn"],
  zh: ["一|yī","二|èr","三|sān","四|sì","五|wǔ","六|liù","七|qī","八|bā","九|jiǔ","十|shí"],
  ru: ["Один|odin","Два|dva","Три|tri","Четыре|chetyre","Пять|pyat","Шесть|shest","Семь|sem","Восемь|vosem","Девять|devyat","Десять|desyat"],
  ja: ["一|ichi","二|ni","三|san","四|yon","五|go","六|roku","七|nana","八|hachi","九|kyuu","十|juu"],
  ko: ["하나|hana","둘|dul","셋|set","넷|net","다섯|daseot","여섯|yeoseot","일곱|ilgop","여덟|yeodeol","아홉|ahop","열|yeol"],
  hi: ["एक|ek","दो|do","तीन|teen","चार|chaar","पाँच|paanch","छह|chhah","सात|saat","आठ|aath","नौ|nau","दस|das"],
  pt: ["Um","Dois","Três","Quatro","Cinco","Seis","Sete","Oito","Nove","Dez"],
  nl: ["Een","Twee","Drie","Vier","Vijf","Zes","Zeven","Acht","Negen","Tien"],
  it: ["Uno","Due","Tre","Quattro","Cinque","Sei","Sette","Otto","Nove","Dieci"],
  no: ["En","To","Tre","Fire","Fem","Seks","Sju","Åtte","Ni","Ti"],
  tr: ["Bir","İki","Üç","Dört","Beş","Altı","Yedi","Sekiz","Dokuz","On"],
  fa: ["یک|yek","دو|do","سه|se","چهار|chahar","پنج|panj","شش|shesh","هفت|haft","هشت|hasht","نه|noh","ده|dah"],
  sw: ["Moja","Mbili","Tatu","Nne","Tano","Sita","Saba","Nane","Tisa","Kumi"],
  pl: ["Jeden","Dwa","Trzy","Cztery","Pięć","Sześć","Siedem","Osiem","Dziewięć","Dziesięć"],
  hu: ["Egy","Kettő","Három","Négy","Öt","Hat","Hét","Nyolc","Kilenc","Tíz"],
  hr: ["Jedan","Dva","Tri","Četiri","Pet","Šest","Sedam","Osam","Devet","Deset"],
  uz: ["Bir","Ikki","Uch","To'rt","Besh","Olti","Yetti","Sakkiz","To'qqiz","O'n"],
  cs: ["Jedna","Dva","Tři","Čtyři","Pět","Šest","Sedm","Osm","Devět","Deset"],
  uk: ["Один|odyn","Два|dva","Три|try","Чотири|chotyry","П'ять|piat","Шість|shist","Сім|sim","Вісім|visim","Дев'ять|deviat","Десять|desiat"],
  el: ["Ένα|ena","Δύο|dio","Τρία|tria","Τέσσερα|tessera","Πέντε|pende","Έξι|exi","Επτά|epta","Οκτώ|okto","Εννέα|ennea","Δέκα|deka"],
  mn: ["Нэг|neg","Хоёр|khoyor","Гурав|gurav","Дөрөв|dorov","Тав|tav","Зургаа|zurgaa","Долоо|doloo","Найм|naim","Ес|yes","Арав|arav"],
  bg: ["Едно|edno","Две|dve","Три|tri","Четири|chetiri","Пет|pet","Шест|shest","Седем|sedem","Осем|osem","Девет|devet","Десет|deset"],
  sk: ["Jeden","Dva","Tri","Štyri","Päť","Šesť","Sedem","Osem","Deväť","Desať"],
  vi: ["Một","Hai","Ba","Bốn","Năm","Sáu","Bảy","Tám","Chín","Mười"],
  th: ["หนึ่ง|nueng","สอง|song","สาม|sam","สี่|si","ห้า|ha","หก|hok","เจ็ด|chet","แปด|paet","เก้า|kao","สิบ|sip"],
  lo: ["ໜຶ່ງ|nueng","ສອງ|song","ສາມ|sam","ສີ່|si","ຫ້າ|ha","ຫົກ|hok","ເຈັດ|chet","ແປດ|paet","ເກົ້າ|kao","ສິບ|sip"],
  ur: ["ایک|aik","دو|do","تین|teen","چار|chaar","پانچ|paanch","چھ|chhe","سات|saat","آٹھ|aath","نو|nau","دس|das"],
  sq: ["Një","Dy","Tre","Katër","Pesë","Gjashtë","Shtatë","Tetë","Nëntë","Dhjetë"],
  hy: ["Մեկ|mek","Երկու|yerku","Երեք|yerek","Չորս|chors","Հինգ|hing","Վեց|vets","Յոթ|yot","Ութ|ut","Ինը|iny","Տասը|tasy"],
  ka: ["ერთი|erti","ორი|ori","სამი|sami","ოთხი|otkhi","ხუთი|khuti","ექვსი|ekvsi","შვიდი|shvidi","რვა|rva","ცხრა|tskhra","ათი|ati"],
  ha: ["Daya","Biyu","Uku","Hudu","Biyar","Shida","Bakwai","Takwas","Tara","Goma"],
  sv: ["Ett","Två","Tre","Fyra","Fem","Sex","Sju","Åtta","Nio","Tio"],
  tet: ["Ida","Rua","Tolu","Haat","Lima","Neen","Hitu","Ualu","Sia","Sanulu"],
  az: ["Bir","İki","Üç","Dörd","Beş","Altı","Yeddi","Səkkiz","Doqquz","On"],
  id: ["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"],
  tl: ["Isa","Dalawa","Tatlo","Apat","Lima","Anim","Pito","Walo","Siyam","Sampu"],
};

const META: Record<string, Meta> = {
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
  tl: { flag: "🇵🇭", native: "Filipino", ko: "필리핀어", en: "Filipino", zh: "菲律宾语", ja: "フィリピン語" },
};

export const LANGUAGES: Language[] = Object.keys(META).map((code) => {
  const m = META[code]!;
  return {
    code,
    flag: m.flag,
    native: m.native,
    ...(m.speech ? { speech: m.speech } : {}),
    ...(m.rtl ? { rtl: m.rtl } : {}),
    names: { ko: m.ko, en: m.en, zh: m.zh, ja: m.ja, es: m.en, de: m.en, fr: m.en, ar: m.en },
    phrases: [...RAW[code]!, ...(RAW2[code] ?? []), ...(RAW3[code] ?? []), ...(RAW4[code] ?? [])].map((raw, i) => {
      const [text, roman] = raw.split("|");
      return { key: PHRASE_KEYS[i]!, text: text!, ...(roman ? { roman } : {}) };
    }),
  };
});

export const getLanguage = (code: string) => LANGUAGES.find((l) => l.code === code);

export const langName = (l: Language, ui: string) => l.names[ui] ?? l.names["en"] ?? l.native;

export type Unit = { id: string; icon: string; phraseIdx: number[] };

export const UNITS: Unit[] = [
  { id: "unit_greetings", icon: "👋", phraseIdx: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "unit_transport", icon: "✈️", phraseIdx: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19] },
  { id: "unit_city", icon: "🏙️", phraseIdx: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29] },
  { id: "unit_numbers", icon: "🔢", phraseIdx: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39] },
];
