/* A situation is a bookmarkable view. Only the known short ID travels with a tool. */
(() => {
  'use strict';
  const config = {"home":{"en":"Help my child at home","es":"Ayudar a mi hijo en casa","fr":"Aider mon enfant à la maison","ko":"집에서 자녀 돕기"},"all":{"en":"All situations","es":"Todas las situaciones","fr":"Toutes les situations","ko":"모든 상황"},"library":{"en":"All tools","es":"Todas las herramientas","fr":"Tous les outils","ko":"모든 도구"},"back":{"en":"Back to","es":"Volver a","fr":"Retour à","ko":"돌아가기"},"titles":{"q10":{"en":"Sensory overload or big feelings","es":"Sobrecarga sensorial o emociones intensas","fr":"Surcharge sensorielle ou émotions intenses","ko":"감각 과부하 또는 큰 감정","tl":"Matitinding damdamin at meltdown","vi":"Cảm xúc mạnh và cơn bùng phát","tr":"Büyük duygular ve krizler","so":"Dareenno waaweyn iyo qarax","zh-CN":"强烈情绪和情绪崩溃","zh-TW":"強烈情緒和情緒崩潰","hi":"तेज़ भावनाएँ और मेल्टडाउन","ne":"ठूला भावना र मेल्टडाउन","pa":"ਤੇਜ਼ ਭਾਵਨਾਵਾਂ ਅਤੇ ਮੈਲਟਡਾਊਨ","gu":"તીવ્ર લાગણીઓ અને મેલ્ટડાઉન","bn":"তীব্র অনুভূতি আর মেল্টডাউন","ta":"பெரிய உணர்வுகளும் மெல்ட்டவுனும்","te":"తీవ్రమైన భావాలు, మెల్ట్‌డౌన్‌లు","ml":"വലിയ വികാരങ്ങളും മെൽറ്റ്ഡൗണുകളും","si":"දැඩි හැඟීම් සහ මෙල්ට්ඩවුන්","ti":"ዓበይቲ ስምዒታትን ሜልትዳውንን","uk":"Сильні почуття й мелтдауни","hu":"Erős érzések és összeomlások","ar":"المشاعر القوية والانهيارات","fa":"احساسات شدید و فروپاشی","ur":"شدید جذبات اور میلٹ ڈاؤن","rom":"Bare emocije thaj meltdownura"},"q6":{"en":"Communicating a need","es":"Expresar una necesidad","fr":"Exprimer un besoin","ko":"필요한 것 표현하기","tl":"Hindi palaging masabi ng anak ko ang kailangan niya","vi":"Con không phải lúc nào cũng nói được con cần gì","tr":"Çocuğum ihtiyacını her zaman söyleyemiyor","so":"Ilmahaygu had iyo jeer ma sheegi karo waxa uu u baahan yahay","zh-CN":"孩子不总是能说出自己需要什么","zh-TW":"孩子不一定能說出自己需要甚麼","hi":"मेरा बच्चा हमेशा नहीं बता पाता कि उसे क्या चाहिए","ne":"मेरो बच्चाले सधैं के चाहियो भन्न सक्दैन","pa":"ਮੇਰਾ ਬੱਚਾ ਹਮੇਸ਼ਾ ਨਹੀਂ ਦੱਸ ਸਕਦਾ ਕਿ ਉਸ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ","gu":"મારું બાળક હંમેશાં કહી શકતું નથી કે તેને શું જોઈએ છે","bn":"আমার শিশু সবসময় বলতে পারে না তার কী দরকার","ta":"என் குழந்தையால் தனக்கு என்ன வேண்டும் என்று எப்போதும் சொல்ல முடிவதில்லை","te":"నా పిల్లలు తమకు ఏం కావాలో ఎప్పుడూ చెప్పలేరు","ml":"എന്റെ കുട്ടിക്ക് എന്താണ് വേണ്ടതെന്ന് എപ്പോഴും പറയാൻ കഴിയുന്നില്ല","si":"මගේ දරුවාට අවශ්‍ය දේ සැමවිටම කියන්න බැහැ","ti":"ውላደይ ዘድልዮ ኩሉ ግዜ ክነግር ኣይክእልን","uk":"Дитина не завжди може сказати, що їй потрібно","hu":"Gyermekem nem mindig tudja elmondani, mire van szüksége","ar":"طفلي لا يستطيع دائمًا أن يخبرني بما يحتاجه","fa":"کودکم همیشه نمی‌تواند بگوید چه لازم دارد","ur":"میرا بچہ ہمیشہ نہیں بتا پاتا کہ اسے کیا چاہیے","rom":"Miro čhavoro na sa o vaxt šaj phenel so trebul les"},"q3":{"en":"Daily routines","es":"Rutinas diarias","fr":"Routines quotidiennes","ko":"일상생활","tl":"Araw-araw na hirap ang umaga, oras ng pagtulog o ibang routine","vi":"Buổi sáng, giờ đi ngủ hay các thói quen khác ngày nào cũng vất vả","tr":"Sabahlar, yatma zamanı ya da diğer rutinler her gün zor geçiyor","so":"Subaxa, waqtiga hurdada ama hawlo kale oo maalinle ah waa dhib maalin kasta","zh-CN":"早上、睡前或其他日常活动每天都很辛苦","zh-TW":"早上、睡前或其他日常活動每天都很辛苦","hi":"सुबह, सोने का समय या दूसरी दिनचर्याएँ हर दिन मुश्किल होती हैं","ne":"बिहान, सुत्ने बेला वा अन्य दिनचर्या हरेक दिन गाह्रो हुन्छ","pa":"ਸਵੇਰ, ਸੌਣ ਦਾ ਸਮਾਂ ਜਾਂ ਹੋਰ ਰੋਜ਼ਾਨਾ ਕੰਮ ਹਰ ਦਿਨ ਔਖੇ ਹਨ","gu":"સવાર, સૂવાનો સમય કે બીજી દિનચર્યા રોજ અઘરી પડે છે","bn":"সকাল, ঘুমের সময় বা অন্য রুটিন প্রতিদিন কষ্টের","ta":"காலை, தூங்கும் நேரம் அல்லது பிற வழக்கங்கள் தினமும் போராட்டம்","te":"ఉదయం, నిద్రపోయే సమయం లేదా ఇతర దినచర్యలు రోజూ కష్టం","ml":"രാവിലെ, ഉറങ്ങാനുള്ള സമയം അല്ലെങ്കിൽ മറ്റ് ദിനചര്യകൾ ദിവസവും ബുദ്ധിമുട്ടാണ്","si":"උදෑසන, නින්දට යන වේලාව හෝ වෙනත් දිනචර්යා සෑම දිනකම අමාරුයි","ti":"ንግሆ፡ ግዜ ድቃስ ወይ ካልእ ልሙድ ዕማማት መዓልታዊ ከቢድ እዩ","uk":"Ранок, час сну чи інші розпорядки щодня даються важко","hu":"A reggel, a lefekvés vagy más napi rutin minden nap küzdelem","ar":"الصباح أو وقت النوم أو غيرها من الروتينات معركة يومية","fa":"صبح، وقت خواب یا کارهای روزانهٔ دیگر هر روز سخت است","ur":"صبح، سونے کا وقت یا دوسرے معمولات ہر روز مشکل ہیں","rom":"Le detehara, o vaxt vaš sovipe vaj aver bută sako djes si phare"},"q4":{"en":"Waiting and switching activities","es":"Esperar y cambiar de actividad","fr":"Attendre et changer d’activité","ko":"기다리기와 활동 전환","tl":"Mahirap ang maghintay, magpalitan ng turno o tumigil sa isang gawain","vi":"Chờ đợi, chơi lần lượt hay dừng một hoạt động rất khó","tr":"Beklemek, sıra almak ya da bir etkinliği bırakmak zor","so":"Sugitaanka, kala-beddelka doorka ama joojinta hawl waa adag tahay","zh-CN":"等待、轮流或停下正在做的事很难","zh-TW":"等候、輪流或停下正在做的事很難","hi":"इंतज़ार करना, बारी लेना या कोई काम रोकना कठिन है","ne":"पर्खन, पालो लिन वा कुनै काम रोक्न गाह्रो छ","pa":"ਉਡੀਕ ਕਰਨਾ, ਵਾਰੀ ਲੈਣਾ ਜਾਂ ਕੋਈ ਕੰਮ ਰੋਕਣਾ ਔਖਾ ਹੈ","gu":"રાહ જોવી, વારો લેવો કે પ્રવૃત્તિ બંધ કરવી અઘરી છે","bn":"অপেক্ষা করা, পালা নেওয়া বা কোনো কাজ থামানো কঠিন","ta":"காத்திருத்தல், முறை எடுத்தல் அல்லது ஒரு செயலை நிறுத்துதல் கடினம்","te":"ఎదురుచూడటం, వంతులు తీసుకోవడం లేదా ఒక పనిని ఆపడం కష్టం","ml":"കാത്തിരിക്കൽ, ഊഴം എടുക്കൽ, ഒരു പ്രവർത്തനം നിർത്തൽ ബുദ്ധിമുട്ടാണ്","si":"බලා සිටීම, වාරය ගැනීම හෝ ක්‍රියාකාරකමක් නැවැත්වීම අමාරුයි","ti":"ምጽባይ፡ ብተራ ምግባር ወይ ንጥፈት ደው ምባል ከቢድ እዩ","uk":"Важко чекати, дотримуватися черги чи зупиняти заняття","hu":"Nehéz várni, kivárni a sorát vagy abbahagyni egy tevékenységet","ar":"الانتظار أو تبادل الأدوار أو إيقاف نشاط أمر صعب","fa":"صبر کردن، نوبت گرفتن یا دست کشیدن از یک فعالیت سخت است","ur":"انتظار کرنا، باری لینا یا کوئی کام روکنا مشکل ہے","rom":"Te ažukarel, te avel pe rig vaj te ačhavel jekh butǐ si pharo"},"q2":{"en":"Starting a task","es":"Empezar una tarea","fr":"Commencer une tâche","ko":"과제 시작하기","tl":"Tumatanggi o natitigil ang anak ko sa isang gawain","vi":"Con từ chối làm việc hoặc bị kẹt lại","tr":"Çocuğum bir işi reddediyor ya da takılıp kalıyor","so":"Ilmahaygu wuu diidaa hawl ama wuu ku xannibmaa","zh-CN":"孩子拒绝做事，或卡住不动","zh-TW":"孩子拒絕做事，或卡住不動","hi":"मेरा बच्चा कोई काम करने से मना करता है या अटक जाता है","ne":"मेरो बच्चा काम गर्न मान्दैन वा अड्किन्छ","pa":"ਮੇਰਾ ਬੱਚਾ ਕੋਈ ਕੰਮ ਕਰਨ ਤੋਂ ਇਨਕਾਰ ਕਰਦਾ ਹੈ ਜਾਂ ਅਟਕ ਜਾਂਦਾ ਹੈ","gu":"મારું બાળક કામ કરવાની ના પાડે છે કે અટકી જાય છે","bn":"আমার শিশু কোনো কাজ করতে চায় না বা আটকে যায়","ta":"என் குழந்தை ஒரு வேலையை மறுக்கிறது அல்லது சிக்கிக்கொள்கிறது","te":"నా పిల్లలు ఒక పనిని తిరస్కరిస్తారు లేదా ఆగిపోతారు","ml":"എന്റെ കുട്ടി ഒരു ജോലി ചെയ്യാൻ വിസമ്മതിക്കുന്നു അല്ലെങ്കിൽ കുടുങ്ങുന്നു","si":"මගේ දරුවා වැඩක් ප්‍රතික්ෂේප කරයි හෝ හිර වෙයි","ti":"ውላደይ ዕማም ይኣቢ ወይ ይጸቅጥ","uk":"Дитина відмовляється від завдання або «застрягає»","hu":"Gyermekem megtagad egy feladatot, vagy elakad","ar":"طفلي يرفض مهمة أو يعلق فيها","fa":"کودکم کاری را رد می‌کند یا گیر می‌کند","ur":"میرا بچہ کوئی کام کرنے سے انکار کرتا ہے یا اٹک جاتا ہے","rom":"Miro čhavoro či kamel jekh butǐ vaj ačhol"},"q9":{"en":"Understanding a hard moment","es":"Entender un momento difícil","fr":"Comprendre un moment difficile","ko":"힘든 순간 이해하기","tl":"Paulit-ulit ang isang ugali at hindi ko alam kung bakit","vi":"Một hành vi cứ lặp lại mà tôi không biết vì sao","tr":"Bir davranış tekrar tekrar oluyor ve nedenini bilmiyorum","so":"Dabeecad ayaa soo noqnoqota mana garanayo sababta","zh-CN":"某个行为一再发生，我不知道为什么","zh-TW":"某個行為一再發生，我不知道原因","hi":"कोई व्यवहार बार-बार होता है और मुझे पता नहीं क्यों","ne":"कुनै व्यवहार दोहोरिइरहन्छ र किन हो थाहा छैन","pa":"ਕੋਈ ਵਿਹਾਰ ਵਾਰ-ਵਾਰ ਹੁੰਦਾ ਹੈ ਅਤੇ ਮੈਨੂੰ ਪਤਾ ਨਹੀਂ ਕਿਉਂ","gu":"કોઈ વર્તન વારંવાર થાય છે અને મને કેમ ખબર નથી","bn":"একটি আচরণ বারবার ঘটে আর আমি জানি না কেন","ta":"ஒரு நடத்தை மீண்டும் மீண்டும் நடக்கிறது, ஏன் என்று தெரியவில்லை","te":"ఒక ప్రవర్తన మళ్లీ మళ్లీ జరుగుతోంది, ఎందుకో తెలియదు","ml":"ഒരു പെരുമാറ്റം ആവർത്തിക്കുന്നു, എന്തുകൊണ്ടെന്ന് അറിയില്ല","si":"හැසිරීමක් නැවත නැවත සිදු වෙයි, ඇයිදැයි මම නොදනිමි","ti":"ሓደ ጠባይ ተደጋጋሚ ይኸውን፡ ስለምንታይ ድማ ኣይፈልጥን","uk":"Певна поведінка повторюється, і я не знаю чому","hu":"Egy viselkedés újra és újra előfordul, és nem tudom, miért","ar":"سلوك يتكرر ولا أعرف السبب","fa":"رفتاری مدام تکرار می‌شود و نمی‌دانم چرا","ur":"کوئی رویہ بار بار ہوتا ہے اور مجھے معلوم نہیں کیوں","rom":"Jekh fjalo kerdjol palpale thaj palpale thaj či džanav sosqe"},"q1":{"en":"Preparing for something new","es":"Prepararse para algo nuevo","fr":"Se préparer à une nouveauté","ko":"새로운 일 준비하기","tl":"May bago o nakakabahalang pangyayari (doktor, gupit, bagong paaralan)","vi":"Sắp có một sự kiện mới hoặc đáng lo (đi bác sĩ, cắt tóc, trường mới)","tr":"Yeni ya da kaygı verici bir olay yaklaşıyor (doktor, berber, yeni okul)","so":"Dhacdo cusub ama walwal leh ayaa soo socota (dhakhtar, timo jarid, iskuul cusub)","zh-CN":"新的或让人担心的事情要来了（看医生、理发、新学校）","zh-TW":"新的或令人擔心的事快要來了（看醫生、剪頭髮、新學校）","hi":"कोई नई या चिंता वाली घटना आने वाली है (डॉक्टर, बाल कटवाना, नया स्कूल)","ne":"नयाँ वा चिन्ता लाग्ने घटना आउँदैछ (डाक्टर, कपाल काट्ने, नयाँ विद्यालय)","pa":"ਕੋਈ ਨਵੀਂ ਜਾਂ ਚਿੰਤਾ ਵਾਲੀ ਘਟਨਾ ਆਉਣ ਵਾਲੀ ਹੈ (ਡਾਕਟਰ, ਵਾਲ ਕਟਵਾਉਣਾ, ਨਵਾਂ ਸਕੂਲ)","gu":"કોઈ નવી કે ચિંતાજનક ઘટના આવે છે (ડૉક્ટર, વાળ કપાવવા, નવી શાળા)","bn":"নতুন বা দুশ্চিন্তার কোনো ঘটনা আসছে (ডাক্তার, চুল কাটা, নতুন স্কুল)","ta":"புதிய அல்லது கவலை தரும் நிகழ்வு வருகிறது (மருத்துவர், முடிவெட்டுதல், புதிய பள்ளி)","te":"కొత్త లేదా ఆందోళన కలిగించే సంఘటన రాబోతోంది (డాక్టర్, జుట్టు కత్తిరింపు, కొత్త బడి)","ml":"പുതിയതോ ആശങ്കയുണ്ടാക്കുന്നതോ ആയ ഒരു സംഭവം വരുന്നു (ഡോക്ടർ, മുടിവെട്ട്, പുതിയ സ്കൂൾ)","si":"නව හෝ කනස්සල්ල ඇති කරන සිදුවීමක් එනවා (වෛද්‍ය, කොණ්ඩය කැපීම, නව පාසල)","ti":"ሓድሽ ወይ ዘሻቕል ፍጻመ ይመጽእ ኣሎ (ሓኪም፡ ምቑራጽ ጸጉሪ፡ ሓድሽ ቤት ትምህርቲ)","uk":"Наближається нова чи тривожна подія (лікар, стрижка, нова школа)","hu":"Új vagy aggasztó esemény közeleg (orvos, fodrász, új iskola)","ar":"حدث جديد أو مقلق قادم (الطبيب، قصّ الشعر، مدرسة جديدة)","fa":"رویدادی تازه یا نگران‌کننده در راه است (دکتر، اصلاح مو، مدرسهٔ جدید)","ur":"کوئی نیا یا پریشان کن واقعہ آنے والا ہے (ڈاکٹر، بال کٹوانا، نیا اسکول)","rom":"Avel jekh nevo vaj daravno momento (doktori, šeravipe, nevi škola)"},"q5":{"en":"Ending screen time","es":"Terminar el tiempo de pantalla","fr":"Finir le temps d’écran","ko":"화면 사용 마치기","tl":"Nauuwi sa iyak o meltdown ang pagpatay ng screen o AI chat","vi":"Tắt màn hình hay chat với AI kết thúc bằng nước mắt hoặc cơn bùng phát","tr":"Ekranları ya da yapay zekâ sohbetini kapatmak gözyaşı veya krizle bitiyor","so":"Damiska shaashadaha ama sheekaysiga AI wuxuu ku dhammaadaa ooyin ama qarax","zh-CN":"关掉屏幕或 AI 聊天时总是以哭闹或情绪崩溃结束","zh-TW":"關掉螢幕或 AI 聊天時總是以哭鬧或情緒崩潰收場","hi":"स्क्रीन या AI चैट बंद करना आँसुओं या मेल्टडाउन पर ख़त्म होता है","ne":"स्क्रिन वा AI च्याट बन्द गर्दा आँसु वा मेल्टडाउनमा टुङ्गिन्छ","pa":"ਸਕਰੀਨ ਜਾਂ AI ਚੈਟ ਬੰਦ ਕਰਨਾ ਹੰਝੂਆਂ ਜਾਂ ਮੈਲਟਡਾਊਨ 'ਤੇ ਮੁੱਕਦਾ ਹੈ","gu":"સ્ક્રીન કે AI ચેટ બંધ કરવાનું આંસુ કે મેલ્ટડાઉનમાં પૂરું થાય છે","bn":"স্ক্রিন বা AI চ্যাট বন্ধ করা কান্না বা মেল্টডাউনে শেষ হয়","ta":"திரை அல்லது AI அரட்டையை அணைப்பது அழுகை அல்லது மெல்ட்டவுனில் முடிகிறது","te":"స్క్రీన్ లేదా AI చాట్ ఆపడం ఏడుపు లేదా మెల్ట్‌డౌన్‌తో ముగుస్తుంది","ml":"സ്ക്രീനോ AI ചാറ്റോ ഓഫാക്കുന്നത് കരച്ചിലിലോ മെൽറ്റ്ഡൗണിലോ അവസാനിക്കുന്നു","si":"තිර හෝ AI චැට් නිවීම කඳුළු හෝ මෙල්ට්ඩවුන් වලින් අවසන් වෙයි","ti":"ስክሪን ወይ ዕላል AI ምዕጻው ብንብዓት ወይ ሜልትዳውን ይውዳእ","uk":"Вимкнення екранів чи чату зі ШІ закінчується сльозами чи мелтдауном","hu":"A képernyő vagy az MI-csevegés kikapcsolása sírással vagy összeomlással végződik","ar":"إطفاء الشاشات أو الدردشة مع الذكاء الاصطناعي ينتهي بالبكاء أو الانهيار","fa":"خاموش کردن صفحه‌نمایش یا گفت‌وگو با هوش مصنوعی به گریه یا فروپاشی می‌رسد","ur":"اسکرین یا AI چیٹ بند کرنا آنسوؤں یا میلٹ ڈاؤن پر ختم ہوتا ہے","rom":"Te mudares o ekrano vaj o AI chat agorisavol ruvimasa vaj meltdownosa"},"q7":{"en":"Practising a new skill","es":"Practicar una habilidad nueva","fr":"Apprendre une habileté","ko":"새로운 기술 연습하기","tl":"Gusto kong magturo ng bagong kasanayan o gawi","vi":"Tôi muốn dạy một kỹ năng hay thói quen mới","tr":"Yeni bir beceri ya da alışkanlık kazandırmak istiyorum","so":"Waxaan rabaa inaan baro xirfad ama caado cusub","zh-CN":"我想教一个新技能或新习惯","zh-TW":"我想教一個新技能或新習慣","hi":"मैं कोई नया कौशल या आदत सिखाना चाहता/चाहती हूँ","ne":"म नयाँ सीप वा बानी सिकाउन चाहन्छु","pa":"ਮੈਂ ਕੋਈ ਨਵਾਂ ਹੁਨਰ ਜਾਂ ਆਦਤ ਸਿਖਾਉਣਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ","gu":"હું નવું કૌશલ્ય કે ટેવ શીખવવા માગું છું","bn":"আমি নতুন দক্ষতা বা অভ্যাস শেখাতে চাই","ta":"புதிய திறன் அல்லது பழக்கத்தைக் கற்பிக்க விரும்புகிறேன்","te":"కొత్త నైపుణ్యం లేదా అలవాటు నేర్పాలనుకుంటున్నాను","ml":"പുതിയ കഴിവോ ശീലമോ പഠിപ്പിക്കണം","si":"මට නව කුසලතාවක් හෝ පුරුද්දක් උගන්වන්න ඕනේ","ti":"ሓድሽ ክእለት ወይ ልምዲ ክምህር እደሊ","uk":"Хочу навчити нової навички чи звички","hu":"Új készséget vagy szokást szeretnék tanítani","ar":"أريد تعليم مهارة أو عادة جديدة","fa":"می‌خواهم مهارت یا عادتی تازه یاد بدهم","ur":"میں کوئی نئی مہارت یا عادت سکھانا چاہتا/چاہتی ہوں","rom":"Kamav te sikavav jekh nevi džanglimata vaj sikljovipe"},"q8":{"en":"Playing and making friends","es":"Jugar y hacer amigos","fr":"Jouer et se faire des amis","ko":"함께 놀고 친구 사귀기","tl":"Nakakalito ang pakikipagkaibigan at mga sitwasyong panlipunan","vi":"Tình bạn và các tình huống xã hội làm con bối rối","tr":"Arkadaşlıklar ve sosyal durumlar kafa karıştırıcı","so":"Saaxiibtinimada iyo xaaladaha bulshadu way jahwareeriyaan","zh-CN":"交朋友和社交场合让孩子困惑","zh-TW":"交朋友和社交場合令孩子困惑","hi":"दोस्ती और सामाजिक स्थितियाँ उलझन भरी हैं","ne":"मित्रता र सामाजिक अवस्थाहरू अलमल्याउने छन्","pa":"ਦੋਸਤੀ ਅਤੇ ਸਮਾਜਿਕ ਹਾਲਾਤ ਉਲਝਣ ਵਾਲੇ ਹਨ","gu":"મિત્રતા અને સામાજિક પરિસ્થિતિઓ ગૂંચવણભરી છે","bn":"বন্ধুত্ব আর সামাজিক পরিস্থিতি বিভ্রান্তিকর","ta":"நட்பும் சமூகச் சூழல்களும் குழப்பமாக உள்ளன","te":"స్నేహాలు, సామాజిక పరిస్థితులు గందరగోళంగా ఉంటాయి","ml":"സൗഹൃദങ്ങളും സാമൂഹിക സാഹചര്യങ്ങളും ആശയക്കുഴപ്പമുണ്ടാക്കുന്നു","si":"මිත්‍රත්වය සහ සමාජ තත්ත්වයන් ව්‍යාකූලයි","ti":"ዕርክነትን ማሕበራዊ ኩነታትን የደናግሩ","uk":"Дружба й соціальні ситуації бентежать","hu":"A barátságok és a társas helyzetek zavarba ejtők","ar":"الصداقات والمواقف الاجتماعية محيّرة","fa":"دوستی‌ها و موقعیت‌های اجتماعی گیج‌کننده‌اند","ur":"دوستی اور سماجی حالات الجھن بھرے ہیں","rom":"Le amalipena thaj le socijalna situacije si pharo te haćaren"},"q-past":{"en":"Talking about a past event","es":"Hablar de algo que pasó","fr":"Reparler d’un événement","ko":"지난 일 이야기하기","tl":"Paulit-ulit na ikinukuwento ng anak ko ang isang nakaraang pangyayari","vi":"Con tôi cứ nhắc lại một sự việc đã qua","tr":"Çocuğum geçmişte yaşanan bir olayı sürekli anlatıyor","so":"Ilmahaygu marar badan ayuu ka hadlaa dhacdo hore","zh-CN":"我的孩子反复谈论过去发生的事","zh-TW":"我的孩子反覆談論過去發生的事","hi":"मेरा बच्चा बीती हुई घटना के बारे में बार-बार बात करता है","ne":"मेरो बच्चाले विगतको घटना बारम्बार बताउँछ","pa":"ਮੇਰਾ ਬੱਚਾ ਬੀਤੀ ਘਟਨਾ ਬਾਰੇ ਵਾਰ-ਵਾਰ ਗੱਲ ਕਰਦਾ ਹੈ","gu":"મારું બાળક ભૂતકાળની ઘટના વિશે વારંવાર વાત કરે છે","bn":"আমার শিশু আগের একটি ঘটনা নিয়ে বারবার কথা বলে","ta":"என் குழந்தை கடந்த ஒரு நிகழ்வைப் பற்றி மீண்டும் மீண்டும் பேசுகிறது","te":"నా బిడ్డ గతంలో జరిగిన ఒక సంఘటన గురించి పదేపదే మాట్లాడుతుంది","ml":"എന്റെ കുട്ടി കഴിഞ്ഞുപോയ ഒരു സംഭവത്തെക്കുറിച്ച് വീണ്ടും വീണ്ടും സംസാരിക്കുന്നു","si":"මගේ දරුවා කලින් සිදු වූ සිදුවීමක් ගැන නැවත නැවත කතා කරයි","ti":"ውላደይ ብዛዕባ ዝሓለፈ ፍጻመ ብተደጋጋሚ ይዛረብ","uk":"Моя дитина постійно говорить про минулу подію","hu":"A gyermekem újra és újra egy múltbeli eseményről beszél","ar":"يستمر طفلي في الحديث عن حدث سابق","fa":"فرزندم مدام درباره یک اتفاق گذشته صحبت می‌کند","ur":"میرا بچہ ماضی کے کسی واقعے کے بارے میں بار بار بات کرتا ہے"},"q-repair":{"en":"Reconnecting after conflict","es":"Reconectar después de un conflicto","fr":"Renouer après un conflit","ko":"갈등 후 다시 연결하기"}},"tools":["repair","behaviour","sensory","cards","stories","social","first-then","schedule","timer","screens","charts"]};
  const get = id => document.getElementById(id);
  const menu = get('lang') || get('portal-language');
  const lang = () => menu?.value || 'en';
  const word = label => label[lang()] || label.en;
  const home = document.body.classList.contains('hs-home');
  const isSkill = id => Object.prototype.hasOwnProperty.call(config.titles,id);
  const isTool = id => config.tools.some(key => id === 'tool-' + key);
  const via = new URLSearchParams(location.search).get('via');
  const source = isSkill(via) || isTool(via) ? via : null;
  const page = location.pathname.split('/').pop();
  const hubs = ['cards','schedule','timer','first-then','screen-time','behaviour-guide',
    'asd-tools','social-skills','reward-charts','quick-support'].map(x => x+'.html');
  const fragment = () => location.hash.slice(1);
  function focusOn(el, block='start'){
    if(!el) return;
    el.focus({preventScroll:true});
    el.scrollIntoView({block,behavior:'instant'});
  }
  function address(link, id){
    const href = link.getAttribute('href');
    if(!href || !/^[a-z-]+\.html(?:[?#]|$)/.test(href))return;
    const path=href.split(/[?#]/)[0];
    if(!hubs.includes(path))return;
    const u=new URL(href, location.href);
    u.searchParams.set('via',id);
    if(menu?.value)u.searchParams.set('lang',menu.value);
    else u.searchParams.delete('lang');
    link.setAttribute('href',path+u.search+u.hash);
  }
  if(home){
    const area=get('find');
    const skills=[...area.querySelectorAll('.hs-skill')];
    const all=area.querySelector('.hs-all');
    const question=get('hs-question');
    const library=get('glance');
    let active;
    const render = (initial=false) => {
      const key=fragment(), prev=active;
      active=isSkill(key)?get(key):null;
      for(const section of skills) section.open=section===active;
      area.classList.toggle('hs-picked',!!active);
      area.setAttribute('aria-labelledby',active?'choice-'+active.id:'hs-question');
      window.dispatchEvent(new Event('home-situation'));
      if(active){
        focusOn(active.querySelector('summary'));
        area.scrollIntoView({block:'start',behavior:'instant'});
      }else if(isTool(key)){
        focusOn(get(key)?.querySelector('a'),'center');
      }else if(key==='glance'){
        focusOn(library.querySelector('h2'));
      }else if(prev && (!key||key==='find'||key==='p234-start')){
        focusOn(prev.querySelector('summary'),'center');
      }else if(key==='find'||key==='p234-start'||(!key&&!initial)){
        focusOn(question);
      }
    };
    function choose(id){
      // Keep the previous history entry, including its fragment and language.
      try{history.pushState(null,'','#'+id);render()}
      catch{location.hash=id}
    }
    for(const skill of skills){
      skill.querySelector('summary').addEventListener('click',e=>{
        e.preventDefault();
        choose(active===skill?'find':skill.id);
      });
    }
    all.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();choose('find');
    });
    area.addEventListener('keydown',e=>{
      if(active&&e.key==='Escape'){e.preventDefault();choose('find')}
    });
    // Keep browser Back/Forward, saved links and bfcache restores in sync.
    window.addEventListener('hashchange',()=>render());
    window.addEventListener('pageshow',e=>{if(e.persisted)render()});
    function carry(){
      for(const link of document.querySelectorAll('main a[href]')){
        const id=link.closest('.hs-skill,.asd-r4-card,#repair-foundation,#asd-r4-reference')?.id;
        if(id)address(link,id);
      }
    }
    menu.addEventListener('change',carry);
    carry();render(true);
    return;
  }

  const extra=['asd-r4-reference','repair-foundation'].includes(via);
  if(page==='quick-support.html'&&!source&&!extra)return;
  const nav=document.createElement('nav');
  nav.className='hs-return';
  nav.innerHTML='<div><a class="hs-go"><span aria-hidden="true">←</span><span></span></a><a class="hs-list"></a></div>';
  const go=nav.querySelector('.hs-go'), list=nav.querySelector('.hs-list');
  const original=get('back');
  const origin=source||(extra?via:null);
  function refresh(){
    const selected=source&&isSkill(source);
    const query=menu.value?'?lang='+encodeURIComponent(menu.value):'';
    const root='tools-guide.html'+query;
    go.href=root+'#'+(origin||'find');
    const back=word(config.back);
    const context=selected?word(config.titles[source]):source?word(config.library):word(config.home);
    go.lastElementChild.textContent=source?(lang()==='ko'?context+' · '+back:back+' '+context):context;
    list.textContent=word(origin?config.all:config.library);
    list.href=root+(origin?'#find':'#glance');
    if(original && ['en','es','fr','ko'].includes(lang())){
      original.querySelector('span').textContent=word({en:'Home',es:'Inicio',fr:'Accueil',ko:'홈'});
    }
    if(origin){
      for(const link of document.querySelectorAll('main a[href],header .toolnav a[href]'))address(link,origin);
    }
  }
  document.querySelector('header').before(nav);
  document.body.classList.add('hs-tool');
  refresh();
  menu.addEventListener('change',refresh);
  if(origin){
    // Include links created by an editor after it loads.
    document.addEventListener('click',e=>{
      const link=e.target.closest?.('a[href]');
      if(link)address(link,origin);
    },true);
  }
  const measure=()=>document.documentElement.style.setProperty('--hs-offset',nav.offsetHeight+12+'px');
  if(window.ResizeObserver)new ResizeObserver(measure).observe(nav);
  measure();
  if(origin && fragment()){
    const target=get(fragment());
    if(target){
      for(let n=target;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;
      if(!target.matches('summary,a,button,input,select,textarea,[tabindex]'))target.tabIndex=-1;
      requestAnimationFrame(()=>focusOn(target));
    }
  }
})();
