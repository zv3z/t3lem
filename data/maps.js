/* خرائط المفاهيم — مستخرجة من لوحات المنهج */
window.MAPS_DATA = [
{p:1,title:'التصيّد والهندسة الاجتماعية',en:'Phishing & Social Engineering',domain:'d2',type:'cover',icon:'🎣',sections:[{title:'الكلاس الثالث',color:'pink',items:['أساليب الاحتيال والخداع الإلكتروني','استهداف نقاط ضعف البشر','الهندسة الاجتماعية Social Engineering']}]},

{p:2,title:'المتجهات البشرية',en:'Human Vectors',domain:'d2',type:'note',icon:'👥',sections:[
{title:'التصيّد الاحتيالي',color:'pink',items:['Phishing — بريد إلكتروني احتيالي','Smishing — رسائل SMS','Vishing — مكالمات صوتية','Spear Phishing — مستهدف','Whaling — استهداف المديرين']},
{title:'تقنيات أخرى',color:'blue',items:['Pharming — اختطاف DNS','Pretexting — انتحال هوية','Baiting — إغراء بمحتوى','Tailgating — الدخول خلف شخص','Shoulder Surfing — التلصص']}
],note:'الهجوم على البشر أسهل من الهجوم على الأنظمة'},

{p:3,title:'أدوات الهندسة الاجتماعية وتكتيكاتها',en:'SE Tactics & Tools',domain:'d2',type:'note',icon:'🕵️',sections:[
{title:'مراحل الهجوم',color:'pink',items:['1. الاستطلاع (Recon) — جمع معلومات','2. الإعداد — بناء السيناريو','3. التنفيذ — تنفيذ الخداع','4. الاستخراج — سرقة البيانات']},
{title:'التكتيكات الشائعة',color:'blue',items:['Pretexting — قصة مختلقة','Impersonation — انتحال هوية','Authority — ادعاء السلطة','Urgency — خلق شعور بالإلحاح','Familiarity — بناء الثقة']}
],note:'OSINT أداة أساسية في الاستطلاع'},

{p:4,title:'حقيبة الهندسة الاجتماعية',en:'SE Toolkit (SET)',domain:'d2',type:'note',icon:'🧰',sections:[
{title:'أنواع هجمات SET',color:'pink',items:['Spear Phishing — رسائل مخصصة','Clone Phishing — نسخ مواقع','Credential Harvesting — حصاد كلمات المرور','SMS Spoofing — انتحال هوية المُرسل']},
{title:'الحماية منها',color:'green',items:['التحقق من عنوان المُرسل','عدم النقر على روابط مجهولة','استخدام MFA','تدريب الموظفين']}
],note:'SET هي أداة مفتوحة المصدر مشروعة للاختبار'},

{p:5,title:'معنى التشفير',en:'What is Encryption',domain:'d1',type:'note',icon:'🔐',sections:[
{title:'المبدأ الأساسي',color:'blue',items:['Plaintext → تشفير بالمفتاح → Ciphertext','Ciphertext → فك التشفير بالمفتاح → Plaintext','المفتاح (Key) يتحكم في العملية']},
{title:'أنواع التشفير',color:'teal',items:['Symmetric — مفتاح واحد للتشفير والفك','Asymmetric — مفتاح عام + مفتاح خاص','Hashing — تحويل أحادي الاتجاه لا يُعكس']}
],note:'التشفير يحمي السرية (Confidentiality)'},

{p:6,title:'أداة CyberChef للتشفير',en:'CyberChef Tool',domain:'d1',type:'tool',icon:'🍳',sections:[
{title:'ما هي CyberChef؟',color:'teal',items:['أداة ويب مجانية من GCHQ','تدعم 300+ عملية تشفير وتحويل','تعمل في المتصفح بدون تثبيت']},
{title:'استخدامات شائعة',color:'blue',items:['Base64 Encode/Decode','AES Encrypt/Decrypt','MD5 / SHA Hashing','تحليل النصوص الثنائية والـ Hex']}
]},

{p:7,title:'عمليات CyberChef',en:'CyberChef Operations',domain:'d1',type:'tool',icon:'⚙️',sections:[
{title:'أنواع العمليات',color:'teal',items:['Encoding — ترميز البيانات (Base64, Hex)','Encryption — AES, DES, RSA','Hashing — MD5, SHA-1, SHA-256','Compression — ضغط وفك الضغط']}
]},

{p:8,title:'التشفير بنظام الباينري وكود ASCII',en:'Binary & ASCII Encoding',domain:'d1',type:'note',icon:'💻',sections:[
{title:'النظام الثنائي',color:'teal',items:['Binary: الأرقام 0 و 1 فقط','Bit = وحدة واحدة (0 أو 1)','Byte = 8 bits','أساس كل المعالجة الرقمية']},
{title:'ASCII',color:'blue',items:['American Standard Code for Information Interchange','128 حرف ورقم وعلامة','A = 65 (عشري) = 01000001 (ثنائي)','Unicode يدعم جميع لغات العالم']}
],note:'كل نص في الحاسوب هو سلسلة من 0 و 1'},

{p:9,title:'مفاهيم التشفير الأساسية',en:'Core Crypto Concepts',domain:'d1',type:'note',icon:'🔑',sections:[
{title:'المصطلحات',color:'teal',items:['Plaintext — النص الأصلي الواضح','Ciphertext — النص المشفر','Key — المفتاح السري','Algorithm — خوارزمية التشفير','Salt — قيمة عشوائية تُضاف للهاش']},
{title:'أنواع الهاش',color:'blue',items:['MD5 — 128 bit (قديم وضعيف)','SHA-1 — 160 bit (مهجور)','SHA-256 — 256 bit (آمن)','bcrypt — للكلمات المرور (مع salt)']}
],note:'الهاش أحادي الاتجاه: لا يمكن عكسه'},

{p:10,title:'التشفير المتماثل AES-128',en:'Symmetric Encryption AES',domain:'d1',type:'note',icon:'🔒',sections:[
{title:'خصائص AES',color:'teal',items:['Advanced Encryption Standard','مفتاح واحد للتشفير والفك','أطوال المفتاح: 128 / 192 / 256 bit','سريع جداً ومناسب للبيانات الكبيرة']},
{title:'أوضاع التشفير',color:'blue',items:['ECB — لكل كتلة مستقلة (ضعيف)','CBC — كل كتلة تعتمد على السابقة','GCM — مع التحقق من السلامة','CTR — عداد لكل كتلة']}
],note:'AES المعيار الأكثر استخداماً في العالم'},

{p:11,title:'أداة AESCrypt لتشفير الملفات',en:'AESCrypt Tool',domain:'d1',type:'tool',icon:'🗄️',sections:[
{title:'ما هي AESCrypt؟',color:'teal',items:['برنامج مجاني لتشفير الملفات','يستخدم AES-256','متوفر لـ Windows, Mac, Linux','سهل الاستخدام - تشفير بنقرة واحدة']}
]},

{p:12,title:'التشفير غير المتماثل RSA / ECC',en:'Asymmetric Encryption',domain:'d1',type:'note',icon:'🗝️',sections:[
{title:'كيف يعمل',color:'teal',items:['مفتاح عام (Public Key) — للتشفير','مفتاح خاص (Private Key) — لفك التشفير','يُشارك المفتاح العام بأمان مع الجميع','المفتاح الخاص سري للغاية']},
{title:'الخوارزميات',color:'blue',items:['RSA — الأكثر شيوعاً (2048-4096 bit)','ECC — أكفأ بمفاتيح أقصر','DSA — للتوقيع الرقمي فقط','Diffie-Hellman — تبادل المفاتيح']},
{title:'التوقيع الرقمي',color:'green',items:['يُثبت هوية المُرسل','يضمن سلامة البيانات','المُرسل يوقّع بمفتاحه الخاص','المُستقبل يتحقق بالمفتاح العام']}
],note:'RSA = بطيء، يُستخدم لتبادل مفاتيح AES'},

{p:13,title:'أمن العمليات',en:'Security Operations',domain:'d3',type:'cover',icon:'🛡️',sections:[
{title:'الكلاس الحادي عشر',color:'purple',items:['SIEM والمراقبة الأمنية','استجابة الحوادث','أدوات الكشف والتحليل']}
]},

{p:14,title:'مصادر التهديدات',en:'Threat Sources',domain:'d2',type:'note',icon:'⚠️',sections:[
{title:'الجهات الخارجية',color:'pink',items:['Nation-State — دول وحكومات (APT)','Organized Crime — الجريمة المنظمة','Hacktivist — مجموعات أيديولوجية','Script Kiddies — مبتدئون يستخدمون أدوات جاهزة']},
{title:'الجهات الداخلية',color:'orange',items:['Insider Threat — موظف ساخط أو مخترق','Negligence — إهمال غير مقصود','Competitor — منافس تجاري','Third Party — مزود خدمة خارجي']}
],note:'التهديدات الداخلية من أخطر التهديدات'},

{p:15,title:'منصة الثغرات الوطنية NVD',en:'National Vulnerability Database',domain:'d2',type:'note',icon:'🗂️',sections:[
{title:'ما هو NVD؟',color:'pink',items:['National Vulnerability Database','مستودع حكومي أمريكي (NIST)','يحتوي على جميع CVEs المعروفة','مجاني ومفتوح للعموم']},
{title:'CVSS — نظام التقييم',color:'blue',items:['مقياس من 0 إلى 10','0-3.9: Low منخفض','4.0-6.9: Medium متوسط','7.0-8.9: High عالي','9.0-10: Critical حرج']}
],note:'كل CVE له معرّف فريد: CVE-YYYY-NNNNN'},

{p:16,title:'المنصات مفتوحة المصدر مقابل المدفوعة',en:'Open Source vs Commercial',domain:'d5',type:'note',icon:'⚖️',sections:[
{title:'مفتوحة المصدر (FOSS)',color:'green',items:['مجانية بالكامل','مجتمع تطوير نشط','قابلة للتعديل والتخصيص','أمثلة: Kali Linux, Metasploit, Snort']},
{title:'المدفوعة (Commercial)',color:'blue',items:['دعم فني احترافي','SLA مضمون','واجهة سهلة الاستخدام','أمثلة: Nessus Pro, Splunk, CrowdStrike']}
],note:'كثير من المنصات تجمع بين النوعين'},

{p:17,title:'موجزات التهديد من جهات خارجية',en:'Threat Feeds',domain:'d2',type:'note',icon:'📡',sections:[
{title:'ما هي Threat Feeds؟',color:'pink',items:['تدفقات بيانات تهديد مستمرة','تحتوي على IOCs (مؤشرات الاختراق)','تُستخدم في SIEM والجدران النارية']},
{title:'أنواع المصادر',color:'blue',items:['Government: US-CERT, CISA, NCSC','Vendor: CrowdStrike, FireEye, IBM','Community: MISP, AlienVault OTX','Commercial: Recorded Future, Mandiant']},
{title:'مؤشرات IOC الشائعة',color:'orange',items:['IP addresses مشبوهة','Domain names خبيثة','File hashes للبرمجيات الخبيثة','URL patterns مشبوهة']}
],note:'IOC = Indicator of Compromise'},

{p:18,title:'نظام إدارة معلومات وأحداث الأمن',en:'SIEM System',domain:'d4',type:'note',icon:'📊',sections:[
{title:'وظائف SIEM',color:'green',items:['جمع السجلات (Log Collection)','الترابط والتحليل (Correlation)','التنبيه الفوري (Alerting)','لوحات المراقبة (Dashboards)','تقارير الامتثال (Compliance)']},
{title:'أمثلة على SIEM',color:'blue',items:['Splunk — الأكثر شيوعاً','IBM QRadar','Microsoft Sentinel','Elastic SIEM','ArcSight']},
{title:'فوائد SIEM',color:'teal',items:['رؤية موحدة للأحداث الأمنية','اكتشاف التهديدات بسرعة','تقليل وقت الاستجابة','دليل جنائي رقمي']}
],note:'SIEM = Security Information & Event Management'},

{p:19,title:'الويب العميق والويب المظلم',en:'Deep Web & Dark Web',domain:'d2',type:'note',icon:'🌐',sections:[
{title:'طبقات الإنترنت',color:'pink',items:['Surface Web — 4% فقط (Google مُفهرس)','Deep Web — 96% (بنوك، بريد، أنظمة داخلية)','Dark Web — جزء من الـ Deep (يحتاج Tor)']},
{title:'الويب المظلم Dark Web',color:'orange',items:['يتطلب متصفح Tor','مجهول الهوية جزئياً','أسواق غير قانونية','منتديات هاكرز وبيع بيانات مسربة','أدوات هجوم معروضة للبيع']}
],note:'ليس كل الـ Dark Web غير قانوني — هناك استخدامات مشروعة'},

{p:20,title:'اختبار الاختراق',en:'Penetration Testing',domain:'d4',type:'note',icon:'🔍',sections:[
{title:'مراحل Pen Testing',color:'green',items:['1. Recon — جمع معلومات عن الهدف','2. Scanning — مسح الشبكة والثغرات','3. Exploitation — استغلال الثغرات','4. Post-Exploitation — توسيع الوصول','5. Reporting — تقرير الثغرات والتوصيات']},
{title:'أنواع الاختبار',color:'blue',items:['Black Box — بدون معرفة مسبقة','White Box — معرفة كاملة بالنظام','Gray Box — معرفة جزئية']},
{title:'أنواع الفرق',color:'teal',items:['Red Team — يهاجم','Blue Team — يدافع','Purple Team — التعاون بين الاثنين']}
],note:'يجب وجود إذن قانوني مكتوب قبل أي اختبار'},

{p:21,title:'قواعد الاختبار وإطار العمل',en:'Rules of Engagement',domain:'d4',type:'note',icon:'📋',sections:[
{title:'Rules of Engagement',color:'green',items:['نطاق الاختبار (Scope) المحدد','الأنظمة المسموح باختبارها','الأساليب المسموح باستخدامها','جدول الاختبار الزمني','جهات الاتصال في الطوارئ']},
{title:'أطر العمل',color:'blue',items:['PTES — Penetration Testing Standard','OWASP Testing Guide','NIST SP 800-115','MITRE ATT&CK Framework']}
],note:'Rules of Engagement = عقد قانوني للاختبار'},

{p:22,title:'الثغرات والمخاطر الشائعة CVE / SCAP',en:'CVE & SCAP',domain:'d2',type:'note',icon:'🐛',sections:[
{title:'CVE — Common Vulnerabilities',color:'pink',items:['معيار تسمية الثغرات عالمياً','Format: CVE-YYYY-NNNNN','مثال: CVE-2021-44228 (Log4Shell)','يُدار من قِبَل MITRE']},
{title:'SCAP — Security Content',color:'orange',items:['Security Content Automation Protocol','لأتمتة إدارة الثغرات','XCCDF — تنسيق قواعد الامتثال','OVAL — قواعد التحقق من الثغرات']},
{title:'CVSS Score',color:'blue',items:['0.0 — None: لا خطر','1.0-3.9 — Low','4.0-6.9 — Medium','7.0-8.9 — High','9.0-10.0 — Critical']}
]},

{p:23,title:'تفاصيل نظام تسجيل CVSS',en:'CVSS Scoring Details',domain:'d2',type:'note',icon:'📈',sections:[
{title:'متجه CVSS Vector',color:'pink',items:['AV: Attack Vector (شبكة/محلي/جسدي)','AC: Attack Complexity (منخفض/عالي)','PR: Privileges Required (لا/منخفض/عالي)','UI: User Interaction (مطلوب/لا)','S: Scope (محدود/غير محدود)']},
{title:'التأثير',color:'orange',items:['C: Confidentiality Impact','I: Integrity Impact','A: Availability Impact','كل منها: None / Low / High']}
],note:'كلما ارتفع الـ CVSS كلما زادت الخطورة'},

{p:24,title:'طرق إصلاح الثغرات الأمنية',en:'Vulnerability Remediation',domain:'d4',type:'note',icon:'🔧',sections:[
{title:'خيارات المعالجة',color:'green',items:['Patch — تطبيق التحديث الأمني','Workaround — حل مؤقت بدون تحديث','Mitigate — تقليل التأثير بضوابط إضافية','Accept — قبول الخطر الحسابي الواعي','Remediate — حل جذري للمشكلة']},
{title:'أولويات المعالجة',color:'blue',items:['Critical + Exploited = أولوية قصوى','High = معالجة سريعة','Medium = ضمن دورة التحديث العادية','Low = جدولة مستقبلية']}
],note:'التصحيح يجب اختباره قبل النشر في الإنتاج'},

{p:25,title:'دورة حياة إدارة الثغرات',en:'Vulnerability Management Lifecycle',domain:'d4',type:'note',icon:'🔄',sections:[
{title:'المراحل الأساسية',color:'green',items:['1. Discover — اكتشاف الأصول والثغرات','2. Prioritize — تحديد الأولويات بـ CVSS','3. Assess — تقييم التأثير على البيزنس','4. Report — إبلاغ الفرق المعنية','5. Remediate — التصحيح والتحقق','6. Verify — التحقق من نجاح المعالجة']}
],note:'Vulnerability Management = عملية مستمرة وليست أحادية'},

{p:26,title:'تحسين قدرات أمان الشبكة',en:'Network Security Enhancement',domain:'d4',type:'note',icon:'🌐',sections:[
{title:'أدوات الحماية',color:'green',items:['IDS — كشف الاختراق','IPS — منع الاختراق','WAF — جدار حماية تطبيقات','DLP — منع تسرب البيانات','SIEM — مراقبة ومتابعة السجلات']},
{title:'تقنيات الشبكة الآمنة',color:'blue',items:['Network Segmentation — تقسيم الشبكة','VLAN — شبكات افتراضية معزولة','Zero Trust — لا ثقة بدون تحقق','Micro-segmentation — تقسيم دقيق']}
]},

{p:27,title:'أدوات فحص الثغرات',en:'Vulnerability Scanning Tools',domain:'d4',type:'note',icon:'🔭',sections:[
{title:'أدوات شائعة',color:'green',items:['Nessus — فحص الثغرات الأكثر شيوعاً','OpenVAS — بديل مفتوح المصدر','Qualys — سحابي ومتكامل','Rapid7 InsightVM — تحليل متقدم','Nmap — مسح المنافذ والشبكة']},
{title:'ما تكشفه الأدوات',color:'blue',items:['المنافذ المفتوحة (Open Ports)','الخدمات والإصدارات (Versions)','الثغرات المعروفة (Known Vulns)','الإعدادات الخاطئة (Misconfigs)']}
],note:'الفحص المنتظم يكشف الثغرات قبل المهاجمين'},

{p:28,title:'معايير القياس وأدلة التكوين الآمن',en:'Security Benchmarks',domain:'d5',type:'note',icon:'📏',sections:[
{title:'CIS Benchmarks',color:'yellow',items:['Center for Internet Security','أدلة تكوين آمن لكل نظام','Windows, Linux, Cloud, Network','مجانية للتحميل والاستخدام']},
{title:'DISA STIG',color:'blue',items:['Security Technical Implementation Guide','معايير وزارة الدفاع الأمريكية','إلزامية للأنظمة الحكومية الأمريكية','أكثر صرامة من CIS']},
{title:'NIST SP 800-53',color:'teal',items:['ضوابط الأمن الحكومي الأمريكي','800+ ضابط موزعة على 20 عائلة','أساس كثير من أطر الامتثال']}
]},

{p:29,title:'ضوابط CIS الأمنية',en:'CIS Controls',domain:'d5',type:'note',icon:'🛡️',sections:[
{title:'مجموعات التطبيق',color:'yellow',items:['IG1 — الأساسيات (للمؤسسات الصغيرة)','IG2 — متوسط (موارد وخبرة أعلى)','IG3 — متقدم (ضد APT والهجمات المعقدة)']},
{title:'أبرز الضوابط',color:'blue',items:['CIS-1: جرد الأجهزة والأصول','CIS-2: جرد البرمجيات','CIS-4: إعدادات آمنة','CIS-5: إدارة الحسابات','CIS-6: إدارة السجلات']}
],note:'ابدأ بـ IG1 ثم ارتقِ حسب الحاجة'},

{p:30,title:'هندسة الأمن',en:'Security Architecture',domain:'d3',type:'cover',icon:'🏗️',sections:[
{title:'الكلاس العاشر',color:'purple',items:['تصميم بنية الأمن','الشبكات والحوسبة السحابية','الثقة الصفرية وتقسيم الشبكة']}
]},

{p:31,title:'مناطق الأمان في الشبكة',en:'Security Zones',domain:'d3',type:'note',icon:'🗺️',sections:[
{title:'أنواع المناطق',color:'purple',items:['External — الإنترنت (خارج جدار الحماية)','DMZ — المنطقة المحايدة (خوادم عامة)','Internal — الشبكة الداخلية','Restricted — منطقة عالية السرية']},
{title:'DMZ',color:'blue',items:['Demilitarized Zone','تستضيف: Web Server, Mail Server, DNS','معزولة عن الشبكة الداخلية','أول خط للدفاع عن الخدمات العامة']}
],note:'DMZ = طبقة حماية إضافية بين الخارج والداخل'},

{p:32,title:'الفرق بين لينكس ويونكس',en:'Linux vs Unix',domain:'d5',type:'note',icon:'🐧',sections:[
{title:'Unix',color:'yellow',items:['نظام تشغيل الستينيات (Bell Labs)','مملوك تجارياً (في أغلب إصداراته)','Solaris, HP-UX, AIX, macOS','أساس كل أنظمة التشغيل الحديثة']},
{title:'Linux',color:'green',items:['مفتوح المصدر (GNU/Linux)','يعمل على كل الأجهزة','توزيعات: Ubuntu, RHEL, Debian, Kali','يُستخدم في 90%+ من خوادم الإنترنت']},
{title:'أوجه الشبه',color:'blue',items:['نفس الفلسفة والمبادئ','نفس الأوامر الأساسية','نفس نظام الملفات الهرمي']}
],note:'Linux = نواة (Kernel) والتوزيعة تضيف الباقي'},

{p:33,title:'أمان نظام لينكس',en:'Linux Security',domain:'d5',type:'note',icon:'🔒',sections:[
{title:'أوامر أمنية أساسية',color:'green',items:['chmod — تغيير صلاحيات الملفات','chown — تغيير مالك الملف','sudo — تنفيذ كأمر إداري','passwd — تغيير كلمة المرور','ssh — اتصال آمن عن بعد']},
{title:'ضوابط الأمان',color:'blue',items:['UFW / iptables — جدار حماية','SELinux / AppArmor — تحكم بالوصول','auditd — تسجيل الأحداث','Fail2ban — حماية من هجمات التخمين','cron — جدولة فحوصات الأمان']}
]},

{p:34,title:'ثغرات أنظمة التشغيل',en:'OS Vulnerabilities',domain:'d2',type:'note',icon:'💣',sections:[
{title:'Shellshock',color:'pink',items:['ثغرة في GNU Bash (2014)','تسمح بتنفيذ أوامر عشوائية','تأثر: Linux, Mac, Unix servers','CVE-2014-6271']},
{title:'Heartbleed',color:'orange',items:['ثغرة في OpenSSL (2014)','تسرّب الذاكرة من الخوادم','يمكن سرقة المفاتيح والكلمات','CVE-2014-0160','أثرت على 17% من خوادم الإنترنت']},
{title:'أمثلة أخرى',color:'blue',items:['EternalBlue (SMB) — WannaCry','PrintNightmare — Windows Print Spooler','Log4Shell — Log4j RCE']}
],note:'ثغرات OS تحتاج تحديثاً فورياً'},

{p:35,title:'ثغرات اليوم الصفري',en:'Zero-Day Vulnerabilities',domain:'d2',type:'note',icon:'⏱️',sections:[
{title:'ما هي Zero-Day؟',color:'pink',items:['ثغرة غير معروفة للمصنّع','لا يوجد تصحيح (Patch) بعد','المهاجم يعلم بها قبل المدافع','استغلالها يسمى Zero-Day Exploit']},
{title:'دورة الحياة',color:'orange',items:['اكتشاف الثغرة → استغلالها','إبلاغ المصنّع → تطوير التصحيح','نشر التصحيح → تطبيقه','الفترة بين الاكتشاف والتصحيح أخطر لحظة']}
],note:'Zero-day في السوق السوداء تساوي ملايين الدولارات'},

{p:36,title:'أدوات فحص الثغرات',en:'Vuln Scanning Tools',domain:'d2',type:'note',icon:'🔍',sections:[
{title:'Nmap',color:'pink',items:['فحص المنافذ المفتوحة','الكشف عن الخدمات والإصدارات','رسم خريطة الشبكة','مجاني ومفتوح المصدر']},
{title:'Metasploit',color:'orange',items:['إطار عمل اختبار الاختراق','يحتوي على آلاف الـ Exploits','Kali Linux يتضمنه افتراضياً','للاستخدام الأخلاقي المرخّص فقط']}
],note:'هذه الأدوات للاستخدام المرخّص فقط'},

{p:37,title:'إدارة التحديثات الأمنية',en:'Patch Management',domain:'d2',type:'note',icon:'📅',sections:[
{title:'Patch Tuesday',color:'pink',items:['Microsoft تُطلق تحديثاتها كل ثلاثاء ثانٍ','يحتوي على إصلاحات أمنية','يجب اختباره قبل النشر','التأخر = تعرض للخطر']},
{title:'أولويات التحديث',color:'blue',items:['Out-of-Band — طارئ فوري','Critical — خلال أيام','High — خلال أسبوع','Medium/Low — دورة عادية']}
]},

{p:38,title:'هجمات التطبيقات السحابية',en:'Cloud App Attacks',domain:'d3',type:'note',icon:'☁️',sections:[
{title:'هجمات شائعة',color:'purple',items:['SQL Injection — حقن قواعد البيانات','XSS — حقن سكريبت عبر المتصفح','SSRF — طلبات خادم داخلية','API Abuse — إساءة استخدام API','IDOR — وصول غير مصرح عبر الـ ID']},
{title:'حماية التطبيقات',color:'blue',items:['WAF — جدار تطبيق الويب','Input Validation — التحقق من المدخلات','HTTPS فقط بشهادة TLS','OAuth 2.0 / OpenID Connect','Rate Limiting — تحديد معدل الطلبات']}
],note:'OWASP Top 10 — أشهر ثغرات تطبيقات الويب'},

{p:39,title:'OWASP Top 10',en:'OWASP Top 10 Vulnerabilities',domain:'d3',type:'note',icon:'🏆',sections:[
{title:'أخطر 10 ثغرات (2021)',color:'purple',items:['A01: Broken Access Control','A02: Cryptographic Failures','A03: Injection (SQL, LDAP, OS)','A04: Insecure Design','A05: Security Misconfiguration']},
{title:'الثغرات 6-10',color:'orange',items:['A06: Vulnerable Components','A07: Auth & Session Failures','A08: Software Integrity Failures','A09: Logging & Monitoring Failures','A10: Server-Side Request Forgery']}
],note:'OWASP = Open Web Application Security Project'},

{p:40,title:'أمان واجهات برمجة التطبيقات',en:'API Security',domain:'d3',type:'note',icon:'🔌',sections:[
{title:'تهديدات API',color:'purple',items:['Broken Object Level Auth (BOLA/IDOR)','Excessive Data Exposure','Rate Limiting مفقود','Injection عبر API','Authentication ضعيف']},
{title:'حماية API',color:'green',items:['API Keys + OAuth 2.0','Rate Limiting / Throttling','Input Validation والتحقق','HTTPS وتشفير البيانات','API Gateway للمراقبة']}
]},

{p:41,title:'أمان الحاويات',en:'Container Security',domain:'d3',type:'note',icon:'📦',sections:[
{title:'مخاطر Docker / K8s',color:'purple',items:['صور غير موثوقة (Untrusted Images)','Container Escape — الخروج من الحاوية','عدم عزل الموارد بشكل صحيح','أسرار مضمّنة في الصور (Secrets)']},
{title:'ممارسات الأمان',color:'blue',items:['استخدام صور رسمية موثّقة','فحص الصور (Trivy, Snyk)','RBAC في Kubernetes','Secrets Manager بدلاً من ملفات .env','Network Policies للعزل']}
],note:'Kubernetes RBAC = التحكم في صلاحيات الـ Pods'},

{p:42,title:'التحقق من الاستعادة',en:'Recovery Validation',domain:'d3',type:'note',icon:'✅',sections:[
{title:'RTO و RPO',color:'purple',items:['RTO = Recovery Time Objective','وقت استعادة النظام المقبول','RPO = Recovery Point Objective','أقصى بيانات يمكن فقدانها']},
{title:'اختبار الاستعادة',color:'blue',items:['Tabletop Exercise — محاكاة نظرية','Functional Test — اختبار وظيفي','Full Interruption — اختبار كامل','Parallel Processing — تشغيل موازٍ']},
{title:'التحقق',color:'green',items:['التحقق من سلامة النسخ الاحتياطية','اختبار الاستعادة بشكل منتظم','توثيق نتائج الاختبار','تحديث خطط DR بناءً على النتائج']}
],note:'نسخة احتياطية غير مختبرة = لا نسخة احتياطية'},

{p:43,title:'استمرارية الأعمال',en:'Business Continuity Planning',domain:'d3',type:'note',icon:'🏢',sections:[
{title:'BCP — Business Continuity Plan',color:'purple',items:['يضمن استمرار العمل أثناء الأزمات','يشمل جميع العمليات الحيوية','يُحدَّث ويُختبر بانتظام']},
{title:'BIA — Business Impact Analysis',color:'blue',items:['تحديد العمليات الحيوية','حساب تكلفة التوقف','تحديد RTO و RPO لكل وظيفة','ترتيب أولويات الاستعادة']}
],note:'BCP = الوقاية من الانقطاع، DR = الاستعادة بعده'},

{p:44,title:'مواقع الاسترداد',en:'DR Site Types',domain:'d3',type:'note',icon:'🏭',sections:[
{title:'أنواع مواقع DR',color:'purple',items:['Hot Site — جاهز فوراً (تكلفة عالية)','Warm Site — جاهز في ساعات','Cold Site — يحتاج إعداد (أيام/أسابيع)']},
{title:'الفرق',color:'blue',items:['Hot: نسخ متطابقة + بيانات محدّثة لحظياً','Warm: أجهزة جاهزة + بيانات شبه محدّثة','Cold: مكان فارغ + معدات تحتاج تهيئة']},
{title:'الاختيار',color:'green',items:['RTO قصير → Hot Site','RTO متوسط → Warm Site','تكلفة محدودة → Cold Site']}
]},

{p:45,title:'استراتيجيات النسخ الاحتياطي',en:'Backup Strategies',domain:'d3',type:'note',icon:'💾',sections:[
{title:'قاعدة 3-2-1',color:'purple',items:['3 نسخ من البيانات','على 2 وسيطَي تخزين مختلفَين','1 نسخة خارج الموقع (Offsite/Cloud)']},
{title:'أنواع النسخ',color:'blue',items:['Full Backup — نسخة كاملة (بطيئة/ضخمة)','Incremental — التغييرات منذ آخر نسخة','Differential — التغييرات منذ آخر Full','Continuous — نسخ مستمر (CDP)']}
],note:'اختبر استعادة النسخ الاحتياطية بانتظام'},

{p:46,title:'التدمير الآمن للبيانات',en:'Secure Data Destruction',domain:'d3',type:'note',icon:'🗑️',sections:[
{title:'طرق التدمير المادي',color:'purple',items:['Shredding — تمزيق الأقراص','Degaussing — مغنطة لمحو البيانات','Incineration — الحرق الكامل','Drilling — ثقب الـ Hard Drive']},
{title:'التدمير البرمجي',color:'blue',items:['Overwriting — الكتابة فوق البيانات 7+ مرات','DBAN — برنامج محو معروف','DoD 5220.22-M — معيار الوزارة الأمريكية','Cryptographic Erasure — حذف مفتاح التشفير']}
],note:'حذف الملف = لا يحذف البيانات من القرص'},

{p:47,title:'تصنيف البيانات',en:'Data Classification',domain:'d3',type:'note',icon:'🏷️',sections:[
{title:'مستويات التصنيف (حكومي)',color:'purple',items:['Unclassified — غير مصنف','Confidential — سري','Secret — سري للغاية','Top Secret — بالغ السرية']},
{title:'مستويات التصنيف (تجاري)',color:'blue',items:['Public — عام','Internal — داخلي','Confidential — سري','Restricted — مقيد']},
{title:'لماذا التصنيف؟',color:'green',items:['تطبيق ضوابط حماية مناسبة','تحديد من يمكنه الوصول','الامتثال للوائح القانونية']}
]},

{p:48,title:'منع تسرب البيانات DLP',en:'Data Loss Prevention',domain:'d3',type:'note',icon:'🚫',sections:[
{title:'ما هو DLP؟',color:'purple',items:['حماية البيانات من التسرب غير المقصود','يراقب: البريد، الويب، USB، الطباعة','يُصنّف البيانات ويطبّق سياسات']},
{title:'أنواع DLP',color:'blue',items:['Network DLP — على حركة البيانات','Endpoint DLP — على الأجهزة','Cloud DLP — في البيئة السحابية','Email DLP — للبريد الإلكتروني']}
],note:'DLP يمنع الكارثة قبل حدوثها'},

{p:49,title:'سياسات الاحتفاظ بالبيانات',en:'Data Retention Policies',domain:'d3',type:'note',icon:'📂',sections:[
{title:'أهداف سياسة الاحتفاظ',color:'purple',items:['تحديد مدة حفظ البيانات','الامتثال للمتطلبات القانونية','تقليل التكلفة بحذف غير الضروري','حماية الخصوصية (GDPR)']},
{title:'متطلبات قانونية شائعة',color:'blue',items:['GDPR — حماية بيانات الأوروبيين','HIPAA — بيانات طبية (6 سنوات)','PCI DSS — بيانات بطاقات الدفع','SOX — سجلات مالية (7 سنوات)']}
]},

{p:50,title:'التوافر العالي',en:'High Availability',domain:'d3',type:'note',icon:'⬆️',sections:[
{title:'مفهوم HA',color:'purple',items:['High Availability = 99.9%+ Uptime','القضاء على نقاط الفشل الوحيدة (SPOF)','النظام يستمر عند فشل مكوّن واحد']},
{title:'تقنيات HA',color:'blue',items:['Clustering — مجموعة خوادم','Load Balancing — توزيع الحمل','Failover — التبديل التلقائي عند الفشل','Redundancy — تكرار المكونات الحيوية']},
{title:'مستويات التوافر',color:'green',items:['99% = 87.6 ساعة انقطاع/سنة','99.9% = 8.7 ساعات/سنة','99.99% = 52 دقيقة/سنة','99.999% = 5 دقائق/سنة (Five 9s)']}
],note:'Five Nines = 99.999% uptime المعيار الذهبي'},

{p:51,title:'موازنة الحمل',en:'Load Balancing',domain:'d3',type:'note',icon:'⚖️',sections:[
{title:'خوارزميات التوزيع',color:'purple',items:['Round Robin — توزيع دوري متساوٍ','Least Connections — أقل عدد اتصالات','IP Hash — ربط العميل بخادم ثابت','Weighted — أوزان مختلفة للخوادم']},
{title:'أنواع Load Balancers',color:'blue',items:['Hardware LB — أجهزة مخصصة','Software LB — برمجي (HAProxy, Nginx)','Cloud LB — AWS ELB, Azure LB','Layer 4 vs Layer 7']}
]},

{p:52,title:'أنواع التجميع',en:'Clustering Types',domain:'d3',type:'note',icon:'🖧',sections:[
{title:'Active-Active',color:'purple',items:['جميع الخوادم تعمل في آن واحد','توزيع الحمل على الجميع','أعلى كفاءة واستخداماً للموارد','استعادة فورية عند فشل خادم']},
{title:'Active-Passive',color:'blue',items:['خادم رئيسي + خادم احتياطي','الاحتياطي في وضع الانتظار','يتولى العمل فقط عند فشل الرئيسي','أبسط وأقل تكلفة']}
]},

{p:53,title:'تحمّل الأعطال مقابل التوافر العالي',en:'Fault Tolerance vs High Availability',domain:'d3',type:'note',icon:'🛡️',sections:[
{title:'Fault Tolerance',color:'purple',items:['يعمل بشكل طبيعي حتى عند فشل مكوّن','لا يوجد أي انقطاع في الخدمة','أغلى تكلفة وتعقيداً','مثال: نظام الطائرات وأنظمة الصواريخ']},
{title:'High Availability',color:'blue',items:['يسمح بانقطاع قصير جداً عند الفشل','الاستعادة التلقائية السريعة','تكلفة معقولة','مثال: خوادم الويب والتطبيقات']}
]},

{p:54,title:'العمليات الأمنية',en:'Security Operations',domain:'d4',type:'cover',icon:'🔭',sections:[
{title:'الكلاس الثامن',color:'green',items:['مركز عمليات الأمن (SOC)','SIEM والمراقبة المستمرة','اختبار الاختراق وتقييم الثغرات']}
]},

{p:55,title:'مركز عمليات الأمن',en:'Security Operations Center (SOC)',domain:'d4',type:'note',icon:'🏢',sections:[
{title:'مستويات SOC',color:'green',items:['L1 Analyst — الفرز الأولي للتنبيهات','L2 Analyst — تحقيق معمّق','L3 Expert — هجمات متقدمة وـ APT','Manager — إدارة العمليات والتقارير']},
{title:'مهام SOC',color:'blue',items:['مراقبة الأحداث الأمنية 24/7','الاستجابة للحوادث (IR)','صيد التهديدات (Threat Hunting)','التحليل الجنائي الرقمي (DFIR)']}
],note:'SOC يعمل 24/7/365 بلا انقطاع'},

{p:56,title:'حماية الأصول وثالوث CIA',en:'Asset Protection & CIA Triad',domain:'d1',type:'note',icon:'🛡️',sections:[
{title:'ثالوث CIA',color:'teal',items:['Confidentiality — السرية: منع الوصول غير المصرح','Integrity — السلامة: ضمان عدم التعديل','Availability — التوافر: ضمان الوصول عند الحاجة']},
{title:'تصنيف الأصول',color:'blue',items:['Data Assets — بيانات ومعلومات','Hardware Assets — أجهزة ومعدات','Software Assets — برمجيات وتطبيقات','Human Assets — الموظفون والمستخدمون']}
],note:'CIA Triad = أساس كل نظام أمن معلومات'},

{p:57,title:'عوامل المصادقة',en:'Authentication Factors',domain:'d1',type:'note',icon:'🔑',sections:[
{title:'أنواع العوامل',color:'teal',items:['Something You Know — كلمة المرور / PIN','Something You Have — OTP / بطاقة ذكية','Something You Are — بصمة / وجه / قزحية','Somewhere You Are — موقع جغرافي','Something You Do — نمط الكتابة']},
{title:'MFA — متعدد العوامل',color:'blue',items:['استخدام عاملين أو أكثر','يجمع بين عوامل مختلفة','أقوى بكثير من كلمة المرور فقط','TOTP: Google Authenticator, Authy']}
],note:'SMS كعامل ثانٍ ضعيف — FIDO2 أفضل'},

{p:58,title:'المصادقة متعددة العوامل MFA',en:'Multi-Factor Authentication',domain:'d1',type:'note',icon:'📱',sections:[
{title:'أنواع MFA',color:'teal',items:['TOTP — كلمة مرور لمرة واحدة مؤقتة','FIDO2 / WebAuthn — مفتاح أمان فيزيائي','Push Notification — إشعار للهاتف','Biometric — بصمة الإصبع / الوجه','SMS OTP — (أقل أماناً)']},
{title:'مقاومة Phishing',color:'green',items:['FIDO2 مقاوم للتصيّد بالكامل','TOTP قابل للتصيّد جزئياً','SMS قابل للاختراق (SIM Swap)','Push مقاوم إذا تحقّق المستخدم']}
],note:'يجب تفعيل MFA على كل الحسابات الحساسة'},

{p:59,title:'إطار عمل AAA',en:'AAA Framework',domain:'d1',type:'note',icon:'🔐',sections:[
{title:'مكونات AAA',color:'teal',items:['Authentication — التحقق من الهوية: من أنت؟','Authorization — التفويض: ماذا تستطيع أن تفعل؟','Accounting — المحاسبة: ما الذي فعلته؟']},
{title:'بروتوكولات AAA',color:'blue',items:['RADIUS — مركزي للشبكات','TACACS+ — أكثر أماناً من RADIUS','Diameter — الجيل الجديد من RADIUS','Kerberos — المصادقة في Active Directory']}
],note:'Accounting = تسجيل الجلسات والأنشطة'},

{p:60,title:'الدخول الموحد والاتحاد',en:'SSO & Federation',domain:'d1',type:'note',icon:'🌐',sections:[
{title:'SSO — Single Sign-On',color:'teal',items:['تسجيل دخول واحد لجميع التطبيقات','يقلل عدد كلمات المرور','SAML 2.0 — للشركات (XML)','OAuth 2.0 — للتطبيقات الحديثة','OpenID Connect — فوق OAuth 2.0']},
{title:'Identity Federation',color:'blue',items:['ربط هويات بين منظمات مختلفة','مثال: تسجيل بحساب Google في تطبيق آخر','Federated Identity Management','Trust بين Identity Providers']}
],note:'SSO مريح للمستخدم وخطير إذا اختُرق'},

{p:61,title:'إدارة الوصول المميز',en:'Privileged Access Management',domain:'d1',type:'note',icon:'👑',sections:[
{title:'PAM — Privileged Access',color:'teal',items:['التحكم في حسابات Admin و Root','Just-in-Time (JIT) Access','Privileged Session Recording','Password Vaulting']},
{title:'Least Privilege',color:'blue',items:['منح أدنى صلاحيات ضرورية فقط','تقليل سطح الهجوم','Need-to-Know Basis','مراجعة دورية للصلاحيات']}
],note:'حسابات Admin = هدف رئيسي للمهاجمين'},

{p:62,title:'إدارة الأجهزة المحمولة واكتشاف الأصول السحابية',en:'MDM & Cloud Asset Discovery',domain:'d3',type:'note',icon:'📱',sections:[
{title:'MDM — Mobile Device Management',color:'purple',items:['تسجيل الجهاز (Enrollment)','تطبيق السياسات عن بعد','قفل ومسح الجهاز عن بعد','تشفير التخزين إلزامي','فصل بيانات العمل والشخصية']},
{title:'Cloud Asset Discovery',color:'blue',items:['اكتشاف جميع الأصول السحابية','CSPM — Cloud Security Posture','Shadow IT — أصول غير معتمدة','إدارة المخاطر السحابية']}
],note:'Shadow IT = استخدام أدوات سحابية بدون علم IT'},

{p:63,title:'سياسات BYOD',en:'BYOD Policies',domain:'d3',type:'note',icon:'💼',sections:[
{title:'BYOD — Bring Your Own Device',color:'purple',items:['الموظف يستخدم جهازه الشخصي','يزيد المرونة والإنتاجية','يُعقّد إدارة الأمن','يتطلب سياسة واضحة']},
{title:'ضوابط BYOD',color:'blue',items:['MDM على الجهاز الشخصي','MAM — إدارة التطبيقات فقط','Containerization — فصل بيانات العمل','VPN للوصول لموارد الشركة','اتفاقية استخدام (AUP)']}
]},

{p:64,title:'تهديدات أمان الجوال',en:'Mobile Security Threats',domain:'d3',type:'note',icon:'⚠️',sections:[
{title:'تهديدات شائعة',color:'purple',items:['Malicious Apps — تطبيقات خبيثة','Rogue Wi-Fi — شبكات مزيفة','Phishing via SMS (Smishing)','Man-in-the-Middle على الشبكة','Data Leakage من التطبيقات']},
{title:'الحماية',color:'green',items:['تحميل التطبيقات من المتاجر الرسمية فقط','تفعيل MFA','VPN على الشبكات العامة','تحديث النظام فور الإصدار','تجنب شبكات Wi-Fi المجهولة']}
]},

{p:65,title:'كسر الحماية والـ Rooting',en:'Jailbreaking & Rooting',domain:'d3',type:'note',icon:'🔓',sections:[
{title:'تعريفات',color:'purple',items:['Jailbreak — كسر حماية iOS','Rooting — الحصول على صلاحيات Root في Android','كلاهما يُزيل قيود المصنّع','يُتيح تثبيت تطبيقات غير رسمية']},
{title:'المخاطر',color:'orange',items:['إلغاء ضمان الجهاز','خسارة التحديثات الأمنية','مخاطر أمنية عالية جداً','تطبيقات خبيثة بدون رقابة','MDM يكتشف هذه الأجهزة']}
],note:'MDM يرفض تسجيل الأجهزة المكسورة الحماية'},

{p:66,title:'VPN على الجوال والتصفح الآمن',en:'Mobile VPN & Secure Browsing',domain:'d3',type:'note',icon:'🔐',sections:[
{title:'VPN للجوال',color:'purple',items:['يشفّر كل حركة البيانات','يخفي عنوان IP الحقيقي','Always-On VPN في بيئات العمل','أنواع: IPsec, SSL/TLS, WireGuard']},
{title:'التصفح الآمن',color:'blue',items:['HTTPS فقط (Certificate Pinning)','DNS over HTTPS (DoH)','متصفح آمن مُعتمد من الشركة','حجب المواقع غير المصرح بها']}
]},

{p:67,title:'تشفير الجوال والمسح عن بعد',en:'Mobile Encryption & Remote Wipe',domain:'d3',type:'note',icon:'📲',sections:[
{title:'تشفير الجهاز',color:'purple',items:['تشفير كامل للتخزين (FDE)','iOS: مشفّر افتراضياً','Android: مشفّر في الإصدارات الحديثة','يحمي البيانات عند السرقة']},
{title:'Remote Wipe',color:'orange',items:['مسح البيانات عن بعد','يُستخدم عند فقدان الجهاز أو سرقته','MDM يُنفّذها تلقائياً عند الإبلاغ','Selective Wipe — بيانات العمل فقط']}
]},

{p:68,title:'البنية التحتية للحوسبة السحابية',en:'Cloud Infrastructure',domain:'d3',type:'note',icon:'☁️',sections:[
{title:'نماذج الخدمة',color:'purple',items:['IaaS — بنية تحتية (VM, Storage, Network)','PaaS — منصة (Runtime, Database, Framework)','SaaS — تطبيق جاهز (Email, CRM, Office 365)','FaaS — وظائف (AWS Lambda, Azure Functions)']},
{title:'نموذج المسؤولية المشتركة',color:'blue',items:['CSP مسؤول عن: Data Center, Hardware, Hypervisor','IaaS: العميل يدير OS وما فوقه','PaaS: العميل يدير التطبيقات والبيانات','SaaS: العميل يدير البيانات والمستخدمين']}
],note:'Shared Responsibility = المسؤولية مشتركة'},

{p:69,title:'نماذج أمان السحابة',en:'Cloud Security Models',domain:'d3',type:'note',icon:'🔒',sections:[
{title:'موقع الخدمة',color:'purple',items:['Public Cloud — مزود عام (AWS, Azure, GCP)','Private Cloud — سحابة خاصة داخلية','Hybrid Cloud — مزيج من الاثنين','Multi-Cloud — مزودون متعددون']},
{title:'أمان السحابة',color:'blue',items:['CASB — Cloud Access Security Broker','CSPM — Cloud Security Posture Mgmt','CWPP — Cloud Workload Protection','Zero Trust في بيئة السحابة']}
]},

{p:70,title:'وسيط أمان الوصول السحابي',en:'CASB — Cloud Access Security Broker',domain:'d3',type:'note',icon:'🔎',sections:[
{title:'ما هو CASB؟',color:'purple',items:['وسيط بين المستخدم والتطبيق السحابي','يراقب ويتحكم في حركة البيانات','يكتشف Shadow IT','يطبّق سياسات DLP على السحابة']},
{title:'وضعيات CASB',color:'blue',items:['API Mode — يتصل مباشرة بالتطبيق','Proxy Mode — يمر عبره كل حركة','Forward Proxy — للمستخدمين الخارجيين','Reverse Proxy — للتطبيقات الخارجية']}
]},

{p:71,title:'إدارة وضعية أمان السحابة',en:'Cloud Security Posture Management',domain:'d3',type:'note',icon:'📊',sections:[
{title:'CSPM — ما يفعله',color:'purple',items:['فحص الإعدادات الخاطئة (Misconfigs)','مراجعة صلاحيات IAM','التحقق من الامتثال (CIS, NIST)','اكتشاف موارد عامة غير مقصودة','تنبيهات فورية للمشاكل']}
],note:'S3 Bucket مفتوح للعموم = أشهر مشكلة CSPM'},

{p:72,title:'أمان السحابة المتعددة',en:'Multi-Cloud Security',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'تحديات Multi-Cloud',color:'purple',items:['إدارة هويات متعددة','سياسات أمان مختلفة لكل CSP','رؤية موحّدة صعبة','تكاليف إدارة أعلى']},
{title:'الحلول',color:'blue',items:['CSPM موحّد (Prisma Cloud, Wiz)','Identity Federation عبر السحابات','Policy as Code (Terraform, OPA)','Centralized Logging و SIEM']}
]},

{p:73,title:'أمان تخزين السحابة',en:'Cloud Storage Security',domain:'d3',type:'note',icon:'🗄️',sections:[
{title:'مخاطر التخزين السحابي',color:'purple',items:['Misconfigured Permissions — صلاحيات خاطئة','Public Buckets — عامة بالخطأ','Data Exfiltration — سرقة البيانات','Ransomware في السحابة']},
{title:'الحماية',color:'green',items:['تشفير البيانات في حالة السكون','تشفير البيانات أثناء النقل (TLS)','MFA للوصول الإداري','Versioning + Object Lock','Audit Logging مفعّل']}
]},

{p:74,title:'الحوسبة بدون خوادم',en:'Serverless Computing',domain:'d3',type:'note',icon:'⚡',sections:[
{title:'ما هو Serverless؟',color:'purple',items:['FaaS — Function as a Service','تنفيذ كود بدون إدارة خوادم','يُحاسَب على الاستخدام الفعلي فقط','AWS Lambda, Azure Functions, GCP Cloud Run']},
{title:'مزايا وتحديات أمنية',color:'blue',items:['سطح هجوم أصغر (أقل خوادم)','تحديث تلقائي بدون تدخل','مخاطر: حقن الأكواد، تكوين IAM','Cold Start = نافذة هجوم محتملة']}
],note:'Shared responsibility في Serverless يختلف عن IaaS'},

{p:75,title:'أمان البنية المصغّرة',en:'Microservices Security',domain:'d3',type:'note',icon:'🔌',sections:[
{title:'تحديات Microservices',color:'purple',items:['اتصالات كثيرة بين الخدمات','Service-to-Service Authentication','API Gateway كنقطة دخول مركزية','Secrets Management معقّد']},
{title:'ممارسات الأمان',color:'blue',items:['mTLS — مصادقة متبادلة بين الخدمات','Service Mesh (Istio, Linkerd)','API Gateway + Rate Limiting','Centralized Secrets Manager (Vault)']}
]},

{p:76,title:'أمان تنسيق الحاويات',en:'Container Orchestration Security',domain:'d3',type:'note',icon:'📦',sections:[
{title:'Kubernetes Security',color:'purple',items:['RBAC — التحكم في صلاحيات الـ Pods','Network Policies — عزل الحاويات','Pod Security Standards','Secrets Encryption at Rest']},
{title:'أفضل الممارسات',color:'blue',items:['فحص الصور قبل النشر (Trivy, Snyk)','Non-root Container Users','Limit Resource Requests/Limits','Audit Logging مفعّل']}
]},

{p:77,title:'البنية التحتية كرمز',en:'Infrastructure as Code Security',domain:'d3',type:'note',icon:'💻',sections:[
{title:'IaC Security',color:'purple',items:['مسح Terraform / CloudFormation','كشف Misconfigs قبل النشر','Checkov, tfsec, KICS — أدوات فحص','Secrets لا تُخزّن في كود IaC']},
{title:'GitOps Security',color:'blue',items:['Branch Protection Rules','Code Review إلزامي','SAST في CI/CD Pipeline','Signed Commits (GPG)']}
]},

{p:78,title:'أمان خط أنابيب DevSecOps',en:'DevSecOps Pipeline',domain:'d3',type:'note',icon:'🔄',sections:[
{title:'مراحل الأمان في CI/CD',color:'purple',items:['SAST — فحص الكود الساكن (Sonar, Semgrep)','SCA — فحص المكتبات (Snyk, OWASP DC)','DAST — اختبار ديناميكي (OWASP ZAP)','Container Scan — فحص الصور','IAST — اختبار داخلي في Runtime']},
{title:'Shift Left Security',color:'blue',items:['نقل الأمان لمراحل مبكرة في التطوير','أرخص بكثير من الإصلاح اللاحق','Developer Security Training','Security as Code']}
],note:'DevSecOps = أمان مدمج في كل مرحلة'},

{p:79,title:'أدوات الأمان السحابية الأصيلة',en:'Cloud-Native Security Tools',domain:'d3',type:'note',icon:'🛡️',sections:[
{title:'فئات الأدوات',color:'purple',items:['CWPP — Cloud Workload Protection Platform','CSPM — Cloud Security Posture Management','CIEM — Cloud Infrastructure Entitlement Mgmt','CNAPP — منصة شاملة (دمج الكل)']},
{title:'أمثلة',color:'blue',items:['Wiz, Prisma Cloud, Defender for Cloud','Aqua Security, Lacework, Orca','Tenable Cloud Security, Snyk']}
]},

{p:80,title:'جدران الحماية للطبقة 4 والطبقة 7',en:'Layer 4 & Layer 7 Firewalls',domain:'d3',type:'note',icon:'🔥',sections:[
{title:'Firewall L4 — Stateful',color:'purple',items:['يعمل على طبقة النقل (Transport)','يفحص: IP, Port, TCP/UDP, State','يتتبع حالة الاتصال (Connection Table)','سريع ومناسب لحركة البيانات الكبيرة']},
{title:'Firewall L7 — Application',color:'blue',items:['يعمل على طبقة التطبيق','يفحص محتوى الحزمة (Deep Inspection)','يفهم HTTP, DNS, SMTP, SQL','يكشف الهجمات المخفية في البروتوكولات','NGFW = Next Generation Firewall']}
],note:'NGFW = L3+L4+L7 + IPS + App Control'},

{p:81,title:'IDS مقابل IPS',en:'IDS vs IPS',domain:'d3',type:'note',icon:'👁️',sections:[
{title:'IDS — Intrusion Detection',color:'purple',items:['يكتشف الهجمات ويُنبّه فقط','لا يوقف الهجوم (Passive)','HIDS — على الجهاز (Host-based)','NIDS — على الشبكة (Network-based)']},
{title:'IPS — Intrusion Prevention',color:'blue',items:['يكتشف ويوقف الهجوم (Active)','Inline — يمر كل ترافيك عبره','قد يحجب مرور شرعي (False Positive)','أكثر حماية من IDS']},
{title:'طرق الكشف',color:'green',items:['Signature-based — مقارنة بقاعدة بيانات','Anomaly-based — كشف الشذوذ','Behavior-based — تحليل السلوك']}
]},

{p:82,title:'جدار حماية تطبيقات الويب WAF',en:'Web Application Firewall',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'ما هو WAF؟',color:'purple',items:['يحمي تطبيقات الويب من الهجمات','يعمل على Layer 7 (HTTP/HTTPS)','يكشف: SQL Injection, XSS, CSRF','يحجب الروبوتات الخبيثة']},
{title:'أوضاع التشغيل',color:'blue',items:['Detection Mode — كشف بدون حجب','Prevention Mode — كشف وحجب فعلي','OWASP Core Rule Set (CRS)','Custom Rules للتطبيقات']}
],note:'WAF ≠ Firewall: WAF للتطبيقات، Firewall للشبكة'},

{p:83,title:'خوادم الوكيل Proxy',en:'Proxy Servers',domain:'d3',type:'note',icon:'🔄',sections:[
{title:'أنواع Proxy',color:'purple',items:['Forward Proxy — بين المستخدم والإنترنت','Reverse Proxy — بين الإنترنت والخادم','Transparent Proxy — مخفي عن المستخدم']},
{title:'وظائف Proxy',color:'blue',items:['تصفية المحتوى وحجب المواقع','الكشف عن محتوى ضار','تخزين مؤقت (Caching)','إخفاء هوية المستخدم','SSL Inspection / MITM للمراقبة']}
]},

{p:84,title:'تحليل حركة الشبكة',en:'Network Traffic Analysis',domain:'d3',type:'note',icon:'📡',sections:[
{title:'أدوات التحليل',color:'purple',items:['Wireshark — التقاط وتحليل الحزم','tcpdump — سطر أوامر','Zeek (Bro) — تحليل متقدم','NetworkMiner — جنائيات شبكية']},
{title:'ما نبحث عنه',color:'blue',items:['اتصالات غير معتادة','تشفير غير مصرح به','بيانات حساسة تُرسل خارجاً','Beaconing للـ C2 Servers','Port Scanning والفحوصات']}
]},

{p:85,title:'التخفيف من هجمات DDoS',en:'DDoS Mitigation',domain:'d3',type:'note',icon:'🛡️',sections:[
{title:'أنواع DDoS',color:'purple',items:['Volumetric — إغراق بالبيانات (Tbps)','Protocol — استنزاف موارد الخادم','Application Layer — هجمات L7 (HTTP Flood)']},
{title:'تقنيات التخفيف',color:'blue',items:['CDN + Anycast (Cloudflare, Akamai)','Rate Limiting على الطلبات','IP Reputation & Blacklisting','Traffic Scrubbing Centers','BGP Blackholing عند الطوارئ']}
],note:'DDoS يصل إلى 3+ Tbps في هجمات حديثة'},

{p:86,title:'بنية الوصول عن بُعد والثقة الصفرية',en:'Remote Access & Zero Trust',domain:'d3',type:'note',icon:'🔒',sections:[
{title:'Zero Trust المبادئ',color:'purple',items:['Never Trust, Always Verify','الكل مشبوه حتى يثبت العكس','التحقق من كل طلب وصول','Least Privilege دائماً','Assume Breach — افترض الاختراق']},
{title:'Zero Trust Architecture',color:'blue',items:['Identity Provider (IdP) مركزي','Device Health Verification','Microsegmentation','Continuous Monitoring والتحقق','ZTNA بدلاً من VPN التقليدي']}
],note:'Zero Trust ≠ منتج — هو فلسفة معمارية'},

{p:87,title:'أنواع الشبكة الافتراضية الخاصة VPN',en:'VPN Types',domain:'d3',type:'note',icon:'🔐',sections:[
{title:'أنواع VPN',color:'purple',items:['Site-to-Site — ربط مكاتب متعددة','Remote Access — وصول موظف من بعيد','Client-to-Site — اتصال فردي','Clientless SSL VPN — عبر المتصفح']},
{title:'بروتوكولات VPN',color:'blue',items:['IPsec — آمن ومعيار صناعي','SSL/TLS — يعمل على منفذ 443','WireGuard — أحدث وأسرع','OpenVPN — مفتوح المصدر']}
]},

{p:88,title:'النفق المقسّم في VPN',en:'Split Tunneling',domain:'d3',type:'note',icon:'✂️',sections:[
{title:'Split Tunneling',color:'purple',items:['جزء من الترافيك يمر عبر VPN','الباقي يذهب مباشرة للإنترنت','يزيد الأداء ويقلل الحمل على VPN']},
{title:'المخاطر الأمنية',color:'orange',items:['ترافيك خارج VPN غير محمي','قد تُستغل نقطة الاتصال المفتوحة','يُصعّب مراقبة كل الترافيك','Full Tunnel أكثر أماناً']}
],note:'Full Tunnel أفضل أمنياً رغم بطئه'},

{p:89,title:'أمان SD-WAN',en:'SD-WAN Security',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'ما هو SD-WAN؟',color:'purple',items:['Software-Defined Wide Area Network','يدير اتصالات الشبكة برمجياً','أرخص من MPLS التقليدي','مرن وقابل للتوسع']},
{title:'مزايا أمنية',color:'blue',items:['تشفير Overlay مدمج','Segmentation ديناميكي','رؤية مركزية لكل الفروع','Integration مع NGFW وـ SASE']}
]},

{p:90,title:'ZTNA مقابل VPN التقليدي',en:'ZTNA vs Traditional VPN',domain:'d3',type:'note',icon:'⚡',sections:[
{title:'VPN التقليدي',color:'orange',items:['يمنح وصولاً للشبكة كاملة','مبدأ "ثق بمن اتصل"','Lateral Movement سهل بعد الاختراق','لا يتحقق من صحة الجهاز']},
{title:'ZTNA',color:'green',items:['وصول لتطبيق محدد فقط','يتحقق من الهوية والجهاز والسياق','يمنع Lateral Movement','Continuous verification']}
],note:'ZTNA = الجيل القادم من VPN'},

{p:91,title:'التقسيم الدقيق للشبكة',en:'Microsegmentation',domain:'d3',type:'note',icon:'🔪',sections:[
{title:'مفهوم Microsegmentation',color:'purple',items:['تقسيم الشبكة لأجزاء صغيرة جداً','عزل Workloads فردية','حركة East-West مُتحكّم بها','بدون جدران حماية مادية تقليدية']},
{title:'التطبيق',color:'blue',items:['Software-defined Policy','VMware NSX, Illumio, Guardicore','Zero Trust East-West Traffic','يحد من انتشار الاختراق']}
]},

{p:92,title:'التحكم في الهوية والوصول في Zero Trust',en:'Identity in Zero Trust',domain:'d3',type:'note',icon:'🪪',sections:[
{title:'Identity-Centric Security',color:'purple',items:['الهوية هي محيط الأمان الجديد','كل وصول يبدأ بتحقق الهوية','Conditional Access Policies','Risk-based Authentication']},
{title:'تقنيات الهوية',color:'blue',items:['IdP — Identity Provider (Okta, Azure AD)','MFA إلزامي','Device Compliance Check','Behavior Analytics (UEBA)']}
]},

{p:93,title:'التحقق المستمر والمراقبة',en:'Continuous Verification',domain:'d3',type:'note',icon:'🔄',sections:[
{title:'Continuous Monitoring',color:'purple',items:['مراقبة مستمرة بعد منح الوصول','إعادة التقييم مع كل طلب جديد','Revoke Access عند الشذوذ','Session Recording للحسابات المميزة']},
{title:'أدوات وتقنيات',color:'blue',items:['SIEM — تحليل السجلات','UEBA — تحليل سلوك المستخدم','SOAR — استجابة آلية','PAM — مراقبة الجلسات المميزة']}
]},

{p:94,title:'العنوان الفريد: IP و MAC',en:'IP & MAC Addressing',domain:'d3',type:'note',icon:'🔢',sections:[
{title:'IPv4',color:'purple',items:['32-bit address = 4.3 مليار عنوان','تنسيق: 192.168.1.1','Private: 10.x, 172.16-31.x, 192.168.x']},
{title:'IPv6',color:'blue',items:['128-bit = 340 undecillion عنوان','تنسيق Hex: 2001:db8::1','لا يحتاج NAT','مدمج مع IPsec']},
{title:'MAC Address',color:'green',items:['48-bit = تعريف البطاقة الشبكية','تنسيق: AA:BB:CC:DD:EE:FF','أول 3 bytes = OUI (المصنّع)','ARP يربط IP بـ MAC']}
],note:'MAC = Layer 2، IP = Layer 3 في OSI'},

{p:95,title:'أمان DNS',en:'DNS Security',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'هجمات DNS',color:'purple',items:['DNS Cache Poisoning — تسميم الكاش','DNS Spoofing — انتحال DNS','DNS Tunneling — نفق بيانات عبر DNS','DGA — توليد نطاقات خبيثة تلقائياً']},
{title:'تقنيات الحماية',color:'blue',items:['DNSSEC — توقيع رقمي لـ DNS','DNS over HTTPS (DoH)','DNS over TLS (DoT)','RPZ — Response Policy Zone للحجب']}
]},

{p:96,title:'أمان DHCP',en:'DHCP Security',domain:'d3',type:'note',icon:'📋',sections:[
{title:'هجمات DHCP',color:'purple',items:['Rogue DHCP Server — خادم DHCP مزيف','DHCP Starvation — استنزاف العناوين المتاحة','يُستخدم في MITM attacks']},
{title:'الحماية',color:'blue',items:['DHCP Snooping — على المفاتيح (Switches)','Dynamic ARP Inspection (DAI)','IP Source Guard','تحديد عدد الـ DHCP Leases لكل منفذ']}
]},

{p:97,title:'بروتوكولات الشبكة الأساسية',en:'Core Network Protocols',domain:'d3',type:'note',icon:'📡',sections:[
{title:'TCP مقابل UDP',color:'purple',items:['TCP — موثوق: Handshake, ACK, يُعيد الإرسال','UDP — سريع: بدون تأكيد، يُستخدم في Streaming','TCP: HTTP, SMTP, SSH, FTP','UDP: DNS, DHCP, VoIP, Gaming']},
{title:'TCP 3-Way Handshake',color:'blue',items:['SYN → من العميل','SYN-ACK ← من الخادم','ACK → تأكيد التأسيس','SYN Flood = DDoS يستغل هذه المرحلة']}
]},

{p:98,title:'أرقام المنافذ الشائعة',en:'Common Port Numbers',domain:'d3',type:'note',icon:'🔌',sections:[
{title:'منافذ معروفة',color:'purple',items:['20/21 — FTP (نقل ملفات)','22 — SSH (اتصال آمن)','25 — SMTP (بريد إلكتروني)','53 — DNS','80 — HTTP','443 — HTTPS']},
{title:'منافذ أخرى',color:'blue',items:['3389 — RDP (سطح المكتب البعيد)','445 — SMB (مشاركة ملفات Windows)','3306 — MySQL','1433 — SQL Server','8080/8443 — HTTP/HTTPS بديل']}
],note:'Well-known Ports: 0-1023 (تحتاج صلاحية Admin)'},

{p:99,title:'نموذج TCP/IP وطبقاته',en:'TCP/IP Model',domain:'d3',type:'note',icon:'🏗️',sections:[
{title:'طبقات TCP/IP',color:'purple',items:['Application — HTTP, DNS, SMTP, FTP','Transport — TCP, UDP (Ports)','Internet — IP, ICMP, ARP','Network Access — Ethernet, Wi-Fi']},
{title:'مقارنة مع OSI',color:'blue',items:['TCP/IP = 4 طبقات عملية','OSI = 7 طبقات نظرية','Application في TCP/IP = L5+L6+L7 في OSI','في التطبيق الفعلي نستخدم TCP/IP']}
]},

{p:100,title:'نموذج OSI السبع طبقات',en:'OSI 7-Layer Model',domain:'d3',type:'note',icon:'📚',sections:[
{title:'الطبقات من الأسفل',color:'purple',items:['L1: Physical — كابلات وإشارات','L2: Data Link — MAC, Ethernet, Switching','L3: Network — IP, Routing','L4: Transport — TCP, UDP, Ports']},
{title:'الطبقات من الأعلى',color:'blue',items:['L5: Session — إدارة الجلسات','L6: Presentation — تشفير, ضغط, تنسيق','L7: Application — HTTP, DNS, FTP']}
],note:'Please Do Not Throw Sausage Pizza Away — حيلة الحفظ'},

{p:101,title:'بروتوكولات مراقبة الشبكة',en:'Network Monitoring Protocols',domain:'d3',type:'note',icon:'📊',sections:[
{title:'SNMP',color:'purple',items:['Simple Network Management Protocol','مراقبة الأجهزة الشبكية','MIB — قاعدة بيانات المعلومات','SNMP v3 — مشفّر وآمن (v1/v2 ضعيفان)']},
{title:'NetFlow & Syslog',color:'blue',items:['NetFlow — تحليل أنماط حركة البيانات','Syslog — تسجيل الأحداث (UDP 514)','IPFIX — معيار مفتوح مثل NetFlow','SNMP Traps — إشعارات فورية عند الحوادث']}
]},

{p:102,title:'قناع الشبكة الفرعية',en:'Subnet Mask & CIDR',domain:'d3',type:'note',icon:'🔢',sections:[
{title:'الشبكات الفرعية',color:'purple',items:['تقسيم شبكة كبيرة لشبكات أصغر','يُقلّل Broadcast Traffic','يُحسّن الأمان بالعزل','CIDR: 192.168.1.0/24']},
{title:'عناوين IP الخاصة',color:'blue',items:['10.0.0.0/8 — الفئة A','172.16.0.0/12 — الفئة B','192.168.0.0/16 — الفئة C','127.0.0.0/8 — Loopback']},
{title:'CIDR مفيد',color:'green',items:['/24 = 254 عنوان قابل للاستخدام','/25 = 126 عنوان','/26 = 62 عنوان','/30 = 2 عنوان (للروابط Point-to-Point)']}
]},

{p:103,title:'أمان VLAN والتكوين',en:'VLAN Security',domain:'d3',type:'note',icon:'🔀',sections:[
{title:'VLAN الأساسيات',color:'purple',items:['شبكة محلية افتراضية معزولة','تقسيم المنفذية دون أسلاك جديدة','Tagged (Trunk) vs Untagged (Access)','IEEE 802.1Q — معيار VLAN']},
{title:'هجمات VLAN',color:'orange',items:['VLAN Hopping — القفز بين VLANs','Double Tagging Attack','Rogue Trunk Port','الحماية: Disable DTP, Native VLAN غير VLAN 1']}
]},

{p:104,title:'أمان التوجيه',en:'Routing Security',domain:'d3',type:'note',icon:'🗺️',sections:[
{title:'هجمات على التوجيه',color:'purple',items:['BGP Hijacking — اختطاف مسارات BGP','Route Injection — حقن مسارات خاطئة','Blackhole Routing — توجيه للعدم']},
{title:'الحماية',color:'blue',items:['RPKI — التحقق من مصدر BGP','Route Filtering — تصفية المسارات','Authentication على بروتوكولات الـ Routing','BFD للكشف السريع عن فشل الاتصال']}
]},

{p:105,title:'معايير أمان الشبكات اللاسلكية',en:'Wireless Security Standards',domain:'d3',type:'note',icon:'📶',sections:[
{title:'تطور المعايير',color:'purple',items:['WEP — ضعيف جداً (مكسور) ❌','WPA — أفضل لكن ثغرات ❌','WPA2 — آمن (AES-CCMP) ✓','WPA3 — الأحدث والأكثر أماناً ✓✓']},
{title:'WPA3 مميزات',color:'green',items:['SAE بدلاً من PSK (مقاوم لـ Dictionary)','Forward Secrecy مدمج','192-bit Security Mode للشركات','Easy Connect للـ IoT']}
],note:'WEP = محظور باللوائح في بيئات PCI DSS'},

{p:106,title:'هجمات الشبكات اللاسلكية',en:'Wireless Attacks',domain:'d3',type:'note',icon:'📡',sections:[
{title:'هجمات شائعة',color:'purple',items:['Evil Twin — نقطة وصول مزيفة','Deauthentication Attack — إجبار على قطع الاتصال','WPS PIN Attack — ثغرة WPS','KRACK — ثغرة في WPA2 (2017)','Bluetooth Bluesnarfing/Bluejacking']},
{title:'الحماية',color:'blue',items:['WPA3 بدلاً من WPA2','تعطيل WPS تماماً','WIDS — Wireless IDS','VPN على الشبكات العامة','802.1X للمصادقة المؤسسية']}
]},

{p:107,title:'أمان Bluetooth',en:'Bluetooth Security',domain:'d3',type:'note',icon:'🔵',sections:[
{title:'هجمات Bluetooth',color:'purple',items:['Bluejacking — إرسال رسائل غير مرغوبة','Bluesnarfing — سرقة البيانات','Bluebugging — التحكم الكامل','BlueBorne — ثغرة 2017 (بدون إقران)']},
{title:'الحماية',color:'blue',items:['إيقاف Bluetooth عند عدم الحاجة','عدم الإقران في الأماكن العامة','تحديث الجهاز دائماً','Discoverable Mode فقط عند الحاجة']}
]},

{p:108,title:'أمان إنترنت الأشياء IoT',en:'IoT Security',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'تحديات IoT الأمنية',color:'purple',items:['أجهزة بكلمات مرور افتراضية','نادراً ما تُحدَّث أو تُرقَّع','موارد محدودة (لا يدعم TLS أحياناً)','بروتوكولات قديمة وغير آمنة','مليارات الأجهزة في العالم']},
{title:'الحماية',color:'blue',items:['تغيير كلمة المرور الافتراضية فوراً','فصل IoT في شبكة VLAN منفصلة','تعطيل الخدمات غير الضرورية','Network Monitoring للأجهزة','Firmware Updates بانتظام']}
],note:'Mirai Botnet استغل IoT لهجمات DDoS ضخمة'},

{p:109,title:'أدوات تشخيص الشبكة',en:'Network Diagnostic Tools',domain:'d3',type:'note',icon:'🔧',sections:[
{title:'أدوات أساسية',color:'purple',items:['ping — اختبار الوصول (ICMP Echo)','traceroute / tracert — تتبع المسار','nslookup / dig — استعلام DNS','netstat — اتصالات الشبكة النشطة','ipconfig / ifconfig — معلومات الواجهة']}
],note:'هذه الأدوات مدمجة في كل نظام تشغيل'},

{p:110,title:'الجدار الناري',en:'Firewall',domain:'d3',type:'note',icon:'🔥',sections:[
{title:'أنواع Firewalls',color:'purple',items:['Stateless — يفحص كل حزمة بشكل مستقل','Stateful — يتتبع حالة الاتصال','NGFW — الجيل التالي مع IPS و App Control','Host-based — على الجهاز نفسه']},
{title:'كيف تعمل القواعد',color:'blue',items:['Allow / Deny بناءً على: IP, Port, Protocol','Default Deny = "رفض كل شيء إلا المسموح"','Rules من الأعلى للأسفل (First Match)','Implicit Deny في نهاية القائمة']},
{title:'مناطق الجدار الناري',color:'green',items:['WAN Zone — الإنترنت الخارجي','DMZ Zone — الخوادم العامة','LAN Zone — الشبكة الداخلية']}
]},

{p:111,title:'بنية DMZ',en:'DMZ Architecture',domain:'d3',type:'note',icon:'🏗️',sections:[
{title:'ما هو DMZ؟',color:'purple',items:['Demilitarized Zone — المنطقة المحايدة','تستضيف الخوادم المكشوفة للعموم','معزولة عن الشبكة الداخلية','Web Server, Mail Server, DNS Server']},
{title:'بنيتان شائعتان',color:'blue',items:['Single Firewall — 3 interfaces (WAN, DMZ, LAN)','Dual Firewall — Screened Subnet','Dual أكثر أماناً من Single']}
],note:'Screened Subnet = أفضل ممارسة للـ DMZ'},

{p:112,title:'قوائم التحكم بالوصول ACL',en:'Access Control Lists',domain:'d3',type:'note',icon:'📋',sections:[
{title:'ACL الأساسيات',color:'purple',items:['قائمة قواعد Permit / Deny','تُطبَّق على واجهات الراوتر أو الجدار الناري','Standard ACL — يفلتر بالـ IP فقط (Cisco)','Extended ACL — IP + Port + Protocol']},
{title:'اتجاه التطبيق',color:'blue',items:['Inbound — قبل معالجة الحزمة','Outbound — بعد معالجتها','Implicit Deny في النهاية دائماً','ترتيب القواعد مهم جداً']}
]},

{p:113,title:'ترجمة عناوين الشبكة NAT',en:'NAT & PAT',domain:'d3',type:'note',icon:'🔄',sections:[
{title:'NAT — Network Address Translation',color:'purple',items:['يترجم العناوين الخاصة إلى عامة','يحمي الشبكة الداخلية (لا يُرى)','Static NAT — 1:1 mapping','Dynamic NAT — من Pool']},
{title:'PAT — Port Address Translation',color:'blue',items:['يُشاركات عنوان عام واحد بالـ Ports','الأكثر شيوعاً (NAT Overload)','يتيح لآلاف الأجهزة استخدام IP واحد']}
],note:'NAT/PAT لا يُعدّ ضابطاً أمنياً كافياً وحده'},

{p:114,title:'التحكم في الوصول للشبكة NAC',en:'Network Access Control',domain:'d3',type:'note',icon:'🚦',sections:[
{title:'NAC — ما يفعله',color:'purple',items:['يتحقق من الجهاز قبل السماح بالاتصال','يفحص: OS, Antivirus, Updates','يضع الأجهزة غير الممتثلة في Quarantine']},
{title:'تقنيات NAC',color:'blue',items:['802.1X — مصادقة على المنفذ','Agent-based — برنامج على الجهاز','Agentless — عبر الشبكة فقط','Cisco ISE, Aruba ClearPass, ForeScout']}
]},

{p:115,title:'MPLS والاتصال الآمن عبر WAN',en:'MPLS & Secure WAN',domain:'d3',type:'note',icon:'🌐',sections:[
{title:'MPLS',color:'purple',items:['Multiprotocol Label Switching','تحويل حزم سريع بالـ Labels','موثوق ومنخفض التأخير','مكلف — بديل: SD-WAN']},
{title:'خيارات WAN الآمنة',color:'blue',items:['MPLS — خط مخصص آمن','VPN over Internet — أقل تكلفة','SD-WAN — مرونة + أمان مدمج','Dark Fiber — للمنظمات الكبيرة']}
]},

{p:116,title:'SD-WAN مقابل WAN التقليدي',en:'SD-WAN vs Traditional WAN',domain:'d3',type:'note',icon:'⚡',sections:[
{title:'WAN التقليدي',color:'orange',items:['MPLS مكلف','يحتاج Hardware لكل فرع','تغييرات بطيئة','مرونة محدودة']},
{title:'SD-WAN',color:'green',items:['يستخدم الإنترنت العادي','إدارة مركزية برمجية','تشفير مدمج','تحويل تلقائي للمسارات','أوفر بكثير من MPLS']}
]},

{p:117,title:'موقع Have I Been Pwned',en:'Have I Been Pwned',domain:'d2',type:'tool',icon:'🔍',sections:[
{title:'ما هو HIBP؟',color:'pink',items:['تحقق إذا كان بريدك في تسريب بيانات','يضم مليارات الحسابات المسرّبة','haveibeenpwned.com — مجاني','API للشركات لحماية مستخدميهم']}
]},

{p:118,title:'سجل تسريبات البريد الإلكتروني',en:'Email Breach Records',domain:'d2',type:'tool',icon:'📧',sections:[
{title:'كيف تتحقق؟',color:'pink',items:['ادخل بريدك الإلكتروني','سيظهر في أي تسريب ظهر فيه','اسم التسريب وتاريخه والبيانات المسرّبة','غيّر كلمة المرور فوراً إذا ظهر اسمك']}
]},

{p:119,title:'سياسات كلمات المرور',en:'Password Policies',domain:'d1',type:'note',icon:'🔑',sections:[
{title:'متطلبات كلمة المرور القوية',color:'teal',items:['طول لا يقل عن 12 حرفاً','مزيج: أحرف كبيرة + صغيرة + أرقام + رموز','لا تحتوي على معلومات شخصية','غير موجودة في قواميس التخمين']},
{title:'سياسة إدارة كلمات المرور',color:'blue',items:['لا يُعاد استخدام آخر 10 كلمات مرور','انتهاء صلاحية كل 90 يوماً (أو بلا انتهاء مع MFA)','قفل الحساب بعد 5-10 محاولات فاشلة','تخزين بهاش bcrypt أو Argon2']}
]},

{p:120,title:'مديرو كلمات المرور',en:'Password Managers',domain:'d1',type:'note',icon:'🔐',sections:[
{title:'لماذا Password Manager؟',color:'teal',items:['تخزين كلمات مرور قوية وفريدة','لا حاجة لحفظها','توليد كلمات مرور عشوائية','ملء النماذج التلقائي']},
{title:'أمثلة',color:'blue',items:['Bitwarden — مفتوح المصدر ومجاني','1Password — للشركات والأفراد','KeePass — محلي بالكامل','Dashlane, LastPass — شائعة']}
],note:'كلمة مرور Master يجب أن تكون قوية جداً'},

{p:121,title:'هجمات حشو بيانات الاعتماد',en:'Credential Stuffing',domain:'d1',type:'note',icon:'💉',sections:[
{title:'Credential Stuffing',color:'teal',items:['استخدام بيانات مسرّبة لتسجيل الدخول','يعتمد على إعادة استخدام كلمات المرور','أدوات: OpenBullet, Sentry MBA','يُنفَّذ عبر بروكسيات لتجنب الحجب']},
{title:'الحماية',color:'green',items:['كلمة مرور فريدة لكل موقع','MFA على جميع الحسابات','Bot Detection وـ CAPTCHA','Rate Limiting وـ Account Lockout']}
]},

{p:122,title:'سياسات قفل الحسابات',en:'Account Lockout Policies',domain:'d1',type:'note',icon:'🔒',sections:[
{title:'إعدادات القفل',color:'teal',items:['Threshold — عدد المحاولات الفاشلة (5-10)','Duration — مدة القفل (15-30 دقيقة)','Observation Window — نافذة احتساب المحاولات','Reset Counter — إعادة العداد عند النجاح']},
{title:'الموازنة',color:'blue',items:['قفل قصير جداً = لا يُجدي ضد Brute Force','قفل طويل جداً = DoS للمستخدمين الشرعيين','Adaptive Lockout — ذكي بناءً على السلوك']}
]},

{p:123,title:'مصادقة Kerberos',en:'Kerberos Authentication',domain:'d1',type:'note',icon:'🎟️',sections:[
{title:'كيف يعمل Kerberos',color:'teal',items:['KDC — Key Distribution Center','AS — Authentication Server','TGS — Ticket Granting Service','TGT — Ticket Granting Ticket','Service Ticket — للوصول للخدمة']},
{title:'الخطوات',color:'blue',items:['1. العميل يطلب TGT من AS','2. AS يُصدر TGT (مشفّر)','3. العميل يُقدّم TGT للـ TGS','4. TGS يُصدر Service Ticket','5. العميل يصل للخدمة بـ Service Ticket']}
],note:'Kerberos = بروتوكول المصادقة في Active Directory'},

{p:124,title:'LDAP وأمان Active Directory',en:'LDAP & Active Directory Security',domain:'d1',type:'note',icon:'📁',sections:[
{title:'LDAP',color:'teal',items:['Lightweight Directory Access Protocol','بروتوكول الوصول لقواعد البيانات الدليلية','Port 389 (أو 636 لـ LDAPS)','يُستخدم مع Active Directory']},
{title:'Active Directory أمان',color:'blue',items:['Group Policy Objects (GPO) للتحكم','Protected Users Security Group','Fine-Grained Password Policies','AD Tiering: Tier 0/1/2','Monitoring: لأحداث 4624, 4625, 4648']}
]},

{p:125,title:'بروتوكولات RADIUS و TACACS+',en:'RADIUS & TACACS+',domain:'d1',type:'note',icon:'📡',sections:[
{title:'RADIUS',color:'teal',items:['Remote Authentication Dial-In User Service','يجمع Authentication + Authorization (معاً)','يُشفّر كلمة المرور فقط','UDP 1812 (Auth), 1813 (Accounting)','شائع في: Wi-Fi Enterprise, VPN']},
{title:'TACACS+',color:'blue',items:['Terminal Access Controller AC System','يُفصل Auth + Author + Accounting','يُشفّر الحزمة كاملاً (أأمن)','TCP 49','مثالي لإدارة أجهزة الشبكة (Cisco)']}
],note:'TACACS+ أكثر أماناً من RADIUS'},

{p:126,title:'هيكل البنية التحتية للمفاتيح العامة PKI',en:'PKI Hierarchy',domain:'d1',type:'note',icon:'🏛️',sections:[
{title:'PKI — البنية',color:'teal',items:['Root CA — جذر الثقة (أعلى مستوى)','Intermediate CA — وسيط (طبقة منتصف)','Issuing CA — يُصدر شهادات للمستخدمين','Certificate Revocation: CRL و OCSP']},
{title:'سلسلة الثقة',color:'blue',items:['Trust Chain من Leaf إلى Root CA','المتصفح يثق بـ Root CAs المُثبّتة مسبقاً','Self-Signed لا تُثق به تلقائياً','CT Logs — شفافية إصدار الشهادات']}
]},

{p:127,title:'الشهادات الرقمية X.509',en:'Digital Certificates X.509',domain:'d1',type:'note',icon:'📜',sections:[
{title:'محتوى الشهادة',color:'teal',items:['Subject — مَن صدرت له الشهادة','Issuer — مَن أصدرها (CA)','Validity — مدة الصلاحية','Public Key — المفتاح العام','Signature — توقيع الـ CA']},
{title:'أنواع الشهادات',color:'blue',items:['DV — Domain Validation (أسرع وأرخص)','OV — Organization Validation','EV — Extended Validation (أعلى ثقة)','Wildcard — *.domain.com']}
],note:'HTTPS يتطلب شهادة TLS صالحة من CA موثوق'},

{p:128,title:'أنواع ووظائف الضوابط الأمنية',en:'Security Control Types & Functions',domain:'d1',type:'note',icon:'🎛️',sections:[
{title:'وظائف الضوابط',color:'teal',items:['Preventive — تمنع الحوادث (جدار ناري)','Detective — تكشف الحوادث (SIEM, IDS)','Corrective — تصحّح بعد الحادثة (DR)','Deterrent — تثبّط المهاجم (كاميرات)','Compensating — بديل عن ضابط آخر']},
{title:'أنواع الضوابط',color:'blue',items:['Technical — برمجية وتقنية (Firewall, MFA)','Administrative — إجراءات وسياسات (Policies)','Physical — مادية (أقفال, حراسة, CCTV)']}
],note:'ضوابط متعددة = دفاع متعدد الطبقات (Defense in Depth)'},

{p:129,title:'أطر العمل الأمنية',en:'Security Frameworks',domain:'d1',type:'note',icon:'📐',sections:[
{title:'أطر عمل رئيسية',color:'teal',items:['ISO 27001 — إدارة أمن المعلومات','NIST CSF — إطار الأمن السيبراني','SOC 2 — ثقة في خدمات السحابة','COBIT — حوكمة تقنية المعلومات','CIS Controls — ضوابط عملية قابلة للتطبيق']},
{title:'الاختيار',color:'blue',items:['ISO 27001 — للمنظمات الدولية','NIST CSF — للمنظمات الأمريكية والحكومية','SOC 2 — لمزودي SaaS','PCI DSS — لمعالجي الدفع']}
]},

{p:130,title:'إدارة المخاطر',en:'Risk Management',domain:'d1',type:'note',icon:'⚠️',sections:[
{title:'عملية إدارة المخاطر',color:'teal',items:['1. Identify — تحديد المخاطر','2. Assess — تقييم الاحتمالية والتأثير','3. Treat — اختيار طريقة المعالجة','4. Monitor — مراقبة المخاطر المتبقية']},
{title:'معادلة الخطر',color:'blue',items:['Risk = Threat × Vulnerability × Impact','Likelihood (احتمالية) × Impact (تأثير)','Inherent Risk — قبل الضوابط','Residual Risk — بعد تطبيق الضوابط']}
],note:'لا يوجد خطر صفري — الهدف تقليل الخطر'},

{p:131,title:'خيارات معالجة المخاطر',en:'Risk Treatment Options',domain:'d1',type:'note',icon:'🎯',sections:[
{title:'الخيارات الأربعة',color:'teal',items:['Avoid — تجنب النشاط الذي يُولّد الخطر','Transfer — نقله للتأمين أو طرف ثالث','Mitigate — تقليل الاحتمالية أو التأثير','Accept — قبول الخطر الواعي والمحسوب']},
{title:'Risk Appetite',color:'blue',items:['مستوى الخطر المقبول للمنظمة','يختلف حسب القطاع والحجم','Risk Tolerance — الحدود المقبولة','Risk Threshold — نقطة التدخل الإلزامي']}
]},

{p:132,title:'تحليل الأثر على الأعمال',en:'Business Impact Analysis (BIA)',domain:'d1',type:'note',icon:'📊',sections:[
{title:'هدف BIA',color:'teal',items:['تحديد الوظائف الحيوية للأعمال','حساب تكلفة توقف كل وظيفة','تحديد RTO وـ RPO لكل وظيفة','ترتيب أولويات الاستعادة عند الكارثة']},
{title:'نتائج BIA',color:'blue',items:['قائمة بالعمليات الحيوية','MTD — Maximum Tolerable Downtime','تكلفة التوقف بالساعة','الاعتماديات بين الأنظمة']}
],note:'BIA = أساس خطة DR وـ BCP'},

{p:133,title:'السياسات الأمنية',en:'Security Policies',domain:'d1',type:'note',icon:'📄',sections:[
{title:'أنواع السياسات الرئيسية',color:'teal',items:['AUP — Acceptable Use Policy','Data Classification Policy','Incident Response Policy','Password Policy','Remote Access Policy','BYOD Policy']},
{title:'هيكل السياسة',color:'blue',items:['Purpose — الهدف','Scope — النطاق','Policy Statement — النص','Procedures — الإجراءات','Enforcement — التطبيق والعقوبات']}
]},

{p:134,title:'متطلبات الامتثال التنظيمي',en:'Compliance Requirements',domain:'d1',type:'note',icon:'⚖️',sections:[
{title:'لوائح رئيسية',color:'teal',items:['GDPR — حماية بيانات الأوروبيين (غرامة 4% من الإيراد)','HIPAA — خصوصية البيانات الطبية الأمريكية','PCI DSS — أمان بطاقات الدفع','SOX — الشفافية المالية للشركات المدرجة']},
{title:'متطلبات الامتثال',color:'blue',items:['تقييم دوري للمخاطر','ضوابط أمنية موثّقة','تدريب الموظفين','سجلات للأدلة والتدقيق','إشعار الاختراق خلال 72 ساعة (GDPR)']}
]},

{p:135,title:'DevOps',en:'Development + Operations',domain:'d4',type:'note',icon:'🔄',sections:[
{title:'ما هو DevOps؟',color:'green',items:['دمج التطوير (Dev) مع العمليات (Ops)','ثقافة التعاون والأتمتة','CI/CD — التسليم المستمر والتكامل المستمر','تسريع دورة التطوير والنشر']},
{title:'أدوات DevOps',color:'blue',items:['CI/CD: Jenkins, GitLab CI, GitHub Actions','Containers: Docker, Kubernetes','IaC: Terraform, Ansible, Chef','Monitoring: Prometheus, Grafana, Datadog']},
{title:'فوائد DevOps',color:'teal',items:['تسريع وصول المنتج للسوق','تقليل الأخطاء بالأتمتة','تحسين التعاون بين الفرق','استجابة أسرع للمشاكل']}
],note:'DevSecOps = DevOps + دمج الأمان منذ البداية'},

{p:136,title:'مقارنة أنواع التهديدات',en:'Threat Types Comparison',domain:'d2',type:'note',icon:'⚔️',sections:[
{title:'أنواع التهديدات',color:'pink',items:['Malware — برمجيات خبيثة (فيروس، دودة، حصان طروادة)','Phishing — تصيّد احتيالي لسرقة بيانات','DoS/DDoS — تعطيل الخدمة','MitM — التنصت على الاتصالات']},
{title:'أنواع أخرى',color:'orange',items:['Insider Threat — تهديد داخلي','SQL Injection — حقن قواعد البيانات','Zero-Day — استغلال ثغرات غير معروفة','Ransomware — تشفير البيانات وطلب فدية']}
]},

{p:137,title:'DevSecOps',en:'Development + Security + Operations',domain:'d4',type:'note',icon:'🛡️',sections:[
{title:'ما هو DevSecOps؟',color:'green',items:['دمج الأمان في كل مرحلة من DevOps','Security as Code — الأمان كرمز','Shift Left — اكتشاف الثغرات مبكراً','الجميع مسؤول عن الأمان']},
{title:'مراحل الأمان',color:'blue',items:['Plan: Threat Modeling','Code: SAST, Linting','Build: SCA, Dependency Check','Test: DAST, Pen Testing','Deploy: Config Scan, IaC Scan','Operate: SIEM, Runtime Protection']}
],note:'DevSecOps يقلل تكلفة الإصلاح 6 أضعاف مقارنة بالإصلاح البعدي'},

{p:138,title:'الثغرة والتهديد والمخاطر',en:'Risk = Impact × Likelihood',domain:'d2',type:'note',icon:'📐',sections:[
{title:'المكونات',color:'pink',items:['Threat — مصدر الخطر المحتمل','Vulnerability — نقطة الضعف في النظام','Impact — حجم الضرر عند الاستغلال','Likelihood — احتمالية حدوث الهجوم']},
{title:'المعادلة',color:'orange',items:['Risk = Threat × Vulnerability × Impact','أو: Risk = Likelihood × Impact','CVSS يقيس الـ Severity','Risk Matrix (Low/Medium/High/Critical)']}
],note:'كلما زاد الـ Impact والـ Likelihood = خطر أعلى'},

{p:139,title:'التهديد المتقدم المستمر APT',en:'Advanced Persistent Threat',domain:'d2',type:'note',icon:'🎯',sections:[
{title:'ما هو APT؟',color:'pink',items:['مجموعة متطورة ومدعومة (حكومات / جرائم منظمة)','هجوم مستمر وممتد (أشهر/سنوات)','هدف محدد ودقيق (مؤسسات حيوية)','يتجنب الكشف بذكاء']},
{title:'مراحل APT',color:'orange',items:['1. Recon — جمع معلومات تفصيلية','2. Initial Access — الدخول الأول (Spear Phishing)','3. Establish Foothold — تثبيت الوجود','4. Escalate Privileges — رفع الصلاحيات','5. Lateral Movement — الانتشار','6. Exfiltration — سرقة البيانات']},
{title:'أمثلة معروفة',color:'blue',items:['APT28 (Fancy Bear) — روسيا','APT41 — الصين','Lazarus Group — كوريا الشمالية','Stuxnet — ضد إيران']}
],note:'APT يختلف عن هجوم عادي في التعقيد والمدة'},

{p:140,title:'الهاكرز والهاكتيفيست',en:'Hackers & Hacktivists',domain:'d2',type:'note',icon:'💻',sections:[
{title:'أنواع الهاكرز',color:'pink',items:['White Hat — أخلاقي، بإذن قانوني','Black Hat — خبيث، غير قانوني','Gray Hat — وسط (أحياناً بدون إذن)','Script Kiddie — يستخدم أدوات جاهزة']},
{title:'الهاكتيفيست',color:'orange',items:['مدفوع بأيديولوجيا أو سياسة','يستخدم الهجمات لنشر رسالة','Anonymous — أشهر مجموعة','هجماتهم: DDoS، Website Defacement']}
],note:'الأخلاقي (Ethical Hacker) = CEH / OSCP'},

{p:141,title:'سطح الهجوم وطرق الهجوم',en:'Attack Surface & Threat Vectors',domain:'d2',type:'note',icon:'🎯',sections:[
{title:'Attack Surface',color:'pink',items:['مجموع نقاط الدخول المحتملة للمهاجم','كلما كان أصغر كان أأمن','يشمل: منافذ مفتوحة، خدمات، مستخدمين','Attack Surface Management (ASM)']},
{title:'Threat Vectors',color:'orange',items:['Email — أكثر الطرق شيوعاً','Web Browser — تصفح مواقع خبيثة','USB — أجهزة خارجية','Network — اختراق الشبكة','Supply Chain — اختراق سلسلة الإمداد','Insider — موظف داخلي']}
],note:'تقليل Attack Surface يقلل فرص الهجوم'},

{p:142,title:'البحث عن شهادة CompTIA Security+',en:'CompTIA Security+ Search',domain:'d5',type:'tool',icon:'🔎',sections:[
{title:'أهداف الشهادة SY0-701',color:'yellow',items:['المجال 1: المفاهيم العامة (12%)','المجال 2: التهديدات والثغرات (22%)','المجال 3: هندسة الأمن (18%)','المجال 4: العمليات الأمنية (28%)','المجال 5: إدارة البرنامج (20%)']}
]},

{p:143,title:'صفحة شهادة Security+ الرسمية',en:'CompTIA Security+ Official Page',domain:'d5',type:'tool',icon:'🏆',sections:[
{title:'معلومات الامتحان',color:'yellow',items:['عدد الأسئلة: 90 سؤال كحد أقصى','وقت الامتحان: 90 دقيقة','درجة النجاح: 750 من 900','تكلفة: ~392 دولار','نوع الأسئلة: MCQ + PBQ']}
]},

{p:144,title:'نصائح الامتحان وأهداف الاختبار',en:'Exam Tips & Objectives',domain:'d5',type:'note',icon:'📝',sections:[
{title:'استراتيجية الدراسة',color:'yellow',items:['اقرأ أهداف CompTIA الرسمية أولاً','ركّز على المجال 4 (28%)','حلّ أسئلة Practice Tests','اختبر نفسك على PBQ (سيناريو عملي)','راجع المصطلحات الإنجليزية']},
{title:'نصائح يوم الامتحان',color:'blue',items:['أجب على الأسئلة السهلة أولاً','علّم PBQ للنهاية إذا أخذ وقتاً','لا تترك سؤالاً دون إجابة','اقرأ السؤال بعناية (Trick Questions)']}
]},

{p:145,title:'المسارات المهنية بعد Security+',en:'Career Paths After Security+',domain:'d5',type:'note',icon:'🚀',sections:[
{title:'مسارات مهنية',color:'yellow',items:['Security Analyst — محلل أمني','SOC Analyst (L1/L2)','Penetration Tester','Security Engineer','Cloud Security Specialist']},
{title:'شهادات متقدمة بعدها',color:'blue',items:['CEH — Certified Ethical Hacker','CySA+ — CompTIA Cybersecurity Analyst','CISSP — للمتمرسين (5 سنوات خبرة)','OSCP — اختبار الاختراق العملي']}
]},

{p:146,title:'معلومات التسجيل في الامتحان',en:'Exam Registration Info',domain:'d5',type:'note',icon:'📋',sections:[
{title:'طريقة التسجيل',color:'yellow',items:['عبر موقع CompTIA.org','أو عبر Pearson VUE','اختر مركز اختبار أو Online Proctored','Voucher متاح للحصول على خصم']},
{title:'متطلبات مقترحة',color:'blue',items:['خبرة سنتان في IT (مقترح)','شهادة CompTIA A+ / Network+ (مفيدة)','دراسة 3-6 أشهر بجدية']}
]},

{p:147,title:'إحصائيات الهجمات الداخلية والخارجية',en:'Insider vs External Attack Stats',domain:'d2',type:'note',icon:'📊',sections:[
{title:'الهجمات الداخلية',color:'pink',items:['تمثل 60-80% من الحوادث الأمنية','الموظف الساخط أو المهمل','الوصول المميز (Admin) الخطير','صعبة الكشف لأن صاحبها يملك صلاحيات']},
{title:'الهجمات الخارجية',color:'orange',items:['تمثل 20-40% من الحوادث','يتطلب اختراق الدفاعات الخارجية','أسهل كشفاً من الداخلية','غالباً تبدأ بـ Phishing أو Exploit']}
],note:'الداخلي أكثر خطورة لأنه يعرف الأنظمة'},

{p:148,title:'الفرق بين الأمن والأمن السيبراني',en:'Security vs Cybersecurity',domain:'d1',type:'note',icon:'🛡️',sections:[
{title:'الأمن العام (Security)',color:'teal',items:['حماية الأصول من جميع التهديدات','يشمل: الأمن المادي والمنطقي والبشري','الهدف: حماية CIA للأصول','أوسع نطاقاً من الأمن السيبراني']},
{title:'الأمن السيبراني (Cybersecurity)',color:'blue',items:['حماية الأنظمة الرقمية والمعلومات','يُركّز على التهديدات الإلكترونية','يشمل: الشبكات، الأنظمة، التطبيقات','جزء من الأمن العام الشامل']}
],note:'Cybersecurity ⊂ Information Security ⊂ Security'},

{p:149,title:'ما هو معنى CIA في الأمن السيبراني',en:'CIA Triad Explained',domain:'d1',type:'note',icon:'🔺',sections:[
{title:'ثالوث الأمن CIA',color:'teal',items:['CIA = مثلث الأمن الأساسي','أساس حماية المعلومات','يتكون من 3 عناصر مترابطة']},
{title:'الثلاثة عناصر',color:'blue',items:['Confidentiality — السرية: حماية المعلومات من الوصول غير المصرح','Integrity — السلامة: التأكد أن البيانات لم تُعدَّل','Availability — التوافر: توفر البيانات والنظام وقت الحاجة']},
{title:'أمثلة عملية',color:'green',items:['السرية: كلمات المرور والتشفير','السلامة: التحقق من الملفات (Hash)','التوافر: جدار ناري وعدم انقطاع']}
],note:'CIA = سرية + سلامة + توافر'},

{p:150,title:'إطار عمل الأمن السيبراني NIST',en:'NIST Cybersecurity Framework',domain:'d1',type:'note',icon:'📐',sections:[
{title:'ما هو NIST CSF؟',color:'teal',items:['مجموعة قواعد ومعايير وإجراءات','تُستخدم لتنظيم وحماية الأنظمة والمعلومات','أشهر إطار عمل: NIST Cybersecurity Framework']},
{title:'المراحل الخمس',color:'blue',items:['1. Identify التحديد — معرفة الأجهزة والأنظمة والمخاطر','2. Protect الحماية — كلمات مرور وتشفير والتحكم في الوصول','3. Detect الاكتشاف — أنظمة المراقبة لاكتشاف الهجمات','4. Respond الاستجابة — التعامل مع الهجوم عند حدوثه','5. Recover التعافي — إرجاع النظام للعمل واستعادة البيانات']}
],note:'إطار العمل = تحديد ← حماية ← اكتشاف ← استجابة ← تعافي'},

{p:151,title:'الفرق بين Red Team وBlue Team',en:'Red Team vs Blue Team',domain:'d4',type:'note',icon:'⚔️',sections:[
{title:'Blue Team — الفريق الأزرق',color:'blue',items:['دفاع وحماية','مسؤول عن الدفاع والحماية من الهجمات','يُراقب الشبكة ويكتشف الاختراقات','يُصلح الثغرات ويمنع الهجوم','يعني: حماية + مراقبة + استجابة']},
{title:'Red Team — الفريق الأحمر',color:'pink',items:['هجوم واختبار','مسؤول عن الهجوم والاختبار','يحاول اختراق النظام بشكل أخلاقي','يكشف الثغرات قبل المخترقين الحقيقيين','يعني: هجوم + اختبار + كشف الثغرات']},
{title:'الهدف المشترك',color:'green',items:['تحسين أمن الأنظمة وحماية المعلومات','Blue يدافع (يحمي النظام)','Red يهاجم (يجرب الاختراق)']}
],note:'Purple Team = Red + Blue يعملان معاً'},

{p:152,title:'مفردات الأمن السيبراني',en:'Cybersecurity Vocabulary',domain:'d1',type:'note',icon:'📖',sections:[
{title:'مصطلحات أساسية',color:'teal',items:['Digital Transformation — التحول الرقمي','Cyber Attacks — الهجمات الإلكترونية','Vulnerability — الثغرة','Exploitation — استغلال الثغرة']},
{title:'مصطلحات متقدمة',color:'blue',items:['Information Security — أمن المعلومات','Unauthorized Access — دخول غير مصرح به','Infosec — اختصار أمن المعلومات','Processed / Transferred / Stored — معالجة / نقل / تخزين البيانات']}
]},

{p:153,title:'نهاية المحاضرة الأولى',en:'End of Lecture 1',domain:'d1',type:'cover',icon:'👏',sections:[
{title:'ملاحظة',color:'teal',items:['انتهت المحاضرة الأولى من منهج CompTIA Security+','تشمل: المفاهيم الأساسية، CIA، التشفير، التهديدات','تابع للمحاضرات القادمة']}
]},

{p:154,title:'تقييم إمكانيات أمان نقطة النهاية',en:'Endpoint Security Assessment',domain:'d4',type:'note',icon:'🔬',sections:[
{title:'ما هو التقييم؟',color:'green',items:['فحص وتقييم أجهزة المستخدمين','التأكد من قدرتها على التصدي للتهديدات','اكتشاف الثغرات والاستجابة لها']},
{title:'مكونات التقييم',color:'blue',items:['التحديثات الأمنية (Patch Management)','التحكم بالوصول (Access Control)','كشف التهديدات والاستجابة (EDR/XDR)','مكافحة البرمجيات الخبيثة','كشف السلوكيات المشبوهة']},
{title:'مؤشرات التقييم',color:'orange',items:['نسبة التحديثات المطبّقة','عدد الثغرات المكتشفة على الأجهزة','سرعة الاستجابة للحوادث']}
],note:'التقييم الدوري ضروري لتقليل المخاطر'},

{p:155,title:'Hardening — التقوية الأمنية',en:'System Hardening',domain:'d4',type:'note',icon:'🔒',sections:[
{title:'ما هو Hardening؟',color:'green',items:['تعزيز أمان الأنظمة والأجهزة','تقليل الثغرات وإزالة الإعدادات غير الضرورية','تقليل فرص الاختراق']},
{title:'الحماية',color:'blue',items:['تفعيل الجدار الناري (Firewall)','استخدام مضاد الفيروسات (Antivirus)','تشفير البيانات','النسخ الاحتياطي بانتظام']},
{title:'الإجراءات',color:'pink',items:['تحديث الأنظمة والتطبيقات','تعطيل الخدمات غير الضرورية','إغلاق المنافذ غير المستخدمة','تغيير الإعدادات الافتراضية (Default)']},
{title:'ضبط الوصول',color:'orange',items:['استخدام كلمات مرور قوية','تفعيل المصادقة متعددة العوامل (MFA)','تطبيق أقل صلاحية (Least Privilege)']}
],note:'الهدف = تقليل المخاطر'},

{p:156,title:'تقوية أمن نقاط النهاية (تكملة)',en:'Endpoint Hardening (cont.)',domain:'d4',type:'note',icon:'🖥️',sections:[
{title:'(1) تطبيق إعدادات أساسية',color:'green',items:['Configuration Baseline Template','أمثلة: تعطيل الخدمات غير الضرورية','فرض كلمات مرور قوية','تفعيل الجدار الناري','تحديث النظام والبرامج']},
{title:'(2) مبدأ Least Functionality',color:'blue',items:['أقل قدر من الوظائف','يعمل النظام فقط ببروتوكولات الخدمات الضرورية','إذا كان الجهاز لا يحتاج: FTP, Telnet, Remote Services — فيتم تعطيلها']},
{title:'(3) تقليل سطح الهجوم',color:'pink',items:['كل خدمة أو منفذ غير ضروري يمثل نقطة هجوم محتملة','يشمل: الخدمات والبرامج، المنافذ المفتوحة، الحسابات المنشأة']}
],note:'النتيجة: تقليل سطح الهجوم وتقليل فرص الاختراق'},

{p:157,title:'تقوية أمن نظام التشغيل (تكملة)',en:'OS Security Hardening (cont.)',domain:'d4',type:'note',icon:'⚙️',sections:[
{title:'(1) الخدمات عبر المنافذ',color:'purple',items:['منافذ خدمات التطبيقات تسمح للبرامج بالاتصال بالتطبيقات عبر الشبكة','إذا لم يكن الاتصال عبر جدار الحماية مطلوباً — خظر أو تعطيل']},
{title:'(2) تعطيل أو حظر',color:'blue',items:['يجب حظر هذه المنافذ أو تعطيلها إذا لم تكن ضرورية','Nonstandard port — منفذ غير قياسي','مثال: HTTP Server يستخدم 8080 بدلاً من 80']},
{title:'(3) انتبه',color:'orange',items:['تأكد أن المنفذ قد يكون معدّاً غير قياسي (غير افتراضي)','المنافذ المفتوحة تستغل من قِبل المهاجمين للدخول إلى النظام']},
{title:'خطوات مقترحة',color:'green',items:['مراجعة المنافذ: معرفة جميع المنافذ المفتوحة','تحديد المنافذ للخدمات التي لا تُستخدم','تعطيل/حظر الخدمات غير الضرورية عبر جدار الحماية','التحقق من المنافذ القياسية', 'المراقبة الدورية للمنافذ والخدمات']}
],note:'تعطيل خدمات ومنافذ التطبيقات غير المستخدمة وتقليل المنافذ القياسية يقلل من سطح الهجوم'},

{p:158,title:'التقسيم الشبكي',en:'Network Segmentation / VLAN',domain:'d3',type:'note',icon:'🔀',sections:[
{title:'ما هو التقسيم الشبكي؟',color:'purple',items:['تقسيم الشبكة لمناطق معزولة','يمنع انتشار التهديدات','يُطبّق سياسات أمان مختلفة لكل منطقة']},
{title:'أنواع التقسيم',color:'blue',items:['VLAN — شبكات محلية افتراضية','DMZ — منطقة محايدة للخوادم العامة','Air Gap — عزل تام بدون اتصال شبكي','Microsegmentation — تقسيم دقيق']},
{title:'فوائد التقسيم',color:'green',items:['تحديد نطاق الاختراق عند حدوثه','الامتثال لمعايير PCI DSS','تقليل Broadcast traffic','حماية البيانات الحساسة']}
]},

{p:159,title:'الـ Isolation — العزل',en:'Isolation Security',domain:'d4',type:'note',icon:'🔒',sections:[
{title:'ما هو العزل؟',color:'green',items:['تقنية أمنية تهدف إلى فصل الأنظمة أو الأجهزة أو المستخدمين عن بعضهم','لتقليل المخاطر ومنع انتشار الهجمات']},
{title:'طرق العزل',color:'blue',items:['Physical Isolation — العزل المادي','Logical Isolation — العزل المنطقي','Network Segmentation — العزل الشبكي','Application Isolation — العزل على مستوى التطبيق']},
{title:'أمثلة للعزل',color:'pink',items:['فصل الشبكات (VLANs)','عزل الخوادم الحساسة','عزل أجهزة المستخدمين','عزل الأنظمة عن الإنترنت']},
{title:'فوائد العزل',color:'orange',items:['تقليل انتشار البرمجيات الخبيثة','منع الوصول غير المصرح به','حماية الأنظمة الحساسة','تحسين مستوى الأمان العام']}
]},

{p:160,title:'مكافحة الفيروسات والبرمجيات الخبيثة',en:'Antivirus & Antimalware',domain:'d4',type:'note',icon:'🦠',sections:[
{title:'الجيل الأول من برامج مكافحة الفيروسات',color:'blue',items:['يعتمد على Signature-Based Detection','يقارن الملفات بقاعدة بيانات التوقيعات المعروفة','ميزة: فعّال ضد التهديدات المعروفة','عيب: لا يكشف التهديدات الجديدة أو المعدّلة']},
{title:'برامج A-V الحديثة',color:'green',items:['لا تكتفي بكشف الفيروسات فقط، بل تكشف أنواعاً متعددة','Viruses (الفيروسات)','Worms (الديدان)','Trojans (أحصنة طروادة)','Spyware (برامج التجسس)','Cryptojackers (برامج تعدين خبيثة)']},
{title:'مشكلة الاعتماد على التوقيع فقط',color:'orange',items:['Signature-Based Detection وحده لا يكفي','لذلك يجب دمجه مع: Behavioral Analysis, EDR, XDR, Threat Intelligence']}
],note:'الحديث يجمع بين توقيعات + سلوك + ذكاء تهديدات'},

{p:161,title:'تشفير القرص',en:'Disk Encryption',domain:'d4',type:'note',icon:'💾',sections:[
{title:'ما هو تشفير القرص؟',color:'green',items:['تحويل جميع البيانات المخزنة على القرص إلى صيغة غير قابلة للقراءة بدون مفتاح التشفير الصحيح']},
{title:'الهدف',color:'blue',items:['حماية البيانات من الوصول غير المصرح به','حماية البيانات في حالة فقدان الجهاز أو سرقته','منع الوصول إلى البيانات حتى لو تمت إزالة القرص من الجهاز']},
{title:'أمثلة وتقنيات',color:'pink',items:['BitLocker (Windows)','FileVault (macOS)','LUKS (Linux)','Full Disk Encryption (FDE)','Hardware Encryption']},
{title:'ملاحظات مهمة',color:'orange',items:['احفظ مفتاح الاسترداد (Recovery Key) في مكان آمن','فقدان المفتاح يعني فقدان الوصول إلى البيانات بشكل دائم']}
],note:'تشفير القرص = حماية البيانات في حالة السرقة المادية'},

{p:162,title:'إدارة التصحيحات',en:'Patch Management',domain:'d4',type:'note',icon:'🩹',sections:[
{title:'ما هي إدارة التصحيحات؟',color:'green',items:['عملية مستمرة لتحديد ونشر التصحيحات (Patches)','لتصحيح الثغرات البرمجية والأخطاء الأمنية']},
{title:'عملية إدارة التصحيحات',color:'blue',items:['1. تحديد التصحيحات المتاحة','2. تقييم المخاطر والأولوية','3. اختبار التصحيحات','4. النشر (التطبيق)','5. التحقق من نجاح التحديث','6. التوثيق وإعداد التقارير']},
{title:'أنواع التصحيحات',color:'pink',items:['Security Patches — تصحيحات أمنية','Feature Patches — تصحيحات وظيفية','Enhancement Patches — تصحيحات تحسين الأداء','Emergency Patches — تصحيحات عاجلة']},
{title:'أدوات',color:'orange',items:['Microsoft WSUS / SCCM','ManageEngine Patch Manager','SolarWinds Patch Manager','Qualys / Tenable']}
],note:'يجب عمل نسخة احتياطية قبل تطبيق أي تصحيح'},

{p:163,title:'الكشف والاستجابة لنقاط النهاية EDR',en:'Endpoint Detection & Response',domain:'d4',type:'note',icon:'🔍',sections:[
{title:'ما هو EDR؟',color:'green',items:['نظام متقدم لحماية نقاط النهاية','يوفر رؤية لحظية وتاريخية للأحداث','يكشف عن التهديدات ويستجيب لها']},
{title:'وظائف EDR',color:'blue',items:['(1) المراقبة اللحظية (Real-Time)','(2) الرؤية التاريخية (Historical)','(3) الكشف عن التهديدات المتقدمة','(4) الاستجابة للحوادث (Response)','(5) التحقيق الجنائي الرقمي (Forensics)']},
{title:'الفرق بين Antivirus وEDR',color:'pink',items:['Antivirus: يعتمد على التوقيعات — حماية أساسية','EDR: يعتمد على السلوك والتحليل — حماية متقدمة']},
{title:'الأجهزة المستهدفة',color:'orange',items:['أجهزة الكمبيوتر','اللابتوبات','الأجهزة المحمولة (الجوالات)']}
],note:'EDR = الجيل القادم من الحماية لنقاط النهاية'},

{p:164,title:'تحليل سلوك المستخدم UBA/UEBA',en:'User Behavior Analytics',domain:'d4',type:'note',icon:'👁️',sections:[
{title:'ما هو UBA/UEBA؟',color:'green',items:['تقنية أمنية تعتمد على مراقبة وتحليل سلوك المستخدمين والأجهزة والكيانات داخل المؤسسة']},
{title:'كيف يعمل؟',color:'blue',items:['(1) جمع البيانات من المستخدمين والأجهزة والتطبيقات','(2) Baseline Profile — رسم خط أساسي للسلوك الطبيعي','(3) المقارنة المستمرة مع السلوك الطبيعي','(4) التنبيه والاستجابة عند اكتشاف شاذ']},
{title:'الفرق بين UBA وUEBA',color:'pink',items:['UBA: يُركز على سلوك المستخدمين فقط','UEBA: يُركز على المستخدمين والخوادم والأجهزة والتطبيقات معاً']},
{title:'تقنيات المستخدمة',color:'orange',items:['Machine Learning (تعلم الآلة)','Data Science (علم البيانات)','Statistical Analysis (التحليل الإحصائي)']}
],note:'مثال: موظف يدخل من دولة أخرى في منتصف الليل = تنبيه'},

{p:165,title:'تحصين الأجهزة المحمولة',en:'Mobile Device Hardening',domain:'d4',type:'note',icon:'📱',sections:[
{title:'ما هو التحصين؟',color:'green',items:['تطبيق مجموعة من الإعدادات والسياسات والإجراءات لحماية الأجهزة المحمولة']},
{title:'المجالات الأساسية',color:'blue',items:['حماية الجهاز ذاته','حماية البيانات','حماية الشبكات والاتصالات','إدارة التطبيقات','المراقبة والاستجابة للحوادث']},
{title:'أهم الممارسات',color:'pink',items:['استخدام كلمة مرور قوية أو المصادقة الثنائية','تفعيل قفل تلقائي للشاشة','تشغيل نظام التشغيل والتطبيقات باستمرار','تثبيت التطبيقات من المتاجر الرسمية فقط']},
{title:'تقنيات وأدوات مساعدة',color:'orange',items:['MDM (Mobile Device Management)','MAM (Mobile Application Management)','VPN (Virtual Private Network)','Mobile Threat Defense (MTD)','EDR للموبايل']}
],note:'التحصين خط دفاع أساسي لحماية بيانات المؤسسة'},

{p:166,title:'BYOD — إحضار جهازك الخاص',en:'Bring Your Own Device',domain:'d4',type:'note',icon:'💼',sections:[
{title:'ما هو BYOD؟',color:'green',items:['سياسة تتيح للموظفين استخدام أجهزتهم الشخصية (الهواتف والأجهزة اللوحية وأجهزة اللابتوب) للوصول إلى موارد وبيانات الشركة والعمل بها']},
{title:'أهداف BYOD',color:'blue',items:['زيادة الإنتاجية والمرونة للموظفين','توفير التكاليف على الشركة','تحسين رضا الموظفين','دعم العمل من بُعد والتنقل']},
{title:'التحديات والمخاطر',color:'pink',items:['فقدان أو سرقة الجهاز','تسرب البيانات أو الوصول غير المصرح به','البرمجيات الخبيثة (Malware)','شبكات Wi-Fi غير آمنة','صعوبة إدارة الأجهزة المتعددة']},
{title:'أفضل ممارسات BYOD',color:'orange',items:['MDM (إدارة الأجهزة المحمولة)','المصادقة القوية (كلمات مرور + MFA)','التأكد من تحديث النظام والتطبيقات بشكل منتظم']}
],note:'BYOD = يزيد المرونة لكن يتطلب ضوابط أمنية قوية'},

{p:167,title:'نماذج نشر الأجهزة المحمولة',en:'Mobile Device Deployment Models',domain:'d4',type:'note',icon:'📲',sections:[
{title:'COBO — مملوك للشركة للعمل فقط',color:'blue',items:['Corporate Owned, Business Only','الجهاز ملك الشركة بالكامل','يُستخدم لأغراض العمل فقط','أعلى مستوى التحكم والأمان']},
{title:'COPE — مملوك للشركة مع استخدام شخصي',color:'green',items:['Corporate Owned, Personally Enabled','الجهاز ملك الشركة، تشتريه وتوفره','يسمح للموظف باستخدامه شخصياً ضمن سياسات محددة']},
{title:'CYOD — اختر جهازك بنفسك',color:'pink',items:['Choose Your Own Device','الشركة توفر قائمة أجهزة معتمدة','الموظف يختار الجهاز الذي يفضله','الجهاز يبقى مملوكاً للشركة']},
{title:'مقارنة سريعة',color:'orange',items:['COBO: جهاز عمل فقط — ملكية: الشركة','COPE: جهاز شركة + استخدام شخصي محدود — ملكية: الشركة','CYOD: الموظف يختار من قائمة معتمدة — ملكية: الشركة']}
]},

{p:168,title:'إدارة الأجهزة المحمولة MDM',en:'Mobile Device Management',domain:'d4',type:'note',icon:'📋',sections:[
{title:'ما هو MDM؟',color:'green',items:['حل برمجي لإدارة ومراقبة الأجهزة المحمولة','يُطبَّق على: الهواتف، اللابتوب، الأجهزة اللوحية']},
{title:'وظائف MDM',color:'blue',items:['تسجيل وإدارة الأجهزة عن بعد','تطبيق سياسات الأمان (Policies)','مسح البيانات عند الضرورة (Remote Wipe)','توزيع التطبيقات والتحديثات','مراقبة الامتثال الأمني']},
{title:'مميزات MDM',color:'pink',items:['تحكم مركزي في جميع الأجهزة','حماية بيانات الشركة','الاستجابة السريعة عند فقدان الجهاز','تقارير ومتابعة مستمرة']}
],note:'MDM = أساس استراتيجية BYOD وأمان الجوال'},

{p:169,title:'خدمات الموقع',en:'Location Services',domain:'d4',type:'note',icon:'📍',sections:[
{title:'ما هي خدمات الموقع؟',color:'green',items:['تقنيات تتيح للأجهزة تحديد موقعها الجغرافي وتقديم معلومات مبنية على هذا الموقع','تستخدم: Wi-Fi، GPS، الشبكات الخلوية، البلوتوث']},
{title:'أمثلة على خدمات الموقع',color:'blue',items:['الخرائط والملاحة','تحديد أقرب المطاعم والمحلات','الطقس المحلي','الخدمات البنكية القريبة','العثور على الجهاز المفقود','خدمات الطوارئ (مثل 911)']},
{title:'المكونات الأساسية',color:'pink',items:['GPS (نظام تحديد الموقع العالمي)','Wi-Fi networks','شبكات الهاتف الخلوي','تقنية البلوتوث (Bluetooth)']},
{title:'التحديات والمخاطر',color:'orange',items:['مخاطر الخصوصية وتتبع المستخدم','دقة الموقع قد لا تكون دقيقة دائماً','اعتماد على البنية التحتية للشبكات']}
],note:'منح الأذونات للتطبيقات يجب أن يكون بحذر للحفاظ على الخصوصية'},

{p:170,title:'طرق اتصال Wi-Fi والربط',en:'Wi-Fi Connection Methods',domain:'d4',type:'note',icon:'📶',sections:[
{title:'وضع البنية التحتية',color:'blue',items:['1. Infrastructure Mode — الوضع الأكثر استخداماً','تتصل الأجهزة عبر نقطة وصول (Access Point) أو راوتر','جميع الأجهزة تتواصل من خلال الراوتر']},
{title:'الأوضاع الأخرى',color:'green',items:['2. Ad Hoc Mode — الوضع المباشر: اتصال مباشر بين جهازين أو أكثر دون راوتر','3. Hotspot — نقطة اتصال: جهاز يُشارك الإنترنت مع أجهزة أخرى','4. Wi-Fi Direct — اتصال مباشر عبر Wi-Fi بين جهازين']},
{title:'طرق الربط (Tethering)',color:'pink',items:['Wi-Fi Tethering — الربط عبر Wi-Fi','USB Tethering — الربط عبر USB (كابل أسرع)','Bluetooth Tethering — الربط عبر البلوتوث (أبطأ)']},
{title:'ملاحظات أمنية',color:'orange',items:['مدى التغطية يعتمد على قوة الإشارة والحواجز','الأمان مهم: استخدام WPA2/WPA3','تأكد من تحديث البرامج لتجنب الثغرات الأمنية']}
],note:'Infrastructure Mode = الأكثر استخداماً، Hotspot = نقطة اتصال محمولة'}
];
