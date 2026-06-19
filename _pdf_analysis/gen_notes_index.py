# Generates data/notes-index.js : window.NOTES_INDEX = [...] for all 170 pages.
import os, json

OUT = r"C:\Users\Baderr\Documents\t3lem\data\notes-index.js"

# page -> (type, domain, title_ar)   type: note|cover|tool
KNOWN = {
 1:  ("cover","d2","الكلاس الثالث — التصيّد والهندسة الاجتماعية"),
 2:  ("note","d2","المتجهات البشرية (Human Vectors)"),
 3:  ("note","d2","أدوات الهندسة الاجتماعية وتكتيكاتها"),
 4:  ("note","d2","حقيبة الهندسة الاجتماعية (SE Toolkit)"),
 5:  ("note","d1","معنى التشفير (Encryption)"),
 6:  ("tool","d1","أداة CyberChef لتشفير الملفات الصغيرة"),
 7:  ("tool","d1","CyberChef — عمليات التحويل والتشفير"),
 8:  ("note","d1","التشفير بنظام الباينري وكود ASCII"),
 9:  ("note","d1","مفاهيم التشفير الأساسية"),
 10: ("note","d1","التشفير المتماثل AES-128"),
 11: ("tool","d1","أداة AESCrypt لتشفير الملفات"),
 12: ("note","d1","التشفير غير المتماثل (RSA / ECC)"),
 13: ("cover","d3","الكلاس الحادي عشر — أمن العمليات"),
 14: ("note","d2","مصادر التهديدات (Threat Sources)"),
 15: ("note","d2","منصة الثغرات الوطنية NVD"),
 16: ("note","d5","المنصات مفتوحة المصدر مقابل المدفوعة"),
 17: ("note","d2","موجزات التهديد من جهات خارجية (Threat Feeds)"),
 18: ("note","d4","نظام إدارة معلومات وأحداث الأمن (SIEM)"),
 19: ("note","d2","الويب العميق والويب المظلم"),
 20: ("note","d4","اختبار الاختراق (Penetration Testing)"),
 22: ("note","d2","الثغرات والمخاطر الشائعة (CVE / SCAP)"),
 24: ("note","d4","طرق إصلاح الثغرات الأمنية"),
 26: ("note","d4","تحسين قدرات أمان الشبكة"),
 28: ("note","d5","معايير القياس وأدلة التكوين الآمن"),
 30: ("cover","d3","الكلاس العاشر — هندسة الأمن"),
 32: ("note","d5","الفرق بين لينكس ويونكس"),
 34: ("note","d2","ثغرات أنظمة التشغيل (Shellshock / Heartbleed)"),
 38: ("note","d3","هجمات التطبيقات السحابية"),
 42: ("note","d3","التحقق من الاستعادة (Recovery Validation)"),
 46: ("note","d3","التدمير الآمن للبيانات"),
 50: ("note","d3","التوافر العالي (High Availability)"),
 54: ("cover","d4","الكلاس الثامن — العمليات الأمنية"),
 56: ("note","d1","حماية الأصول وثالوث CIA"),
 62: ("note","d3","إدارة الأجهزة المحمولة واكتشاف الأصول السحابية"),
 68: ("note","d3","البنية التحتية للحوسبة السحابية"),
 74: ("note","d3","الحوسبة بدون خوادم (Serverless)"),
 80: ("note","d3","جدران الحماية للطبقة 4 والطبقة 7"),
 86: ("note","d3","بنية الوصول عن بُعد والثقة الصفرية"),
 94: ("note","d3","العنوان الفريد: IP و MAC"),
 102:("note","d3","قناع الشبكة الفرعية (Subnet Mask)"),
 110:("note","d3","الجدار الناري (Firewall)"),
 117:("tool","d2","موقع Have I Been Pwned للتحقق من التسريبات"),
 118:("tool","d2","سجل تسريبات البريد الإلكتروني"),
 128:("note","d1","أنواع وظائف التحكم الأمني"),
 138:("note","d2","الثغرة والتهديد والمخاطر (Risk = Impact × Likelihood)"),
 142:("tool","d5","البحث عن شهادة CompTIA Security+"),
 143:("tool","d5","صفحة شهادة Security+ الرسمية"),
 148:("note","d1","الفرق بين الأمن والأمن السيبراني"),
 158:("note","d3","التقسيم الشبكي (Segmentation / VLAN)"),
 168:("note","d4","إدارة الأجهزة المحمولة (MDM)"),
}

rows=[]
for p in range(1,171):
    if p in KNOWN:
        t,d,title = KNOWN[p]
    else:
        t,d,title = "note","general", f"لوحة المنهج رقم {p}"
    rows.append({"p":p,"th":f"assets/thumbs/p{p:03d}.jpg","full":f"assets/notes/p{p:03d}.jpg",
                 "type":t,"domain":d,"title":title})

js = "/* auto-generated image index for all 170 original note pages */\n"
js += "window.NOTES_INDEX = " + json.dumps(rows, ensure_ascii=False, indent=0).replace("\n","") + ";\n"
with open(OUT,"w",encoding="utf-8") as f:
    f.write(js)
print("wrote", OUT, "with", len(rows), "entries;", sum(1 for r in rows if r['domain']!='general'), "mapped")
