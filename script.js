document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA AND TRANSLATIONS ---

    const indianStatesAndUTs = [ "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Lakshadweep", "Puducherry" ];

    // --- Bilingual translation maps for dropdown display ---
    // Ensure .hi aligns by index with .en for full coverage
    const stateTranslations = {
        en: indianStatesAndUTs.slice(),
        hi: [
            "गुजरात", // Gujarat
            "हरियाणा", // Haryana
            "हिमाचल प्रदेश", // Himachal Pradesh
            "जम्मू और कश्मीर", // Jammu and Kashmir
            "झारखंड", // Jharkhand
            "कर्नाटक", // Karnataka
            "केरल", // Kerala
            "मध्य प्रदेश", // Madhya Pradesh
            "महाराष्ट्र", // Maharashtra
            "मणिपुर", // Manipur
            "मेघालय", // Meghalaya
            "मिज़ोरम", // Mizoram
            "नगालैंड", // Nagaland
            "ओडिशा", // Odisha
            "पंजाब", // Punjab
            "राजस्थान", // Rajasthan
            "सिक्किम", // Sikkim
            "तमिलनाडु", // Tamil Nadu
            "तेलंगाना", // Telangana
            "त्रिपुरा", // Tripura
            "उत्तर प्रदेश", // Uttar Pradesh
            "उत्तराखंड", // Uttarakhand
            "पश्चिम बंगाल", // West Bengal
            "अंडमान और निकोबार द्वीपसमूह", // Andaman and Nicobar Islands
            "चंडीगढ़", // Chandigarh
            "दादरा और नगर हवेली और दमन और दीव", // Dadra and Nagar Haveli and Daman and Diu
            "दिल्ली", // Delhi
            "लक्षद्वीप", // Lakshadweep
            "पुडुचेरी" // Puducherry
        ]
    };

    // District translations for selected states (keys remain English)
    const districtTranslations = {
        "Gujarat": {
            en: () => Object.keys(locationData["Gujarat"] || {}),
            hi: () => {
                const en = Object.keys(locationData["Gujarat"] || {});
                const map = { "Ahmedabad": "अहमदाबाद", "Amreli": "अमरेली", "Anand": "आणंद", "Aravalli": "अरावली" };
                return en.map(d => map[d] || d);
            }
        },
        "Haryana": {
            en: () => Object.keys(locationData["Haryana"] || {}),
            hi: () => {
                const en = Object.keys(locationData["Haryana"] || {});
                const map = { "Ambala": "अंबाला", "Bhiwani": "भिवानी", "Faridabad": "फ़रीदाबाद", "Gurugram (Gurgaon)": "गुरुग्राम" };
                return en.map(d => map[d] || d);
            }
        },
        "Madhya Pradesh": {
            // Use explicit ordering to align en/hi
            en: () => [
                "Alirajpur","Anuppur","Ashoknagar","Balaghat","Barwani","Betul","Bhind","Bhopal","Burhanpur","Chhatarpur","Chhindwara","Damoh","Datia","Dewas","Dhar","Dindori","Guna","Gwalior","Harda","Hoshangabad (Narmadapuram)","Indore","Jabalpur","Jhabua","Katni","Khandwa","Khargone","Mandla","Mandsaur","Morena","Narsinghpur","Neemuch","Panna","Raisen","Rajgarh","Ratlam","Rewa","Sagar","Satna","Sehore","Seoni","Shahdol","Shajapur","Sheopur","Shivpuri","Sidhi","Singrauli","Tikamgarh","Ujjain","Umaria","Vidisha"
            ],
            hi: () => [
                "अलीराजपुर","अनूपपुर","अशोकनगर","बालाघाट","बड़वानी","बैतूल","भिंड","भोपाल","बुरहानपुर","छतरपुर","छिंदवाड़ा","दमोह","दतिया","देवास","धार","डिंडोरी","गुना","ग्वालियर","हरदा","होशंगाबाद (नर्मदापुरम)","इंदौर","जबलपुर","झाबुआ","कटनी","खंडवा","खरगोन","मंडला","मंदसौर","मुरैना","नरसिंहपुर","नीमच","पन्ना","रायसेन","राजगढ़","रतलाम","रीवा","सागर","सतना","सीहोर","सिवनी","शहडोल","शाजापुर","श्योपुर","शिवपुरी","सीधी","सिंगरौली","टीकमगढ़","उज्जैन","उमरिया","विदिशा"
            ]
        }
    };

    // City translations (demo subset). Structure: cityTranslations[state][district] = { en:[...], hi:[...] }
    const cityTranslations = {
        "Gujarat": {
            "Ahmedabad": {
                en: ["Ahmedabad", "Dholka", "Sanand"],
                hi: ["अहमदाबाद", "धोलका", "सानंद"]
            }
        },
        "Haryana": {
            "Ambala": {
                en: ["Ambala City", "Ambala Cantonment", "Naraingarh"],
                hi: ["अंबाला सिटी", "अंबाला कैंट", "नारायणगढ़"]
            }
        },
        "Madhya Pradesh": {
            "Bhopal": {
                en: ["Bhopal", "Huzur", "Kolar", "Berasia", "Phanda"],
                hi: ["भोपाल", "हुज़ूर", "कोलार", "बैरसिया", "फंदा"]
            },
            "Jabalpur": {
                en: ["Jabalpur", "Sihora", "Patan", "Majhgawan", "Kundam", "Bargi"],
                hi: ["जबलपुर", "सिहोरा", "पाटन", "मझगवां", "कुंडम", "बरगी"]
            },
            "Narsinghpur": {
                en: ["Narsinghpur", "Gadarwara", "Kareli", "Chicholi"],
                hi: ["नरसिंहपुर", "गाडरवारा", "करेली", "चिचोली"]
            },
            "Indore": {
                en: ["Indore", "Mhow", "Depalpur", "Sanwer", "Rau"],
                hi: ["इंदौर", "महू", "देपालपुर", "सांवेर", "राऊ"]
            },
            "Dhar": {
                en: ["Dhar", "Badnawar", "Sardarpur", "Manawar", "Kukshi", "Dharampuri"],
                hi: ["धार", "बदनावर", "सरदारपुर", "मनावर", "कुक्षी", "धरमपुरी"]
            }
            // Add other districts similarly as needed; UI will fallback to English if missing
        }
    };

    const locationData = {
        "Gujarat": {
            "Ahmedabad": ["Ahmedabad", "Dholka", "Sanand", "Dhandhuka", "Viramgam", "Bavla", "Mandal", "Detroj-Rampura", "Ranpur"],
            "Amreli": ["Amreli", "Savarkundla", "Rajula", "Lathi", "Babra", "Bagasara", "Dhari", "Khambha"],
            "Anand": ["Anand", "Borsad", "Petlad", "Umreth", "Khambhat (Cambay)", "Sojitra", "Tarapur"],
            "Aravalli": ["Modasa", "Bayad", "Malpur", "Dhansura", "Bhiloda", "Meghraj"],
            "Banaskantha": ["Palanpur", "Deesa", "Dhanera", "Tharad", "Danta", "Vadgam", "Vav", "Kankrej", "Deodar"],
            "Bharuch": ["Bharuch", "Ankleshwar", "Jambusar", "Amod", "Hansot", "Vagra"],
            "Bhavnagar": ["Bhavnagar", "Mahuva", "Talaja", "Palitana", "Sihor", "Vallabhipur", "Gariadhar", "Ghogha"],
            "Botad": ["Botad", "Gadhada", "Barwala", "Ranpur"],
            "Chhota Udepur": ["Chhota Udepur", "Bodeli", "Kawant", "Naswadi", "Pavi Jetpur", "Sankheda"],
            "Dahod": ["Dahod", "Limkheda", "Devgadh Baria", "Garbada", "Jhalod", "Fatepura"],
            "Dang": ["Ahwa", "Saputara", "Waghai", "Subir"],
            "Devbhoomi Dwarka": ["Khambhalia (Jamkhambhaliya)", "Dwarka", "Kalyanpur", "Bhanvad"],
            "Gandhinagar": ["Gandhinagar", "Kalol", "Mansa", "Dehgam"],
            "Gir Somnath": ["Veraval", "Somnath", "Una", "Sutrapada", "Kodinar", "Talala"],
            "Jamnagar": ["Jamnagar", "Khambhaliya", "Dwarka", "Lalpur", "Kalavad", "Jamjodhpur"],
            "Junagadh": ["Junagadh", "Manavadar", "Keshod", "Mangrol", "Visavadar", "Bhesan", "Vanthali"],
            "Kheda": ["Nadiad", "Kapadvanj", "Mehmedabad", "Mahemdabad", "Kathlal", "Thasra", "Balasinor", "Galteshwar"],
            "Kutch": ["Bhuj", "Gandhidham", "Anjar", "Mandvi", "Mundra", "Rapar", "Nakhatrana", "Lakhpat"],
            "Mahisagar": ["Lunawada", "Santrampur", "Kadana", "Virpur"],
            "Mehsana": ["Mehsana", "Unjha", "Visnagar", "Kadi", "Vadnagar", "Vijapur", "Becharaji", "Satlasana"],
            "Morbi": ["Morbi", "Wankaner", "Halvad", "Tankara", "Maliya", "Katariya"],
            "Narmada": ["Rajpipla", "Dediapada", "Nandod", "Sagbara", "Tilakwada"],
            "Navsari": ["Navsari", "Chikhli", "Vansda", "Gandevi", "Jalalpore", "Khergam"],
            "Panchmahal": ["Godhra", "Halol", "Kalol", "Shehera", "Jambughoda", "Morwa Hadaf"],
            "Patan": ["Patan", "Siddhpur", "Radhanpur", "Harij", "Sami", "Santalpur"],
            "Porbandar": ["Porbandar", "Ranavav", "Kutiyana"],
            "Rajkot": ["Rajkot", "Gondal", "Jasdan", "Jetpur", "Lodhika", "Upleta", "Kotda Sangani"],
            "Sabarkantha": ["Himatnagar", "Idar", "Prantij", "Vijaynagar", "Vadali", "Khedbrahma", "Talod", "Bayad"],
            "Surat": ["Surat", "Bardoli", "Palsana", "Kamrej", "Mandvi", "Olpad", "Umarpada"],
            "Surendranagar": ["Surendranagar", "Wadhwan", "Dhrangadhra", "Limbdi", "Chotila", "Dasada", "Lakhtar"],
            "Tapi": ["Vyara", "Songadh", "Uchchhal", "Valod", "Dolvan"],
            "Vadodara": ["Vadodara", "Dabhoi", "Karjan", "Savli", "Padra", "Waghodia", "Sinor"],
            "Valsad": ["Valsad", "Vapi", "Pardi", "Umbergaon", "Dharampur", "Kaprada"]
        },
        "Haryana": {"Ambala": ["Ambala City", "Ambala Cantonment", "Naraingarh", "Barara", "Shahzadpur", "Mullana"], "Bhiwani": ["Bhiwani", "Loharu", "Tosham", "Siwani", "Charkhi Dadri", "Bahal", "Jui", "Dadri"], "Charkhi Dadri": ["Charkhi Dadri", "Badhra", "Bond Kalan", "Jhojhu Kalan"], "Faridabad": ["Faridabad", "Ballabgarh", "Tigaon"], "Fatehabad": ["Fatehabad", "Ratia", "Tohana", "Bhuna", "Bhattu Kalan", "Jakhal"], "Gurugram (Gurgaon)": ["Gurugram", "Sohna", "Pataudi", "Farrukhnagar", "Manesar"], "Hisar": ["Hisar", "Hansi", "Narnaund", "Barwala", "Uklana", "Adampur"], "Jhajjar": ["Jhajjar", "Bahadurgarh", "Beri", "Matanhail"], "Jind": ["Jind", "Narwana", "Julana", "Safidon", "Uchana"], "Kaithal": ["Kaithal", "Guhla-Cheeka", "Rajound", "Kalayat", "Pundri"], "Karnal": ["Karnal", "Gharaunda", "Assandh", "Nilokheri", "Taraori", "Indri"], "Kurukshetra": ["Kurukshetra", "Thanesar", "Pehowa", "Shahbad", "Ladwa", "Babain"], "Mahendragarh": ["Narnaul", "Mahendragarh", "Ateli", "Nangal Chaudhary", "Kanina"], "Nuh (Mewat)": ["Nuh", "Tauru", "Ferozepur Jhirka", "Punhana", "Nagina"], "Palwal": ["Palwal", "Hodal", "Hathin", "Hassanpur"], "Panchkula": ["Panchkula", "Kalka", "Pinjore", "Barwala", "Morni Hills"], "Panipat": ["Panipat", "Samalkha", "Israna", "Madlauda"], "Rewari": ["Rewari", "Bawal", "Kosli", "Nahar", "Dharuhera"], "Rohtak": ["Rohtak", "Meham", "Kalanaur", "Sampla"], "Sirsa": ["Sirsa", "Dabwali", "Ellenabad", "Rania", "Odhan"], "Sonipat": ["Sonipat", "Gohana", "Kharkhoda", "Rai", "Murthal"], "Yamunanagar": ["Yamunanagar", "Jagadhri", "Radaur", "Bilaspur", "Sadhaura", "Chhachhrauli"]},
        "Himachal Pradesh": {"Bilaspur": ["Bilaspur", "Ghumarwin", "Haripur", "Sunder Nagar", "Bhoranj"], "Chamba": ["Chamba", "Dalhousie", "Bhattiyat", "Salooni", "Gagra", "Pangi", "Tissa"], "Hamirpur": ["Hamirpur", "Nadaun", "Sujanpur", "Bhoranj", "Barsar"], "Kangra": ["Dharamshala", "Kangra", "Palampur", "Nurpur", "Baijnath", "Nadaun", "Dehra", "Rajgarh"], "Kinnaur": ["Reckong Peo", "Kalpa", "Sangla", "Pooh", "Nichar"], "Kullu": ["Kullu", "Manali", "Naggar", "Banjar", "Bhunter", "Sainj", "Malana"], "Lahaul & Spiti": ["Keylong", "Tabo", "Kaza", "Losar", "Kunzum", "Sumdo"], "Mandi": ["Mandi", "Sundernagar", "Sarkaghat", "Jogindernagar", "Balh", "Gohar", "Rewalsar"], "Shimla": ["Shimla", "Solan", "Narkanda", "Theog", "Chail", "Rohru", "Kotkhai", "Mashobra", "Jubbal"], "Sirmaur": ["Nahan", "Paonta Sahib", "Rajgarh", "Shillai", "Renuka", "Pachhad"], "Solan": ["Solan", "Kasauli", "Nalagarh", "Baddi", "Parwanoo", "Kunihar", "Dharampur"], "Una": ["Una", "Bangana", "Haroli", "Amb", "Gagret"]},
        "Jammu and Kashmir": {"Anantnag": ["Anantnag", "Achabal", "Kokernag", "Shangus", "Dooru", "Qazigund"], "Bandipora": ["Bandipora", "Aloosa", "Hajin", "Gurez", "Sumbal"], "Baramulla": ["Baramulla", "Sopore", "Pattan", "Tangmarg", "Rafiabad", "Uri"], "Budgam": ["Budgam", "Beerwah", "Charari Sharief", "Khag", "Magam", "Chadoora"], "Doda": ["Doda", "Bhaderwah", "Thathri", "Gandoh", "Assar"], "Ganderbal": ["Ganderbal", "Kangan", "Lar", "Wakura"], "Jammu": ["Jammu", "Samba", "Kathua", "Akhnoor", "RS Pura", "Bishnah"], "Kishtwar": ["Kishtwar", "Thathri", "Dachhan", "Paddar"], "Kulgam": ["Kulgam", "D.H. Pora", "Devsar", "Yaripora"], "Kupwara": ["Kupwara", "Handwara", "Tangdhar", "Karnah", "Lolab"], "Poonch": ["Poonch", "Mendhar", "Surankote", "Mandi", "Balakote"], "Pulwama": ["Pulwama", "Tral", "Awantipora", "Pampore", "Shahoora"], "Rajouri": ["Rajouri", "Nowshera", "Budhal", "Thanamandi", "Sunderbani"], "Ramban": ["Ramban", "Banihal", "Khari", "Gool"], "Reasi": ["Reasi", "Katra", "Bhomag", "Arnas", "Mahore"], "Samba": ["Samba", "Ramgarh", "Vijaypur", "Ghagwal", "Purmandal"], "Shopian": ["Shopian", "Wachi", "Zainapora"], "Srinagar": ["Srinagar", "Sonwar", "Lal Chowk", "Nowhatta", "Nawakadal"], "Udhampur": ["Udhampur", "Chenani", "Ramnagar", "Majalta", "Rehmbal"]},
        "Jharkhand": {"Bokaro": ["Bokaro Steel City", "Chas", "Chandrapura", "Nawadih", "Bermo"], "Chatra": ["Chatra", "Hunterganj", "Simaria", "Gidhour", "Kunda"], "Deoghar": ["Deoghar", "Baidyanathdham", "Madhupur", "Mohanpur", "Jasidih"], "Dhanbad": ["Dhanbad", "Sindri", "Jharia", "Govindpur", "Baliapur", "Tundi"], "Dumka": ["Dumka", "Jama", "Shikaripara", "Masalia"], "East Singhbhum": ["Jamshedpur", "Ghatshila", "Musabani", "Chakulia"], "Garhwa": ["Garhwa", "Nagar Untari", "Meral", "Bhawanathpur", "Ramgarh"], "Giridih": ["Giridih", "Kharagdiha", "Jamua", "Bengabad", "Deori"], "Godda": ["Godda", "Mahagama", "Poraiyahat", "Pathargama", "Maheshi"], "Gumla": ["Gumla", "Bishunpur", "Chainpur", "Raidih", "Ghaghra"], "Hazaribagh": ["Hazaribagh", "Barkagaon", "Chauparan", "Sadar Hazaribagh", "Katkamsandi"], "Jamtara": ["Jamtara", "Nala", "Narayanpur", "Karmatanr", "Kundahit"], "Khunti": ["Khunti", "Murhu", "Ormanjhi", "Bandgaon", "Torpa"], "Koderma": ["Koderma", "Jainagar", "Domchanch", "Chandwara", "Markacho"], "Latehar": ["Latehar", "Chandwa", "Balumath", "Bara", "Barwadih"], "Lohardaga": ["Lohardaga", "Kisko", "Kuru", "Peshrar", "Bhandra"], "Pakur": ["Pakur", "Maheshpur", "Littipara", "Amrapara", "Hiranpur"], "Palamu": ["Medininagar (Daltonganj)", "Chhatarpur", "Bishrampur", "Patan", "Hariharganj"], "Ramgarh": ["Ramgarh", "Gola", "Barkakana", "Patratu", "Mandu"], "Ranchi": ["Ranchi", "Bundu", "Tamar", "Silli", "Kanke"], "Sahibganj": ["Sahibganj", "Rajmahal", "Barhait", "Taljhari", "Mandro"], "Seraikela-Kharsawan": ["Seraikela", "Kharsawan", "Gamharia", "Chandil", "Adityapur"], "Simdega": ["Simdega", "Kolebira", "Bano", "Thethaitangar", "Jaldega"], "West Singhbhum": ["Chaibasa", "Chakradharpur", "Ghatshila", "Bandgaon", "Sonua"]},
        "Karnataka": {"Bagalkot": ["Bagalkot", "Mudhol", "Jamkhandi", "Bilagi", "Rabkavi-Banhatti", "Hungund"], "Bangalore Rural": ["Devanahalli", "Hoskote", "Doddaballapura", "Nelamangala"], "Bangalore Urban": ["Bengaluru", "Yelahanka", "K.R. Puram", "Mahadevapura", "Byatarayanapura", "Bommanahalli", "Jayanagar"], "Belagavi (Belgaum)": ["Belagavi", "Gokak", "Bailhongal", "Chikodi", "Hukkeri", "Saundatti-Yellamma", "Athani"], "Ballari": ["Ballari", "Hospet", "Siruguppa", "Sandur", "Kudligi", "Kampli", "Hagaribommanahalli"], "Bidar": ["Bidar", "Humnabad", "Bhalki", "Chitguppa", "Aurad"], "Chamarajanagar": ["Chamarajanagar", "Kollegala", "Gundlupet", "Yelandur", "Hanur"], "Chikballapur": ["Chikballapur", "Bagepalli", "Gauribidanur", "Sidlaghatta", "Chintamani"], "Chikkamagaluru": ["Chikkamagaluru", "Mudigere", "Koppa", "Kadur", "Tarikere", "Narasimharajapura"], "Chitradurga": ["Chitradurga", "Hiriyur", "Challakere", "Hosadurga", "Molakalmuru"], "Dakshina Kannada": ["Mangalore", "Puttur", "Bantwal", "Moodabidri", "Belthangadi", "Sullia", "Surathkal"], "Davanagere": ["Davanagere", "Channagiri", "Harihar", "Honnali", "Jagalur", "Chiknayakanhalli"], "Dharwad": ["Dharwad", "Hubballi (Hubli)", "Kundgol", "Kalghatgi", "Navalgund", "Alnavar"], "Gadag": ["Gadag", "Ron", "Shirhatti", "Nargund", "Mundargi"], "Hassan": ["Hassan", "Arkalgud", "Belur", "Sakleshpur", "Holenarasipura", "Channarayapatna", "Alur"], "Haveri": ["Haveri", "Byadgi", "Hanagal", "Savanur", "Hirekerur", "Shiggaon", "Ranebennur"], "Kalaburagi (Gulbarga)": ["Kalaburagi", "Chincholi", "Sedam", "Chittapur", "Aland", "Afzalpur", "Jewargi"], "Kodagu": ["Madikeri", "Somwarpet", "Virajpet", "Kushalnagar", "Gonikoppal", "Siddapur"], "Kolar": ["Kolar", "Malur", "Bangarpet", "Kolar Gold Fields", "Mulbagal", "Srinivaspur"], "Koppal": ["Koppal", "Gangavathi", "Kushtagi", "Yelburga", "Kukanur"], "Mandya": ["Mandya", "Maddur", "Nagamangala", "Malavalli", "Shrirangapatna", "Pandavapura"], "Mysuru (Mysore)": ["Mysuru", "Nanjangud", "H.D. Kote", "Hunsur", "T.N. Pura", "Periyapatna", "Krishnarajanagara"], "Raichur": ["Raichur", "Manvi", "Lingasugur", "Devadurga", "Sindhanur", "Shorapur"], "Ramanagara": ["Ramanagara", "Channapatna", "Kanakapura", "Magadi", "Harohalli"], "Shivamogga": ["Shivamogga", "Sagara", "Bhadravathi", "Hosanagara", "Soraba", "Shikaripura", "Thirthahalli"], "Tumakuru": ["Tumakuru", "Tiptur", "Kunigal", "Pavagada", "Gubbi", "Madhugiri", "Koratagere", "Sira"], "Udupi": ["Udupi", "Kundapura", "Karkala", "Kapu", "Hebri", "Byndoor"], "Uttara Kannada (North Canara)": ["Karwar", "Sirsi", "Ankola", "Kumta", "Haliyal", "Bhatkal", "Honnavar"], "Vijayapura (Bijapur)": ["Vijayapura", "Basavana Bagewadi", "Sindagi", "Muddebihal", "Indi", "Talikoti"], "Yadgir": ["Yadgir", "Shahpur", "Shorapur", "Gurmitkal", "Hunsgi"]},
        "Kerala": {"Alappuzha": ["Alappuzha", "Cherthala", "Changanassery", "Kayamkulam", "Haripad", "Ambalappuzha"], "Ernakulam": ["Kochi", "Aluva", "Perumbavoor", "Muvattupuzha", "North Paravur", "Angamaly", "Kothamangalam"], "Idukki": ["Painavu", "Thodupuzha", "Kattappana", "Devikulam", "Adimali", "Munnar"], "Kannur": ["Kannur", "Thalassery", "Taliparamba", "Payyanur", "Iritty", "Mattanur"], "Kasaragod": ["Kasaragod", "Kanhangad", "Nileshwar", "Manjeshwar", "Udma"], "Kollam": ["Kollam", "Karunagappally", "Paravur", "Kottarakkara", "Punalur", "Chathannoor"], "Kottayam": ["Kottayam", "Pala", "Changanassery", "Vaikom", "Ettumanoor", "Kanjirappally"], "Kozhikode": ["Kozhikode", "Vatakara", "Koyilandy", "Thamarassery", "Balussery", "Nadapuram"], "Malappuram": ["Malappuram", "Perinthalmanna", "Tirur", "Ponnani", "Manjeri", "Nilambur", "Kondotty"], "Palakkad": ["Palakkad", "Ottapalam", "Chittur", "Mannarkkad", "Shornur", "Pattambi", "Alathur"], "Pathanamthitta": ["Pathanamthitta", "Adoor", "Pandalam", "Konni", "Ranni", "Kozhencherry"], "Thrissur": ["Thrissur", "Chavakkad", "Irinjalakuda", "Guruvayur", "Kodungallur", "Wadakkanchery", "Kunnamkulam"], "Thiruvananthapuram": ["Thiruvananthapuram", "Neyyattinkara", "Varkala", "Attingal", "Kazhakuttam", "Nedumangad"], "Wayanad": ["Kalpetta", "Sultan Bathery", "Mananthavady", "Pulpally", "Meppadi"]},
        "Madhya Pradesh": {"Alirajpur": ["Alirajpur", "Jobat", "Bhabra"], "Anuppur": ["Anuppur", "Kotma", "Pushprajgarh"], "Ashoknagar": ["Ashoknagar", "Chanderi", "Isagarh", "Piparia"], "Balaghat": ["Balaghat", "Katangi", "Lanji", "Baihar", "Kirnapur", "Waraseoni"], "Barwani": ["Barwani", "Sendhwa", "Pansemal", "Rajpur", "Pati"], "Betul": ["Betul", "Multai", "Bhainsdehi", "Amla", "Chicholi"], "Bhind": ["Bhind", "Gohad", "Mehgaon", "Lahar", "Ater"], "Bhopal": ["Bhopal", "Huzur", "Kolar", "Berasia", "Phanda"], "Burhanpur": ["Burhanpur", "Banegaon", "Nepanagar", "Khaknar", "Deshgaon"], "Chhatarpur": ["Chhatarpur", "Rajnagar", "Bijawar", "Khajuraho"], "Chhindwara": ["Chhindwara", "Parasia", "Sausar", "Tamia", "Pandhurna", "Amarwara"], "Damoh": ["Damoh", "Patharia", "Hatta", "Patera", "Jabera"], "Datia": ["Datia", "Seondha", "Bhander"], "Dewas": ["Dewas", "Sonkatch", "Hatod", "Khategaon", "Kannod"], "Dhar": ["Dhar", "Badnawar", "Sardarpur", "Manawar", "Kukshi", "Dharampuri"], "Dindori": ["Dindori", "Shahpura", "Samnapur", "Gaurihar"], "Guna": ["Guna", "Aron", "Raghogarh", "Chachoura", "Biaora"], "Gwalior": ["Gwalior", "Bhitarwar", "Dabra", "Chinour", "Morar"], "Harda": ["Harda", "Sirali", "Khirkiya", "Timarni"], "Hoshangabad (Narmadapuram)": ["Hoshangabad", "Itarsi", "Pipariya", "Sohagpur", "Kesla"], "Indore": ["Indore", "Mhow", "Depalpur", "Sanwer", "Rau"], "Jabalpur": ["Jabalpur", "Sihora", "Patan", "Majhgawan", "Kundam", "Bargi"], "Jhabua": ["Jhabua", "Thandla", "Petlawad", "Ranapur"], "Katni": ["Katni", "Vijayraghavgarh", "Murwara", "Bahoriband", "Barhi"], "Khandwa": ["Khandwa", "Mundi", "Pandhana", "Nepanagar", "Harsud"], "Khargone": ["Khargone", "Barwaha", "Maheshwar", "Bhikangaon", "Kasrawad"], "Mandla": ["Mandla", "Nainpur", "Raipur", "Ghughari"], "Mandsaur": ["Mandsaur", "Malhargarh", "Garoth", "Raghunathpura", "Sitamau"], "Morena": ["Morena", "Sabalgarh", "Joura", "Dimani", "Porsa"], "Narsinghpur": ["Narsinghpur", "Gadarwara", "Kareli", "Chicholi"], "Neemuch": ["Neemuch", "Manasa", "Jawad", "Jiran"], "Panna": ["Panna", "Ajaygarh", "Shahnagar", "Amanganj", "Pawai"], "Raisen": ["Raisen", "Silwani", "Begamganj", "Gairatganj"], "Rajgarh": ["Rajgarh", "Biaora", "Sarangpur", "Khilchipur", "Narsinghgarh"], "Ratlam": ["Ratlam", "Sailana", "Jaora", "Alot", "Bajna"], "Rewa": ["Rewa", "Mangawan", "Mauganj", "Gurh", "Manikpur"], "Sagar": ["Sagar", "Banda", "Khurai", "Bina", "Deori"], "Satna": ["Satna", "Maihar", "Amarpatan", "Nagod", "Ramnagar"], "Sehore": ["Sehore", "Ashta", "Ichhawar", "Budhni", "Nasrullaganj"], "Seoni": ["Seoni", "Keolari", "Lakhnadon", "Ghansore"], "Shahdol": ["Shahdol", "Sohagpur", "Beohari"], "Shajapur": ["Shajapur", "Shujalpur", "Pachore", "Agar"], "Sheopur": ["Sheopur", "Vijaypur", "Karahal"], "Shivpuri": ["Shivpuri", "Karera", "Pichhore", "Kolaras"], "Sidhi": ["Sidhi", "Singrauli", "Churhat", "Mauganj"], "Singrauli": ["Singrauli", "Deosar", "Chitrangi"], "Tikamgarh": ["Tikamgarh", "Prithvipur", "Palera", "Jatara"], "Ujjain": ["Ujjain", "Nagda", "Tarana", "Mahidpur", "Badnagar"], "Umaria": ["Umaria", "Bandhavgarh", "Sohagpur", "Kota"], "Vidisha": ["Vidisha", "Basoda", "Kurwai", "Gyaraspur", "Sironj"]},
        "Maharashtra": {"Ahmednagar": ["Ahmednagar", "Shrirampur", "Kopargaon", "Sangamner", "Rahuri", "Shirdi", "Pathardi", "Nagar"], "Akola": ["Akola", "Murtizapur", "Barshitakli", "Patur", "Telhara"], "Amravati": ["Amravati", "Achalpur", "Daryapur", "Chandur", "Morshi", "Warud"], "Aurangabad": ["Aurangabad", "Paithan", "Kannad", "Gangapur", "Khuldabad", "Sillod"], "Beed": ["Beed", "Parli", "Ashti", "Kaij", "Majalgaon", "Georai", "Wadwani"], "Bhandara": ["Bhandara", "Tumsar", "Lakhani", "Pauni", "Sakoli"], "Buldhana": ["Buldhana", "Chikhli", "Malkapur", "Mehkar", "Khamgaon", "Jalgaon Jamod"], "Chandrapur": ["Chandrapur", "Ballarpur", "Warora", "Rajura", "Chimur", "Gondpipri"], "Dhule": ["Dhule", "Shindkheda", "Sakri", "Sindkheda", "Kusumba", "Shirpur"], "Gadchiroli": ["Gadchiroli", "Chamorshi", "Aheri", "Desaiganj (Wadsa)", "Kurkheda"], "Gondia": ["Gondia", "Arjuni Morgaon", "Tirora", "Deori", "Sadak Arjuni"], "Hingoli": ["Hingoli", "Kalamnuri", "Sengaon", "Aundha", "Basmath"], "Jalgaon": ["Jalgaon", "Amalner", "Bhusawal", "Chopda", "Pachora", "Erandol", "Chalisgaon"], "Jalna": ["Jalna", "Partur", "Ambad", "Bhokardan", "Badnapur"], "Kolhapur": ["Kolhapur", "Ichalkaranji", "Hatkanangle", "Radhanagari", "Panhala", "Gadhinglaj"], "Latur": ["Latur", "Udgir", "Ausa", "Nilanga", "Ahmadpur", "Chakur"], "Mumbai City": ["Mumbai", "Fort", "Colaba", "Byculla", "Malabar Hill"], "Mumbai Suburban": ["Andheri", "Borivali", "Bandra", "Kurla", "Chembur", "Dadar", "Malad", "Juhu"], "Nagpur": ["Nagpur", "Hingna", "Umred", "Kuhi", "Kamptee", "Saoner"], "Nanded": ["Nanded", "Loha", "Kinwat", "Bhokar", "Mukhed", "Deglur"], "Nandurbar": ["Nandurbar", "Shahada", "Talode", "Nawapur"], "Nashik": ["Nashik", "Malegaon", "Sinnar", "Niphad", "Igatpuri", "Deolali", "Satana"], "Osmanabad": ["Osmanabad", "Tuljapur", "Lohara", "Umarga", "Paranda"], "Palghar": ["Palghar", "Vasai", "Dahanu", "Talasari", "Jawhar", "Vikramgad"], "Parbhani": ["Parbhani", "Jintur", "Manwath", "Pathri", "Gangakhed"], "Pune": ["Pune", "Pimpri-Chinchwad", "Baramati", "Saswad", "Bhor", "Daund", "Shirur"], "Raigad": ["Alibag", "Pen", "Roha", "Mahad", "Mangaon", "Murud", "Shrivardhan"], "Ratnagiri": ["Ratnagiri", "Chiplun", "Lanja", "Guhagar", "Sangameshwar", "Dapoli"], "Sangli": ["Sangli", "Miraj", "Palus", "Khanapur", "Tasgaon", "Jaysingpur"], "Satara": ["Satara", "Koregaon", "Wai", "Phaltan", "Karad", "Patan", "Mahabaleshwar"], "Sindhudurg": ["Sindhudurg", "Kankavli", "Kudal", "Malvan", "Vengurla", "Sawantwadi"], "Solapur": ["Solapur", "Pandharpur", "Akkalkot", "Barshi", "Mangalwedha", "Madha"], "Thane": ["Thane", "Kalyan", "Ulhasnagar", "Bhiwandi", "Shahapur", "Ambarnath", "Badlapur"], "Wardha": ["Wardha", "Hinganghat", "Deoli", "Seloo", "Arvi"], "Washim": ["Washim", "Karanja", "Mangrulpir", "Risod", "Manora"], "Yavatmal": ["Yavatmal", "Pusad", "Darwha", "Kelapur", "Ralegaon", "Wani", "Umarkhed"]},
        "Manipur": {"Bishnupur": ["Bishnupur", "Nambol", "Moirang", "Ningthoukhong", "Wangjing"], "Chandel": ["Chandel", "Tengnoupal", "Khengjoy", "Lamdang", "Chakpikarong"], "Churachandpur": ["Churachandpur", "Saikot", "Singngat", "Lamka", "Thanlon"], "Imphal East": ["Porompat", "Thangmeiband", "Keirao", "Sawombung", "Wangoi", "Lamlai"], "Imphal West": ["Imphal", "Lamphelpat", "Singjamei", "Patsoi", "Langthabal", "Sekmai"], "Jiribam": ["Jiribam", "Borobekra", "Nungba"], "Kakching": ["Kakching", "Waikhong", "Hiyanglam", "Sugnu"], "Kamjong": ["Kamjong", "Phungyar", "Kasom Khullen", "Khangabok"], "Kangpokpi": ["Kangpokpi", "Saitu", "Saikul", "Kangchup"], "Senapati": ["Senapati", "Mao", "Paomata", "Purul", "Willong"], "Tamenglong": ["Tamenglong", "Tamei", "Tousem", "Nungba", "Boithang"], "Tengnoupal": ["Tengnoupal", "Moreh", "Machi", "Old Tengnoupal"], "Thoubal": ["Thoubal", "Lilong", "Heirok", "Wangjing", "Khangabok"], "Ukhrul": ["Ukhrul", "Lungchong Maiphei", "Chingai", "Jessami"]},
        "Meghalaya": {"East Garo Hills": ["Williamnagar", "Rongjeng", "Mendipathar", "Songsak"], "East Khasi Hills": ["Shillong", "Mawlai", "Pynthorumkhrah", "Malki", "Umsning"], "Jaintia Hills": ["Jowai", "Khliehriat", "Saipung", "Ladrymbai"], "Ri Bhoi": ["Nongpoh", "Umling", "Umsning", "Baridua"], "South Garo Hills": ["Baghmara", "Rongjeng", "Selsella", "Rongram"], "South West Garo Hills": ["Ampati", "Betasing", "Zikzak", "Dadenggre"], "South West Khasi Hills": ["Mawkyrwat", "Ranikor", "Saitsama", "Mawthadraishan"], "West Garo Hills": ["Tura", "Ampati", "Dadengre", "Rongjeng", "Selsella"], "West Khasi Hills": ["Nongstoin", "Mairang", "Mawshynrut", "Mawthadraishan"]},
        "Mizoram": {"Aizawl": ["Aizawl", "Durtlang", "Thingdawl", "Sihhmui", "Phullen"], "Champhai": ["Champhai", "Khawbung", "Ngopa", "Hnahthial"], "Kolasib": ["Kolasib", "Bilkhawthlir", "Kawrthah", "Thenzawl"], "Lawngtlai": ["Lawngtlai", "Sangau", "Chawngte"], "Lunglei": ["Lunglei", "Tlabung"], "Mamit": ["Mamit", "Reiek", "Zawlnuam", "Hmuifang"], "Saiha": ["Saiha", "Tuipang", "Sangau", "Phura"], "Serchhip": ["Serchhip", "North Vanlaiphai", "Chhiahtlang", "North Serchhip"]},
        "Nagaland": {"Dimapur": ["Dimapur", "Chumukedima", "Medziphema", "Niuland", "Thahekhü"], "Kiphire": ["Kiphire", "Pungro", "Chathang", "Sitimi"], "Kohima": ["Kohima", "Chiephobozou", "Chizami", "Sechüma"], "Longleng": ["Longleng", "Tamlu", "Thonoknyu", "Changtongya"], "Mokokchung": ["Mokokchung", "Chungtia", "Changtongya", "Tuli"], "Mon": ["Mon", "Pangkhua", "Longleng", "Sangsangyu"], "Peren": ["Peren", "Jalukie", "Athibung", "Ngwalwa"], "Phek": ["Phek", "Pfutsero", "Meluri", "Khezhakeno"], "Tuensang": ["Tuensang", "Noklak", "Tsurang", "Phomching"], "Wokha": ["Wokha", "Sungro", "Tuli", "Süngro"], "Zunheboto": ["Zunheboto", "Satakha", "Pughoboto", "Akuluto"]},
        "Odisha": {"Angul": ["Angul", "Talcher", "Chhendipada", "Pallahara", "Athmallik"], "Balangir": ["Balangir", "Patnagarh", "Titilagarh", "Kantabanji", "Loisinga"], "Baleswar (Balasore)": ["Balasore", "Nilagiri", "Jaleswar", "Basta", "Remuna"], "Bhadrak": ["Bhadrak", "Basudevpur", "Dhamnagar", "Bhandari Pokhari"], "Bolangir": ["Bolangir", "Patnagarh", "Titilagarh", "Kantabanji", "Bangomunda"], "Boudh": ["Boudh", "Harbhanga", "Kantamal", "Boudh Sadar"], "Cuttack": ["Cuttack", "Nischintakoili", "Baramba", "Salipur", "Athagad"], "Deogarh": ["Deogarh", "Barkote", "Tileibani", "Reamal"], "Dhenkanal": ["Dhenkanal", "Kamakhyanagar", "Kankadahad", "Bhuban"], "Gajapati": ["Paralakhemundi", "Rayagada", "Mohana", "Gumma"], "Ganjam": ["Bhubaneswar", "Berhampur", "Chatrapur", "Bhanjanagar", "Digapahandi"], "Jagatsinghpur": ["Jagatsinghpur", "Paradip", "Tirtol", "Balikuda", "Naugaon"], "Jajpur": ["Jajpur", "Kamakshyanagar", "Dasarathapur", "Bari"], "Jharsuguda": ["Jharsuguda", "Lakhanpur", "Banjari", "Laikera"], "Kalahandi": ["Bhawanipatna", "Junagarh", "Karlamunda", "Kesinga"], "Kandhamal": ["Phulbani", "Baliguda", "Daringbadi", "Tikabali"], "Kendrapara": ["Kendrapara", "Pattamundai", "Aul", "Mahakalapada"], "Kendujhar": ["Kendujhar", "Champua", "Anandapur", "Telkoi"], "Khordha": ["Bhubaneswar", "Khordha", "Jatni", "Balugaon"], "Koraput": ["Koraput", "Jeypore", "Sunabeda", "Nandapur"], "Malkangiri": ["Malkangiri", "Chitrakonda", "Kalimela", "Mathili"], "Mayurbhanj": ["Baripada", "Rairangpur", "Karanjia", "Betnoti"], "Nabarangpur": ["Nabarangpur", "Papadahandi", "Tentulikhunti", "Kosagumuda"], "Nayagarh": ["Nayagarh", "Khandapada", "Daspalla", "Odagaon"], "Nuapada": ["Nuapada", "Khariar", "Sinapali", "Komna"], "Puri": ["Puri", "Konark", "Satyabadi", "Delanga"], "Rayagada": ["Rayagada", "Gunupur", "Gudari", "Bissam Cuttack"], "Sambalpur": ["Sambalpur", "Hirakud", "Kuchinda", "Rairakhol"], "Sonepur": ["Sonepur", "Binka", "Binika", "Tarbha"], "Sundargarh": ["Sundargarh", "Rourkela", "Rajgangpur", "Biramitrapur", "Bargarh"]},
        "Punjab": {"Amritsar": ["Amritsar", "Ajnala", "Attari", "Tarn Taran", "Majitha"], "Barnala": ["Barnala", "Bhadaur", "Tapa", "Sehna"], "Bathinda": ["Bathinda", "Rampura Phul", "Maur", "Talwandi Sabo", "Budhlada"], "Faridkot": ["Faridkot", "Kotkapura", "Jaitu", "Guruharsahai"], "Fatehgarh Sahib": ["Fatehgarh Sahib", "Sirhind", "Amloh", "Khamanon"], "Fazilka": ["Fazilka", "Abohar", "Jalalabad", "Chananwala"], "Ferozepur": ["Ferozepur", "Zira", "Guru Har Sahai", "Makhu"], "Gurdaspur": ["Gurdaspur", "Batala", "Dera Baba Nanak", "Qadian", "Dhar Kalan"], "Hoshiarpur": ["Hoshiarpur", "Mahilpur", "Dasuya", "Garhshankar", "Mukerian"], "Jalandhar": ["Jalandhar", "Nakodar", "Phillaur", "Shahkot", "Kartarpur"], "Kapurthala": ["Kapurthala", "Sultanpur Lodhi", "Phagwara", "Bholath"], "Ludhiana": ["Ludhiana", "Raikot", "Samrala", "Khanna", "Doraha"], "Mansa": ["Mansa", "Budhlada", "Sardulgarh", "Bareta"], "Moga": ["Moga", "Bagha Purana", "Nihal Singh Wala", "Dharamkot"], "Muktsar": ["Muktsar", "Gidderbaha", "Lambi", "Malout"], "Pathankot": ["Pathankot", "Dhar Kalan", "Sujanpur"], "Patiala": ["Patiala", "Rajpura", "Nabha", "Sanaur", "Samana"], "Rupnagar (Ropar)": ["Rupnagar", "Anandpur Sahib", "Chamkaur Sahib", "Morinda"], "Sangrur": ["Sangrur", "Sunam", "Lehragaga", "Dhuri", "Malerkotla"], "SAS Nagar (Mohali)": ["Mohali", "Kharar", "Dera Bassi", "Zirakpur"], "Tarn Taran": ["Tarn Taran", "Patti", "Khadoor Sahib", "Khemkaran"]},
        "Rajasthan": {"Ajmer": ["Ajmer", "Beawar", "Kishangarh", "Nasirabad", "Kekri"], "Alwar": ["Alwar", "Neemrana", "Tijara", "Rajgarh", "Ramgarh"], "Banswara": ["Banswara", "Ghatol", "Bagidora", "Garhi", "Kushalgarh"], "Baran": ["Baran", "Atru", "Anta", "Chhabra"], "Barmer": ["Barmer", "Balotra", "Gudamalani", "Sheo", "Baytoo"], "Bharatpur": ["Bharatpur", "Bayana", "Deeg", "Kaman"], "Bhilwara": ["Bhilwara", "Shahpura", "Mandal", "Asind", "Raipur"], "Bikaner": ["Bikaner", "Nokha", "Lunkaransar", "Khajuwala"], "Bundi": ["Bundi", "Keshoraipatan", "Indergarh", "Hindoli"], "Chittorgarh": ["Chittorgarh", "Begun", "Kapasan", "Nimbahera"], "Churu": ["Churu", "Ratangarh", "Taranagar", "Sardarshahar"], "Dausa": ["Dausa", "Lalsot", "Lawan", "Mahwa"], "Dholpur": ["Dholpur", "Bari", "Rajakhera", "Sarmathura"], "Dungarpur": ["Dungarpur", "Aspur", "Sagwara", "Galiakot"], "Hanumangarh": ["Hanumangarh", "Pilibanga", "Nohar", "Sangaria"], "Jaipur": ["Jaipur", "Chomu", "Jamwa Ramgarh", "Bassi", "Phagi"], "Jaisalmer": ["Jaisalmer", "Pokhran", "Fatehgarh", "Bhaniyana"], "Jalore": ["Jalore", "Ahore", "Bhinmal", "Sayla"], "Jhalawar": ["Jhalawar", "Khanpur", "Bakani", "Bhawani Mandi"], "Jhunjhunu": ["Jhunjhunu", "Nawalgarh", "Chirawa", "Buhana"], "Jodhpur": ["Jodhpur", "Osian", "Phalodi", "Shergarh"], "Karauli": ["Karauli", "Hindaun", "Todabhim", "Sapotra"], "Kota": ["Kota", "Ladpura", "Ramganj Mandi", "Sangod"], "Nagaur": ["Nagaur", "Makrana", "Ladnun", "Degana"], "Pali": ["Pali", "Marwar Junction", "Bali", "Sojat", "Raipur"], "Pratapgarh": ["Pratapgarh", "Chhoti Sadri", "Arnod", "Dhariyawad"], "Rajsamand": ["Rajsamand", "Nathdwara", "Kumbhalgarh", "Amet"], "Sawai Madhopur": ["Sawai Madhopur", "Khandar", "Bamanwas", "Bonli"], "Sikar": ["Sikar", "Fatehpur", "Laxmangarh", "Neem Ka Thana"], "Sirohi": ["Sirohi", "Mount Abu", "Sheoganj", "Pindwara"], "Sri Ganganagar": ["Sri Ganganagar", "Raisinghnagar", "Padampur"], "Tonk": ["Tonk", "Malpura", "Deoli", "Todaraisingh"], "Udaipur": ["Udaipur", "Kotra", "Mavli", "Gogunda", "Vallabhnagar"]},
        "Sikkim": {"East Sikkim": ["Gangtok", "Pakyong", "Ranipool", "Rongli", "Ranka"], "North Sikkim": ["Mangan", "Dzongu", "Chungthang", "Lachen", "Lachung"], "South Sikkim": ["Namchi", "Ravangla", "Jorethang", "Melli", "Singtam"], "West Sikkim": ["Gyalshing", "Pelling", "Soreng", "Yuksom", "Dentam"]},
        "Tamil Nadu": {"Ariyalur": ["Ariyalur", "Jayankondam", "Sendurai"], "Chengalpattu": ["Chengalpattu", "Tambaram", "Cheyyur", "Thiruporur"], "Chennai": ["Chennai", "Tondiarpet", "Royapuram", "Egmore"], "Coimbatore": ["Coimbatore", "Pollachi", "Mettupalayam", "Sulur", "Valparai"], "Cuddalore": ["Cuddalore", "Panruti", "Chidambaram", "Kattumannarkoil", "Virudhachalam"], "Dharmapuri": ["Dharmapuri", "Palacode", "Pappireddipatti", "Harur"], "Dindigul": ["Dindigul", "Palani", "Nilakottai", "Natham", "Vedasandur"], "Erode": ["Erode", "Gobichettipalayam", "Bhavani", "Perundurai", "Modakurichi"], "Kanchipuram": ["Kanchipuram", "Sriperumbudur", "Uthiramerur", "Walajabad"], "Kanyakumari": ["Nagercoil", "Marthandam", "Thuckalay", "Agasteeswaram"], "Karur": ["Karur", "Kulithalai", "Krishnarayapuram"], "Krishnagiri": ["Krishnagiri", "Hosur", "Pochampalli", "Uthangarai"], "Madurai": ["Madurai", "Melur", "Usilampatti", "Peraiyur", "Thirumangalam"], "Nagapattinam": ["Nagapattinam", "Kilvelur", "Vedaranyam", "Thirupoondi"], "Namakkal": ["Namakkal", "Rasipuram", "Paramathi Velur", "Mohanur"], "Nilgiris": ["Ooty", "Coonoor", "Gudalur", "Kotagiri"], "Perambalur": ["Perambalur", "Alathur", "Veppanthattai"], "Pudukkottai": ["Pudukkottai", "Alangudi", "Aranthangi", "Thirumayam"], "Ramanathapuram": ["Ramanathapuram", "Paramakudi", "Mudukulathur", "Rameswaram"], "Ranipet": ["Ranipet", "Arcot", "Walajapet", "Sholinghur"], "Salem": ["Salem", "Attur", "Omalur", "Edappadi", "Mettur"], "Sivaganga": ["Sivaganga", "Karaikudi", "Devakottai", "Ilayangudi"], "Thanjavur": ["Thanjavur", "Pattukkottai", "Orathanadu", "Kumbakonam"], "Theni": ["Theni", "Periyakulam", "Uthamapalayam", "Andipatti"], "Thiruvallur": ["Thiruvallur", "Tiruttani", "Poonamallee", "Uthukkottai"], "Thiruvarur": ["Thiruvarur", "Needamangalam", "Nannilam", "Valangaiman"], "Thoothukudi": ["Thoothukudi", "Tiruchendur", "Srivaikuntam", "Ottapidaram"], "Tiruchirappalli": ["Tiruchirappalli", "Lalgudi", "Srirangam", "Manapparai"], "Tirunelveli": ["Tirunelveli", "Ambasamudram", "Sankarankovil", "Palayamkottai"], "Tirupattur": ["Tirupattur", "Vaniyambadi", "Natrampalli", "Jolarpettai"], "Tiruppur": ["Tiruppur", "Avinashi", "Palladam", "Kangeyam"], "Tiruvannamalai": ["Tiruvannamalai", "Cheyyar", "Arani", "Vandavasi"], "Vellore": ["Vellore", "Gudiyatham", "Ambur", "Peranambattu"], "Viluppuram": ["Viluppuram", "Gingee", "Tindivanam", "Marakkanam"], "Virudhunagar": ["Virudhunagar", "Srivilliputhur", "Rajapalayam", "Sivakasi"]},
        "Telangana": {"Adilabad": ["Adilabad", "Nirmal", "Mancherial", "Bellampalli", "Asifabad"], "Bhadradri Kothagudem": ["Kothagudem", "Bhadrachalam", "Palwancha", "Yellandu", "Chintoor"], "Hyderabad": ["Hyderabad", "Charminar", "Secunderabad", "Ameerpet", "Banjara Hills"], "Jagtial": ["Jagtial", "Korutla", "Metpally", "Dharmapuri", "Mallial"], "Jangaon": ["Jangaon", "Ghanpur", "Cherial", "Choppadandi"], "Jayashankar Bhupalpally": ["Bhupalpally", "Mulugu", "Chennur", "Parkal"], "Jogulamba Gadwal": ["Gadwal", "Alampur", "Kalwakurthy", "Kothakota"], "Kamareddy": ["Kamareddy", "Banswada", "Bodhan", "Yellareddy"], "Karimnagar": ["Karimnagar", "Peddapalli", "Huzurabad", "Jammikunta"], "Khammam": ["Khammam", "Kothagudem", "Sathupalli", "Wyra"], "Komaram Bheem Asifabad": ["Asifabad", "Komaram Bheem", "Kagaznagar", "Sirpur"], "Mahabubabad": ["Mahabubabad", "Dornakal", "Thorrur", "Narsampet"], "Mahbubnagar": ["Mahbubnagar", "Jadcherla", "Devarkadra", "Koilkonda", "Nagarkurnool"], "Mancherial": ["Mancherial", "Bellampalli", "Chennur", "Mandamarri"], "Medak": ["Medak", "Sangareddy", "Narsapur", "Zaheerabad"], "Medchal–Malkajgiri": ["Medchal", "Malkajgiri", "Alwal", "Quthbullapur"], "Mulugu": ["Mulugu", "Wankidi", "Tadvai"], "Nagarkurnool": ["Nagarkurnool", "Kalwakurthy", "Kollapur", "Achampet"], "Nalgonda": ["Nalgonda", "Miryalaguda", "Bhongir", "Devarakonda", "Suryapet"], "Nirmal": ["Nirmal", "Armoor", "Bhainsa", "Utnoor"], "Nizamabad": ["Nizamabad", "Bodhan", "Armoor", "Metpally"], "Peddapalli": ["Peddapalli", "Manthani", "Ramagundam", "Chennur"], "Rajanna Sircilla": ["Sircilla", "Vemulawada", "Boinpalli"], "Rangareddy": ["Shamshabad", "Rajendranagar", "Moinabad", "Ibrahimpatnam"], "Sangareddy": ["Sangareddy", "Zaheerabad", "Andole", "Jinnaram"], "Siddipet": ["Siddipet", "Husnabad", "Thoguta", "Gajwel"], "Suryapet": ["Suryapet", "Chivvemla", "Neredcherla", "Mothey"], "Vikarabad": ["Vikarabad", "Tandur", "Pudur", "Basheerabad"], "Wanaparthy": ["Wanaparthy", "Peddamandadi", "Parigi", "Madanapur"], "Warangal": ["Warangal", "Hanamkonda", "Mulugu", "Parkal"], "Yadadri Bhuvanagiri": ["Bhuvanagiri", "Choutuppal", "Yadagirigutta", "Alair"]},
        "Tripura": {"Dhalai": ["Ambassa", "Gandacherra", "Kamalpur", "Chawmanu"], "Gomati": ["Udaipur", "Amarpur", "Kakraban", "Karbook"], "Khowai": ["Khowai", "Teliamura", "Kalyanpur"], "North Tripura": ["Dharmanagar", "Kumarghat", "Kailasahar"], "Sepahijala": ["Sonamura", "Bishalgarh", "Nalchar", "Mohanpur"], "South Tripura": ["Belonia", "Sabroom", "Santirbazar", "Manu"], "Unakoti": ["Kailashahar", "Kumarghat", "Unakoti"], "West Tripura": ["Agartala", "Jirania", "Dukli", "Sadar"]},
        "Uttar Pradesh": {"Agra": ["Agra", "Fatehabad", "Kheragarh", "Bah", "Etmadpur"], "Aligarh": ["Aligarh", "Khair", "Atrauli", "Iglas"], "Allahabad (Prayagraj)": ["Prayagraj", "Phulpur", "Koraon", "Meja", "Soraon"], "Ambedkar Nagar": ["Akbarpur", "Tanda", "Jalalpur", "Alapur"], "Amethi": ["Amethi", "Gauriganj", "Musafirkhana", "Jagdishpur"], "Amroha": ["Amroha", "Gajraula", "Hasanpur", "Dhanaura"], "Auraiya": ["Auraiya", "Bidhuna", "Ajitmal", "Kishni"], "Azamgarh": ["Azamgarh", "Sagri", "Mubarakpur", "Mehnagar"], "Baghpat": ["Baghpat", "Baraut", "Khekra", "Pilana"], "Bahraich": ["Bahraich", "Nanpara", "Kaiserganj", "Mahsi"], "Ballia": ["Ballia", "Bansdih", "Rasra", "Belthara"], "Balrampur": ["Balrampur", "Tulsipur", "Utraula", "Gainsari"], "Banda": ["Banda", "Naraini", "Atarra", "Pailani"], "Barabanki": ["Barabanki", "Fatehpur", "Haidergarh", "Ram Nagar"], "Bareilly": ["Bareilly", "Faridpur", "Baheri", "Aonla"], "Basti": ["Basti", "Tanda", "Rudhauli", "Kaptanganj"], "Bhadohi": ["Bhadohi", "Gyanpur", "Aurai", "Chauri"], "Bijnor": ["Bijnor", "Nagina", "Najibabad", "Dhampur"], "Budaun": ["Budaun", "Bilsi", "Sahaswan", "Bisauli"], "Bulandshahr": ["Bulandshahr", "Khurja", "Anupshahr", "Siyana"], "Chandauli": ["Chandauli", "Sakaldiha", "Mughalsarai", "Dhanapur"], "Chitrakoot": ["Chitrakoot", "Karwi", "Mau", "Rajapur"], "Deoria": ["Deoria", "Bhatpar Rani", "Rudrapur", "Salempur"], "Etah": ["Etah", "Kasganj", "Aliganj", "Jalesar"], "Etawah": ["Etawah", "Bharthana", "Saifai", "Jaswantnagar"], "Faizabad (Ayodhya)": ["Ayodhya", "Rudauli", "Bikapur", "Sohawal"], "Farrukhabad": ["Farrukhabad", "Kaimganj", "Amritpur", "Fatehgarh"], "Fatehpur": ["Fatehpur", "Bindki", "Khaga", "Jasra"], "Firozabad": ["Firozabad", "Tundla", "Shikohabad", "Sirsaganj"], "Gautam Buddh Nagar": ["Noida", "Greater Noida", "Dadri", "Jewar"], "Ghaziabad": ["Ghaziabad", "Loni", "Muradnagar", "Khekra"], "Ghazipur": ["Ghazipur", "Zamania", "Mohammadabad", "Jakhania"], "Gonda": ["Gonda", "Mankapur", "Colonelganj", "Tarabganj"], "Gorakhpur": ["Gorakhpur", "Sahajanwa", "Campierganj", "Kaurihar"], "Hamirpur": ["Hamirpur", "Rath", "Sarila", "Maudaha"], "Hapur": ["Hapur", "Garhmukteshwar", "Dhaulana"], "Hardoi": ["Hardoi", "Shahabad", "Bilgram", "Sandila"], "Hathras": ["Hathras", "Sasni", "Sadabad", "Sikandra"], "Jalaun": ["Orai", "Kalpi", "Konch", "Mauranipur"], "Jaunpur": ["Jaunpur", "Mariyahu", "Badlapur", "Kerakat"], "Jhansi": ["Jhansi", "Mauranipur", "Garautha", "Babina"], "Kannauj": ["Kannauj", "Tirwa", "Bidhuna", "Chhibramau"], "Kanpur Dehat": ["Akbarpur", "Derapur", "Bhognipur", "Sarwan"], "Kanpur Nagar": ["Kanpur", "Kalyanpur", "Bilhaur", "Ghatampur"], "Kasganj": ["Kasganj", "Patiali", "Patiyali", "Sahawar"], "Kaushambi": ["Manjhanpur", "Koraon", "Chail", "Saini"], "Kheri (Lakhimpur Kheri)": ["Lakhimpur", "Dhaurahara", "Mailani", "Palia"], "Kushinagar": ["Kushinagar", "Padrauna", "Tamkuhi", "Hata"], "Lalitpur": ["Lalitpur", "Talbehat", "Madawra", "Kishni"], "Lucknow": ["Lucknow", "Malihabad", "Mohanlalganj", "Bakshi Ka Talab"], "Maharajganj": ["Maharajganj", "Nichlaul", "Paniara", "Siswa"], "Mahoba": ["Mahoba", "Charkhari", "Kabrai", "Kulpahar"], "Mainpuri": ["Mainpuri", "Karhal", "Kishni", "Bhongaon"], "Mathura": ["Mathura", "Vrindavan", "Chhata", "Baldev"], "Mau": ["Mau", "Ghosi", "Rudauli", "Mubarakpur"], "Meerut": ["Meerut", "Sardhana", "Daurala", "Mawana"], "Mirzapur": ["Mirzapur", "Chunar", "Vindhyachal", "Majhgawan"], "Moradabad": ["Moradabad", "Rampur", "Thakurdwara", "Chandausi"], "Muzaffarnagar": ["Muzaffarnagar", "Jansath", "Khatauli", "Charthawal"], "Pilibhit": ["Pilibhit", "Bisalpur", "Barkhera", "Bilsanda"], "Pratapgarh": ["Pratapgarh", "Patti", "Kunda", "Raniganj"], "Raebareli": ["Raebareli", "Salon", "Lalganj", "Dalmau"], "Rampur": ["Rampur", "Bilaspur", "Milak", "Suar"], "Saharanpur": ["Saharanpur", "Deoband", "Nakur", "Behat"], "Sambhal": ["Sambhal", "Chandausi", "Danpur", "Baghpat"], "Shahjahanpur": ["Shahjahanpur", "Powayan", "Tilhar", "Jalalabad"], "Shamli": ["Shamli", "Thana Bhawan", "Kandhla", "Oon"], "Shravasti": ["Bhinga", "Balrampur", "Domariyaganj"], "Siddharthnagar": ["Naugarh", "Bansi", "Itwa", "Shohratgarh"], "Sitapur": ["Sitapur", "Mishrikh", "Sidhauli", "Biswan"], "Sonbhadra": ["Robertsganj", "Dudhi", "Churk", "Renukoot"], "Sultanpur": ["Sultanpur", "Kadipur", "Lambhua", "Baldirai"], "Unnao": ["Unnao", "Safipur", "Purwa", "Bangarmau"], "Varanasi": ["Varanasi", "Chiraigaon", "Pindra", "Sevapuri"]},
        "Uttarakhand": {"Almora": ["Almora", "Ranikhet", "Dwarahat", "Bhikiyasain"], "Bageshwar": ["Bageshwar", "Kapkot", "Kanda", "Garur"], "Chamoli": ["Chamoli", "Joshimath", "Gopeshwar", "Tharali"], "Champawat": ["Champawat", "Lohaghat", "Pati", "Barakot"], "Dehradun": ["Dehradun", "Rishikesh", "Vikasnagar"], "Haridwar": ["Haridwar", "Roorkee", "Laksar", "Jwalapur"], "Nainital": ["Nainital", "Haldwani", "Bhimtal", "Ramnagar"], "Pauri Garhwal": ["Pauri", "Kotdwara", "Lansdowne", "Rikhnikhal"], "Pithoragarh": ["Pithoragrh", "Dharchula", "Didihat", "Munsiyari"], "Rudraprayag": ["Rudraprayag", "Ukhimath", "Augustmuni", "Gauchar"], "Tehri Garhwal": ["Tehri", "New Tehri", "Chamba", "Narendranagar"], "Udham Singh Nagar": ["Haldwani", "Rudrapur", "Kichha", "Sitarganj"], "Uttarkashi": ["Uttarkashi", "Mori", "Dunda", "Barkot"]},
        "West Bengal": {"Alipurduar": ["Alipurduar", "Falakata", "Madarihat", "Kumargram"], "Bankura": ["Bankura", "Bishnupur", "Sonamukhi", "Khatra"], "Birbhum": ["Suri", "Rampurhat", "Bolpur", "Sainthia"], "Cooch Behar": ["Cooch Behar", "Dinhata", "Tufanganj", "Mathabhanga"], "Dakshin Dinajpur": ["Balurghat", "Gangarampur", "Hili", "Buniadpur"], "Darjeeling": ["Darjeeling", "Kurseong", "Siliguri", "Mirik", "Kalimpong"], "Hooghly": ["Chinsurah", "Chandannagar", "Serampore", "Arambagh", "Tarakeswar"], "Howrah": ["Howrah", "Bally", "Uluberia", "Domjur", "Sankrail"], "Jalpaiguri": ["Jalpaiguri", "Malbazar", "Dhupguri", "Kumargram"], "Jhargram": ["Jhargram", "Gopiballavpur", "Nayagram", "Binpur"], "Kalimpong": ["Kalimpong", "Pedong", "Algarah", "Relling"], "Kolkata": ["Kolkata", "Bidhannagar", "Behala", "Tollygunge"], "Malda": ["Malda", "English Bazar", "Chanchal", "Harishchandrapur"], "Murshidabad": ["Murshidabad", "Berhampore", "Jiaganj", "Nabagram", "Domkal"], "Nadia": ["Krishnanagar", "Ranaghat", "Kalyani", "Tehatta", "Nakashipara"], "North 24 Parganas": ["Barasat", "Basirhat", "Bangaon", "Habra", "Barrackpore"], "Paschim Bardhaman": ["Asansol", "Durgapur", "Raniganj", "Andal"], "Paschim Medinipur": ["Kharagpur", "Midnapore", "Ghatal", "Jhargram", "Chandrakona"], "Purba Bardhaman": ["Burdwan", "Katwa", "Kalna", "Purbasthali"], "Purba Medinipur": ["Tamluk", "Contai", "Haldia", "Egra", "Nandigram"], "Purulia": ["Purulia", "Raghunathpur", "Para", "Hura"], "South 24 Parganas": ["Alipore", "Baruipur", "Diamond Harbour", "Canning", "Kakdwip"], "Uttar Dinajpur": ["Raiganj", "Islampur", "Chopra", "Goalpokhar"]},
        "Andaman and Nicobar Islands": {"Nicobar": ["Car Nicobar"], "North and Middle Andaman": ["Mayabunder", "Diglipur"], "South Andaman": ["Port Blair"]},
        "Chandigarh": {"Chandigarh": ["Chandigarh"]},
        "Dadra and Nagar Haveli and Daman and Diu": {"Dadra and Nagar Haveli": ["Silvassa", "Dadra"], "Daman": ["Daman"], "Diu": ["Diu"]},
        "Delhi": {"Central Delhi": ["Central Delhi"], "East Delhi": ["East Delhi"], "New Delhi": ["New Delhi"], "North Delhi": ["North Delhi"], "North East Delhi": ["North East Delhi"], "North West Delhi": ["North West Delhi"], "Shahdara": ["Shahdara"], "South Delhi": ["South Delhi"], "South East Delhi": ["South East Delhi"], "South West Delhi": ["South West Delhi"], "West Delhi": ["West Delhi"]},
        "Lakshadweep": {"Lakshadweep": ["Kavaratti", "Minicoy", "Agatti", "Andrott"]},
        "Puducherry": {"Puducherry": ["Puducherry"], "Karaikal": ["Karaikal"], "Mahe": ["Mahe"], "Yanam": ["Yanam"]},
        "Ladakh": {"Kargil": ["Kargil"], "Leh": ["Leh"]}
    };

    const translations = {
        en: {
            modal_title: "Smart Farming Advisory", modal_subtitle: "Intelligent Farming Assistant...", tab_login: "Login", tab_register: "Register",
            login_password: "Password", login_otp: "OTP", login_mobile_placeholder: "Mobile Number", login_password_placeholder: "Password",
            login_otp_placeholder: "Enter OTP", login_send_otp: "Send OTP", login_button: "Login", login_footer: "Only registered users can login",
            login_error_generic: "Not registered / User not found", login_error_invalid: "Invalid mobile number or password", login_error_otp: "Invalid OTP", error_enter_mobile: "Please enter your mobile number",
            register_fullname_placeholder: "Full Name *", register_mobile_placeholder: "Mobile Number *",
            register_land_placeholder: "Land Area (acres) *", register_language_label: "Language Preference *", register_crops_label: "Primary Crops (Select up to 8)",
            register_crop_search_placeholder: "Search for a crop...", register_crops_count: "{count}/8 selected", register_password_placeholder: "Password *",
            register_password_hint: "Minimum 6 characters", register_confirm_password_placeholder: "Confirm Password *",
            register_send_otp: "Send OTP (for verification)", register_otp_placeholder: "Enter OTP", register_complete_button: "Complete Registration",
            register_footer: "After registration, you can login...", resend_otp_button: "Resend OTP", resend_otp_timer: "Resend in {seconds}s", otp_sent_to: "OTP sent to {phoneNumber}",
            // Registration dropdown labels/buttons
            register_state_label: "State *",
            register_select_state: "Select State",
            register_district_label: "District *",
            register_select_district: "Select District",
            register_city_label: "City *",
            register_select_city: "Select City",
            register_land_label: "Land Area (acres) *",
            error_required_field: "Please fill in this field.", error_password_mismatch: "Passwords do not match.", error_select_option: "Please select an option.", error_fill_required: "Please fill all required fields correctly.", error_user_exists: "Mobile number already registered.",
            nav_home: "Home", nav_about: "About", nav_features: "Features", nav_support: "Support", nav_get_started: "Get Started", lang_button: "हिन्दी",
            smartfarm_title: "SmartFarm",
            title_home: "SmartFarm - AI Farming Advisory",
            footer_about: "Empowering rural India through AI and technology.",
            footer_links_title: "Quick Links",
            footer_contact_title: "Contact",
            footer_follow_title: "Follow Us",
            footer_copy: "© 2025 SmartFarm. All rights reserved. | Made for Rural Empowerment",

            // About page
            about_title_needed: "Why Smart Farming is Needed",
            about_info_guesswork: "Farmers rely on guesswork and local shopkeepers for advice",
            about_info_science: "Lack of scientific advice based on soil, weather, and crop history",
            about_info_overuse: "Overuse of fertilizers and pesticides",
            about_info_low_yield: "Low yield and high cost of inputs",
            about_info_barriers: "Digital literacy and language barriers",
            about_title_solution: "How This Solution Helps Farmers",
            about_solution_productivity: "Increase Productivity",
            about_solution_cost: "Reduce Cost",
            about_solution_income: "Improve Income",
            about_solution_sustainable: "Sustainable Farming",
            about_solution_security: "Food Security",
            about_back_home: "Back: Home",
            about_next_features: "Next: Features",

            // Features page
            features_title: "AI-Based Features",
            feature_multilingual_title: "Multilingual AI Chatbot",
            feature_multilingual_desc: "Get instant answers in your local language",
            feature_soil_title: "Soil & Fertilizer Advice",
            feature_soil_desc: "Scientific recommendations for your soil type",
            feature_weather_title: "Weather Alerts",
            feature_weather_desc: "Real time weather updates and forecasts",
            feature_pest_title: "Pest Detection",
            feature_pest_desc: "Upload images to identify crop diseases",
            feature_market_title: "Market Price Tracking",
            feature_market_desc: "Latest crop prices from nearby markets",
            feature_voice_title: "Voice Support",
            feature_voice_desc: "Speak your queries for easier interaction",
            feature_feedback_title: "Feedback & Learning",
            feature_feedback_desc: "System learns from farmer feedback",
            feature_reco_title: "Smart Recommendations",
            feature_reco_desc: "Personalized advice based on your farm data",
            feature_try_now: "Try Now",
            features_back_about: "Back: About",
            features_next_contact: "Next: Contact",

            // Contact page
            contact_title_main: "Get in Touch",
            contact_send_message_title: "Send Us a Message",
            contact_label_name: "Name",
            contact_label_email: "Email",
            contact_label_message: "Message",
            contact_button_submit: "Submit",
            contact_info_title: "Contact Information",
            contact_hours_title: "Office Hours",
            contact_email_label: "Email:",
            contact_phone_label: "Phone:",
            contact_address_label: "Address:",
            office_hours_mf: "Monday - Friday:",
            office_hours_sat: "Saturday:",
            office_hours_sun: "Sunday:",
            office_hours_closed: "Closed",
            partners_title: "Our Partners",
            partner_min_agri: "Ministry of Agriculture",
            partner_nabard: "NABARD",
            partner_agri_univ: "Agricultural Universities",
            partner_ngo: "NGO Partners",
            contact_back_home: "Back to Home",
            // Contact form placeholders and address
            contact_form_name_placeholder: "your name...",
            contact_form_email_placeholder: "your.mail@example.com",
            contact_form_message_placeholder: "write your message here...",
            contact_address_location: "New Delhi, India",
            footer_address_location: "New Delhi, India",

            // Index hero, stats, CTA
            hero_title: "Smart Farming Advisory System",
            hero_subtitle: "Empowering small and marginal farmers with AI-based real-time advisory",
            hero_login: "Login / Register",
            hero_learn_more: "Learn More",
            stat1_num: "86%",
            stat1_text: "Small & Marginal Farmers",
            stat2_num: "20-30%",
            stat2_text: "Yield Improvement",
            stat3_num: "7+",
            stat3_text: "AI Features",
            cta_title: "Ready to Transform Your Farm?",
            cta_subtitle: "Join thousands of farmers who are increasing their yield and income with smart technology",
            cta_join: "Join Now",
        },
        hi: {
            modal_title: "स्मार्ट फार्मिंग एडवाइजरी", modal_subtitle: "छोटे और सीमांत किसानों के लिए...", tab_login: "लॉगिन", tab_register: "रजिस्टर",
            login_password: "पासवर्ड", login_otp: "ओटीपी", login_mobile_placeholder: "मोबाइल नंबर", login_password_placeholder: "पासवर्ड",
            login_otp_placeholder: "ओटीपी दर्ज करें", login_send_otp: "ओटीपी भेजें", login_button: "लॉगिन", login_footer: "केवल पंजीकृत उपयोगकर्ता ही लॉगिन कर सकते हैं",
            login_error_generic: "पंजीकृत नहीं हैं / उपयोगकर्ता नहीं मिला", login_error_invalid: "अमान्य मोबाइल नंबर या पासवर्ड", login_error_otp: "अमान्य ओटीपी", error_enter_mobile: "कृपया अपना मोबाइल नंबर दर्ज करें",
            register_fullname_placeholder: "पूरा नाम *", register_mobile_placeholder: "मोबाइल नंबर *",
            register_land_placeholder: "भूमि क्षेत्र (एकड़) *", register_language_label: "भाषा प्राथमिकता *", register_crops_label: "प्राथमिक फसलें (8 तक चुनें)",
            register_crop_search_placeholder: "फसल खोजें...", register_crops_count: "{count}/8 चयनित", register_password_placeholder: "पासवर्ड *",
            register_password_hint: "न्यूनतम 6 अक्षर", register_confirm_password_placeholder: "पासवर्ड की पुष्टि करें *",
            register_send_otp: "ओटीपी भेजें (सत्यापन के लिए)", register_otp_placeholder: "ओटीपी दर्ज करें", register_complete_button: "पंजीकरण पूरा करें",
            register_footer: "पंजीकरण के बाद, आप अपने मोबाइल और पासवर्ड से लॉगिन कर सकते हैं",
            // Registration dropdown labels/buttons
            register_state_label: "राज्य *",
            register_select_state: "राज्य चुनें",
            register_district_label: "जिला *",
            register_select_district: "जिला चुनें",
            register_city_label: "शहर *",
            register_select_city: "शहर चुनें",
            register_land_label: "भूमि क्षेत्र (एकड़) *",
            resend_otp_button: "पुनः ओटीपी भेजें", resend_otp_timer: "{seconds}s में पुनः भेजें", otp_sent_to: "{phoneNumber} पर ओटीपी भेजा गया",
            error_required_field: "कृपया इस फ़ील्ड को भरें।", error_password_mismatch: "पासवर्ड मेल नहीं खा रहे हैं।", error_select_option: "कृपया एक विकल्प चुनें।", error_fill_required: "कृपया सभी आवश्यक फ़ील्ड सही रूप से भरें।", error_user_exists: "मोबाइल नंबर पहले से पंजीकृत है।",
            nav_home: "होम", nav_about: "परिचय", nav_features: "विशेषताएँ", nav_support: "सहायता", nav_get_started: "शुरू करें", lang_button: "English",
            smartfarm_title: "स्मार्टफार्म",
            title_home: "स्मार्टफार्म - एआई खेती सलाह",
            footer_about: "एआई और प्रौद्योगिकी के माध्यम से ग्रामीण भारत को सशक्त बनाना।",
            footer_links_title: "त्वरित लिंक्स",
            footer_contact_title: "संपर्क",
            footer_follow_title: "हमें फॉलो करें",
            footer_copy: "© 2025 स्मार्टफार्म. सर्वाधिकार सुरक्षित. | ग्रामीण सशक्तिकरण के लिए बनाया गया",

            // About page
            about_title_needed: "स्मार्ट फार्मिंग क्यों जरूरी है?",
            about_info_guesswork: "किसान सलाह के लिए अनुमान और स्थानीय दुकानदारों पर निर्भर हैं",
            about_info_science: "मिट्टी, मौसम और फसल इतिहास पर आधारित वैज्ञानिक सलाह की कमी",
            about_info_overuse: "उर्वरकों और कीटनाशकों का अत्यधिक उपयोग",
            about_info_low_yield: "कम उपज और इनपुट की उच्च लागत",
            about_info_barriers: "डिजिटल साक्षरता और भाषा की बाधाएं",
            about_title_solution: "यह समाधान किसानों की कैसे मदद करता है",
            about_solution_productivity: "उत्पादकता बढ़ाएँ",
            about_solution_cost: "लागत घटाएं",
            about_solution_income: "आय बढ़ाएं",
            about_solution_sustainable: "सतत खेती",
            about_solution_security: "खाद्य सुरक्षा",
            about_back_home: "वापस: होम",
            about_next_features: "अगला: विशेषताएँ",

            // Features page
            features_title: "एआई-आधारित विशेषताएँ",
            feature_multilingual_title: "बहुभाषी एआई चैटबॉट",
            feature_multilingual_desc: "अपनी स्थानीय भाषा में तुरंत उत्तर प्राप्त करें",
            feature_soil_title: "मिट्टी और उर्वरक सलाह",
            feature_soil_desc: "आपकी मिट्टी के प्रकार के लिए वैज्ञानिक सुझाव",
            feature_weather_title: "मौसम अलर्ट",
            feature_weather_desc: "वास्तविक समय के मौसम अपडेट और पूर्वानुमान",
            feature_pest_title: "कीट पहचान",
            feature_pest_desc: "फसल रोगों की पहचान के लिए फोटो अपलोड करें",
            feature_market_title: "बाजार मूल्य ट्रैकिंग",
            feature_market_desc: "नजदीकी बाजारों से नवीनतम कीमतें",
            feature_voice_title: "आवाज समर्थन",
            feature_voice_desc: "आसान बातचीत के लिए अपने प्रश्न बोलें",
            feature_feedback_title: "प्रतिक्रिया और सीखना",
            feature_feedback_desc: "सिस्टम किसान की प्रतिक्रिया से सीखता है",
            feature_reco_title: "स्मार्ट सुझाव",
            feature_reco_desc: "आपके खेत के डेटा पर आधारित सलाह",
            feature_try_now: "अभी आज़माएँ",
            features_back_about: "वापस: परिचय",
            features_next_contact: "अगला: संपर्क",

            // Contact page
            contact_title_main: "संपर्क करें",
            contact_send_message_title: "हमें संदेश भेजें",
            contact_label_name: "नाम",
            contact_label_email: "ईमेल",
            contact_label_message: "संदेश",
            contact_button_submit: "सबमिट करें",
            contact_info_title: "संपर्क जानकारी",
            contact_hours_title: "कार्यालय का समय",
            contact_email_label: "ईमेल:",
            contact_phone_label: "फोन:",
            contact_address_label: "पता:",
            office_hours_mf: "सोमवार - शुक्रवार:",
            office_hours_sat: "शनिवार:",
            office_hours_sun: "रविवार:",
            office_hours_closed: "बंद",
            partners_title: "हमारे साझेदार",
            partner_min_agri: "कृषि मंत्रालय",
            partner_nabard: "नाबार्ड",
            partner_agri_univ: "कृषि विश्वविद्यालय",
            partner_ngo: "एनजीओ भागीदार",
            contact_back_home: "होम पर वापस जाएं",
            // Contact form placeholders and address
            contact_form_name_placeholder: "आपका नाम...",
            contact_form_email_placeholder: "आपका.ईमेल@उदाहरण.कॉम",
            contact_form_message_placeholder: "अपना संदेश यहां लिखें...",
            contact_address_location: "नई दिल्ली, भारत",
            footer_address_location: "नई दिल्ली, भारत",

            // Index hero, stats, CTA
            hero_title: "स्मार्ट फार्मिंग सलाहकार प्रणाली",
            hero_subtitle: "एआई-आधारित वास्तविक समय सलाह के साथ छोटे और सीमांत किसानों को सशक्त बनाना",
            hero_login: "लॉगिन / रजिस्टर",
            hero_learn_more: "और जानें",
            stat1_num: "86%",
            stat1_text: "छोटे और सीमांत किसान",
            stat2_num: "20-30%",
            stat2_text: "उपज में सुधार",
            stat3_num: "7+",
            stat3_text: "एआई विशेषताएँ",
            cta_title: "क्या आप अपने खेत को बदलने के लिए तैयार हैं?",
            cta_subtitle: "हजारों किसान स्मार्ट तकनीक से अपनी उपज और आय बढ़ा रहे हैं",
            cta_join: "अभी जुड़ें",
        }
    };

       // --- 2. APPLICATION STATE ---
    let registeredUsers = [];
    const saveRegisteredUsers = () => {
        try { localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers)); } catch (e) { console.warn('Could not save registered users:', e); }
    };
    const loadRegisteredUsers = () => {
        try {
            const raw = localStorage.getItem('registeredUsers');
            if (raw) registeredUsers = JSON.parse(raw);
        } catch (e) { console.warn('Could not load registered users:', e); }
    };
    let simulatedOTP = null;
    let currentLang = 'en';
    const otpStore = new Map();

    // --- 3. HELPER FUNCTIONS ---
    function generateOTP() { return Math.floor(100000 + Math.random() * 900000).toString(); }
    
    function showToast(message, type = 'error') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        if (type === 'success') { toast.classList.add('success'); toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`; } 
        else { toast.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>${message}</span>`; }
        container.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => { if (container.contains(toast)) container.removeChild(toast); }, 500);
        }, 3000);
    }

    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            const text = translations[lang]?.[key];
            if (text) {
                if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                    el.placeholder = text;
                } else {
                    el.textContent = text;
                }
            }
        });
        // Refresh cascading dropdowns with localized labels
        try {
            const stateBtn = stateDropdown?.querySelector('.dropdown-button');
            const districtBtn = districtDropdown?.querySelector('.dropdown-button');
            const cityBtn = cityDropdown?.querySelector('.dropdown-button');

            const selectStateText = translations[currentLang]?.register_select_state || 'Select State';
            const selectDistrictText = translations[currentLang]?.register_select_district || 'Select District';
            const selectCityText = translations[currentLang]?.register_select_city || 'Select City';

            const selectedState = stateBtn?.dataset.value || '';
            const selectedDistrict = districtBtn?.dataset.value || '';
            const selectedCity = cityBtn?.dataset.value || '';

            if (stateDropdown) {
                setupCustomDropdown('state-dropdown', getStateOptions(currentLang), onStateSelect);
                if (stateBtn) {
                    if (selectedState) {
                        const opt = getStateOptions(currentLang).find(o => o.value === selectedState);
                        stateBtn.textContent = opt ? opt.label : selectStateText;
                        stateBtn.dataset.value = selectedState;
                    } else {
                        stateBtn.textContent = selectStateText;
                        stateBtn.dataset.value = '';
                    }
                }
            }

            if (districtDropdown) {
                if (selectedState) {
                    setupCustomDropdown('district-dropdown', getDistrictOptions(selectedState, currentLang), onDistrictSelect);
                    if (districtBtn) {
                        if (selectedDistrict) {
                            const opt = getDistrictOptions(selectedState, currentLang).find(o => o.value === selectedDistrict);
                            districtBtn.textContent = opt ? opt.label : selectDistrictText;
                            districtBtn.dataset.value = selectedDistrict;
                        } else {
                            districtBtn.textContent = selectDistrictText;
                            districtBtn.dataset.value = '';
                        }
                    }
                    districtDropdown.classList.remove('disabled');
                } else {
                    if (districtBtn) {
                        districtBtn.textContent = selectDistrictText;
                        districtBtn.dataset.value = '';
                    }
                    districtDropdown.classList.add('disabled');
                }
            }

            if (cityDropdown) {
                if (selectedState && selectedDistrict) {
                    setupCustomDropdown('city-dropdown', getCityOptions(selectedState, selectedDistrict, currentLang), null);
                    if (cityBtn) {
                        if (selectedCity) {
                            const opt = getCityOptions(selectedState, selectedDistrict, currentLang).find(o => o.value === selectedCity);
                            cityBtn.textContent = opt ? opt.label : selectCityText;
                            cityBtn.dataset.value = selectedCity;
                        } else {
                            cityBtn.textContent = selectCityText;
                            cityBtn.dataset.value = '';
                        }
                    }
                    cityDropdown.classList.remove('disabled');
                } else {
                    if (cityBtn) {
                        cityBtn.textContent = selectCityText;
                        cityBtn.dataset.value = '';
                    }
                    cityDropdown.classList.add('disabled');
                }
            }
        } catch (e) {
            console.warn('Dropdown localization refresh failed:', e);
        }
        
        // --- Registration Resend OTP Logic (THE FIX) ---
        const resendBtn = registerFormElement?.querySelector('.resend-otp-btn');
        const regMobileInput = registerFormElement?.querySelector('input[name="mobile"]');

        if (resendBtn && regMobileInput) {
            resendBtn.addEventListener('click', () => {
                const mobileNumber = regMobileInput.value.trim();

                // 1. Check if mobile number is still there
                if (!mobileNumber) {
                    showToast(translations[currentLang].error_enter_mobile || 'Please enter mobile number', 'error');
                    return;
                }

                // 2. Generate a new OTP
                const otp = generateOTP();
                otpStore.set(mobileNumber, otp);
                console.log(`NEW OTP for ${mobileNumber}: ${otp}`);

                // 3. Show the debug OTP display
                const debugOtpDisplay = document.getElementById('debug-otp-display');
                if (debugOtpDisplay) {
                    debugOtpDisplay.textContent = `Test OTP: ${otp}`;
                    debugOtpDisplay.classList.add('show');
                    setTimeout(() => { debugOtpDisplay.classList.remove('show'); }, 5000);
                }

                // 4. Show a success toast
                showToast((translations[currentLang].otp_sent_to || 'OTP sent to {phoneNumber}').replace('{phoneNumber}', mobileNumber), 'success');

                // 5. Restart the timer
                startOTPTimer(resendBtn);
            });
        }
    }

    function setupCustomDropdown(dropdownId, optionsData, onSelectCallback) {
        const dropdown = document.getElementById(dropdownId);
        if (!dropdown) return;
        const button = dropdown.querySelector('.dropdown-button');
        const searchInput = dropdown.querySelector('.dropdown-search');
        const optionsList = dropdown.querySelector('.dropdown-options');

        const populateOptions = (filter = '') => {
            optionsList.innerHTML = '';
            const normalize = (opt) => typeof opt === 'string' ? { value: opt, label: opt } : opt;
            const filteredOptions = optionsData
                .map(normalize)
                .filter(opt => (opt.label || '').toLowerCase().includes(filter.toLowerCase()));
            filteredOptions.forEach(option => {
                const li = document.createElement('li');
                li.textContent = option.label;
                li.dataset.value = option.value;
                optionsList.appendChild(li);
            });
        };

        button.addEventListener('click', (e) => {
            e.stopPropagation();
            if (dropdown.classList.contains('disabled')) return;
            const isOpen = dropdown.classList.contains('open');
            document.querySelectorAll('.custom-dropdown.open').forEach(d => d.classList.remove('open'));
            if (!isOpen) {
                // Localize search placeholder
                if (searchInput) {
                    searchInput.placeholder = (currentLang === 'hi') ? 'खोजें...' : 'Search...';
                }
                populateOptions(searchInput.value = '');
                dropdown.classList.add('open');
                searchInput.focus();
            }
        });

        searchInput.addEventListener('input', () => populateOptions(searchInput.value));

        optionsList.addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                button.textContent = e.target.textContent;
                button.dataset.value = e.target.dataset.value;
                dropdown.classList.remove('open');
                if (onSelectCallback) onSelectCallback(e.target.dataset.value);
            }
        });
    }

    // --- 4. DOM ELEMENTS ---
    const languageSwitcher = document.querySelector('.lang-switcher');
    const modal = document.getElementById('loginRegisterModal');
    const openModalButtons = document.querySelectorAll('.js-open-modal');
    const closeButton = modal?.querySelector('.close-button');
    const loginForm = modal?.querySelector('.login-form');
    const registerForm = modal?.querySelector('.register-form');
    const tabButtons = modal?.querySelectorAll('.modal-tabs .tab-button');
    const tabContents = modal?.querySelectorAll('.modal-body .tab-content');
    const stateDropdown = document.getElementById('state-dropdown');
    const districtDropdown = document.getElementById('district-dropdown');
    const cityDropdown = document.getElementById('city-dropdown');
    // ... and any other element variables you need

    // --- 5. EVENT LISTENERS & LOGIC ---
    
    // Modal Open/Close Logic
    const closeModal = () => { if (modal) modal.style.display = 'none'; document.body.style.overflow = ''; };
    
    const initCascadingDropdowns = () => {
        const stateBtn = stateDropdown?.querySelector('.dropdown-button');
        const districtBtn = districtDropdown?.querySelector('.dropdown-button');
        const cityBtn = cityDropdown?.querySelector('.dropdown-button');
        const selectStateText = translations[currentLang]?.register_select_state || 'Select State';
        const selectDistrictText = translations[currentLang]?.register_select_district || 'Select District';
        const selectCityText = translations[currentLang]?.register_select_city || 'Select City';

        // Always enable state dropdown
        if (stateDropdown) {
            stateDropdown.classList.remove('disabled');
            setupCustomDropdown('state-dropdown', getStateOptions(currentLang), onStateSelect);
            if (stateBtn) {
                if (!stateBtn.dataset.value) {
                    // If button already shows a name, try to infer the value by matching label
                    const shown = stateBtn.textContent?.trim();
                    const opts = getStateOptions(currentLang);
                    const found = opts.find(o => o.label === shown || o.value === shown);
                    if (found) {
                        stateBtn.dataset.value = found.value;
                    } else {
                        stateBtn.textContent = selectStateText;
                        stateBtn.dataset.value = '';
                    }
                }
            }
        }

        // District depends on state
        const selectedState = stateBtn?.dataset.value || '';
        if (districtDropdown) {
            if (selectedState) {
                districtDropdown.classList.remove('disabled');
                setupCustomDropdown('district-dropdown', getDistrictOptions(selectedState, currentLang), onDistrictSelect);
            } else {
                districtDropdown.classList.add('disabled');
            }
            if (districtBtn) {
                if (!districtBtn.dataset.value) {
                    const shown = districtBtn.textContent?.trim();
                    if (selectedState && shown && shown !== selectDistrictText) {
                        const opts = getDistrictOptions(selectedState, currentLang);
                        const found = opts.find(o => o.label === shown || o.value === shown);
                        if (found) {
                            districtBtn.dataset.value = found.value;
                        } else {
                            districtBtn.textContent = selectDistrictText;
                            districtBtn.dataset.value = '';
                        }
                    } else {
                        districtBtn.textContent = selectDistrictText;
                        districtBtn.dataset.value = '';
                    }
                }
            }
        }

        // City depends on district
        const selectedDistrict = districtBtn?.dataset.value || '';
        if (cityDropdown) {
            if (selectedState && selectedDistrict) {
                cityDropdown.classList.remove('disabled');
                setupCustomDropdown('city-dropdown', getCityOptions(selectedState, selectedDistrict, currentLang), null);
            } else {
                cityDropdown.classList.add('disabled');
            }
            if (cityBtn) {
                if (!cityBtn.dataset.value) {
                    const shown = cityBtn.textContent?.trim();
                    if (selectedState && selectedDistrict && shown && shown !== selectCityText) {
                        const opts = getCityOptions(selectedState, selectedDistrict, currentLang);
                        const found = opts.find(o => o.label === shown || o.value === shown);
                        if (found) {
                            cityBtn.dataset.value = found.value;
                        } else {
                            cityBtn.textContent = selectCityText;
                            cityBtn.dataset.value = '';
                        }
                    } else {
                        cityBtn.textContent = selectCityText;
                        cityBtn.dataset.value = '';
                    }
                }
            }
        }
    };

    if (openModalButtons.length > 0) {
        openModalButtons.forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                if (modal) {
                    modal.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                    // Re-init dropdowns each time modal opens to ensure working in current language
                    initCascadingDropdowns();
                }
            });
        });
    }

    if (closeButton) closeButton.addEventListener('click', closeModal);
    window.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    
    // Language Switcher Logic
    if (languageSwitcher) languageSwitcher.addEventListener('click', () => { setLanguage(currentLang === 'en' ? 'hi' : 'en'); initCascadingDropdowns(); });

    // Tab Switching Logic
    if (tabButtons) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                button.classList.add('active');
                const target = button.getAttribute('data-tab');
                const content = document.getElementById(`${target}TabContent`);
                if (content) content.classList.add('active');
            });
        });
    }

    const loginOptionsContainer = modal?.querySelector('.login-options');
    const passwordField = modal?.querySelector('.password-field');
    const otpField = modal?.querySelector('.otp-field');
    const loginOptionLabels = modal?.querySelectorAll('.login-option');

    if (loginOptionsContainer && passwordField && otpField && loginOptionLabels) {
        loginOptionsContainer.addEventListener('click', (e) => {
            const clickedLabel = e.target.closest('.login-option');
            if (!clickedLabel) return;
            const selectedOption = clickedLabel.getAttribute('data-option');
            loginOptionLabels.forEach(label => {
                label.classList.toggle('active', label === clickedLabel);
                const radio = label.querySelector('input[type="radio"]');
                if (radio) radio.checked = (label === clickedLabel);
            });
            if (selectedOption === 'otp') {
                passwordField.style.display = 'none';
                otpField.style.display = 'block';
            } else {
                passwordField.style.display = 'block';
                otpField.style.display = 'none';
            }
        });
    }

    // --- Send OTP Logic (Login Form) ---
    const loginFormElement = modal?.querySelector('.login-form');
    const loginMobileInput = loginFormElement?.querySelector('input[type="text"][placeholder*="Mobile Number"]');
    const sendOtpButtonLogin = loginFormElement?.querySelector('.otp-field .small-btn');
    const loginMobileErrorSpan = loginMobileInput?.parentElement.querySelector('.inline-error');
    const loginMobileErrorText = loginMobileErrorSpan?.querySelector('.error-text');

    if (sendOtpButtonLogin && loginMobileInput && loginMobileErrorSpan && loginMobileErrorText) {
        sendOtpButtonLogin.addEventListener('click', () => {
            const mobileNumber = loginMobileInput.value.trim();

            // Clear previous inline error via helper
            setInlineError(loginMobileInput, null);

            // 1) Empty validation -> inline error
            if (!mobileNumber) {
                const errorMsg = translations[currentLang].error_enter_mobile || 'Please enter mobile number';
                setInlineError(loginMobileInput, errorMsg);
                return;
            }

            // 2) Registered user check -> toast (optional inline error if desired)
            const userExists = registeredUsers.find(user => user.mobile === mobileNumber);
            if (!userExists) {
                showToast(translations[currentLang].login_error_generic || 'Mobile number not registered', 'error');
                // Optionally: setInlineError(loginMobileInput, translations[currentLang].login_error_generic || 'Mobile number not registered');
                return;
            }

            // 3) Generate/store OTP and notify
            const otp = generateOTP();
            otpStore.set(mobileNumber, otp);
            console.log(`OTP for ${mobileNumber}: ${otp}`);

            // Show debug OTP (top-left), same as registration
            const debugOtpDisplay = document.getElementById('debug-otp-display');
            if (debugOtpDisplay) {
                debugOtpDisplay.textContent = `Test OTP: ${otp}`;
                debugOtpDisplay.classList.add('show');
                setTimeout(() => { debugOtpDisplay.classList.remove('show'); }, 5000);
            }

            showToast((translations[currentLang].otp_sent_to || 'OTP sent to {phoneNumber}').replace('{phoneNumber}', mobileNumber), 'success');

            // 4) Start resend timer
            startOTPTimer(sendOtpButtonLogin);
        });
    }

    function startOTPTimer(buttonElement) {
        let seconds = 30;
        buttonElement.disabled = true;

        const updateTimerText = () => {
            const timerText = (translations[currentLang].resend_otp_timer || "Resend in {seconds}s").replace('{seconds}', seconds);
            buttonElement.textContent = timerText;
        };

        updateTimerText(); // Initial text update

        const intervalId = setInterval(() => {
            seconds--;
            if (seconds > 0) {
                updateTimerText();
            } else {
                clearInterval(intervalId);
                buttonElement.disabled = false;
                buttonElement.textContent = translations[currentLang].resend_otp_button || "Resend OTP";
            }
        }, 1000);
    }
    // --- End Send OTP Logic ---

    // --- Login Form Submit (Password or OTP) ---
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            const mobileNumber = loginMobileInput?.value.trim();
            const activeOption = modal?.querySelector('.login-option.active')?.getAttribute('data-option') || 'password';

            setInlineError(loginMobileInput, null);

            if (!mobileNumber) {
                const errorMsg = translations[currentLang].error_enter_mobile || 'Please enter mobile number';
                setInlineError(loginMobileInput, errorMsg);
                return;
            }

            const user = registeredUsers.find(u => u.mobile === mobileNumber);
            if (!user) {
                showToast(translations[currentLang].login_error_generic || 'Mobile number not registered', 'error');
                return;
            }

            if (activeOption === 'password') {
                const pwdInput = loginFormElement.querySelector('.password-field input[type="password"]');
                const pwd = pwdInput?.value || '';
                if (!pwd) {
                    setInlineError(pwdInput, translations[currentLang].error_required_field || 'Please fill in this field.');
                    return;
                }
                if (pwd !== user.password) {
                    showToast('Incorrect username or password', 'error');
                    setInlineError(pwdInput, 'Incorrect username or password');
                    return;
                }
                // Set user data in localStorage
                try {
                    localStorage.setItem('loggedInUser', mobileNumber);
                    localStorage.setItem('userName', user.name || 'Farmer');
                    localStorage.setItem('userLocation', `${user.city || ''}${user.city && user.district ? ', ' : ''}${user.district || ''}`);
                } catch (e) {
                    console.error('Error saving user data:', e);
                }
                showToast('Login Successful!', 'success');
                closeModal();
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
                return;
            }

            if (activeOption === 'otp') {
                const otpInput = loginFormElement.querySelector('.otp-field input[type="text"]');
                const enteredOtp = otpInput?.value.trim();
                const storedOtp = otpStore.get(mobileNumber);
                if (!enteredOtp) {
                    setInlineError(otpInput, translations[currentLang].error_required_field || 'Please fill in this field.');
                    return;
                }
                if (enteredOtp !== storedOtp) {
                    setInlineError(otpInput, translations[currentLang].login_error_otp || 'Invalid OTP');
                    showToast(translations[currentLang].login_error_otp || 'Invalid OTP', 'error');
                    return;
                }
                otpStore.delete(mobileNumber);
                // Set user data in localStorage
                try {
                    localStorage.setItem('loggedInUser', mobileNumber);
                    localStorage.setItem('userName', user.name || 'Farmer');
                    localStorage.setItem('userLocation', `${user.city || ''}${user.city && user.district ? ', ' : ''}${user.district || ''}`);
                } catch (e) {
                    console.error('Error saving user data:', e);
                }
                showToast('Login Successful!', 'success');
                closeModal();
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
                return;
            }
        });
    }

    // Cascading Dropdown Logic (with localization)
    const getStateOptions = (lang) => {
        const en = stateTranslations.en || indianStatesAndUTs;
        const hi = stateTranslations.hi || en;
        return en.map((value, idx) => ({ value, label: lang === 'hi' ? (hi[idx] || value) : value }));
    };

    const getDistrictOptions = (state, lang) => {
        const enList = Object.keys(locationData[state] || {});
        let labels = enList.slice();
        if (districtTranslations[state]) {
            const enFn = districtTranslations[state].en;
            const hiFn = districtTranslations[state].hi;
            const enArr = typeof enFn === 'function' ? enFn() : enList;
            const hiArr = typeof hiFn === 'function' ? hiFn() : enArr;
            // Ensure alignment by index
            return enArr.map((value, idx) => ({ value, label: lang === 'hi' ? (hiArr[idx] || value) : value }));
        }
        return labels.map(value => ({ value, label: value }));
    };

    const getCityOptions = (state, district, lang) => {
        const base = locationData[state]?.[district] || [];
        const cityTx = cityTranslations[state]?.[district];
        if (cityTx) {
            const enArr = cityTx.en || base;
            const hiArr = cityTx.hi || enArr;
            return enArr.map((value, idx) => ({ value, label: lang === 'hi' ? (hiArr[idx] || value) : value }));
        }
        return base.map(value => ({ value, label: value }));
    };

    const onStateSelect = (state) => {
        const districtBtn = districtDropdown?.querySelector('.dropdown-button');
        const cityBtn = cityDropdown?.querySelector('.dropdown-button');
        const selectDistrictText = (translations[currentLang]?.register_select_district) || 'Select District';
        const selectCityText = (translations[currentLang]?.register_select_city) || 'Select City';

        if (districtDropdown && districtBtn) {
            districtBtn.textContent = selectDistrictText;
            districtBtn.dataset.value = '';
            districtDropdown.classList.remove('disabled');
            setupCustomDropdown('district-dropdown', getDistrictOptions(state, currentLang), onDistrictSelect);
        }
        if (cityDropdown && cityBtn) {
            cityBtn.textContent = selectCityText;
            cityBtn.dataset.value = '';
            cityDropdown.classList.add('disabled');
        }
    };

    const onDistrictSelect = (district) => {
        const state = stateDropdown?.querySelector('.dropdown-button')?.dataset.value;
        if (!state) return;
        const cityBtn = cityDropdown?.querySelector('.dropdown-button');
        const selectCityText = (translations[currentLang]?.register_select_city) || 'Select City';
        if (cityDropdown && cityBtn) {
            cityBtn.textContent = selectCityText;
            cityBtn.dataset.value = '';
            cityDropdown.classList.remove('disabled');
            setupCustomDropdown('city-dropdown', getCityOptions(state, district, currentLang), null);
        }
    };

    if (stateDropdown) { initCascadingDropdowns(); }
    
    // --- Crop Selection Counter Logic ---
    const cropListContainer = modal?.querySelector('.scrollable-crop-list');
    const selectedCropsCountDisplay = modal?.querySelector('.selected-crops-count');

    if (cropListContainer && selectedCropsCountDisplay) {
        const updateCropCount = () => {
            const checkedCrops = cropListContainer.querySelectorAll('input[type="checkbox"]:checked');
            const count = checkedCrops.length;
            let countTextTemplate = translations[currentLang].register_crops_count || "{count}/8 selected";
            selectedCropsCountDisplay.textContent = countTextTemplate.replace('{count}', count);
        };

        cropListContainer.addEventListener('change', (event) => {
            if (event.target.type === 'checkbox') {
                updateCropCount();
            }
        });

        updateCropCount();
    }
    // --- End Crop Selection Counter ---

    // --- Helper Function to Show/Hide Inline Errors ---
    function setInlineError(inputElement, message) {
        const formGroup = inputElement?.closest('.form-group');
        if (!formGroup) return;
        const errorSpan = formGroup.querySelector('.inline-error');
        const errorTextElement = errorSpan?.querySelector('.error-text');
        if (errorSpan && errorTextElement) {
            if (message) {
                errorTextElement.textContent = message;
                errorSpan.style.display = 'flex';
            } else {
                errorSpan.style.display = 'none';
            }
        }
    }

    // Helper for Custom Dropdowns
    function setDropdownError(dropdownElement, message) {
        const formGroup = dropdownElement?.closest('.form-group');
        if (!formGroup) return;
        const errorSpan = formGroup.querySelector('.inline-error');
        const errorTextElement = errorSpan?.querySelector('.error-text');
        const button = dropdownElement.querySelector('.dropdown-button');
        if (errorSpan && errorTextElement && button) {
            if (message) {
                errorTextElement.textContent = message;
                errorSpan.style.display = 'flex';
            } else {
                errorSpan.style.display = 'none';
            }
        }
    }

    // --- Registration Form Submission / Validation (FIXED) ---
    const registerFormElement = modal?.querySelector('.register-form');
    const registerOtpField = registerFormElement?.querySelector('.otp-verification-field');
    const registerSubmitButton = registerFormElement?.querySelector('button[type="submit"]');

    if (registerFormElement && registerSubmitButton) {
        registerFormElement.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the form from submitting the old way
            console.log('Register form submitted!');

            let isValid = true;
            const genericErrorMsg = translations[currentLang]?.error_required_field || 'Please fill in this field.';

            // First, clear all previous error messages
            registerFormElement.querySelectorAll('.inline-error').forEach(span => {
                span.style.display = 'none';
            });

            // --- VALIDATION STAGE ---
            console.log('Starting validation...');

            // 1. Validate all required text/number/password inputs that are visible
            const requiredInputs = registerFormElement.querySelectorAll('input[required]');
            requiredInputs.forEach(input => {
                // Skip validating the OTP input if it's still hidden
                if (input.closest('.otp-verification-field')?.style.display === 'none') {
                    return;
                }
                if (!input.value.trim()) {
                    isValid = false;
                    setInlineError(input, genericErrorMsg);
                }
            });

            // 2. Validate Password Match
            const passwordInput = registerFormElement.querySelector('input[name="password"]');
            const confirmPasswordInput = registerFormElement.querySelector('input[name="confirmPassword"]');
            if (passwordInput && confirmPasswordInput && passwordInput.value && passwordInput.value !== confirmPasswordInput.value) {
                isValid = false;
                setInlineError(confirmPasswordInput, translations[currentLang]?.error_password_mismatch || 'Passwords do not match.');
            }

            // Basic dropdown validation (extend as needed)
            const stateBtn = document.querySelector('#state-dropdown .dropdown-button');
            if (stateBtn && (!stateBtn.dataset.value || stateBtn.textContent === 'Select State')) {
                isValid = false;
                setDropdownError(document.getElementById('state-dropdown'), translations[currentLang].error_select_option || 'Please select an option.');
            }
            // Repeat for district and city if desired

            // If any validation failed, stop here
            if (!isValid) {
                console.log('Validation FAILED.');
                showToast(translations[currentLang].error_fill_required || 'Please fill all required fields correctly.', 'error');
                return;
            }
            console.log('Validation PASSED.');

            // --- ACTION STAGE ---

            const mobileNumber = registerFormElement.querySelector('input[name="mobile"]').value.trim();

            // ACTION 1: First submit -> send OTP
            if (registerOtpField.style.display === 'none') {
                console.log('Attempting to send OTP...');
                if (registeredUsers.find(user => user.mobile === mobileNumber)) {
                    setInlineError(registerFormElement.querySelector('input[name="mobile"]'), translations[currentLang].error_user_exists || 'Mobile number already registered.');
                    return;
                }

                // Generate and store OTP
                const otp = generateOTP();
                otpStore.set(mobileNumber, otp);

                // Show debug OTP box
                const debugOtpDisplay = document.getElementById('debug-otp-display');
                if (debugOtpDisplay) {
                    debugOtpDisplay.textContent = `Test OTP: ${otp}`;
                    debugOtpDisplay.classList.add('show');
                    setTimeout(() => { debugOtpDisplay.classList.remove('show'); }, 5000);
                }

                // Show toast (without echoing OTP if you prefer)
                showToast((translations[currentLang].otp_sent_to || 'OTP sent to {phoneNumber}').replace('{phoneNumber}', mobileNumber), 'success');

                // Update UI to OTP stage
                registerOtpField.style.display = 'block';
                registerSubmitButton.textContent = translations[currentLang].register_complete_button || 'Complete Registration';
                const resendBtn = registerOtpField.querySelector('.resend-otp-btn');
                if (resendBtn) startOTPTimer(resendBtn);
                console.log('OTP field shown, button text changed.');

            } else {
                // ACTION 2: Verify OTP
                console.log('Attempting to verify OTP...');
                const enteredOtp = registerOtpField.querySelector('#reg-otp').value.trim();
                if (enteredOtp !== otpStore.get(mobileNumber)) {
                    setInlineError(registerOtpField.querySelector('#reg-otp'), translations[currentLang].login_error_otp || 'Invalid OTP');
                    return;
                }

                // Get all form data
                const fullName = registerFormElement.querySelector('input[name="fullname"]').value.trim();
                const state = document.querySelector('#state-dropdown .dropdown-button')?.dataset.value || '';
                const district = document.querySelector('#district-dropdown .dropdown-button')?.dataset.value || '';
                const city = document.querySelector('#city-dropdown .dropdown-button')?.dataset.value || '';
                const landArea = registerFormElement.querySelector('input[name="land_area"]')?.value || '20';
                const language = currentLang === 'hi' ? 'Hindi' : 'English';
                
                // Get selected crops
                const selectedCrops = [];
                const checkedCrops = document.querySelectorAll('.scrollable-crop-list input[type="checkbox"]:checked');
                checkedCrops.forEach(crop => {
                    selectedCrops.push(crop.value);
                });
                
                // Get current date in readable format (e.g., "October 16, 2025")
                const currentDate = new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });

                // Create user object
                const newUser = {
                    mobile: mobileNumber,
                    name: fullName,
                    state: state,
                    district: district,
                    city: city,
                    landArea: landArea,
                    language: language,
                    crops: selectedCrops,
                    createdAt: currentDate
                };
                
                // Add to registered users
                registeredUsers.push(newUser);
                saveRegisteredUsers();
                
                // Store user data in localStorage for dashboard
                localStorage.setItem('userName', fullName);
                localStorage.setItem('userMobile', mobileNumber);
                localStorage.setItem('userLocation', `${city}, ${district}`);
                localStorage.setItem('userLandArea', landArea);
                localStorage.setItem('userLanguage', language);
                localStorage.setItem('userCrops', JSON.stringify(selectedCrops));
                
                // Close modal and redirect
                closeModal();
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
            }
        });
    }

    // ... (Paste your other working event listeners here: login, registration, crop selector, etc.) ...

    // --- 6. INITIALIZE PAGE ---
    // Load any previously registered users from storage
    loadRegisteredUsers();
    setLanguage(currentLang);
})
;
