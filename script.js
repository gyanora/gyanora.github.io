/* Gyanora - Tabbed Home Portal, Firebase Admin Mode (gyanora5), Cloud Sync, Live Users & Useful Links */
(function () {
  "use strict";

  const FALLBACK_DATA = {"site": {"name": "Gyanora", "tagline": "ज्ञान का आधुनिक संसार", "description": "शिक्षा, तकनीक और उपयोगी संसाधन — सब कुछ एक ही जगह", "theme": {"royalBlue": "#123B80", "blue": "#2563EB", "white": "#FFFFFF", "lightBlue": "#EAF1FF"}, "lastUpdated": "28 दिसंबर 2026, 07:35 PM IST", "githubRepo": "gyanora/gyanora.github.io", "firebaseDatabaseURL": "", "firestoreCollection": "gyanora_data", "firestoreDoc": "main", "firebaseConfig": {"apiKey": "AIzaSyBqbA8fMf9V3n7RcSwZ4CgurXjCRhUDLEE", "authDomain": "gyanora5.firebaseapp.com", "projectId": "gyanora5", "storageBucket": "gyanora5.firebasestorage.app", "messagingSenderId": "123685090522", "appId": "1:123685090522:web:9145678ae42a5c6e84a1e3", "measurementId": "G-PW0Z2TG8D0"}, "notices": [{"icon": "✨", "text": "नया अपडेट: Image/PDF KB Compressor, Kruti Dev कन्वर्टर, शिविरा पंचांग 2026-27, 7th Pay Matrix, आयु/सेवा कैलकुलेटर व Student क्विज़ अब लाइव!", "url": "#tools"}, {"icon": "🏛️", "text": "सरकारी शिक्षा योजनाएँ 2026-27 (लाडो प्रोत्साहन ₹1.5 लाख सहित 29 योजनाएँ) देखें", "url": "./tools/schemes.html"}, {"icon": "📢", "text": "विभागीय आदेश एवं नवीनतम परिपत्र (Circulars) यहाँ से डाउनलोड करें", "url": "./tools/circular.html"}]}, "tools": [{"id": "mdm-calculator", "icon": "🍲", "title": "MDM Calculator", "description": "दैनिक व बल्क एंट्री, स्टॉक रजिस्टर, मासिक UC, CBEO दूध सूचना, ADCF और 9-शीट लिंक्ड A4 Excel/PDF टूल।", "search": "mdm calculator mid day meal posahar uc cbeo adcf पोषाहार एमडीएम", "url": "./tools/mdm/", "status": "खोलें", "live": true, "installUrl": "https://gups-tkd.github.io/tkd/?install=1"}, {"id": "income-tax", "icon": "🧾", "title": "आयकर गणना (GA-55A + Form 124)", "description": "IFMS 3.0 GA-55A PDF ऑटो-सिंक, Old vs New टैक्स तुलना, A4 Landscape GA-55A व Form 124 PDF।", "search": "income tax ga55 ga-55a form 124 ifms आयकर टैक्स गणना", "url": "./tools/incometax.html", "status": "खोलें", "live": true, "installUrl": "https://gups-tkd.github.io/itax/?install=1"}, {"id": "seniority-search", "icon": "🏅", "title": "Seniority Search (वरिष्ठता खोज)", "description": "Principal, Vice Principal, Lecturer, 2nd Grade व 3rd Grade मण्डलवार वरिष्ठता खोज, सीनियर गणना व आपत्ति पत्र।", "search": "seniority search principal vice principal lecturer 2nd 3rd grade वरिष्ठता", "url": "./tools/seniority-search.html", "status": "खोलें", "live": true}, {"id": "apar-acr", "icon": "📋", "title": "ACR / APAR फॉर्म मेकर (+ IPR)", "description": "वार्षिक कार्य मूल्यांकन प्रतिवेदन (भाग I से IV), स्थावर सम्पत्ति विवरण (IPR), सत्रवार वॉल्ट, Batch Print, Word व Excel।", "search": "apar acr ipr annual performance appraisal report वार्षिक कार्य मूल्यांकन प्रतिवेदन स्थावर सम्पत्ति", "url": "./tools/apar-acr.html", "status": "खोलें", "live": true, "installUrl": "https://gups-tkd.github.io/acr/?install=1"}, {"id": "letterhead-pro", "icon": "📜", "title": "Letterhead & ID Pro (लेटर पैड, ID, पोस्टर व आमंत्रण)", "description": "4-in-1 विद्यालय डॉक्यूमेंट स्टूडियो: लेटर पैड व प्रमाण-पत्र (12 बॉर्डर, 1/2 सील), आमंत्रण पत्र, 29 पोस्टर/टाइम-टेबल एवं विद्यार्थी ID कार्ड (बारकोड + Excel बैच)।", "search": "letterhead id card pro poster pamphlet invitation certificate barcode excel लेटर पैड पहचान पत्र पोस्टर पंपलेट आमंत्रण प्रमाण पत्र", "url": "./tools/letterhead-pro.html", "status": "खोलें", "live": true, "installUrl": "https://gups-tkd.github.io/letterhead-pro/?install=1"}, {"id": "govt-schemes", "icon": "🏛️", "title": "सरकारी शिक्षा योजनाएँ (2026-27)", "description": "लाडो प्रोत्साहन (₹1.5 लाख), साइकिल, गार्गी, PM POSHAN, टैबलेट सहायता सहित 29 योजनाएँ — JSON से कभी भी अपडेट करें।", "search": "sarkari yojana schemes lado protsahan gargi bicycle textbook uniform tablet pm poshan सरकारी योजनाएं छात्रवृत्ति", "url": "./tools/schemes.html", "status": "खोलें", "live": true}, {"id": "sessional-marks", "icon": "📊", "title": "बोर्ड सत्रांक कैलकुलेटर (कक्षा 5 व 8)", "description": "कक्षा 5 व 8 के विषयवार सत्रांक, समेकित शीट, विद्यालय स्तरीय विषय (100 अंक/ग्रेड) व Excel बल्क अपलोड।", "search": "sessional marks board class 5 8 सत्रांक मूल्यांकन परीक्षा", "url": "./tools/sessional-marks.html", "status": "खोलें", "live": true, "installUrl": "https://gups-tkd.github.io/sessional-marks/?install=1"}, {"id": "question-paper", "icon": "📄", "title": "प्रश्न पत्र मेकर (RBSE कक्षा 6–8)", "description": "अर्द्धवार्षिक व वार्षिक परीक्षा के ऑटो रैंडम प्रश्न पत्र, सभी 7 विषय (उर्दू सहित), उत्तर कुंजी व A4 PDF।", "search": "question paper maker rbse class 6 7 8 exam answer key प्रश्न पत्र परीक्षा", "url": "./tools/question-paper.html", "status": "खोलें", "live": true}, {"id": "pl-order", "icon": "📝", "title": "PL आदेश मेकर (4-in-1)", "description": "उपार्जित अवकाश (PL) जमा आवेदन, कार्यालय आदेश, 15 दिन समर्पण व नकद भुगतान आदेश (PDF/Word/Excel)।", "search": "pl order surrender earned leave application उपार्जित अवकाश समर्पण आदेश", "url": "./tools/pl-order.html", "status": "खोलें", "live": true}, {"id": "arrear-maker", "icon": "💰", "title": "एरियर मेकर (Auto & Manual)", "description": "DA एरियर, ACP/MACP, फिक्सेशन, वेतन वृद्धि व बकाया वेतन अंतर गणना शीट (A4 Landscape PDF व Excel)।", "search": "arrear maker da acp macp fixation increment salary एरियर वेतन अंतर", "url": "./tools/arrear.html", "status": "खोलें", "live": true}, {"id": "si-emi-calculator", "icon": "🏦", "title": "SI Loan Interest & EMI कैलकुलेटर", "description": "राज्य बीमा (SI) लोन ब्याज गणना (DoD स्लैब), 60+ माह कटौती, बैंक EMI व तुलनात्मक रिपोर्ट।", "search": "si loan interest emi calculator sipf राज्य बीमा लोन ब्याज ईएमआई", "url": "./tools/si-emi-calculator.html", "status": "खोलें", "live": true}, {"id": "staffing-elementary", "icon": "🏫", "title": "प्रारम्भिक शिक्षा स्टाफिंग पैटर्न 2026", "description": "PS/UPS स्वीकृत पद गणना, विषय आवंटन, अधिशेष (Surplus) विश्लेषण व 41 जिला/संभाग कोटा।", "search": "staffing pattern elementary ps ups surplus पद गणना स्टाफिंग प्रारम्भिक", "url": "./tools/staffing-tool.html", "status": "खोलें", "live": true}, {"id": "staffing-secondary", "icon": "🏛️", "title": "माध्यमिक शिक्षा स्टाफिंग पैटर्न", "description": "उ.मा.वि. (1–4 संकाय), संकायवार व्याख्याता विषय, MGGS, नवक्रमोन्नत, लैब, मंत्रालयिक व PEEO पद गणना।", "search": "secondary staffing pattern gsss mggs peeo माध्यमिक स्टाफिंग पैटर्न", "url": "./tools/secondary-staffing-tool.html", "status": "खोलें", "live": true}, {"id": "circulars", "icon": "📢", "title": "आदेश एवं परिपत्र (Circulars)", "description": "विभागीय आदेश, परिपत्र एवं नवीनतम शिक्षा सूचनाएँ — लाइव PDF प्रीव्यू व डाउनलोड।", "search": "circulars orders notification pdf आदेश परिपत्र सूचना", "url": "./tools/circular.html", "status": "खोलें", "live": true}, {"id": "image-pdf-tools", "icon": "🖼️", "title": "Image & PDF Pro (KB कंप्रेसर, मर्ज व स्प्लिट)", "description": "शाला दर्पण/SSO हेतु 20 KB व 50 KB फोटो कम्प्रेशन, पासपोर्ट क्रॉप, फोटो से PDF, PDF मर्ज और पेज स्प्लिट (100% प्राइवेट)।", "search": "image pdf tools compress 20kb 50kb passport crop merge split फोटो कंप्रेसर पीडीएफ", "url": "./tools/image-pdf-tools.html", "status": "खोलें", "live": true}, {"id": "hindi-font-converter", "icon": "🔤", "title": "हिंदी फ़ॉन्ट कन्वर्टर (Kruti Dev ↔ Unicode)", "description": "Kruti Dev 010 / DevLys 010 से Unicode (Mangal) व MS Word (.doc) 1-क्लिक ऑफलाइन कन्वर्टर।", "search": "hindi font converter kruti dev 010 devlys unicode mangal हिंदी फॉन्ट कन्वर्टर कुर्तिदेव", "url": "./tools/hindi-font-converter.html", "status": "खोलें", "live": true}, {"id": "shivira-panchang", "icon": "📅", "title": "शिविरा पंचांग 2026-27 (डिजिटल कैलेंडर)", "description": "माहवार राजकीय अवकाश, नो-बैग-डे, स्थानीय कलेक्टर अवकाश टॉगल और ऑटो MDM कार्यदिवस गणक।", "search": "shivira panchang 2026 27 calendar holiday mdm working days शिविरा पंचांग कैलेंडर अवकाश", "url": "./tools/shivira-panchang.html", "status": "खोलें", "live": true}, {"id": "age-service-calculator", "icon": "🧮", "title": "आयु, RTE एवं सेवा अवधि कैलकुलेटर", "description": "सटीक आयु गणना, RTE कक्षा-1 प्रवेश पात्रता, RSR 60 वर्ष सेवानिवृत्ति तिथि व 9/18/27 ACP/MACP गणना।", "search": "age calculator rte admission service retirement rsr 60 acp macp 9 18 27 आयु सेवा अवधि सेवानिवृत्ति", "url": "./tools/age-service-calculator.html", "status": "खोलें", "live": true}, {"id": "pay-matrix-calculator", "icon": "💵", "title": "राजस्थान 7th Pay Matrix, HRA व Fixation", "description": "Level L-1 से L-24 बेसिक पे, DA, HRA (9/18 व 10/20%), SI कटौती, वार्षिक Increment व पदोन्नति Fixation।", "search": "7th pay matrix rajasthan salary da hra si increment fixation 26b पे मैट्रिक्स वेतन फिक्सेशन", "url": "./tools/pay-matrix-calculator.html", "status": "खोलें", "live": true}, {"id": "student-quiz", "icon": "🎓", "title": "RBSE क्विज़, सूत्र शीट व छात्रवृत्ति जाँचक", "description": "कक्षा 5 व 8 के लिए विषयवार इंटरैक्टिव MCQ अभ्यास क्विज़, A4 सूत्र शीट और राजस्थान छात्रवृत्ति पात्रता जाँचक।", "search": "student quiz rbse class 5 8 mcq formula notes scholarship eligibility छात्रवृत्ति क्विज सूत्र", "url": "./tools/student-quiz.html", "status": "खोलें", "live": true}, {"id": "excel-json-tools", "icon": "📈", "title": "Excel & JSON स्टूडियो (कन्वर्टर व क्लीनर)", "description": "Excel/CSV ↔ JSON कन्वर्टर, JSON वैलिडेटर, डुप्लीकेट रिमूवर, 10-अंक मोबाइल वैलिडेटर और हिंदी/अंग्रेज़ी सॉर्टर।", "search": "excel json csv converter validator duplicate remover mobile sort एक्सेल जेसन", "url": "./tools/excel-json-tools.html", "status": "खोलें", "live": true}], "teacherLinks": [{"icon": "🏛️", "title": "राजस्थान शिक्षा विभाग की योजनाएँ (2026-27)", "url": "./tools/schemes.html", "status": "खोलें"}, {"icon": "🍲", "title": "MDM कैलकुलेटर (पोषाहार व UC)", "url": "./tools/mdm/", "status": "खोलें"}, {"icon": "🧾", "title": "आयकर गणना (GA-55A + Form 124)", "url": "./tools/incometax.html", "status": "खोलें"}, {"icon": "🏅", "title": "वरिष्ठता एवं कर्मचारी खोज (Seniority)", "url": "./tools/seniority-search.html", "status": "खोलें"}, {"icon": "📜", "title": "Letterhead & ID Pro (लेटर पैड, ID कार्ड व पोस्टर)", "url": "./tools/letterhead-pro.html", "status": "खोलें"}, {"icon": "📋", "title": "ACR / APAR फॉर्म मेकर (IPR सहित)", "url": "./tools/apar-acr.html", "status": "खोलें"}, {"icon": "🏫", "title": "स्टाफिंग पैटर्न (प्रारम्भिक 2026)", "url": "./tools/staffing-tool.html", "status": "खोलें"}, {"icon": "🏛️", "title": "स्टाफिंग पैटर्न (माध्यमिक शिक्षा)", "url": "./tools/secondary-staffing-tool.html", "status": "खोलें"}, {"icon": "📢", "title": "विभागीय आदेश एवं परिपत्र (Circulars)", "url": "./tools/circular.html", "status": "खोलें"}, {"icon": "🖼️", "title": "Image & PDF KB कंप्रेसर (20/50 KB)", "url": "./tools/image-pdf-tools.html", "status": "खोलें"}, {"icon": "🔤", "title": "हिंदी फ़ॉन्ट कन्वर्टर (Kruti Dev ↔ Unicode)", "url": "./tools/hindi-font-converter.html", "status": "खोलें"}, {"icon": "📅", "title": "शिविरा पंचांग 2026-27 व MDM कार्यदिवस", "url": "./tools/shivira-panchang.html", "status": "खोलें"}, {"icon": "💵", "title": "राजस्थान 7th Pay Matrix, HRA व Fixation", "url": "./tools/pay-matrix-calculator.html", "status": "खोलें"}, {"icon": "🧮", "title": "आयु, RTE व RSR 60 वर्ष सेवा कैलकुलेटर", "url": "./tools/age-service-calculator.html", "status": "खोलें"}, {"icon": "📈", "title": "Excel & JSON कन्वर्टर व लिस्ट क्लीनर", "url": "./tools/excel-json-tools.html", "status": "खोलें"}], "studentLinks": [{"icon": "📄", "title": "प्रश्न पत्र मेकर (RBSE कक्षा 6–8)", "url": "./tools/question-paper.html", "status": "खोलें"}, {"icon": "📊", "title": "बोर्ड सत्रांक कैलकुलेटर (कक्षा 5 व 8)", "url": "./tools/sessional-marks.html", "status": "खोलें"}, {"icon": "🏅", "title": "छात्रवृत्ति एवं सरकारी योजनाएँ (2026-27)", "url": "./tools/schemes.html", "status": "खोलें"}, {"icon": "🎯", "title": "RBSE कक्षा 5 व 8 अभ्यास क्विज़ एवं सूत्र शीट", "url": "./tools/student-quiz.html", "status": "खोलें"}, {"icon": "🧮", "title": "आयु एवं RTE प्रवेश पात्रता कैलकुलेटर", "url": "./tools/age-service-calculator.html", "status": "खोलें"}, {"icon": "🖼️", "title": "फोटो KB कंप्रेसर एवं PDF मेकर (ऑनलाइन फॉर्म हेतु)", "url": "./tools/image-pdf-tools.html", "status": "खोलें"}], "usefulLinks": [{"id": "school-portals", "icon": "🏫", "title": "विद्यालय पोर्टल", "subtitle": "शाला दर्पण, PSP, UDISE+, RTE एवं विद्यालय प्रबंधन", "links": [{"icon": "🏛️", "title": "एकीकृत शाला दर्पण", "description": "विद्यालय, विद्यार्थी एवं स्टाफ संबंधी सभी प्रमुख कार्य।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "shala darpan integrated school portal शाला दर्पण"}, {"icon": "🔍", "title": "Schools in Rajasthan", "description": "राजस्थान के राजकीय एवं निजी विद्यालयों की खोज व जानकारी।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "schools in rajasthan school search विद्यालय जानकारी"}, {"icon": "📊", "title": "UDISE+", "description": "विद्यालय की वार्षिक जानकारी, नामांकन एवं डेटा प्रविष्टि।", "url": "https://udiseplus.gov.in/", "keywords": "udise plus annual data यूडाइस"}, {"icon": "📑", "title": "UDISE+ Report Module", "description": "UDISE रिपोर्ट, स्कूल रिपोर्ट कार्ड एवं स्कूल प्रोफाइल।", "url": "https://src.udiseplus.gov.in/", "keywords": "udise report module school profile report card"}, {"icon": "📈", "title": "Performance Grading Index (PGI)", "description": "विद्यालयी शिक्षा की गुणवत्ता एवं प्रदर्शन का राष्ट्रीय मूल्यांकन।", "url": "https://pgi.udiseplus.gov.in/", "keywords": "pgi performance grading index गुणवत्ता मूल्यांकन"}, {"icon": "🏢", "title": "राजस्थान प्राइवेट स्कूल पोर्टल (PSP)", "description": "निजी विद्यालय मान्यता, RTE एवं अन्य प्रशासनिक कार्य।", "url": "https://rajpsp.nic.in/", "keywords": "psp private school portal मान्यता"}, {"icon": "🎒", "title": "RTE Admission Portal", "description": "निःशुल्क एवं अनिवार्य बाल शिक्षा (RTE) प्रवेश आवेदन व जानकारी।", "url": "https://rajpsp.nic.in/", "keywords": "rte admission portal आरटीई प्रवेश"}, {"icon": "🤝", "title": "ज्ञान संकल्प पोर्टल", "description": "विद्यालयों की आधारभूत सुविधाओं व विकास हेतु CSR एवं दानदाता सहयोग।", "url": "https://gyansankalp.rajasthan.gov.in/", "keywords": "gyan sankalp csr donation ज्ञान संकल्प"}, {"icon": "📡", "title": "विद्या समीक्षा केंद्र (VSK)", "description": "शिक्षा संबंधी डिजिटल निगरानी एवं डेटा आधारित समीक्षा।", "url": "https://rajshiksha.gov.in/", "keywords": "vidya samiksha kendra vsk विद्या समीक्षा केंद्र"}, {"icon": "🌱", "title": "समग्र शिक्षा राजस्थान", "description": "विद्यालय विकास, प्रशिक्षण एवं समग्र शिक्षा कार्यक्रम।", "url": "https://rajsmsa.nic.in/", "keywords": "samagra shiksha smsa समग्र शिक्षा"}]}, {"id": "teacher-employee", "icon": "👨‍🏫", "title": "शिक्षक एवं कर्मचारी", "subtitle": "Staff Window, PayManager, IFMS, SIPF एवं Treasury", "links": [{"icon": "🪟", "title": "शाला दर्पण Staff Window", "description": "शिक्षक लॉगिन, प्रोफाइल, ट्रांसफर एवं स्टाफ संबंधी प्रमुख कार्य।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff window shala darpan स्टाफ विंडो"}, {"icon": "🔐", "title": "Staff Login", "description": "शिक्षक एवं कार्मिक व्यक्तिगत लॉगिन (अवकाश, APAR, प्रपत्र-10)।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff login teacher login शिक्षक लॉगिन"}, {"icon": "🪪", "title": "Staff Profile", "description": "कर्मचारी प्रोफाइल, सेवा विवरण एवं व्यक्तिगत जानकारी अपडेट।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff profile prapatra 10 कर्मचारी प्रोफाइल"}, {"icon": "🔄", "title": "Teacher Transfer Orders", "description": "शिक्षक स्थानांतरण आदेश, कार्यग्रहण एवं कार्यक्रम संबंधी सूचनाएँ।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "teacher transfer orders स्थानांतरण आदेश"}, {"icon": "📢", "title": "Staff Circulars", "description": "शाला दर्पण एवं शिक्षा विभाग के विभागीय परिपत्र व आदेश।", "url": "https://rajshiksha.gov.in/", "keywords": "staff circulars orders परिपत्र आदेश"}, {"icon": "💼", "title": "IFMS 3.0 Rajasthan", "description": "एकीकृत वित्तीय प्रबंधन, वेतन एवं GA-55 संबंधी सेवाएँ।", "url": "https://ifms.rajasthan.gov.in/", "keywords": "ifms 3.0 rajasthan ga55 वित्तीय प्रबंधन"}, {"icon": "💵", "title": "PayManager (कर्मचारी)", "description": "कर्मचारी वेतन पर्ची (Pay Slip), GA-55 एवं वेतन संबंधी कार्य।", "url": "https://paymanager.rajasthan.gov.in/", "keywords": "paymanager salary slip पेमैनेजर वेतन पर्ची"}, {"icon": "🧾", "title": "PayManager DDO", "description": "DDO द्वारा वेतन बिल, एरियर एवं अन्य कार्यालयी बिल तैयार करना।", "url": "https://paymanager.rajasthan.gov.in/", "keywords": "paymanager ddo salary bill वेतन बिल"}, {"icon": "🛡️", "title": "SIPF Rajasthan", "description": "GPF, राज्य बीमा (SI) एवं कर्मचारी बीमा संबंधी सेवाएँ।", "url": "https://sipf.rajasthan.gov.in/", "keywords": "sipf gpf si loan राज्य बीमा"}, {"icon": "📋", "title": "SIPF Employee Portal", "description": "कर्मचारियों हेतु GPF लेजर, SI पॉलिसी एवं लोन ऑनलाइन पोर्टल।", "url": "https://sipfportal.rajasthan.gov.in/", "keywords": "sipf employee portal gpf ledger si policy"}, {"icon": "🏦", "title": "Rajasthan Treasury (राजकोष)", "description": "कोष एवं लेखा, ई-ग्रास एवं विभागीय कोषागार संबंधी जानकारी।", "url": "https://rajkosh.rajasthan.gov.in/", "keywords": "rajasthan treasury rajkosh कोष एवं लेखा"}]}, {"id": "student-scholarship", "icon": "🎓", "title": "विद्यार्थी एवं छात्रवृत्ति", "subtitle": "Beneficiary Portal, लाडो, गार्गी, पालनहार, NMMS एवं छात्रवृत्ति", "links": [{"icon": "🎁", "title": "Beneficiary Scheme Portal (शाला दर्पण)", "description": "छात्रवृत्ति, गार्गी पुरस्कार, आपकी बेटी एवं विद्यालय स्तर की छात्र योजनाएँ।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/BSP/Home/ApplyForScheme.aspx", "keywords": "beneficiary scheme portal bsp gargi apki beti छात्र लाभार्थी योजनाएं"}, {"icon": "💳", "title": "DBT Beneficiary Login", "description": "विद्यार्थी कल्याण योजनाओं के प्रत्यक्ष लाभ अंतरण (DBT) संबंधी कार्य।", "url": "https://dbt.rajasthan.gov.in/", "keywords": "dbt beneficiary login डीबीटी"}, {"icon": "⚖️", "title": "सामाजिक न्याय एवं अधिकारिता विभाग (SJMS)", "description": "SC, ST, OBC, EWS एवं अन्य सामाजिक सुरक्षा व छात्रवृत्ति योजनाएँ।", "url": "https://sje.rajasthan.gov.in/", "keywords": "sje sjms sc st obc scholarship सामाजिक न्याय"}, {"icon": "🏅", "title": "राजस्थान छात्रवृत्ति पोर्टल", "description": "उत्तर मैट्रिक एवं अन्य राज्य छात्रवृत्ति आवेदन व स्थिति जाँच।", "url": "https://sjmsnew.rajasthan.gov.in/scholarship/", "keywords": "rajasthan scholarship portal छात्रवृत्ति आवेदन"}, {"icon": "🇮🇳", "title": "National Scholarship Portal (NSP)", "description": "केंद्र सरकार की प्री-मैट्रिक, पोस्ट-मैट्रिक एवं मेरिट छात्रवृत्तियाँ।", "url": "https://scholarships.gov.in/", "keywords": "nsp national scholarship portal केंद्र सरकार छात्रवृत्ति"}, {"icon": "👧", "title": "लाडो प्रोत्साहन योजना", "description": "बालिका के जन्म से स्नातक शिक्षा तक ₹1.5 लाख की चरणबद्ध आर्थिक सहायता।", "url": "https://lado.rajasthan.gov.in/", "keywords": "lado protsahan yojana लाडो प्रोत्साहन योजना"}, {"icon": "🤲", "title": "पालनहार योजना", "description": "पात्र अनाथ एवं जरूरतमंद बच्चों के पालन-पोषण व शिक्षा हेतु मासिक सहायता।", "url": "https://sje.rajasthan.gov.in/", "keywords": "palanhar yojana पालनहार योजना"}, {"icon": "🎯", "title": "मुख्यमंत्री अनुप्रति कोचिंग योजना", "description": "पात्र विद्यार्थियों को प्रतियोगी परीक्षाओं की निःशुल्क कोचिंग हेतु सहायता।", "url": "https://sje.rajasthan.gov.in/", "keywords": "anuprati coaching yojana अनुप्रति कोचिंग"}, {"icon": "🏆", "title": "NMMS Scholarship", "description": "कक्षा 8 के मेधावी विद्यार्थियों हेतु राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति।", "url": "https://scholarships.gov.in/", "keywords": "nmms scholarship राष्ट्रीय साधन सह योग्यता छात्रवृत्ति"}]}, {"id": "learning-content", "icon": "📚", "title": "शिक्षण सामग्री", "subtitle": "DIKSHA, NCERT, ePathshala, RSCERT, शाला संवाद एवं ई-लर्निंग", "links": [{"icon": "📱", "title": "DIKSHA राजस्थान", "description": "राजस्थान के शिक्षकों व विद्यार्थियों के लिए डिजिटल पाठ्य सामग्री व प्रशिक्षण।", "url": "https://diksha.gov.in/rj/", "keywords": "diksha rajasthan दीक्षा राजस्थान"}, {"icon": "🌐", "title": "DIKSHA राष्ट्रीय पोर्टल", "description": "QR कोड आधारित पाठ्यपुस्तक सामग्री, वीडियो एवं ई-लर्निंग संसाधन।", "url": "https://diksha.gov.in/", "keywords": "diksha national qr code e-learning"}, {"icon": "📖", "title": "ePathshala", "description": "NCERT की कक्षा 1 से 12 तक की निःशुल्क डिजिटल पुस्तकें एवं ऑडियो-वीडियो।", "url": "https://epathshala.nic.in/", "keywords": "epathshala ncert digital books ई-पाठशाला"}, {"icon": "📘", "title": "NCERT", "description": "राष्ट्रीय पाठ्यक्रम, पाठ्यपुस्तकें, शिक्षक सामग्री एवं शैक्षणिक संसाधन।", "url": "https://ncert.nic.in/", "keywords": "ncert syllabus textbooks एनसीईआरटी"}, {"icon": "🏫", "title": "RSCERT उदयपुर", "description": "राज्य शैक्षणिक अनुसंधान, शिक्षक प्रशिक्षण, पाठ्यक्रम एवं शैक्षणिक सामग्री।", "url": "https://rscert.rajasthan.gov.in/", "keywords": "rscert udaipur training आरएससीईआरटी उदयपुर"}, {"icon": "📚", "title": "राजस्थान राज्य पाठ्यपुस्तक मंडल (RSTB)", "description": "राजकीय विद्यालयों हेतु पाठ्यपुस्तक मुद्रण एवं पुस्तक वितरण संबंधी जानकारी।", "url": "https://rstb.rajasthan.gov.in/", "keywords": "rstb textbook board पाठ्यपुस्तक मंडल"}, {"icon": "💬", "title": "शाला संवाद", "description": "SMILE, ई-कंटेंट, PRAYAS एवं विद्यार्थी अध्ययन सामग्री।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "shala samvad smile prayas शाला संवाद"}, {"icon": "🎬", "title": "शाला संवाद ई-लर्निंग", "description": "SMILE, e-Kaksha, PRAYAS, शैक्षणिक वीडियो एवं प्रश्न बैंक।", "url": "https://rajshiksha.gov.in/", "keywords": "shala samvad e-learning e-kaksha question bank"}, {"icon": "📺", "title": "PM e-Vidya", "description": "ऑनलाइन शिक्षा, टीवी चैनल एवं राष्ट्रीय डिजिटल अध्ययन सामग्री।", "url": "https://pmevidya.education.gov.in/", "keywords": "pm evidya digital learning पीएम ई-विद्या"}, {"icon": "💻", "title": "SWAYAM", "description": "भारत सरकार के निःशुल्क ऑनलाइन पाठ्यक्रम एवं प्रमाणित शिक्षा।", "url": "https://swayam.gov.in/", "keywords": "swayam online courses स्वयं"}, {"icon": "🕊️", "title": "NIOS", "description": "राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान एवं ओपन परीक्षा संबंधी जानकारी।", "url": "https://nios.ac.in/", "keywords": "nios open schooling एनआईओएस"}]}, {"id": "exams-results", "icon": "📝", "title": "परीक्षा एवं परिणाम", "subtitle": "RBSE अजमेर (कक्षा 5, 8, 10, 12), NTA एवं CBSE", "links": [{"icon": "🏛️", "title": "RBSE अजमेर", "description": "राजस्थान माध्यमिक शिक्षा बोर्ड की आधिकारिक सूचनाएँ, आदेश एवं सेवाएँ।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse ajmer bser board आरबीएसई अजमेर"}, {"icon": "🎉", "title": "RBSE Result", "description": "कक्षा 10, 12 एवं अन्य राजस्थान बोर्ड परीक्षा परिणाम पोर्टल।", "url": "https://rajresults.nic.in/", "keywords": "rbse result board parinam परीक्षा परिणाम"}, {"icon": "🗓️", "title": "RBSE Time Table", "description": "माध्यमिक एवं उच्च माध्यमिक बोर्ड परीक्षा समय सारणी।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse time table exam schedule समय सारणी"}, {"icon": "📄", "title": "RBSE Model Papers", "description": "बोर्ड परीक्षा के आधिकारिक मॉडल प्रश्न पत्र एवं अभ्यास सामग्री।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse model papers sample paper मॉडल पेपर"}, {"icon": "📑", "title": "RBSE Syllabus", "description": "कक्षा 9 से 12 तक का नवीनतम पाठ्यक्रम एवं परीक्षा योजना।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse syllabus curriculum पाठ्यक्रम"}, {"icon": "🧪", "title": "NTA (राष्ट्रीय परीक्षा एजेंसी)", "description": "JEE, NEET, CUET सहित राष्ट्रीय स्तर की प्रतियोगी परीक्षाएँ।", "url": "https://nta.ac.in/", "keywords": "nta national testing agency jee neet cuet"}, {"icon": "🖥️", "title": "NTA Examination Portal", "description": "विभिन्न राष्ट्रीय परीक्षाओं के ऑनलाइन आवेदन, एडमिट कार्ड व परिणाम।", "url": "https://exams.nta.ac.in/", "keywords": "nta examination portal admit card application"}, {"icon": "🎓", "title": "CBSE", "description": "केंद्रीय माध्यमिक शिक्षा बोर्ड की परीक्षा, परिणाम एवं शैक्षणिक सूचनाएँ।", "url": "https://www.cbse.gov.in/", "keywords": "cbse central board सीबीएसई"}, {"icon": "📣", "title": "राष्ट्रीय परीक्षा सूचनाएँ", "description": "भारत सरकार के शिक्षा मंत्रालय की प्रवेश एवं प्रतियोगी परीक्षा अपडेट।", "url": "https://www.education.gov.in/", "keywords": "national exam updates ministry of education परीक्षा सूचनाएं"}]}, {"id": "govt-portals", "icon": "🏛️", "title": "सरकारी पोर्टल", "subtitle": "राजस्थान सरकार, SSO, जन आधार, RajKaj एवं वित्त विभाग", "links": [{"icon": "🔑", "title": "राजस्थान SSO", "description": "राजस्थान सरकार की सभी ऑनलाइन एवं विभागीय सेवाओं का एकीकृत लॉगिन।", "url": "https://sso.rajasthan.gov.in/signin", "keywords": "rajasthan sso single sign on एसएसओ"}, {"icon": "👨‍👩‍👧‍👦", "title": "जन आधार पोर्टल", "description": "जन आधार कार्ड, परिवार विवरण एवं सरकारी योजनाओं की पात्रता सेवाएँ।", "url": "https://janaadhaar.rajasthan.gov.in/", "keywords": "jan aadhaar janaadhaar जन आधार"}, {"icon": "📂", "title": "RajKaj", "description": "सरकारी कार्यालयों की ई-ऑफिस, IPR, APAR एवं फाइल ट्रैकिंग सेवाएँ।", "url": "https://rajkaj.rajasthan.gov.in/", "keywords": "rajkaj e-office ipr apar राजकाज"}, {"icon": "💰", "title": "वित्त विभाग राजस्थान", "description": "राज्य बजट, DA आदेश, वेतन नियम, वित्तीय आदेश एवं परिपत्र।", "url": "https://finance.rajasthan.gov.in/", "keywords": "finance department rajasthan budget da वित्त विभाग"}, {"icon": "🏰", "title": "राजस्थान सरकार", "description": "राजस्थान राज्य सरकार की मुख्य आधिकारिक वेबसाइट एवं विभाग निर्देशिका।", "url": "https://rajasthan.gov.in/", "keywords": "rajasthan government official portal राजस्थान सरकार"}, {"icon": "🎓", "title": "राजस्थान शिक्षा सेक्टर पोर्टल", "description": "राजस्थान शिक्षा विभाग के विभिन्न निदेशालयों एवं सेवाओं के एकीकृत लिंक।", "url": "https://education.rajasthan.gov.in/", "keywords": "rajasthan education sector portal शिक्षा सेक्टर"}, {"icon": "🏫", "title": "माध्यमिक शिक्षा विभाग", "description": "निदेशालय माध्यमिक शिक्षा बीकानेर के आधिकारिक आदेश, पदस्थापन एवं सूचनाएँ।", "url": "https://rajshiksha.gov.in/", "keywords": "secondary education department bikaner माध्यमिक शिक्षा विभाग"}]}]};

  let siteData = null;
  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let currentAdmin = null;
  let hasUnsavedChanges = false;
  let adminActiveTab = "tools";
  let adminUlCatFilter = "ALL";
  let editItemCtx = null;
  let activeMainTab = "home";
  let toolsFilterMode = "live"; // "live" | "all"

  const TAB_META = {
    home:      { hash: "home",         icon: "🏠", label: "होम",            title: "होम डैशबोर्ड" },
    tools:     { hash: "tools",        icon: "🧰", label: "Education Tools", title: "Education Tools" },
    teachers:  { hash: "teachers",     icon: "👨‍🏫", label: "Teacher Corner",  title: "Teacher Corner" },
    students:  { hash: "students",     icon: "🎓", label: "Student Corner",  title: "Student Corner" },
    resources: { hash: "resources",    icon: "📦", label: "Resources",       title: "Resources एवं जानकारी" },
    useful:    { hash: "useful-links", icon: "🔗", label: "Useful Links",    title: "Useful Links (सरकारी पोर्टल)" }
  };

  const byId = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url || "";
    }
  }

  function formatIndianNumber(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num < 0) return "1";
    try { return num.toLocaleString("en-IN"); } catch (e) { return String(num); }
  }

  function formatISTDateTime(dateInput) {
    const dt = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (!dt || isNaN(dt.getTime())) return null;
    try {
      const dateStr = new Intl.DateTimeFormat("hi-IN", {
        timeZone: "Asia/Kolkata", day: "2-digit", month: "long", year: "numeric"
      }).format(dt);
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
      }).format(dt).toUpperCase();
      return `${dateStr}, ${timeStr} IST`;
    } catch (e) {
      return dt.toLocaleString("en-IN");
    }
  }

  function showToast(msg, isError) {
    let t = byId("gyToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "gyToast";
      t.className = "gy-toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = "gy-toast show" + (isError ? " is-err" : "");
    clearTimeout(window._gyToastTimer);
    window._gyToastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function injectEnhancedStyles() {
    if (byId("gyanora-enhanced-styles")) return;
    const style = document.createElement("style");
    style.id = "gyanora-enhanced-styles";
    style.textContent = [
      /* Clean Tabbed Portal Layout & Typography Refinements */
      "header nav a{padding:7px 12px;border-radius:10px;transition:.16s;white-space:nowrap}",
      "header nav a:hover{background:#eaf1ff;color:#123b80}",
      "header nav a.gy-nav-active{background:#123b80;color:#ffffff !important;box-shadow:0 4px 12px rgba(18,59,128,.22)}",
      ".hero-inner{padding:36px 22px 42px !important;gap:26px !important}",
      ".hero h1{font-size:clamp(28px,4.2vw,44px) !important;margin:12px 0 10px !important}",
      ".hero p{font-size:15.5px !important;margin-bottom:18px !important}",
      ".hero-art{min-height:200px !important}",
      ".orbit{width:210px !important;height:210px !important}",
      ".bookmark{width:116px !important;height:116px !important;border-radius:30px !important}",
      ".bookmark svg{width:76px !important;height:76px !important}",
      /* Spacious 3-Column Tool Grid (Fixes cramped 4-column cards) */
      ".grid{grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:16px !important}",
      ".card{padding:20px !important;border-radius:16px !important;min-height:178px !important}",
      ".card h3{font-size:16.5px !important;line-height:1.35 !important}",
      ".card p{font-size:13.3px !important;line-height:1.5 !important}",
      /* Mobile & Quick Tab Strip */
      ".gy-tab-strip{display:none;background:#ffffff;border-bottom:1px solid #e3eaf5;position:sticky;top:63px;z-index:19;box-shadow:0 4px 12px rgba(18,59,128,.05)}",
      ".gy-tab-strip-inner{max-width:1180px;margin:auto;padding:8px 14px;display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}",
      ".gy-tab-strip-inner::-webkit-scrollbar{display:none}",
      ".gy-strip-btn{flex:0 0 auto;border:1px solid #dbe4f2;background:#f8fafc;color:#334155;padding:7px 13px;border-radius:999px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:5px;transition:.15s}",
      ".gy-strip-btn.active{background:#123b80;color:#ffffff;border-color:#123b80;box-shadow:0 4px 12px rgba(18,59,128,.22)}",
      /* Breadcrumb bar on non-Home tabs */
      ".gy-tab-crumb{display:none;margin-top:22px;padding:11px 16px;background:linear-gradient(110deg,#eaf1ff,#ffffff);border:1px solid #cfe0fc;border-radius:14px;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
      ".gy-tab-crumb.show{display:flex}",
      ".gy-crumb-back{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:10px;background:#123b80;color:#fff;font-size:12.8px;font-weight:700;border:none;cursor:pointer;font-family:inherit;transition:.15s}",
      ".gy-crumb-back:hover{background:#2563eb}",
      ".gy-crumb-title{font-size:14px;font-weight:800;color:#123b80;display:flex;align-items:center;gap:7px}",
      /* Home Dashboard Layout */
      ".gy-home-dash{padding-top:30px}",
      ".gy-hub-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:34px}",
      ".gy-hub-card{background:#ffffff;border:1px solid #dbe4f2;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px;text-align:left;cursor:pointer;font-family:inherit;box-shadow:0 4px 16px rgba(18,59,128,.06);transition:.18s;position:relative;overflow:hidden}",
      ".gy-hub-card:before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#123b80,#2563eb)}",
      ".gy-hub-card.accent-green:before{background:linear-gradient(90deg,#15803d,#22c55e)}",
      ".gy-hub-card.accent-orange:before{background:linear-gradient(90deg,#ea580c,#ff6b00)}",
      ".gy-hub-card.accent-purple:before{background:linear-gradient(90deg,#4f46e5,#2563eb)}",
      ".gy-hub-card:hover{transform:translateY(-4px);box-shadow:0 12px 30px rgba(18,59,128,.12);border-color:#93c5fd}",
      ".gy-hub-top{display:flex;justify-content:space-between;align-items:center;gap:8px}",
      ".gy-hub-ico{width:44px;height:44px;border-radius:13px;background:#eaf1ff;display:grid;place-items:center;font-size:22px}",
      ".gy-hub-cnt{font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:#eaf1ff;color:#123b80}",
      ".gy-hub-card h3{margin:2px 0 0;font-size:16.5px;color:#123b80;font-weight:800}",
      ".gy-hub-card p{margin:0;font-size:12.8px;color:#64748b;line-height:1.45}",
      ".gy-hub-go{margin-top:auto;padding-top:8px;font-size:12.5px;font-weight:800;color:#2563eb}",
      ".gy-dash-head{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin-bottom:16px;flex-wrap:wrap}",
      ".gy-dash-head h2{margin:3px 0 0;font-size:24px;color:#123b80}",
      ".gy-dash-all-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border-radius:11px;background:#eaf1ff;color:#123b80;border:1px solid #c9ddfb;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;transition:.16s}",
      ".gy-dash-all-btn:hover{background:#123b80;color:#fff;border-color:#123b80}",
      ".gy-featured-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-bottom:34px}",
      ".gy-quick-portals-box{background:#ffffff;border:1px solid #dbe4f2;border-radius:18px;padding:20px;box-shadow:0 4px 18px rgba(18,59,128,.05);margin-bottom:16px}",
      ".gy-qp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin-top:14px}",
      ".gy-qp-link{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;font-size:13.3px;color:#123b80;transition:.15s}",
      ".gy-qp-link:hover{background:#eaf1ff;border-color:#93c5fd;transform:translateY(-1px)}",
      ".gy-qp-left{display:flex;align-items:center;gap:9px;min-width:0}",
      ".gy-qp-left span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      /* Tools Live/All Filter Bar */
      ".gy-tools-filter-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px}",
      ".gy-tf-pills{display:flex;gap:8px;flex-wrap:wrap}",
      ".gy-tf-pill{border:1px solid #dbe4f2;background:#fff;color:#334155;padding:7px 14px;border-radius:999px;font-size:12.8px;font-weight:700;cursor:pointer;font-family:inherit;transition:.15s}",
      ".gy-tf-pill.active{background:#123b80;color:#fff;border-color:#123b80}",
      /* Resources Extra Grid */
      ".gy-res-extras{margin-top:20px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      ".gy-res-card{background:#fff;border:1px solid #dbe4f2;border-radius:15px;padding:18px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(18,59,128,.05)}",
      ".gy-res-card h4{margin:0;font-size:15.5px;color:#123b80}",
      ".gy-res-card p{margin:0;font-size:13px;color:#64748b}",
      /* Useful Links */
      ".ul-section{scroll-margin-top:84px}",
      ".ul-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}",
      ".ul-tab{border:1px solid #e3eaf5;background:#fff;color:#334155;padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;transition:.16s}",
      ".ul-tab:hover{border-color:#2563eb;color:#123b80;background:#eaf1ff}",
      ".ul-tab.active{background:#123b80;color:#fff;border-color:#123b80;box-shadow:0 6px 16px rgba(18,59,128,.2)}",
      ".ul-cat-block{margin-bottom:26px}",
      ".ul-cat-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:13px;padding:12px 16px;background:linear-gradient(110deg,#eaf1ff,#ffffff);border:1px solid #d5e4fb;border-left:5px solid #123b80;border-radius:14px}",
      ".ul-cat-head h3{margin:0;font-size:18px;color:#123b80;display:flex;align-items:center;gap:8px}",
      ".ul-cat-head p{margin:2px 0 0;font-size:12.5px;color:#64748b}",
      ".ul-count{font-size:12px;font-weight:800;color:#123b80;background:#fff;border:1px solid #cfe0fc;padding:4px 10px;border-radius:999px;white-space:nowrap}",
      ".ul-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      ".ul-card{background:#fff;border:1px solid #e3eaf5;border-radius:15px;padding:16px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 16px rgba(18,59,128,.05);transition:.18s}",
      ".ul-card:hover{transform:translateY(-3px);box-shadow:0 12px 34px rgba(18,59,128,.09);border-color:#b8d0f6}",
      ".ul-card-top{display:flex;justify-content:space-between;align-items:center;gap:8px}",
      ".ul-ico{width:38px;height:38px;border-radius:11px;background:#eaf1ff;display:grid;place-items:center;font-size:19px;flex-shrink:0}",
      ".ul-cat-pill{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:#f1f5f9;color:#123b80;white-space:nowrap}",
      ".ul-card h3{margin:2px 0 0;font-size:15.5px;color:#123b80;line-height:1.35}",
      ".ul-card p{margin:0;font-size:12.8px;color:#64748b;line-height:1.45}",
      ".ul-card-foot{margin-top:auto;padding-top:10px;border-top:1px dashed #e3eaf5;display:flex;justify-content:space-between;align-items:center;gap:8px}",
      ".ul-host{font-size:11.5px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".ul-open-btn{display:inline-flex;align-items:center;gap:4px;padding:6px 11px;border-radius:9px;background:#eaf1ff;color:#123b80;border:1px solid #c9ddfb;font-size:12px;font-weight:800;white-space:nowrap;transition:.15s}",
      ".ul-open-btn:hover{background:#123b80;color:#fff;border-color:#123b80}",
      ".ul-note{margin-top:10px;padding:12px 15px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #d97706;border-radius:12px;font-size:12.5px;color:#78350f}",
      /* Live Status & Footer Bar */
      ".gy-top-live{display:inline-flex;align-items:center;gap:6px;margin-left:10px;padding:2px 9px;border-radius:999px;background:rgba(34,197,94,.18);border:1px solid rgba(74,222,128,.45);color:#bbf7d0;font-size:11.5px;font-weight:700;vertical-align:middle}",
      ".gy-pulse{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;position:relative;flex-shrink:0}",
      ".gy-pulse:after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid #4ade80;animation:gyPulse 1.8s ease-out infinite}",
      "@keyframes gyPulse{0%{transform:scale(.8);opacity:.9}100%{transform:scale(2.1);opacity:0}}",
      ".gy-status-bar{border-top:1px solid rgba(219,232,255,.18);background:rgba(7,27,63,.55);padding:14px 22px}",
      ".gy-status-inner{max-width:1180px;margin:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}",
      ".gy-stat-group{display:flex;flex-wrap:wrap;align-items:center;gap:10px}",
      ".gy-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);color:#eaf1ff;font-size:12.5px;font-weight:600}",
      ".gy-pill strong{color:#ffffff;font-weight:800}",
      ".gy-pill-live{background:rgba(22,163,74,.2);border-color:rgba(74,222,128,.45)}",
      ".gy-pill-live strong{color:#86efac}",
      ".gy-pill-update{background:rgba(37,99,235,.22);border-color:rgba(147,197,253,.38)}",
      ".gy-pill-update strong{color:#fde68a}",
      ".gy-right-meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}",
      ".gy-clock-text{font-size:12px;color:#b9ccec}",
      ".gy-admin-lock{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#cbd5e1;border-radius:8px;padding:4px 8px;font-size:12px;cursor:pointer;opacity:.65;transition:.16s;font-family:inherit}",
      ".gy-admin-lock:hover{opacity:1;background:rgba(255,255,255,.18);color:#fff}",
      /* Admin Dock Bar */
      ".gy-admin-bar{display:none;position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:990;width:min(96vw,1060px);background:#0f172a;color:#f8fafc;border:1.5px solid #38bdf8;border-radius:16px;padding:10px 14px;box-shadow:0 18px 46px rgba(2,6,23,.45);align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
      ".gy-admin-bar.open{display:flex}",
      ".gy-admin-info{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;flex-wrap:wrap}",
      ".gy-admin-badge{background:#16a34a;color:#fff;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800}",
      ".gy-unsaved-tag{display:none;background:#f59e0b;color:#111827;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:800}",
      ".gy-unsaved-tag.show{display:inline-block}",
      ".gy-admin-btns{display:flex;flex-wrap:wrap;gap:7px;align-items:center}",
      ".gy-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:7px 12px;border-radius:9px;border:1px solid transparent;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;transition:.15s}",
      ".gy-btn:hover{opacity:.92;transform:translateY(-1px)}",
      ".gy-btn-primary{background:#2563eb;color:#fff}",
      ".gy-btn-green{background:#16a34a;color:#fff}",
      ".gy-btn-amber{background:#d97706;color:#fff}",
      ".gy-btn-red{background:#dc2626;color:#fff}",
      ".gy-btn-ghost{background:#fff;color:#0f172a;border-color:#cbd5e1}",
      ".gy-btn-dark{background:#1e293b;color:#e2e8f0;border-color:#334155}",
      ".gy-btn-sm{padding:5px 9px;font-size:11.8px;border-radius:7px}",
      /* Modals */
      ".gy-modal-bg{display:none;position:fixed;inset:0;z-index:1000;background:rgba(15,23,42,.68);padding:14px;overflow-y:auto;align-items:flex-start;justify-content:center}",
      ".gy-modal-bg.open{display:flex}",
      ".gy-modal{background:#fff;color:#0f172a;width:min(100%,440px);border-radius:18px;padding:20px;margin:28px auto;box-shadow:0 24px 60px rgba(0,0,0,.32)}",
      ".gy-modal.gy-modal-lg{width:min(100%,920px)}",
      ".gy-modal-head{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #e2e8f0;padding-bottom:11px;margin-bottom:14px}",
      ".gy-modal-head h3{margin:0;font-size:18px;color:#123b80}",
      ".gy-close{width:34px;height:34px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:16px;cursor:pointer}",
      ".gy-field{margin-bottom:11px}",
      ".gy-field label{display:block;font-size:12.5px;font-weight:700;color:#123b80;margin-bottom:4px}",
      ".gy-field input,.gy-field textarea,.gy-field select{width:100%;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-family:inherit;font-size:13.5px;outline:none;background:#fff;color:#0f172a}",
      ".gy-field input:focus,.gy-field textarea:focus,.gy-field select:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.14)}",
      ".gy-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
      ".gy-err-box{display:none;background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;border-radius:10px;padding:9px 11px;font-size:12.5px;font-weight:700;margin-bottom:10px}",
      ".gy-err-box.show{display:block}",
      ".gy-adm-tabs{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px}",
      ".gy-adm-tab{padding:8px 13px;border-radius:10px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#1e293b;font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer}",
      ".gy-adm-tab.active{background:#123b80;color:#fff;border-color:#123b80}",
      ".gy-adm-list{display:flex;flex-direction:column;gap:8px;max-height:54vh;overflow-y:auto;padding-right:4px}",
      ".gy-adm-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc}",
      ".gy-adm-row-main{min-width:0;flex:1}",
      ".gy-adm-row-title{font-weight:800;font-size:13.5px;color:#123b80}",
      ".gy-adm-row-sub{font-size:12px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".gy-adm-row-act{display:flex;gap:5px;flex-wrap:wrap;flex-shrink:0}",
      ".gy-uid-box{background:#eff6ff;border:1.5px solid #93c5fd;border-radius:12px;padding:11px 13px;font-size:12.5px;color:#1e3a8a;margin-bottom:12px}",
      ".gy-uid-code{display:inline-block;background:#fff;border:1px solid #bfdbfe;padding:3px 8px;border-radius:6px;font-family:monospace;font-size:12px;word-break:break-all;margin:4px 0}",
      ".gy-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1200;background:#0f172a;color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;display:none;box-shadow:0 10px 28px rgba(0,0,0,.3)}",
      ".gy-toast.show{display:block}",
      ".gy-toast.is-err{background:#b91c1c}",
      
      /* Dark Mode Full Support */
      "body.dark{background:#0b1324 !important;color:#f8fafc !important}",
      "body.dark header,body.dark .gy-tab-strip,body.dark .card,body.dark .ul-card,body.dark .gy-hub-card,body.dark .gy-quick-portals-box,body.dark .gy-res-card,body.dark .quick a,body.dark .gy-global-search-wrap,body.dark .gy-gs-results{background:#13203b !important;border-color:#283a5e !important;color:#f8fafc !important}",
      "body.dark h2,body.dark h3,body.dark h4,body.dark .brand,body.dark .card h3,body.dark .ul-card h3,body.dark .gy-hub-card h3,body.dark .gy-crumb-title,body.dark .gy-qp-link{color:#fde68a !important}",
      "body.dark p,body.dark .sub,body.dark .card p,body.dark .ul-card p,body.dark .gy-hub-card p,body.dark .ul-host,body.dark header nav a{color:#cbd5e1 !important}",
      "body.dark .search,body.dark .gy-gs-input,body.dark .ul-tab,body.dark .gy-strip-btn,body.dark .gy-tf-pill,body.dark .gy-qp-link{background:#0b1324 !important;border-color:#283a5e !important;color:#f8fafc !important}",
      "body.dark .ul-cat-head,body.dark .gy-tab-crumb,body.dark .notice{background:linear-gradient(110deg,#162647,#13203b) !important;border-color:#2c426e !important}",
      "body.dark .ico,body.dark .ul-ico,body.dark .gy-hub-ico,body.dark .quick a span{background:#1d315c !important}",
      /* Topbar Action Pills */
      ".gy-top-btn{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding:2px 9px;border-radius:999px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.32);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit;vertical-align:middle;transition:.15s}",
      ".gy-top-btn:hover{background:#ff6b00;border-color:#ff6b00}",
      ".gy-top-install{display:none;background:#ff6b00;border-color:#fde047}",
      /* WhatsApp Share Buttons */
      ".gy-top-wa{background:#16a34a !important;border-color:#4ade80 !important;color:#fff !important}",
      ".gy-top-wa:hover{background:#15803d !important}",
      ".gy-hero-wa{background:#25d366 !important;color:#052e16 !important;border-color:#86efac !important;font-weight:800 !important;gap:6px !important}",
      ".gy-hero-wa:hover{background:#16a34a !important;color:#ffffff !important}",
      ".gy-wa-btn{border:1px solid #bbf7d0;background:#f0fdf4;color:#15803d;width:30px;height:30px;border-radius:50%;display:inline-grid;place-items:center;cursor:pointer;transition:.15s;flex-shrink:0;padding:0}",
      ".gy-wa-btn:hover{background:#16a34a;border-color:#16a34a;color:#ffffff;transform:scale(1.08)}",
      ".gy-wa-btn svg{width:15px;height:15px;display:block;fill:currentColor}",
      "body.dark .gy-wa-btn{background:#052e16;border-color:#166534;color:#86efac}",
      "body.dark .gy-wa-btn:hover{background:#16a34a;color:#fff}",
      ".gy-foot-wa{background:rgba(22,163,74,.25) !important;border-color:rgba(74,222,128,.55) !important;color:#bbf7d0 !important;opacity:.95 !important}",
      ".gy-foot-wa:hover{background:#16a34a !important;color:#fff !important}",
      /* Offline App Install Button on Tool Cards */
      ".gy-card-foot{margin-top:auto;padding-top:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
      ".gy-card-foot .go{margin-top:0 !important;padding-top:0 !important}",
      ".gy-install-card-btn{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:9px;border:1px solid #ea580c;background:linear-gradient(135deg,#ff6b00,#ea580c);color:#ffffff;font-family:inherit;font-size:11.8px;font-weight:800;cursor:pointer;white-space:nowrap;box-shadow:0 3px 10px rgba(255,107,0,.22);transition:.15s}",
      ".gy-install-card-btn:hover{background:#0f2b5b;border-color:#0f2b5b;color:#fde047;transform:translateY(-1px)}",
      "body.dark .gy-install-card-btn{background:linear-gradient(135deg,#ff6b00,#ea580c);border-color:#fb923c;color:#ffffff}",
      "body.dark .gy-install-card-btn:hover{background:#2563eb;border-color:#60a5fa;color:#ffffff}",
      /* Live Running Notice Ticker (Seamless Auto-Marquee) */
      "@keyframes gyTickerScroll{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}",
      ".gy-ticker{background:linear-gradient(90deg,#fff7ed,#ffffff);border:1.5px solid #fed7aa;border-left:5px solid #ff6b00;border-radius:14px;padding:8px 12px;margin-bottom:22px;display:flex;align-items:center;gap:10px;box-shadow:0 4px 14px rgba(255,107,0,.1);overflow:hidden}",
      "body.dark .gy-ticker{background:linear-gradient(90deg,#271a0e,#13203b);border-color:#9a3412}",
      ".gy-ticker-badge{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#dc2626,#ff6b00);color:#fff;font-size:11.5px;font-weight:800;padding:5px 11px;border-radius:999px;white-space:nowrap;flex-shrink:0;box-shadow:0 3px 10px rgba(220,38,38,.25)}",
      ".gy-ticker-badge .gy-pulse{background:#fff;width:7px;height:7px}",
      ".gy-ticker-badge .gy-pulse:after{border-color:#fde047}",
      ".gy-ticker-viewport{flex:1;min-width:0;overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 3%,#000 97%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0%,#000 3%,#000 97%,transparent 100%)}",
      ".gy-ticker-track{display:inline-flex;align-items:center;width:max-content;will-change:transform;animation:gyTickerScroll var(--gy-ticker-dur,26s) linear infinite}",
      ".gy-ticker:hover .gy-ticker-track,.gy-ticker.is-paused .gy-ticker-track{animation-play-state:paused}",
      ".gy-ticker-group{display:inline-flex;align-items:center;gap:18px;padding-right:34px;font-size:13.2px;font-weight:700;color:#123b80;white-space:nowrap}",
      "body.dark .gy-ticker-group{color:#fde68a}",
      ".gy-ticker-sep{color:#ff6b00;opacity:.7;font-weight:900;user-select:none}",
      ".gy-ticker-item{display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:8px;transition:.15s}",
      ".gy-ticker-item:hover{background:rgba(255,107,0,.15);color:#ea580c}",
      ".gy-ticker-ctrl{flex-shrink:0;border:1px solid #fed7aa;background:#fff7ed;color:#c2410c;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font-size:12px;cursor:pointer;font-family:inherit;transition:.15s}",
      ".gy-ticker-ctrl:hover{background:#ff6b00;color:#fff;border-color:#ff6b00}",
      "body.dark .gy-ticker-ctrl{background:#1e293b;border-color:#9a3412;color:#fde68a}",
      /* Unified Global Search Box */
      ".gy-global-search-wrap{background:#ffffff;border:2px solid #cfe0fc;border-radius:16px;padding:14px 16px;margin-bottom:24px;box-shadow:0 8px 24px rgba(18,59,128,.08)}",
      ".gy-gs-row{display:flex;gap:10px;align-items:center}",
      ".gy-gs-input{flex:1;border:1.5px solid #dbe4f2;border-radius:12px;padding:12px 15px;font-size:14.5px;font-family:inherit;outline:none;background:#f8fafc;color:#0f172a}",
      ".gy-gs-input:focus{border-color:#2563eb;background:#fff;box-shadow:0 0 0 3px rgba(37,99,235,.15)}",
      ".gy-gs-results{display:none;margin-top:12px;border-top:1px dashed #dbe4f2;padding-top:12px;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
      ".gy-gs-results.open{display:grid}",
      ".gy-gs-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:11px;border:1px solid #dbe4f2;background:#f8fafc;font-size:13px;font-weight:700;color:#123b80;transition:.15s}",
      "body.dark .gy-gs-item{background:#0b1324;border-color:#283a5e;color:#f8fafc}",
      ".gy-gs-item:hover{border-color:#ff6b00;background:#fff7ed}",
      ".gy-gs-tag{font-size:10.5px;padding:2px 7px;border-radius:999px;background:#eaf1ff;color:#123b80;white-space:nowrap}",
      /* Favorite Star Button */
      ".gy-fav-btn{border:1px solid #dbe4f2;background:#f8fafc;color:#94a3b8;width:30px;height:30px;border-radius:50%;display:inline-grid;place-items:center;font-size:14px;cursor:pointer;transition:.15s;flex-shrink:0}",
      ".gy-fav-btn:hover{border-color:#f59e0b;color:#f59e0b;transform:scale(1.08)}",
      ".gy-fav-btn.active{background:#fef3c7;border-color:#f59e0b;color:#d97706}",
      ".gy-pinned-sec{background:linear-gradient(110deg,#fffbeb,#ffffff);border:1.5px solid #fde68a;border-radius:16px;padding:16px;margin-bottom:28px}",
      "body.dark .gy-pinned-sec{background:linear-gradient(110deg,#241c0d,#13203b);border-color:#78350f}",
      "@media(max-width:960px){.gy-gs-results{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:650px){.gy-gs-results{grid-template-columns:1fr}.gy-ticker{padding:7px 9px;gap:7px}.gy-ticker-badge{font-size:10.5px;padding:4px 8px}.gy-ticker-group{font-size:12.5px}}",

      "@media(max-width:960px){.grid,.ul-grid,.gy-featured-grid,.gy-qp-grid,.gy-res-extras{grid-template-columns:repeat(2,minmax(0,1fr)) !important}.gy-hub-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:760px){.gy-tab-strip{display:block}}",
      "@media(max-width:650px){.grid,.ul-grid,.gy-featured-grid,.gy-qp-grid,.gy-res-extras,.gy-grid-2{grid-template-columns:1fr !important}.gy-hub-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gy-hub-card{padding:14px}.gy-hub-card h3{font-size:14.5px}.gy-hub-card p{font-size:11.8px}.ul-cat-head{flex-direction:column;align-items:flex-start}.gy-status-bar{padding:12px 14px}.gy-status-inner{flex-direction:column;align-items:flex-start}.gy-pill{font-size:11.8px;padding:6px 11px}.gy-top-live{margin-left:6px;font-size:10.5px}.gy-adm-row{flex-direction:column;align-items:flex-start}.gy-admin-bar{bottom:8px;padding:9px 10px}.hero-inner{padding:26px 16px 28px !important}.hero-art{display:none !important}}"
    ].join("");
    document.head.appendChild(style);
  }

  /* ===== Tab Discovery & Single-View Switching Engine ===== */
  function detectTabFromElement(el) {
    if (!el) return null;
    if (el.dataset && el.dataset.gyTab) return el.dataset.gyTab;
    const href = (el.getAttribute("href") || "").trim().toLowerCase();
    const txt = (el.textContent || "").trim().toLowerCase();

    if (href === "#useful-links" || href === "#useful" || txt.includes("useful") || txt.includes("उपयोगी लिंक")) return "useful";
    if (href.includes("teacher") || txt.includes("teacher") || txt.includes("शिक्षक")) return "teachers";
    if (href.includes("student") || txt.includes("student") || txt.includes("विद्यार्थी")) return "students";
    if (href.includes("resource") || href.includes("notice") || txt.includes("resource") || txt.includes("संसाधन")) return "resources";
    if (href.includes("tool") || txt.includes("education tool") || txt.includes("टूल")) return "tools";
    if (href === "#home" || href === "#top" || href === "#" || href === "./" || href === "index.html" || txt === "होम" || txt === "home") return "home";
    return null;
  }

  function detectTabFromHash() {
    const h = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (!h || h === "home" || h === "top") return "home";
    if (h.includes("useful")) return "useful";
    if (h.includes("teacher")) return "teachers";
    if (h.includes("student")) return "students";
    if (h.includes("resource") || h.includes("notice")) return "resources";
    if (h.includes("tool")) return "tools";
    return "home";
  }

  function getTabContainers() {
    const main = document.querySelector("main");
    const hero = document.querySelector(".hero");
    const toolsSec = byId("toolGrid") ? (byId("toolGrid").closest("section") || byId("toolGrid").parentElement) : null;
    const teachersSec = byId("teacherLinks") ? (byId("teacherLinks").closest("section") || byId("teacherLinks").parentElement) : null;
    const studentsSec = byId("studentLinks") ? (byId("studentLinks").closest("section") || byId("studentLinks").parentElement) : null;
    const usefulSec = byId("useful-links");
    const homeDash = byId("gyHomeDashboard");
    const crumb = byId("gyTabBreadcrumb");

    const resourcesSections = [];
    if (main) {
      Array.from(main.children).forEach((child) => {
        if (child === homeDash || child === crumb || child === toolsSec || child === teachersSec || child === studentsSec || child === usefulSec) return;
        resourcesSections.push(child);
      });
    }
    return { main, hero, homeDash, crumb, toolsSec, teachersSec, studentsSec, usefulSec, resourcesSections };
  }

  function mountTabControls() {
    /* 1. Ensure Useful Links nav link exists in header nav */
    const nav = byId("navLinks") || document.querySelector("header nav");
    if (nav) {
      let hasUseful = false;
      nav.querySelectorAll("a").forEach((a) => {
        const t = detectTabFromElement(a);
        if (t === "useful") hasUseful = true;
      });
      if (!hasUseful) {
        const ulLink = document.createElement("a");
        ulLink.href = "#useful-links";
        ulLink.textContent = "Useful Links";
        ulLink.dataset.gyTab = "useful";
        nav.appendChild(ulLink);
      }

      /* Bind ALL header nav links to clean tab switching */
      nav.querySelectorAll("a").forEach((a) => {
        const tabId = detectTabFromElement(a);
        if (tabId && !a.dataset.gyTabBound) {
          a.dataset.gyTab = tabId;
          a.dataset.gyTabBound = "1";
          a.setAttribute("href", "#" + TAB_META[tabId].hash);
          a.addEventListener("click", (ev) => {
            ev.preventDefault();
            switchMainTab(tabId, true);
          });
        }
      });
    }

    /* Brand logo click returns to Home tab */
    const brand = document.querySelector("header .brand");
    if (brand && !brand.dataset.gyTabBound) {
      brand.dataset.gyTabBound = "1";
      brand.addEventListener("click", (ev) => {
        ev.preventDefault();
        switchMainTab("home", true);
      });
    }

    /* Bind Hero CTA buttons to smooth tab switching */
    const hero = document.querySelector(".hero");
    if (hero) {
      hero.querySelectorAll("a").forEach((a) => {
        const tabId = detectTabFromElement(a);
        if (tabId && !a.dataset.gyTabBound) {
          a.dataset.gyTab = tabId;
          a.dataset.gyTabBound = "1";
          a.addEventListener("click", (ev) => {
            ev.preventDefault();
            switchMainTab(tabId, true);
          });
        }
      });
    }

    /* 2. Mount Mobile Quick Tab Strip right below <header> */
    if (!byId("gyTabStrip")) {
      const header = document.querySelector("header");
      const strip = document.createElement("div");
      strip.id = "gyTabStrip";
      strip.className = "gy-tab-strip";
      strip.innerHTML = `<div class="gy-tab-strip-inner" id="gyTabStripInner"></div>`;
      if (header && header.parentNode) {
        header.parentNode.insertBefore(strip, header.nextSibling);
      }
    }

    /* 3. Mount Breadcrumb Bar & Home Dashboard inside <main> */
    const main = document.querySelector("main");
    if (main) {
      if (!byId("gyTabBreadcrumb")) {
        const crumb = document.createElement("div");
        crumb.id = "gyTabBreadcrumb";
        crumb.className = "gy-tab-crumb";
        crumb.innerHTML = `
          <div class="gy-crumb-title" id="gyCrumbTitle"></div>
          <button type="button" class="gy-crumb-back" id="gyCrumbBackBtn">← होम पर वापस</button>
        `;
        main.insertBefore(crumb, main.firstChild);
        byId("gyCrumbBackBtn").addEventListener("click", () => switchMainTab("home", true));
      }

      if (!byId("gyHomeDashboard")) {
        const dash = document.createElement("section");
        dash.id = "gyHomeDashboard";
        dash.className = "gy-home-dash";
        const crumb = byId("gyTabBreadcrumb");
        if (crumb && crumb.nextSibling) main.insertBefore(dash, crumb.nextSibling);
        else main.appendChild(dash);
      }
    }
  }

  function renderQuickTabStrip() {
    const inner = byId("gyTabStripInner");
    if (!inner || !siteData) return;
    const liveToolsCnt = (siteData.tools || []).filter((t) => t.live !== false && t.url && t.url !== "#").length;
    const usefulCnt = (siteData.usefulLinks || []).reduce((acc, c) => acc + (Array.isArray(c.links) ? c.links.length : 0), 0);

    const order = ["home", "tools", "teachers", "students", "resources", "useful"];
    inner.innerHTML = order.map((id) => {
      const m = TAB_META[id];
      const suffix = id === "tools" ? ` (${liveToolsCnt})` : (id === "useful" ? ` (${usefulCnt})` : "");
      return `<button type="button" class="gy-strip-btn ${activeMainTab === id ? "active" : ""}" data-gy-tab="${id}">${m.icon} ${m.label}${suffix}</button>`;
    }).join("");

    inner.querySelectorAll(".gy-strip-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchMainTab(btn.dataset.gyTab, true));
    });
  }


  /* ===== Favorites (Pin Tools), Dark Mode, PWA Install & Feedback ===== */
  const FAV_KEY = "gyanora_fav_tools_v1";
  const THEME_KEY = "gyanora_theme_v1";
  let pwaDeferredPrompt = null;
  let latestCircularItems = [];

  function getFavIds() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function toggleFavTool(toolId, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    let favs = getFavIds();
    if (favs.includes(toolId)) {
      favs = favs.filter((id) => id !== toolId);
      showToast("पसंदीदा टूल्स से हटाया गया");
    } else {
      favs.unshift(toolId);
      showToast("⭐ टूल होम पेज पर पिन हो गया!");
    }
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
    renderHomeDashboard();
    renderTools(siteData ? siteData.tools : FALLBACK_DATA.tools);
  }


  const WA_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.89-9.91 9.89zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg>';

  function resolveFullUrl(relUrl) {
    if (!relUrl || relUrl === "#") return "https://gyanora.github.io/";
    try {
      return new URL(relUrl, window.location.href).href;
    } catch (e) {
      return "https://gyanora.github.io/";
    }
  }

  function sharePortalOnWhatsApp(ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    const liveCnt = (siteData && Array.isArray(siteData.tools))
      ? siteData.tools.filter((t) => t.live !== false && t.url && t.url !== "#").length
      : 21;
    const ulCnt = (siteData && Array.isArray(siteData.usefulLinks))
      ? siteData.usefulLinks.reduce((acc, c) => acc + (Array.isArray(c.links) ? c.links.length : 0), 0)
      : 57;
    const msg =
      `📚 *Gyanora — ज्ञान का आधुनिक संसार*\n` +
      `राजस्थान शिक्षा विभाग के शिक्षकों, विद्यालयों व विद्यार्थियों के लिए ऑल-इन-वन डिजिटल पोर्टल:\n\n` +
      `✅ ${liveCnt} लाइव एजुकेशन टूल्स (MDM, आयकर GA-55A, वरिष्ठता, APAR/IPR, लेटर पैड व ID Pro, फोटो 20/50 KB कंप्रेसर, Kruti Dev कन्वर्टर, शिविरा पंचांग 2026-27, 7th Pay Matrix, RBSE क्विज़)\n` +
      `🔗 ${ulCnt} महत्वपूर्ण सरकारी पोर्टल (शाला दर्पण, PayManager, IFMS 3.0, RBSE, SSO)\n\n` +
      `👉 अभी खोलें:\nhttps://gyanora.github.io/`;
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function shareToolOnWhatsApp(toolId, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    const tools = (siteData && Array.isArray(siteData.tools)) ? siteData.tools : FALLBACK_DATA.tools;
    const item = tools.find((t) => t && t.id === toolId);
    if (!item) { sharePortalOnWhatsApp(); return; }
    const fullUrl = resolveFullUrl(item.url);
    const msg =
      `${item.icon || "🧰"} *${item.title}*\n` +
      `${item.description || ""}\n\n` +
      `👉 सीधा टूल खोलें:\n${fullUrl}\n\n` +
      `📚 सभी 21 शिक्षा टूल्स देखें — Gyanora:\nhttps://gyanora.github.io/`;
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function openOfflineAppInstall(url, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initDarkModeAndPwa() {
    try {
      if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
    } catch (e) {}

    if (!document.querySelector('link[rel="manifest"]')) {
      const l = document.createElement("link");
      l.rel = "manifest";
      l.href = "./manifest.json";
      document.head.appendChild(l);
    }
    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      const ic = document.createElement("link");
      ic.rel = "apple-touch-icon";
      ic.href = "./icon-192.png";
      document.head.appendChild(ic);
    }
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }

    const topbar = document.querySelector(".topbar");
    if (topbar) {
      if (!byId("gyThemeToggleBtn")) {
        const tb = document.createElement("button");
        tb.type = "button";
        tb.id = "gyThemeToggleBtn";
        tb.className = "gy-top-btn";
        tb.textContent = document.body.classList.contains("dark") ? "☀️ लाइट" : "🌙 डार्क";
        tb.addEventListener("click", () => {
          document.body.classList.toggle("dark");
          const isD = document.body.classList.contains("dark");
          tb.textContent = isD ? "☀️ लाइट" : "🌙 डार्क";
          try { localStorage.setItem(THEME_KEY, isD ? "dark" : "light"); } catch (e) {}
        });
        topbar.appendChild(tb);
      }
      if (!byId("gyInstallPwaBtn")) {
        const ib = document.createElement("button");
        ib.type = "button";
        ib.id = "gyInstallPwaBtn";
        ib.className = "gy-top-btn gy-top-install";
        ib.textContent = "📲 ऐप इंस्टॉल";
        ib.addEventListener("click", async () => {
          if (!pwaDeferredPrompt) {
            showToast('ब्राउज़र मेन्यू (⋮) से "Add to Home screen" चुनें');
            return;
          }
          pwaDeferredPrompt.prompt();
          const res = await pwaDeferredPrompt.userChoice;
          if (res && res.outcome === "accepted") {
            ib.style.display = "none";
            showToast("✅ Gyanora ऐप इंस्टॉल हो गया!");
          }
          pwaDeferredPrompt = null;
        });
        topbar.appendChild(ib);
      }
      if (!byId("gyTopWaBtn")) {
        const wb = document.createElement("button");
        wb.type = "button";
        wb.id = "gyTopWaBtn";
        wb.className = "gy-top-btn gy-top-wa";
        wb.title = "Gyanora को WhatsApp पर शेयर करें";
        wb.innerHTML = `${WA_ICON_SVG.replace("<svg ", '<svg style="width:12px;height:12px;fill:currentColor;" ')}<span>शेयर</span>`;
        wb.addEventListener("click", sharePortalOnWhatsApp);
        topbar.appendChild(wb);
      }
    }

    /* Add WhatsApp Share button in Hero Banner Actions */
    const heroActions = document.querySelector(".hero .actions");
    if (heroActions && !byId("gyHeroWaBtn")) {
      const hwb = document.createElement("button");
      hwb.type = "button";
      hwb.id = "gyHeroWaBtn";
      hwb.className = "btn gy-hero-wa";
      hwb.innerHTML = `${WA_ICON_SVG.replace("<svg ", '<svg style="width:16px;height:16px;fill:currentColor;" ')}<span>WhatsApp पर शेयर करें</span>`;
      hwb.addEventListener("click", sharePortalOnWhatsApp);
      heroActions.appendChild(hwb);
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      pwaDeferredPrompt = e;
      const ib = byId("gyInstallPwaBtn");
      if (ib) ib.style.display = "inline-flex";
    });
    window.addEventListener("appinstalled", () => {
      const ib = byId("gyInstallPwaBtn");
      if (ib) ib.style.display = "none";
    });
  }

  async function fetchLatestCircularsForHome() {
    try {
      const resp = await fetch("./circulars/index.json?t=" + Date.now(), { cache: "no-store" });
      if (!resp.ok) return;
      const arr = await resp.json();
      if (Array.isArray(arr) && arr.length) {
        latestCircularItems = arr.slice(0, 3);
        renderHomeDashboard();
      }
    } catch (e) {}
  }

  function openFeedbackModal() {
    let wrap = byId("gyFeedbackModal");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "gyFeedbackModal";
      wrap.className = "gy-modal-bg";
      wrap.innerHTML = `
        <div class="gy-modal">
          <div class="gy-modal-head">
            <h3>💬 सुझाव / नया टूल अनुरोध</h3>
            <button type="button" class="gy-close" id="gyFbClose">✕</button>
          </div>
          <p style="margin:0 0 12px;font-size:12.5px;color:#475569;">यदि आप कोई नया टूल जुड़वाना चाहते हैं या किसी लिंक में त्रुटि है, तो नीचे लिखें:</p>
          <form id="gyFbForm">
            <div class="gy-field">
              <label for="fbName">आपका नाम / विद्यालय (वैकल्पिक)</label>
              <input type="text" id="fbName" placeholder="उदा. राजेश शर्मा, रा.उ.प्रा.वि.">
            </div>
            <div class="gy-field">
              <label for="fbType">विषय</label>
              <select id="fbType">
                <option value="नया टूल अनुरोध">नया टूल अनुरोध</option>
                <option value="लिंक सुधार / त्रुटि रिपोर्ट">लिंक सुधार / त्रुटि रिपोर्ट</option>
                <option value="सुझाव / फीडबैक">सुझाव / फीडबैक</option>
              </select>
            </div>
            <div class="gy-field">
              <label for="fbMsg">विवरण *</label>
              <textarea id="fbMsg" rows="3" required placeholder="अपना सुझाव या अनुरोध विस्तार से लिखें..."></textarea>
            </div>
            <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;">
              <button type="button" class="gy-btn gy-btn-ghost" id="gyFbCancel">रद्द करें</button>
              <button type="submit" class="gy-btn gy-btn-green">📲 WhatsApp से भेजें</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(wrap);
      byId("gyFbClose").onclick = () => wrap.classList.remove("open");
      byId("gyFbCancel").onclick = () => wrap.classList.remove("open");
      wrap.addEventListener("click", (e) => { if (e.target === wrap) wrap.classList.remove("open"); });
      byId("gyFbForm").addEventListener("submit", (ev) => {
        ev.preventDefault();
        const nm = (byId("fbName").value || "Gyanora User").trim();
        const tp = byId("fbType").value;
        const msg = byId("fbMsg").value.trim();
        const txt = `📩 *Gyanora ${tp}*\nनाम: ${nm}\nसंदेश: ${msg}\n— https://gyanora.github.io`;
        window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank", "noopener,noreferrer");
        wrap.classList.remove("open");
        byId("gyFbForm").reset();
        showToast("✅ संदेश तैयार — WhatsApp में भेजें!");
      });
    }
    wrap.classList.add("open");
  }

  function renderHomeDashboard() {
    const dash = byId("gyHomeDashboard");
    if (!dash || !siteData) return;

    const allTools = Array.isArray(siteData.tools) ? siteData.tools : [];
    const liveTools = allTools.filter((t) => t.live !== false && t.url && t.url !== "#");
    const favIds = getFavIds();
    const pinnedTools = favIds.map((id) => liveTools.find((t) => t.id === id)).filter(Boolean);
    const featuredTools = liveTools.slice(0, 6);
    const teacherCnt = (siteData.teacherLinks || []).length;
    const studentCnt = (siteData.studentLinks || []).length;
    const usefulCats = Array.isArray(siteData.usefulLinks) ? siteData.usefulLinks : [];
    const usefulTotal = usefulCats.reduce((acc, c) => acc + (Array.isArray(c.links) ? c.links.length : 0), 0);

    const notices = Array.isArray(siteData.site && siteData.site.notices) && siteData.site.notices.length
      ? siteData.site.notices
      : (FALLBACK_DATA.site.notices || []);
    const circularTickerItems = latestCircularItems.map((c) => ({
      icon: "📄",
      text: `नया परिपत्र: ${c.title || "विभागीय आदेश"} (${c.date || ""})`,
      url: "./tools/circular.html"
    }));
    const tickerAll = [...circularTickerItems, ...notices];

    const quickPortals = [
      { icon: "🏛️", title: "एकीकृत शाला दर्पण", url: "https://rajshaladarpan.rajasthan.gov.in/" },
      { icon: "🪟", title: "शाला दर्पण Staff Window", url: "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx" },
      { icon: "💵", title: "PayManager", url: "https://paymanager.rajasthan.gov.in/" },
      { icon: "💼", title: "IFMS 3.0 Rajasthan", url: "https://ifms.rajasthan.gov.in/" },
      { icon: "📝", title: "RBSE अजमेर", url: "https://rajeduboard.rajasthan.gov.in/" },
      { icon: "🔑", title: "राजस्थान SSO", url: "https://sso.rajasthan.gov.in/signin" }
    ];

    const cardMarkup = (item) => {
      const isFav = favIds.includes(item.id);
      return `
        <a class="card is-live" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">
          <div class="card-top">
            <div class="ico">${safe(item.icon)}</div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="gy-wa-btn" data-wa-id="${safe(item.id)}" title="इस टूल को WhatsApp पर शेयर करें">${WA_ICON_SVG}</button>
              <button type="button" class="gy-fav-btn ${isFav ? "active" : ""}" data-fav-id="${safe(item.id)}" title="${isFav ? "पिन हटाएँ" : "होम पर पिन करें"}">${isFav ? "★" : "☆"}</button>
              <span class="badge badge-live">लाइव</span>
            </div>
          </div>
          <h3>${safe(item.title)}</h3>
          <p>${safe(item.description)}</p>
          <div class="gy-card-foot">
            <span class="go">${safe(item.status || "खोलें")} →</span>
            ${item.installUrl ? `<button type="button" class="gy-install-card-btn" data-install-url="${safe(item.installUrl)}" title="इस टूल का ऑफलाइन ऐप इंस्टॉल करें">📲 ऐप इंस्टॉल करें</button>` : ""}
          </div>
        </a>`;
    };

    const tickerItemsHtml = tickerAll.map((n) => {
      const isHash = String(n.url || "").startsWith("#");
      return isHash
        ? `<a class="gy-ticker-item" href="${safe(n.url)}" data-jump="${safe(n.url.replace('#',''))}">${safe(n.icon || "📌")} ${safe(n.text)}</a>`
        : `<a class="gy-ticker-item" href="${safe(n.url || "#")}" target="_blank" rel="noopener noreferrer">${safe(n.icon || "📌")} ${safe(n.text)} ↗</a>`;
    }).join('<span class="gy-ticker-sep">✦</span>');
    const totalTickerChars = tickerAll.reduce((acc, n) => acc + String(n.text || "").length, 0);
    const tickerDurSec = Math.max(18, Math.min(70, Math.round(totalTickerChars * 0.22)));

    dash.innerHTML = `
      ${tickerAll.length ? `
      <div class="gy-ticker" id="gyLiveTicker" aria-label="ताज़ा सूचना पट्टी">
        <span class="gy-ticker-badge"><span class="gy-pulse"></span><span>ताज़ा सूचना</span></span>
        <div class="gy-ticker-viewport">
          <div class="gy-ticker-track" style="--gy-ticker-dur:${tickerDurSec}s;">
            <div class="gy-ticker-group">${tickerItemsHtml}<span class="gy-ticker-sep">✦</span></div>
            <div class="gy-ticker-group" aria-hidden="true">${tickerItemsHtml}<span class="gy-ticker-sep">✦</span></div>
          </div>
        </div>
        <button type="button" class="gy-ticker-ctrl" id="gyTickerToggle" title="सूचना पट्टी रोकें / चलाएँ">⏸</button>
      </div>` : ""}

      <div class="gy-global-search-wrap">
        <div class="gy-gs-row">
          <input type="search" id="gyGlobalSearch" class="gy-gs-input" placeholder="🔍 पूरे Gyanora में खोजें... (MDM, फोटो 20KB, Kruti Dev, शिविरा, PayMatrix, शाला दर्पण, RBSE)" aria-label="ग्लोबल सर्च">
        </div>
        <div id="gyGlobalSearchResults" class="gy-gs-results"></div>
      </div>

      ${pinnedTools.length ? `
      <div class="gy-pinned-sec">
        <div class="gy-dash-head" style="margin-bottom:12px;">
          <div>
            <div class="kicker">Pinned • मेरे पसंदीदा</div>
            <h2 style="font-size:20px;">⭐ मेरे पिन किए गए टूल्स (${pinnedTools.length})</h2>
          </div>
        </div>
        <div class="gy-featured-grid" style="margin-bottom:0;">
          ${pinnedTools.map(cardMarkup).join("")}
        </div>
      </div>` : ""}

      <div class="gy-hub-grid">
        <button type="button" class="gy-hub-card" data-jump="tools">
          <div class="gy-hub-top">
            <span class="gy-hub-ico">🧰</span>
            <span class="gy-hub-cnt">${liveTools.length} लाइव</span>
          </div>
          <h3>Education Tools</h3>
          <p>MDM, आयकर, वरिष्ठता, APAR, फोटो/PDF, Kruti Dev, शिविरा पंचांग व Pay Matrix।</p>
          <span class="gy-hub-go">सभी ${liveTools.length} टूल्स खोलें →</span>
        </button>

        <button type="button" class="gy-hub-card accent-orange" data-jump="teachers">
          <div class="gy-hub-top">
            <span class="gy-hub-ico">👨‍🏫</span>
            <span class="gy-hub-cnt">${teacherCnt} लिंक</span>
          </div>
          <h3>Teacher Corner</h3>
          <p>शिक्षकों के विभागीय, वित्तीय, सेवा गणना और दैनिक विद्यालयी कार्यों के त्वरित लिंक।</p>
          <span class="gy-hub-go">Teacher Corner →</span>
        </button>

        <button type="button" class="gy-hub-card accent-green" data-jump="students">
          <div class="gy-hub-top">
            <span class="gy-hub-ico">🎓</span>
            <span class="gy-hub-cnt">${studentCnt} संसाधन</span>
          </div>
          <h3>Student Corner</h3>
          <p>RBSE क्विज़, सूत्र शीट, प्रश्न पत्र मेकर, बोर्ड सत्रांक एवं छात्रवृत्ति पात्रता जाँचक।</p>
          <span class="gy-hub-go">Student Corner →</span>
        </button>

        <button type="button" class="gy-hub-card accent-purple" data-jump="useful">
          <div class="gy-hub-top">
            <span class="gy-hub-ico">🔗</span>
            <span class="gy-hub-cnt">${usefulTotal} पोर्टल</span>
          </div>
          <h3>Useful Links</h3>
          <p>शाला दर्पण, PayManager, IFMS, RBSE, DIKSHA व SSO — 6 श्रेणियों में।</p>
          <span class="gy-hub-go">सभी पोर्टल देखें →</span>
        </button>
      </div>

      <div class="gy-dash-head">
        <div>
          <div class="kicker">Featured • प्रमुख टूल्स</div>
          <h2>सबसे लोकप्रिय Education Tools</h2>
        </div>
        <button type="button" class="gy-dash-all-btn" data-jump="tools">सभी ${liveTools.length} लाइव टूल्स देखें →</button>
      </div>

      <div class="gy-featured-grid">
        ${featuredTools.map(cardMarkup).join("")}
      </div>

      <div class="gy-quick-portals-box">
        <div class="gy-dash-head" style="margin-bottom:0;">
          <div>
            <div class="kicker">Quick Portals • एक क्लिक में खोलें</div>
            <h2 style="font-size:20px;">प्रमुख राजस्थान सरकारी पोर्टल</h2>
          </div>
          <button type="button" class="gy-dash-all-btn" data-jump="useful">सभी ${usefulTotal} Useful Links देखें →</button>
        </div>
        <div class="gy-qp-grid">
          ${quickPortals.map((p) => `
            <a class="gy-qp-link" href="${safe(p.url)}" target="_blank" rel="noopener noreferrer">
              <span class="gy-qp-left"><span>${safe(p.icon)}</span><span>${safe(p.title)}</span></span>
              <span>↗</span>
            </a>
          `).join("")}
        </div>
      </div>
    `;

    dash.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        switchMainTab(btn.dataset.jump, true);
      });
    });

    dash.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => toggleFavTool(btn.dataset.favId, ev));
    });

    dash.querySelectorAll("[data-wa-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => shareToolOnWhatsApp(btn.dataset.waId, ev));
    });

    dash.querySelectorAll("[data-install-url]").forEach((btn) => {
      btn.addEventListener("click", (ev) => openOfflineAppInstall(btn.dataset.installUrl, ev));
    });

    const tkWrap = byId("gyLiveTicker");
    const tkBtn = byId("gyTickerToggle");
    if (tkWrap && tkBtn) {
      tkBtn.addEventListener("click", () => {
        const paused = tkWrap.classList.toggle("is-paused");
        tkBtn.textContent = paused ? "▶" : "⏸";
        tkBtn.title = paused ? "सूचना पट्टी चलाएँ" : "सूचना पट्टी रोकें";
      });
    }

    const gsInput = byId("gyGlobalSearch");
    const gsRes = byId("gyGlobalSearchResults");
    if (gsInput && gsRes) {
      gsInput.addEventListener("input", () => {
        const q = gsInput.value.trim().toLocaleLowerCase("hi");
        if (!q) { gsRes.classList.remove("open"); gsRes.innerHTML = ""; return; }
        const matches = [];
        liveTools.forEach((t) => {
          const hay = `${t.title} ${t.description} ${t.search || ""}`.toLocaleLowerCase("hi");
          if (hay.includes(q)) matches.push({ icon: t.icon, title: t.title, url: t.url, tag: "टूल" });
        });
        usefulCats.forEach((c) => {
          (c.links || []).forEach((lk) => {
            const hay = `${c.title} ${lk.title} ${lk.description} ${lk.keywords || ""}`.toLocaleLowerCase("hi");
            if (hay.includes(q)) matches.push({ icon: lk.icon || "🔗", title: lk.title, url: lk.url, tag: c.title });
          });
        });
        gsRes.classList.add("open");
        gsRes.innerHTML = matches.length
          ? matches.slice(0, 12).map((m) => `
              <a class="gy-gs-item" href="${safe(m.url)}" target="_blank" rel="noopener noreferrer">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${safe(m.icon)} ${safe(m.title)}</span>
                <span class="gy-gs-tag">${safe(m.tag)} ↗</span>
              </a>`).join("")
          : '<div style="grid-column:1/-1;text-align:center;color:#64748b;font-size:13px;padding:8px;">कोई मिलान नहीं मिला — दूसरा शब्द लिखें।</div>';
      });
    }
  }

  function enhanceResourcesTab(resourcesSections) {
    if (!resourcesSections || !resourcesSections.length) return;
    if (byId("gyResExtras")) return;
    const host = resourcesSections[0];
    const extra = document.createElement("div");
    extra.id = "gyResExtras";
    extra.className = "gy-res-extras";
    extra.innerHTML = `
      <div class="gy-res-card">
        <h4>🏛️ राजस्थान सरकारी शिक्षा योजनाएँ</h4>
        <p>लाडो प्रोत्साहन (₹1.5 लाख), साइकिल, गार्गी पुरस्कार, टैबलेट सहायता और PM POSHAN की पूरी सूची।</p>
        <a class="ul-open-btn" style="align-self:flex-start;margin-top:auto;" href="./tools/schemes.html" target="_blank" rel="noopener noreferrer">योजनाएँ खोलें ↗</a>
      </div>
      <div class="gy-res-card">
        <h4>📢 विभागीय आदेश एवं परिपत्र</h4>
        <p>शिक्षा विभाग के नवीनतम आदेश, समय-सारणी और PDF परिपत्र एक ही जगह डाउनलोड करें।</p>
        <a class="ul-open-btn" style="align-self:flex-start;margin-top:auto;" href="./tools/circular.html" target="_blank" rel="noopener noreferrer">Circulars खोलें ↗</a>
      </div>
      <div class="gy-res-card">
        <h4>🔗 57 महत्वपूर्ण सरकारी पोर्टल</h4>
        <p>शाला दर्पण, PayManager, IFMS 3.0, UDISE+, RBSE और DIKSHA के सीधे आधिकारिक लिंक।</p>
        <button type="button" class="ul-open-btn" style="align-self:flex-start;margin-top:auto;cursor:pointer;" id="gyResToUsefulBtn">Useful Links खोलें →</button>
      </div>
    `;
    host.appendChild(extra);
    byId("gyResToUsefulBtn").addEventListener("click", () => switchMainTab("useful", true));
  }

  function switchMainTab(tabId, updateHistory) {
    if (!TAB_META[tabId]) tabId = "home";
    activeMainTab = tabId;

    const c = getTabContainers();
    const isHome = tabId === "home";

    /* Toggle Hero & Home Dashboard */
    if (c.hero) c.hero.style.display = isHome ? "" : "none";
    if (c.homeDash) c.homeDash.style.display = isHome ? "block" : "none";

    /* Toggle Breadcrumb on sub-tabs */
    if (c.crumb) {
      c.crumb.classList.toggle("show", !isHome);
      const tEl = byId("gyCrumbTitle");
      if (tEl && !isHome) tEl.textContent = `${TAB_META[tabId].icon} ${TAB_META[tabId].title}`;
    }

    /* Show ONLY the active tab's section */
    if (c.toolsSec) c.toolsSec.style.display = tabId === "tools" ? "block" : "none";
    if (c.teachersSec) c.teachersSec.style.display = tabId === "teachers" ? "block" : "none";
    if (c.studentsSec) c.studentsSec.style.display = tabId === "students" ? "block" : "none";
    if (c.usefulSec) c.usefulSec.style.display = tabId === "useful" ? "block" : "none";
    if (c.resourcesSections && c.resourcesSections.length) {
      c.resourcesSections.forEach((el) => {
        el.style.display = tabId === "resources" ? "" : "none";
      });
      if (tabId === "resources") enhanceResourcesTab(c.resourcesSections);
    }

    /* Highlight active link in top navbar */
    const nav = byId("navLinks") || document.querySelector("header nav");
    if (nav) {
      nav.querySelectorAll("a").forEach((a) => {
        a.classList.toggle("gy-nav-active", a.dataset.gyTab === tabId);
      });
      nav.classList.remove("open");
      const menuBtn = byId("menuBtn");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    /* Update Mobile Quick Tab Strip active state */
    renderQuickTabStrip();
    const activeStripBtn = byId("gyTabStripInner") && byId("gyTabStripInner").querySelector(".gy-strip-btn.active");
    if (activeStripBtn && activeStripBtn.scrollIntoView) {
      try { activeStripBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
    }

    /* Update URL hash without triggering page jump */
    if (updateHistory) {
      try {
        const targetHash = "#" + TAB_META[tabId].hash;
        if (window.location.hash !== targetHash) {
          history.replaceState(null, "", targetHash);
        }
      } catch (e) {}
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ===== Renderers ===== */
  function ensureToolsFilterBar(items) {
    const grid = byId("toolGrid");
    if (!grid || !grid.parentNode) return;
    let bar = byId("gyToolsFilterBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "gyToolsFilterBar";
      bar.className = "gy-tools-filter-bar";
      grid.parentNode.insertBefore(bar, grid);
    }
    const liveCnt = items.filter((t) => t.live !== false && t.url && t.url !== "#").length;
    const appCnt = items.filter((t) => t.live !== false && t.installUrl).length;
    const soonCnt = items.length - liveCnt;
    bar.innerHTML = `
      <div class="gy-tf-pills">
        <button type="button" class="gy-tf-pill ${toolsFilterMode === "live" ? "active" : ""}" data-tmode="live">✅ लाइव टूल्स (${liveCnt})</button>
        ${appCnt > 0 ? `<button type="button" class="gy-tf-pill ${toolsFilterMode === "offline" ? "active" : ""}" data-tmode="offline">📲 ऑफलाइन ऐप्स (${appCnt})</button>` : ""}
        ${soonCnt > 0 ? `<button type="button" class="gy-tf-pill ${toolsFilterMode === "all" ? "active" : ""}" data-tmode="all">✨ सभी टूल्स (${items.length})</button>` : ""}
      </div>
      <span style="font-size:12.5px;color:#64748b;font-weight:600;">किसी भी टूल कार्ड पर क्लिक करके सीधे उपयोग करें</span>
    `;
    bar.querySelectorAll(".gy-tf-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        toolsFilterMode = btn.dataset.tmode;
        renderTools(siteData ? siteData.tools : FALLBACK_DATA.tools);
      });
    });
  }

  function renderTools(items) {
    const grid = byId("toolGrid");
    if (!grid) return;
    ensureToolsFilterBar(items);

    const searchEl = byId("toolSearch");
    const query = searchEl ? searchEl.value.trim().toLocaleLowerCase("hi") : "";

    const visibleItems = items.filter((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      const isLive = item.live !== false && hasUrl;
      if (toolsFilterMode === "live" && !isLive) return false;
      if (toolsFilterMode === "offline" && !(isLive && item.installUrl)) return false;
      return true;
    });

    grid.innerHTML = visibleItems.map((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      const isLive = item.live !== false && hasUrl;
      const attrs = isLive
        ? `href="${safe(item.url)}" target="_blank" rel="noopener noreferrer"`
        : `href="#" aria-disabled="true" data-disabled="true"`;

      return `
      <a class="card ${isLive ? "is-live" : "is-soon"}" ${attrs} data-search="${safe(item.search || "")}">
        <div class="card-top">
          <div class="ico">${safe(item.icon)}</div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${isLive && item.id ? `<button type="button" class="gy-wa-btn" data-wa-id="${safe(item.id)}" title="इस टूल को WhatsApp पर शेयर करें">${WA_ICON_SVG}</button>` : ""}
            ${isLive && item.id ? `<button type="button" class="gy-fav-btn ${getFavIds().includes(item.id) ? "active" : ""}" data-fav-id="${safe(item.id)}" title="होम पर पिन करें">${getFavIds().includes(item.id) ? "★" : "☆"}</button>` : ""}
            <span class="badge ${isLive ? "badge-live" : "badge-soon"}">${isLive ? "लाइव" : "जल्द"}</span>
          </div>
        </div>
        <h3>${safe(item.title)}</h3>
        <p>${safe(item.description)}</p>
        <div class="gy-card-foot">
          <span class="go">${safe(item.status || (isLive ? "खोलें" : "जल्द उपलब्ध"))} →</span>
          ${isLive && item.installUrl ? `<button type="button" class="gy-install-card-btn" data-install-url="${safe(item.installUrl)}" title="इस टूल का ऑफलाइन ऐप इंस्टॉल करें">📲 ऐप इंस्टॉल करें</button>` : ""}
        </div>
      </a>`;
    }).join("") + '<div class="empty" id="emptyState">कोई मिलान वाला टूल नहीं मिला।</div>';

    grid.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => toggleFavTool(btn.dataset.favId, ev));
    });
    grid.querySelectorAll("[data-wa-id]").forEach((btn) => {
      btn.addEventListener("click", (ev) => shareToolOnWhatsApp(btn.dataset.waId, ev));
    });
    grid.querySelectorAll("[data-install-url]").forEach((btn) => {
      btn.addEventListener("click", (ev) => openOfflineAppInstall(btn.dataset.installUrl, ev));
    });

    if (query) {
      let shown = 0;
      grid.querySelectorAll(".card").forEach((card) => {
        const haystack = (card.innerText + " " + (card.dataset.search || "")).toLocaleLowerCase("hi");
        const match = haystack.includes(query);
        card.hidden = !match;
        if (match) shown++;
      });
      const empty = byId("emptyState");
      if (empty) empty.style.display = shown ? "none" : "block";
    }
  }

  function renderQuickLinks(targetId, items) {
    const target = byId(targetId);
    if (!target) return;
    target.innerHTML = items.map((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      return `
      <a href="${safe(item.url || "#")}" ${hasUrl ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true" data-disabled="true"'}
         title="${safe(item.status || item.title)}">
        <span>${safe(item.icon)}</span>${safe(item.title)}
      </a>`;
    }).join("");
  }

  function ensureUsefulLinksSection() {
    let section = byId("useful-links");
    if (!section) {
      section = document.createElement("section");
      section.className = "section ul-section";
      section.id = "useful-links";
      const main = document.querySelector("main");
      if (main) main.appendChild(section);
      else document.body.appendChild(section);
    }
    return section;
  }

  function renderUsefulLinks(categories) {
    if (!Array.isArray(categories) || !categories.length) return;
    const section = ensureUsefulLinksSection();
    if (!section) return;

    const totalCount = categories.reduce((acc, cat) => acc + (Array.isArray(cat.links) ? cat.links.length : 0), 0);
    let activeCat = "ALL";
    let searchQuery = "";

    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="kicker">Useful Links • राजस्थान शिक्षा विभाग</div>
          <h2>महत्वपूर्ण सरकारी पोर्टल एवं Useful Links</h2>
          <p class="sub">शिक्षकों, विद्यार्थियों, प्रधानाध्यापकों एवं अभिभावकों के दैनिक कार्यों के लिए ${totalCount} आधिकारिक सरकारी पोर्टल — ${categories.length} व्यवस्थित श्रेणियों में।</p>
        </div>
        <input type="search" id="usefulSearch" class="search" placeholder="पोर्टल खोजें... (शाला दर्पण, PayManager, RBSE, DIKSHA)" aria-label="Useful Links खोजें">
      </div>
      <div class="ul-tabs" id="usefulTabs" role="tablist" aria-label="Useful Links श्रेणियाँ"></div>
      <div id="usefulContent" aria-live="polite"></div>
      <div class="ul-note">
        <strong>ℹ️ नोट:</strong> कुछ विभागीय एवं कर्मचारी पोर्टल केवल अधिकृत लॉगिन से ही उपयोग किए जा सकते हैं। किसी भी लिंक में बदलाव Admin Mode से सुरक्षित रूप से किया जाता है।
      </div>
    `;

    const tabsEl = byId("usefulTabs");
    const contentEl = byId("usefulContent");
    const searchEl = byId("usefulSearch");

    function renderTabs() {
      const allBtn = `<button type="button" class="ul-tab ${activeCat === "ALL" ? "active" : ""}" data-cat="ALL">✨ सभी (${totalCount})</button>`;
      const catBtns = categories.map((cat) => {
        const count = Array.isArray(cat.links) ? cat.links.length : 0;
        const isActive = activeCat === cat.id;
        return `<button type="button" class="ul-tab ${isActive ? "active" : ""}" data-cat="${safe(cat.id)}">${safe(cat.icon)} ${safe(cat.title)} (${count})</button>`;
      }).join("");
      tabsEl.innerHTML = allBtn + catBtns;
      tabsEl.querySelectorAll(".ul-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderTabs();
          renderBody();
        });
      });
    }

    function renderBody() {
      const q = searchQuery.trim().toLocaleLowerCase("hi");
      const visibleCats = categories.filter((cat) => activeCat === "ALL" || cat.id === activeCat);
      let matchedTotal = 0;

      const blocks = visibleCats.map((cat) => {
        const links = (Array.isArray(cat.links) ? cat.links : []).filter((item) => {
          if (!q) return true;
          const text = `${cat.title} ${cat.subtitle || ""} ${item.title} ${item.description} ${item.keywords || ""} ${item.url}`.toLocaleLowerCase("hi");
          return text.includes(q);
        });
        if (!links.length) return "";
        matchedTotal += links.length;

        const cardsHtml = links.map((item) => `
          <div class="ul-card">
            <div class="ul-card-top">
              <div class="ul-ico" aria-hidden="true">${safe(item.icon || "🔗")}</div>
              <span class="ul-cat-pill">${safe(cat.title)}</span>
            </div>
            <h3>${safe(item.title)}</h3>
            <p>${safe(item.description)}</p>
            <div class="ul-card-foot">
              <span class="ul-host" title="${safe(item.url)}">${safe(formatHost(item.url))}</span>
              <a class="ul-open-btn" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">Open Website ↗</a>
            </div>
          </div>
        `).join("");

        return `
          <div class="ul-cat-block">
            <div class="ul-cat-head">
              <div>
                <h3><span>${safe(cat.icon)}</span> ${safe(cat.title)}</h3>
                ${cat.subtitle ? `<p>${safe(cat.subtitle)}</p>` : ""}
              </div>
              <span class="ul-count">${links.length} लिंक</span>
            </div>
            <div class="ul-grid">${cardsHtml}</div>
          </div>
        `;
      }).join("");

      contentEl.innerHTML = matchedTotal
        ? blocks
        : '<div class="empty" style="display:block;">खोज से मेल खाता कोई सरकारी पोर्टल नहीं मिला।</div>';
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        searchQuery = searchEl.value;
        renderBody();
      });
    }
    renderTabs();
    renderBody();
  }

  function renderAllSiteSections() {
    if (!siteData) return;
    mountTabControls();
    try { renderHomeDashboard(); } catch (e) { console.error(e); }
    try { renderTools(Array.isArray(siteData.tools) ? siteData.tools : FALLBACK_DATA.tools); } catch (e) { console.error(e); }
    try { renderQuickLinks("teacherLinks", Array.isArray(siteData.teacherLinks) ? siteData.teacherLinks : FALLBACK_DATA.teacherLinks); } catch (e) { console.error(e); }
    try { renderQuickLinks("studentLinks", Array.isArray(siteData.studentLinks) ? siteData.studentLinks : FALLBACK_DATA.studentLinks); } catch (e) { console.error(e); }
    try { renderUsefulLinks(Array.isArray(siteData.usefulLinks) ? siteData.usefulLinks : FALLBACK_DATA.usefulLinks); } catch (e) { console.error(e); }
    setupSearch();
    switchMainTab(activeMainTab, false);
  }

  /* ===== Live Users, Visits, Last Updated & Hidden Admin Lock ===== */
  function mountLiveFooterBar() {
    const topbar = document.querySelector(".topbar");
    if (topbar && !byId("gyTopLivePill")) {
      const topPill = document.createElement("span");
      topPill.id = "gyTopLivePill";
      topPill.className = "gy-top-live";
      topPill.innerHTML = '<span class="gy-pulse"></span><span>लाइव: <strong id="gyTopLiveCount">1</strong></span>';
      topbar.appendChild(topPill);
    }

    if (byId("gyStatusBar")) return;
    const bar = document.createElement("div");
    bar.id = "gyStatusBar";
    bar.className = "gy-status-bar";
    bar.innerHTML = `
      <div class="gy-status-inner">
        <div class="gy-stat-group">
          <span class="gy-pill gy-pill-live" id="gyLiveUsersPill" title="वर्तमान में सक्रिय ऑनलाइन यूजर">
            <span class="gy-pulse"></span>
            <span>लाइव यूजर: <strong id="gyLiveUsersCount">1</strong> ऑनलाइन</span>
          </span>
          <span class="gy-pill" title="वेबसाइट पर कुल विज़िट्स">
            <span>👁️ कुल विज़िट्स: <strong id="gyTotalVisitsCount">...</strong></span>
          </span>
          <span class="gy-pill gy-pill-update" title="वेबसाइट के नवीनतम अपडेट की तारीख और समय">
            <span>🕒 अंतिम अपडेट: <strong id="gyLastUpdated">लोड हो रहा है...</strong></span>
          </span>
        </div>
        <div class="gy-right-meta">
          <span class="gy-clock-text" id="gyLiveClock"></span>
          <button type="button" id="gyFooterWaBtn" class="gy-admin-lock gy-foot-wa" title="Gyanora को WhatsApp पर शेयर करें">📲 शेयर करें</button><button type="button" id="gyFeedbackBtn" class="gy-admin-lock" title="सुझाव या नया टूल अनुरोध">💬 सुझाव</button><button type="button" id="gyAdminLockBtn" class="gy-admin-lock" title="Admin Login">🔒</button>
        </div>
      </div>
    `;

    const footer = document.querySelector("footer");
    if (footer) footer.appendChild(bar);
    else document.body.appendChild(bar);

    const fwaBtn = byId("gyFooterWaBtn"); if (fwaBtn) fwaBtn.addEventListener("click", sharePortalOnWhatsApp);
    const fbBtn = byId("gyFeedbackBtn"); if (fbBtn) fbBtn.addEventListener("click", openFeedbackModal);
    const lockBtn = byId("gyAdminLockBtn");
    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        if (currentAdmin) openAdminPanel();
        else openAdminLoginModal();
      });
    }
  }

  function setLiveUserDisplay(count, modeLabel) {
    const formatted = formatIndianNumber(Math.max(1, Number(count) || 1));
    const mainEl = byId("gyLiveUsersCount");
    const topEl = byId("gyTopLiveCount");
    const pillEl = byId("gyLiveUsersPill");
    if (mainEl) mainEl.textContent = formatted;
    if (topEl) topEl.textContent = formatted;
    if (pillEl && modeLabel) pillEl.title = modeLabel;
  }

  function setTotalVisitsDisplay(count) {
    const el = byId("gyTotalVisitsCount");
    if (el) el.textContent = formatIndianNumber(Math.max(1, Number(count) || 1));
  }

  function startLiveClock() {
    const clockEl = byId("gyLiveClock");
    if (!clockEl) return;
    function tick() {
      try {
        const now = new Date();
        const dStr = new Intl.DateTimeFormat("hi-IN", {
          timeZone: "Asia/Kolkata", weekday: "short", day: "2-digit", month: "short", year: "numeric"
        }).format(now);
        const tStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
        }).format(now).toUpperCase();
        clockEl.textContent = `📅 ${dStr} • ${tStr}`;
      } catch (e) {
        clockEl.textContent = new Date().toLocaleString("en-IN");
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function detectGitHubRepo(siteMeta) {
    if (siteMeta && siteMeta.githubRepo && siteMeta.githubRepo.includes("/")) return siteMeta.githubRepo.trim();
    const host = (window.location.hostname || "").toLowerCase();
    if (host.endsWith(".github.io")) {
      const owner = host.replace(".github.io", "");
      const segs = (window.location.pathname || "/").split("/").filter(Boolean);
      const isProjectRepo = segs.length > 0 && !segs[0].includes(".") && segs[0] !== "tools";
      return `${owner}/${isProjectRepo ? segs[0] : host}`;
    }
    return "gyanora/gyanora.github.io";
  }

  async function updateLastUpdatedTimestamp(siteMeta, cloudTimestampText) {
    const target = byId("gyLastUpdated");
    if (!target) return;
    if (cloudTimestampText) {
      target.textContent = cloudTimestampText;
      return;
    }

    const CACHE_KEY = "gyanora_last_updated_cache_v1";
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && cached.text && (Date.now() - cached.ts) < 300000) {
        target.textContent = cached.text;
        return;
      }
    } catch (e) {}

    const repo = detectGitHubRepo(siteMeta);
    try {
      const resp = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      });
      if (resp.ok) {
        const commits = await resp.json();
        const isoDate = commits && commits[0] && commits[0].commit &&
          ((commits[0].commit.committer && commits[0].commit.committer.date) ||
           (commits[0].commit.author && commits[0].commit.author.date));
        const formatted = isoDate ? formatISTDateTime(isoDate) : null;
        if (formatted) {
          target.textContent = formatted;
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ text: formatted, ts: Date.now() })); } catch (e) {}
          return;
        }
      }
    } catch (e) {}

    const docLm = document.lastModified ? formatISTDateTime(document.lastModified) : null;
    target.textContent = (siteMeta && siteMeta.lastUpdated) || docLm || FALLBACK_DATA.site.lastUpdated;
  }

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Script load failed: " + src));
      document.head.appendChild(s);
    });
  }

  function startLocalPresenceFallback() {
    const STORAGE_KEY = "gyanora_active_tabs_v1";
    const tabId = "t_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
    let bc = null;

    function pruneAndSave(removeSelf) {
      const now = Date.now();
      let map = {};
      try { map = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (e) { map = {}; }
      Object.keys(map).forEach((k) => { if (!map[k] || (now - map[k]) > 15000) delete map[k]; });
      if (removeSelf) delete map[tabId];
      else map[tabId] = now;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch (e) {}
      const activeCount = Math.max(1, Object.keys(map).length);
      if (!removeSelf) setLiveUserDisplay(activeCount, "सक्रिय सत्र (Firebase Realtime Database URL जोड़कर सभी डिवाइस लाइव करें)");
      return activeCount;
    }

    pruneAndSave(false);
    const intervalId = setInterval(() => pruneAndSave(false), 5000);
    try {
      if ("BroadcastChannel" in window) {
        bc = new BroadcastChannel("gyanora_presence_ch");
        bc.onmessage = () => pruneAndSave(false);
        bc.postMessage({ type: "ping", tabId });
      }
    } catch (e) {}
    window.addEventListener("storage", (ev) => { if (ev.key === STORAGE_KEY) pruneAndSave(false); });
    window.addEventListener("beforeunload", () => {
      clearInterval(intervalId);
      pruneAndSave(true);
      if (bc) { try { bc.postMessage({ type: "bye", tabId }); bc.close(); } catch (e) {} }
    });
  }

  async function initCounterApiVisits() {
    const SESSION_FLAG = "gyanora_visit_counted_v1";
    const LOCAL_VISITS_KEY = "gyanora_local_visits_v1";
    const alreadyCounted = Boolean(sessionStorage.getItem(SESSION_FLAG));
    const endpoint = alreadyCounted
      ? "https://api.counterapi.dev/v1/gyanora-github-io/visits"
      : "https://api.counterapi.dev/v1/gyanora-github-io/visits/up";

    try {
      const resp = await fetch(endpoint, { cache: "no-store" });
      if (resp.ok) {
        const json = await resp.json();
        const val = Number(json && (json.count ?? json.value));
        if (Number.isFinite(val) && val > 0) {
          sessionStorage.setItem(SESSION_FLAG, "1");
          try { localStorage.setItem(LOCAL_VISITS_KEY, String(val)); } catch (e) {}
          setTotalVisitsDisplay(val);
          return;
        }
      }
    } catch (e) {}

    let localVal = Number(localStorage.getItem(LOCAL_VISITS_KEY) || "0") || 0;
    if (!alreadyCounted) {
      localVal += 1;
      try {
        localStorage.setItem(LOCAL_VISITS_KEY, String(localVal));
        sessionStorage.setItem(SESSION_FLAG, "1");
      } catch (e) {}
    }
    setTotalVisitsDisplay(Math.max(1, localVal));
  }

  async function startRealTimeLiveTracking(siteMeta) {
    const dbUrl = siteMeta && typeof siteMeta.firebaseDatabaseURL === "string"
      ? siteMeta.firebaseDatabaseURL.trim().replace(/\/+$/, "") : "";

    if (!dbUrl || !dbUrl.startsWith("https://")) {
      startLocalPresenceFallback();
      initCounterApiVisits();
      return;
    }

    try {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js");
      if (!window.firebase) throw new Error("Firebase SDK unavailable");
      const appName = "gyanora_rtdb_app";
      let app = window.firebase.apps.find((a) => a.name === appName);
      if (!app) app = window.firebase.initializeApp({ databaseURL: dbUrl }, appName);
      const db = app.database();
      const sessionId = "u_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
      const onlineRef = db.ref("gyanora_live/online");
      const myRef = onlineRef.child(sessionId);
      const connectedRef = db.ref(".info/connected");

      connectedRef.on("value", (snap) => {
        if (snap.val() === true) {
          myRef.onDisconnect().remove();
          myRef.set({ ts: window.firebase.database.ServerValue.TIMESTAMP });
        }
      });

      const hbTimer = setInterval(() => {
        myRef.update({ ts: window.firebase.database.ServerValue.TIMESTAMP }).catch(() => {});
      }, 60000);

      onlineRef.on("value", (snap) => {
        const val = snap.val() || {};
        const now = Date.now();
        let active = 0;
        Object.keys(val).forEach((k) => {
          const item = val[k];
          if (item && (!item.ts || (now - item.ts) < 300000)) active += 1;
        });
        setLiveUserDisplay(Math.max(1, active), "रियल-टाइम लाइव यूजर (Firebase से सिंक्ड)");
      });

      const visitsRef = db.ref("gyanora_live/totalVisits");
      const SESSION_FLAG = "gyanora_fb_visit_v1";
      if (!sessionStorage.getItem(SESSION_FLAG)) {
        visitsRef.transaction((cur) => (Number(cur) || 0) + 1)
          .then(() => { try { sessionStorage.setItem(SESSION_FLAG, "1"); } catch (e) {} })
          .catch(() => {});
      }
      visitsRef.on("value", (snap) => {
        const v = Number(snap.val());
        if (Number.isFinite(v) && v > 0) setTotalVisitsDisplay(v);
      });

      window.addEventListener("beforeunload", () => {
        clearInterval(hbTimer);
        myRef.remove().catch(() => {});
      });
    } catch (err) {
      startLocalPresenceFallback();
      initCounterApiVisits();
    }
  }

  /* ===== Firebase Auth + Firestore Cloud Engine ===== */
  function getFirebaseConfig() {
    const cfg = (siteData && siteData.site && siteData.site.firebaseConfig) ||
      (FALLBACK_DATA.site && FALLBACK_DATA.site.firebaseConfig) || null;
    if (!cfg || !cfg.apiKey || !cfg.projectId) return null;
    return cfg;
  }

  function getFirestoreTarget() {
    const siteMeta = (siteData && siteData.site) || FALLBACK_DATA.site || {};
    return {
      col: siteMeta.firestoreCollection || "gyanora_data",
      doc: siteMeta.firestoreDoc || "main"
    };
  }

  async function initFirebaseAdminSDK() {
    if (fbApp && fbAuth && fbDb) return true;
    const cfg = getFirebaseConfig();
    if (!cfg) return false;
    try {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js");
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js");
      if (!window.firebase) return false;

      const appName = "gyanora_admin_app";
      fbApp = window.firebase.apps.find((a) => a.name === appName);
      if (!fbApp) fbApp = window.firebase.initializeApp(cfg, appName);
      fbAuth = fbApp.auth();
      fbDb = fbApp.firestore();

      try {
        await fbAuth.setPersistence(window.firebase.auth.Auth.Persistence.SESSION);
      } catch (e) {}

      fbAuth.onAuthStateChanged((user) => {
        currentAdmin = user || null;
        updateAdminBarUI();
      });
      return true;
    } catch (e) {
      console.warn("Firebase Admin SDK init failed:", e);
      return false;
    }
  }

  async function loadCloudDataIfAvailable() {
    const ok = await initFirebaseAdminSDK();
    if (!ok || !fbDb) return null;
    try {
      const target = getFirestoreTarget();
      const snap = await fbDb.collection(target.col).doc(target.doc).get();
      if (!snap.exists) return null;
      const docData = snap.data();
      if (!docData) return null;
      let parsed = null;
      if (typeof docData.payload === "string") {
        parsed = JSON.parse(docData.payload);
      } else if (Array.isArray(docData.tools)) {
        parsed = docData;
      }
      if (!parsed || !Array.isArray(parsed.tools)) return null;
      if (docData.lastUpdated) {
        parsed.site = Object.assign({}, parsed.site || {}, { lastUpdated: docData.lastUpdated });
      }
      return parsed;
    } catch (e) {
      console.warn("Firestore read skipped:", e.message || e);
      return null;
    }
  }

  async function saveCloudData() {
    if (!currentAdmin) {
      showToast("कृपया पहले Admin लॉगिन करें।", true);
      openAdminLoginModal();
      return;
    }
    const ok = await initFirebaseAdminSDK();
    if (!ok || !fbDb) {
      showToast("Firebase कनेक्ट नहीं हो सका।", true);
      return;
    }

    const saveBtn = byId("gyAdmSaveCloudBtn");
    const modalSaveBtn = byId("gyAdmModalSaveBtn");
    [saveBtn, modalSaveBtn].forEach((b) => { if (b) { b.disabled = true; b.textContent = "⏳ सेव हो रहा है..."; } });

    try {
      const nowText = formatISTDateTime(new Date()) || FALLBACK_DATA.site.lastUpdated;
      siteData.site = Object.assign({}, FALLBACK_DATA.site, siteData.site || {}, { lastUpdated: nowText });
      const target = getFirestoreTarget();

      await fbDb.collection(target.col).doc(target.doc).set({
        payload: JSON.stringify(siteData),
        lastUpdated: nowText,
        updatedBy: currentAdmin.email || currentAdmin.uid,
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      hasUnsavedChanges = false;
      updateAdminBarUI();
      updateLastUpdatedTimestamp(siteData.site, nowText);
      showToast("✅ बदलाव क्लाउड पर लाइव सेव हो गए! सभी यूज़र्स को तुरंत दिखेंगे।");
    } catch (err) {
      console.error("Firestore save error:", err);
      const code = err && err.code ? err.code : "";
      if (code.includes("permission-denied")) {
        showToast("⛔ Permission Denied: कृपया gyanora5 के Firestore Rules में gyanora50@gmail.com नियम Publish करें।", true);
      } else {
        showToast("❌ क्लाउड सेव विफल: " + (err.message || "त्रुटि"), true);
      }
    } finally {
      [saveBtn, modalSaveBtn].forEach((b) => { if (b) { b.disabled = false; b.textContent = "☁️ क्लाउड पर लाइव सेव"; } });
    }
  }

  function downloadBackupJson() {
    const nowText = formatISTDateTime(new Date()) || FALLBACK_DATA.site.lastUpdated;
    siteData.site = Object.assign({}, FALLBACK_DATA.site, siteData.site || {}, { lastUpdated: nowText });
    const blob = new Blob([JSON.stringify(siteData, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("⬇️ data.json बैकअप डाउनलोड हो गया ✓");
  }

  /* ===== Admin Modals & Visual Editor UI ===== */
  function mountAdminUI() {
    if (byId("gyAdminBar")) return;

    const dock = document.createElement("div");
    dock.id = "gyAdminBar";
    dock.className = "gy-admin-bar";
    dock.innerHTML = `
      <div class="gy-admin-info">
        <span class="gy-admin-badge">🔐 ADMIN MODE</span>
        <span id="gyAdminEmailLabel"></span>
        <span id="gyUnsavedTag" class="gy-unsaved-tag">● सेव नहीं किया गया</span>
      </div>
      <div class="gy-admin-btns">
        <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyAdmOpenPanelBtn">🛠️ एडमिन पैनल</button>
        <button type="button" class="gy-btn gy-btn-green gy-btn-sm" id="gyAdmSaveCloudBtn">☁️ क्लाउड पर लाइव सेव</button>
        <button type="button" class="gy-btn gy-btn-dark gy-btn-sm" id="gyAdmBackupBtn">⬇️ data.json</button>
        <button type="button" class="gy-btn gy-btn-red gy-btn-sm" id="gyAdmLogoutBtn">🚪 लॉगआउट</button>
      </div>
    `;
    document.body.appendChild(dock);

    /* Login Modal */
    const loginWrap = document.createElement("div");
    loginWrap.id = "gyLoginModal";
    loginWrap.className = "gy-modal-bg";
    loginWrap.innerHTML = `
      <div class="gy-modal">
        <div class="gy-modal-head">
          <h3>🔐 Gyanora Admin Login</h3>
          <button type="button" class="gy-close" id="gyLoginCloseBtn">✕</button>
        </div>
        <p style="margin:0 0 12px;font-size:12.5px;color:#475569;">केवल अधिकृत एडमिन ईमेल व पासवर्ड से लॉगिन करें। सुरक्षा हेतु टैब बंद करने पर सेशन स्वतः लॉगआउट हो जाएगा।</p>
        <div id="gyLoginErr" class="gy-err-box"></div>
        <form id="gyLoginForm">
          <div class="gy-field">
            <label for="gyAdmEmail">Admin Email</label>
            <input type="email" id="gyAdmEmail" required autocomplete="username" placeholder="gyanora50@gmail.com">
          </div>
          <div class="gy-field">
            <label for="gyAdmPass">Password</label>
            <input type="password" id="gyAdmPass" required autocomplete="current-password" placeholder="अपना मजबूत पासवर्ड लिखें">
          </div>
          <div style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:14px;flex-wrap:wrap;">
            <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" id="gyResetPassBtn">पासवर्ड भूल गए?</button>
            <button type="submit" class="gy-btn gy-btn-primary" id="gyLoginSubmitBtn">🔐 सुरक्षित लॉगिन करें</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(loginWrap);

    /* Main Admin Panel Modal */
    const panelWrap = document.createElement("div");
    panelWrap.id = "gyAdminPanelModal";
    panelWrap.className = "gy-modal-bg";
    panelWrap.innerHTML = `
      <div class="gy-modal gy-modal-lg">
        <div class="gy-modal-head">
          <div>
            <h3>🛠️ Gyanora सुरक्षित Admin Panel</h3>
            <div style="font-size:12px;color:#64748b;margin-top:2px;">बदलाव करने के बाद ऊपर/नीचे <strong>“☁️ क्लाउड पर लाइव सेव”</strong> दबाएँ।</div>
          </div>
          <button type="button" class="gy-close" id="gyPanelCloseBtn">✕</button>
        </div>
        <div class="gy-adm-tabs" id="gyAdmTabs">
          <button type="button" class="gy-adm-tab active" data-tab="tools">🧰 टूल्स</button>
          <button type="button" class="gy-adm-tab" data-tab="useful">🔗 Useful Links</button>
          <button type="button" class="gy-adm-tab" data-tab="corners">⚡ Teacher / Student</button>
          <button type="button" class="gy-adm-tab" data-tab="settings">⚙️ सेटिंग्स व Security UID</button>
        </div>
        <div id="gyAdmTabBody"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;padding-top:12px;border-top:1px solid #e2e8f0;">
          <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" id="gyAdmModalBackupBtn">⬇️ data.json बैकअप</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="gy-btn gy-btn-ghost" id="gyAdmModalClose2">बंद करें</button>
            <button type="button" class="gy-btn gy-btn-green" id="gyAdmModalSaveBtn">☁️ क्लाउड पर लाइव सेव</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(panelWrap);

    /* Item Add/Edit Sub-Modal */
    const itemWrap = document.createElement("div");
    itemWrap.id = "gyItemEditModal";
    itemWrap.className = "gy-modal-bg";
    itemWrap.innerHTML = `
      <div class="gy-modal" style="width:min(100%,560px);">
        <div class="gy-modal-head">
          <h3 id="gyItemModalTitle">✏️ संपादित करें</h3>
          <button type="button" class="gy-close" id="gyItemCloseBtn">✕</button>
        </div>
        <form id="gyItemForm">
          <div id="gyItemFormFields"></div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
            <button type="button" class="gy-btn gy-btn-ghost" id="gyItemCancelBtn">रद्द करें</button>
            <button type="submit" class="gy-btn gy-btn-primary">✓ लागू करें</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(itemWrap);

    /* Event bindings */
    byId("gyAdmOpenPanelBtn").onclick = openAdminPanel;
    byId("gyAdmSaveCloudBtn").onclick = saveCloudData;
    byId("gyAdmModalSaveBtn").onclick = saveCloudData;
    byId("gyAdmBackupBtn").onclick = downloadBackupJson;
    byId("gyAdmModalBackupBtn").onclick = downloadBackupJson;
    byId("gyAdmLogoutBtn").onclick = async () => {
      if (fbAuth) { try { await fbAuth.signOut(); } catch (e) {} }
      currentAdmin = null;
      hasUnsavedChanges = false;
      closeGyModal("gyAdminPanelModal");
      closeGyModal("gyItemEditModal");
      updateAdminBarUI();
      showToast("🚪 सुरक्षित लॉगआउट हो गया।");
    };

    byId("gyLoginCloseBtn").onclick = () => closeGyModal("gyLoginModal");
    byId("gyPanelCloseBtn").onclick = () => closeGyModal("gyAdminPanelModal");
    byId("gyAdmModalClose2").onclick = () => closeGyModal("gyAdminPanelModal");
    byId("gyItemCloseBtn").onclick = () => closeGyModal("gyItemEditModal");
    byId("gyItemCancelBtn").onclick = () => closeGyModal("gyItemEditModal");

    [loginWrap, panelWrap, itemWrap].forEach((m) => {
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("open"); });
    });

    byId("gyLoginForm").addEventListener("submit", handleAdminLogin);
    byId("gyResetPassBtn").addEventListener("click", handlePasswordReset);
    byId("gyItemForm").addEventListener("submit", handleItemFormSubmit);

    byId("gyAdmTabs").querySelectorAll(".gy-adm-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        adminActiveTab = btn.dataset.tab;
        byId("gyAdmTabs").querySelectorAll(".gy-adm-tab").forEach((b) => b.classList.toggle("active", b === btn));
        renderAdminTabBody();
      });
    });
  }

  function closeGyModal(id) {
    const el = byId(id);
    if (el) el.classList.remove("open");
  }

  function updateAdminBarUI() {
    const bar = byId("gyAdminBar");
    const emailLbl = byId("gyAdminEmailLabel");
    const unsaved = byId("gyUnsavedTag");
    const lockBtn = byId("gyAdminLockBtn");
    if (bar) bar.classList.toggle("open", Boolean(currentAdmin));
    if (emailLbl && currentAdmin) emailLbl.textContent = currentAdmin.email || "Admin";
    if (unsaved) unsaved.classList.toggle("show", hasUnsavedChanges);
    if (lockBtn) {
      lockBtn.textContent = currentAdmin ? "🔓 Admin" : "🔒";
      lockBtn.title = currentAdmin ? "Admin Panel खोलें" : "Admin Login";
    }
  }

  function markModified() {
    hasUnsavedChanges = true;
    updateAdminBarUI();
    renderAllSiteSections();
    renderAdminTabBody();
  }

  async function openAdminLoginModal() {
    mountAdminUI();
    const errBox = byId("gyLoginErr");
    if (errBox) { errBox.textContent = ""; errBox.classList.remove("show"); }
    byId("gyLoginModal").classList.add("open");
    await initFirebaseAdminSDK();
    const emailIn = byId("gyAdmEmail");
    if (emailIn) setTimeout(() => emailIn.focus(), 60);
  }

  async function handleAdminLogin(ev) {
    ev.preventDefault();
    const errBox = byId("gyLoginErr");
    const btn = byId("gyLoginSubmitBtn");
    const email = (byId("gyAdmEmail").value || "").trim();
    const pass = byId("gyAdmPass").value || "";
    errBox.classList.remove("show");

    const ok = await initFirebaseAdminSDK();
    if (!ok || !fbAuth) {
      errBox.textContent = "Firebase कॉन्फ़िगरेशन लोड नहीं हो सका। इंटरनेट जाँचें।";
      errBox.classList.add("show");
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ जाँच हो रही है...";
    try {
      const cred = await fbAuth.signInWithEmailAndPassword(email, pass);
      currentAdmin = cred.user;
      byId("gyAdmPass").value = "";
      closeGyModal("gyLoginModal");
      updateAdminBarUI();
      openAdminPanel();
      showToast("✅ Admin लॉगिन सफल!");
    } catch (err) {
      const code = err && err.code ? err.code : "";
      let msg = "लॉगिन विफल: ईमेल या पासवर्ड गलत है।";
      if (code.includes("too-many-requests")) msg = "बहुत अधिक गलत प्रयास! कृपया कुछ मिनट बाद प्रयास करें।";
      else if (code.includes("network-request-failed")) msg = "नेटवर्क त्रुटि: इंटरनेट कनेक्शन जाँचें।";
      else if (code.includes("operation-not-allowed")) msg = "Firebase Console में Email/Password Sign-in चालू करें।";
      errBox.textContent = msg;
      errBox.classList.add("show");
    } finally {
      btn.disabled = false;
      btn.textContent = "🔐 सुरक्षित लॉगिन करें";
    }
  }

  async function handlePasswordReset() {
    const email = (byId("gyAdmEmail").value || "").trim();
    const errBox = byId("gyLoginErr");
    if (!email) {
      errBox.textContent = "पासवर्ड रीसेट लिंक पाने के लिए ऊपर अपना Admin Email लिखें।";
      errBox.classList.add("show");
      return;
    }
    const ok = await initFirebaseAdminSDK();
    if (!ok || !fbAuth) return;
    try {
      await fbAuth.sendPasswordResetEmail(email);
      showToast("📧 पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।");
    } catch (e) {
      errBox.textContent = "रीसेट ईमेल नहीं भेजा जा सका: " + (e.message || "");
      errBox.classList.add("show");
    }
  }

  function openAdminPanel() {
    if (!currentAdmin) { openAdminLoginModal(); return; }
    mountAdminUI();
    byId("gyAdminPanelModal").classList.add("open");
    renderAdminTabBody();
  }

  function renderAdminTabBody() {
    const body = byId("gyAdmTabBody");
    if (!body || !siteData) return;

    if (adminActiveTab === "tools") {
      const tools = Array.isArray(siteData.tools) ? siteData.tools : [];
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <strong>कुल टूल्स: ${tools.length}</strong>
          <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyAddToolBtn">➕ नया टूल जोड़ें</button>
        </div>
        <div class="gy-adm-list">
          ${tools.map((t, i) => `
            <div class="gy-adm-row">
              <div class="gy-adm-row-main">
                <div class="gy-adm-row-title">${safe(t.icon)} ${safe(t.title)} <span style="font-size:11px;color:${t.live !== false ? "#16a34a" : "#64748b"};">(${t.live !== false ? "लाइव" : "जल्द"})</span></div>
                <div class="gy-adm-row-sub">${safe(t.url)} • ${safe(t.description)}</div>
              </div>
              <div class="gy-adm-row-act">
                <button type="button" class="gy-btn gy-btn-amber gy-btn-sm" data-act="edit-tool" data-i="${i}">✏️</button>
                <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" data-act="move-tool" data-i="${i}" data-d="-1">⬆️</button>
                <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" data-act="move-tool" data-i="${i}" data-d="1">⬇️</button>
                <button type="button" class="gy-btn gy-btn-red gy-btn-sm" data-act="del-tool" data-i="${i}">🗑️</button>
              </div>
            </div>`).join("")}
        </div>
      `;
      byId("gyAddToolBtn").onclick = () => openItemModal("tool", -1);
    } else if (adminActiveTab === "useful") {
      const cats = Array.isArray(siteData.usefulLinks) ? siteData.usefulLinks : [];
      const catOptions = `<option value="ALL" ${adminUlCatFilter === "ALL" ? "selected" : ""}>सभी श्रेणियाँ</option>` +
        cats.map((c, ci) => `<option value="${ci}" ${String(adminUlCatFilter) === String(ci) ? "selected" : ""}>${safe(c.icon)} ${safe(c.title)} (${(c.links || []).length})</option>`).join("");

      const rows = [];
      cats.forEach((cat, ci) => {
        if (adminUlCatFilter !== "ALL" && String(adminUlCatFilter) !== String(ci)) return;
        (cat.links || []).forEach((lk, li) => {
          rows.push(`
            <div class="gy-adm-row">
              <div class="gy-adm-row-main">
                <div class="gy-adm-row-title">${safe(lk.icon || "🔗")} ${safe(lk.title)} <span style="font-size:11px;color:#2563eb;">[${safe(cat.title)}]</span></div>
                <div class="gy-adm-row-sub">${safe(lk.url)} • ${safe(lk.description)}</div>
              </div>
              <div class="gy-adm-row-act">
                <button type="button" class="gy-btn gy-btn-amber gy-btn-sm" data-act="edit-ul" data-ci="${ci}" data-li="${li}">✏️</button>
                <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" data-act="move-ul" data-ci="${ci}" data-li="${li}" data-d="-1">⬆️</button>
                <button type="button" class="gy-btn gy-btn-ghost gy-btn-sm" data-act="move-ul" data-ci="${ci}" data-li="${li}" data-d="1">⬇️</button>
                <button type="button" class="gy-btn gy-btn-red gy-btn-sm" data-act="del-ul" data-ci="${ci}" data-li="${li}">🗑️</button>
              </div>
            </div>`);
        });
      });

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <select id="gyUlCatSelect" style="padding:7px 10px;border:1.5px solid #cbd5e1;border-radius:9px;font-family:inherit;font-size:13px;">${catOptions}</select>
          <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyAddUlBtn">➕ नया सरकारी पोर्टल जोड़ें</button>
        </div>
        <div class="gy-adm-list">${rows.join("") || '<div style="padding:16px;text-align:center;color:#64748b;">कोई लिंक नहीं।</div>'}</div>
      `;
      byId("gyUlCatSelect").onchange = (e) => { adminUlCatFilter = e.target.value; renderAdminTabBody(); };
      byId("gyAddUlBtn").onclick = () => openItemModal("ul", -1, adminUlCatFilter === "ALL" ? 0 : Number(adminUlCatFilter));
    } else if (adminActiveTab === "corners") {
      const tLinks = Array.isArray(siteData.teacherLinks) ? siteData.teacherLinks : [];
      const sLinks = Array.isArray(siteData.studentLinks) ? siteData.studentLinks : [];
      body.innerHTML = `
        <div class="gy-grid-2">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>👨‍🏫 Teacher Corner (${tLinks.length})</strong>
              <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyAddTLink">➕ जोड़ें</button>
            </div>
            <div class="gy-adm-list" style="max-height:46vh;">
              ${tLinks.map((lk, i) => `
                <div class="gy-adm-row">
                  <div class="gy-adm-row-main">
                    <div class="gy-adm-row-title">${safe(lk.icon)} ${safe(lk.title)}</div>
                    <div class="gy-adm-row-sub">${safe(lk.url)}</div>
                  </div>
                  <div class="gy-adm-row-act">
                    <button type="button" class="gy-btn gy-btn-amber gy-btn-sm" data-act="edit-tlink" data-i="${i}">✏️</button>
                    <button type="button" class="gy-btn gy-btn-red gy-btn-sm" data-act="del-tlink" data-i="${i}">🗑️</button>
                  </div>
                </div>`).join("")}
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>🎓 Student Corner (${sLinks.length})</strong>
              <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyAddSLink">➕ जोड़ें</button>
            </div>
            <div class="gy-adm-list" style="max-height:46vh;">
              ${sLinks.map((lk, i) => `
                <div class="gy-adm-row">
                  <div class="gy-adm-row-main">
                    <div class="gy-adm-row-title">${safe(lk.icon)} ${safe(lk.title)}</div>
                    <div class="gy-adm-row-sub">${safe(lk.url)}</div>
                  </div>
                  <div class="gy-adm-row-act">
                    <button type="button" class="gy-btn gy-btn-amber gy-btn-sm" data-act="edit-slink" data-i="${i}">✏️</button>
                    <button type="button" class="gy-btn gy-btn-red gy-btn-sm" data-act="del-slink" data-i="${i}">🗑️</button>
                  </div>
                </div>`).join("")}
            </div>
          </div>
        </div>
      `;
      byId("gyAddTLink").onclick = () => openItemModal("tlink", -1);
      byId("gyAddSLink").onclick = () => openItemModal("slink", -1);
    } else if (adminActiveTab === "settings") {
      const s = siteData.site || {};
      const uid = currentAdmin ? currentAdmin.uid : "";
      body.innerHTML = `
        <div class="gy-uid-box">
          <strong>🔐 आपकी सुरक्षित Admin UID (Firestore Security Rules के लिए):</strong><br>
          <span class="gy-uid-code" id="gyUidText">${safe(uid)}</span>
          <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyCopyUidBtn" style="margin-left:6px;">📋 UID कॉपी करें</button>
          <div style="margin-top:5px;font-size:11.8px;">इस UID को Firebase Firestore Rules में लगाने से आपके अलावा कोई भी डेटा नहीं बदल सकेगा।</div>
        </div>
        <div class="gy-grid-2">
          <div class="gy-field">
            <label for="gySetRepo">GitHub Repository (ऑटो अपडेट टाइम के लिए)</label>
            <input type="text" id="gySetRepo" value="${safe(s.githubRepo || "gyanora/gyanora.github.io")}">
          </div>
          <div class="gy-field">
            <label for="gySetRtdb">Firebase Realtime Database URL (लाइव यूजर के लिए, वैकल्पिक)</label>
            <input type="url" id="gySetRtdb" value="${safe(s.firebaseDatabaseURL || "")}" placeholder="https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app">
          </div>
        </div>
        <div class="gy-field">
          <label for="gySetNotice">🔔 होम पेज लाइव चलती सूचना पट्टी (हर पंक्ति में एक सूचना लिखें — वैकल्पिक लिंक के लिए <code>|</code> लगाएँ)</label>
          <textarea id="gySetNotice" rows="4" placeholder="उदा. नया DA आदेश जारी | ./tools/circular.html&#10;शिविरा पंचांग 2026-27 लाइव है | ./tools/shivira-panchang.html">${safe((Array.isArray(s.notices) && s.notices.length ? s.notices : (FALLBACK_DATA.site.notices || [])).map((n) => n.text + (n.url && n.url !== "#tools" ? " | " + n.url : "")).join("\n"))}</textarea>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
          <button type="button" class="gy-btn gy-btn-primary gy-btn-sm" id="gyApplySettingsBtn">✓ सेटिंग्स लागू करें</button>
          <a href="./tools/schemes.html?admin=1" target="_blank" rel="noopener noreferrer" class="gy-btn gy-btn-amber gy-btn-sm" style="text-decoration:none;">🏛️ सरकारी योजनाएँ (Admin Mode) खोलें ↗</a>
        </div>
      `;
      byId("gyCopyUidBtn").onclick = () => {
        if (navigator.clipboard && uid) {
          navigator.clipboard.writeText(uid).then(() => showToast("📋 Admin UID कॉपी हो गई ✓"));
        }
      };
      byId("gyApplySettingsBtn").onclick = () => {
        const rawLines = ((byId("gySetNotice") && byId("gySetNotice").value) || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const updatedNotices = rawLines.length
          ? rawLines.map((line, idx) => {
              const parts = line.split("|");
              const text = (parts[0] || "").trim();
              const url = (parts[1] || "").trim() || "#tools";
              return { icon: idx === 0 ? "📢" : "✨", text, url };
            })
          : cloneObj(FALLBACK_DATA.site.notices || []);
        siteData.site = Object.assign({}, siteData.site || {}, {
          githubRepo: byId("gySetRepo").value.trim(),
          firebaseDatabaseURL: byId("gySetRtdb").value.trim(),
          notices: updatedNotices
        });
        markModified();
        showToast("✓ सेटिंग्स लागू हो गईं — लाइव करने हेतु क्लाउड पर सेव करें।");
      };
    }

    /* Delegate list actions */
    body.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        const i = Number(btn.dataset.i);
        const d = Number(btn.dataset.d);
        const ci = Number(btn.dataset.ci);
        const li = Number(btn.dataset.li);

        if (act === "edit-tool") openItemModal("tool", i);
        else if (act === "move-tool") moveInArray(siteData.tools, i, d);
        else if (act === "del-tool" && confirm("क्या आप इस टूल को हटाना चाहते हैं?")) { const rem = siteData.tools.splice(i, 1)[0]; if (rem && rem.id) { siteData._deletedToolIds = Array.from(new Set([...(siteData._deletedToolIds || []), rem.id])); } markModified(); }
        else if (act === "edit-ul") openItemModal("ul", li, ci);
        else if (act === "move-ul") moveInArray(siteData.usefulLinks[ci].links, li, d);
        else if (act === "del-ul" && confirm("क्या आप इस पोर्टल लिंक को हटाना चाहते हैं?")) { siteData.usefulLinks[ci].links.splice(li, 1); markModified(); }
        else if (act === "edit-tlink") openItemModal("tlink", i);
        else if (act === "del-tlink" && confirm("लिंक हटाएँ?")) { siteData.teacherLinks.splice(i, 1); markModified(); }
        else if (act === "edit-slink") openItemModal("slink", i);
        else if (act === "del-slink" && confirm("लिंक हटाएँ?")) { siteData.studentLinks.splice(i, 1); markModified(); }
      });
    });
  }

  function moveInArray(arr, idx, dir) {
    if (!Array.isArray(arr)) return;
    const t = idx + dir;
    if (t < 0 || t >= arr.length) return;
    const tmp = arr[idx];
    arr[idx] = arr[t];
    arr[t] = tmp;
    markModified();
  }

  function openItemModal(type, idx, catIdx) {
    editItemCtx = { type, idx, catIdx: catIdx || 0 };
    const titleEl = byId("gyItemModalTitle");
    const box = byId("gyItemFormFields");

    if (type === "tool") {
      const it = idx >= 0 ? siteData.tools[idx] : { icon: "🛠️", title: "", description: "", url: "./tools/", status: "खोलें", search: "", live: true };
      titleEl.textContent = idx >= 0 ? "✏️ टूल संपादित करें" : "➕ नया टूल जोड़ें";
      box.innerHTML = `
        <div class="gy-grid-2">
          <div class="gy-field"><label>आइकन (Emoji)</label><input type="text" id="ifIcon" value="${safe(it.icon)}" required></div>
          <div class="gy-field"><label>स्थिति (Status)</label>
            <select id="ifLive">
              <option value="true" ${it.live !== false ? "selected" : ""}>लाइव (खोलें)</option>
              <option value="false" ${it.live === false ? "selected" : ""}>जल्द उपलब्ध</option>
            </select>
          </div>
        </div>
        <div class="gy-field"><label>टूल का नाम *</label><input type="text" id="ifTitle" value="${safe(it.title)}" required></div>
        <div class="gy-field"><label>विवरण *</label><textarea id="ifDesc" rows="2" required>${safe(it.description)}</textarea></div>
        <div class="gy-field"><label>URL (जैसे ./tools/mytool.html या https://...)</label><input type="text" id="ifUrl" value="${safe(it.url)}" required></div>
        <div class="gy-field"><label>📲 ऑफलाइन ऐप Install URL (वैकल्पिक — भरने पर "ऐप इंस्टॉल करें" बटन दिखेगा)</label><input type="url" id="ifInstallUrl" value="${safe(it.installUrl || "")}" placeholder="https://gups-tkd.github.io/tkd/?install=1"></div>
        <div class="gy-field"><label>खोज कीवर्ड (Search Tags)</label><input type="text" id="ifSearch" value="${safe(it.search || "")}"></div>
      `;
    } else if (type === "ul") {
      const cats = siteData.usefulLinks || [];
      const it = idx >= 0 ? cats[catIdx].links[idx] : { icon: "🌐", title: "", description: "", url: "https://", keywords: "" };
      titleEl.textContent = idx >= 0 ? "✏️ Useful Link संपादित करें" : "➕ नया सरकारी पोर्टल जोड़ें";
      box.innerHTML = `
        <div class="gy-grid-2">
          <div class="gy-field"><label>श्रेणी (Category)</label>
            <select id="ifCat">${cats.map((c, ci) => `<option value="${ci}" ${ci === catIdx ? "selected" : ""}>${safe(c.icon)} ${safe(c.title)}</option>`).join("")}</select>
          </div>
          <div class="gy-field"><label>आइकन (Emoji)</label><input type="text" id="ifIcon" value="${safe(it.icon || "🌐")}" required></div>
        </div>
        <div class="gy-field"><label>पोर्टल का नाम *</label><input type="text" id="ifTitle" value="${safe(it.title)}" required></div>
        <div class="gy-field"><label>उपयोग / विवरण *</label><textarea id="ifDesc" rows="2" required>${safe(it.description)}</textarea></div>
        <div class="gy-field"><label>आधिकारिक URL *</label><input type="url" id="ifUrl" value="${safe(it.url)}" required placeholder="https://..."></div>
        <div class="gy-field"><label>खोज कीवर्ड</label><input type="text" id="ifSearch" value="${safe(it.keywords || "")}"></div>
      `;
    } else {
      const arr = type === "tlink" ? siteData.teacherLinks : siteData.studentLinks;
      const it = idx >= 0 ? arr[idx] : { icon: "🔗", title: "", url: "./tools/", status: "खोलें" };
      titleEl.textContent = idx >= 0 ? "✏️ लिंक संपादित करें" : "➕ नया क्विक लिंक जोड़ें";
      box.innerHTML = `
        <div class="gy-grid-2">
          <div class="gy-field"><label>आइकन</label><input type="text" id="ifIcon" value="${safe(it.icon)}" required></div>
          <div class="gy-field"><label>बटन टेक्स्ट</label><input type="text" id="ifStatus" value="${safe(it.status || "खोलें")}"></div>
        </div>
        <div class="gy-field"><label>शीर्षक *</label><input type="text" id="ifTitle" value="${safe(it.title)}" required></div>
        <div class="gy-field"><label>URL *</label><input type="text" id="ifUrl" value="${safe(it.url)}" required></div>
      `;
    }
    byId("gyItemEditModal").classList.add("open");
  }

  function handleItemFormSubmit(ev) {
    ev.preventDefault();
    if (!editItemCtx) return;
    const { type, idx, catIdx } = editItemCtx;

    if (type === "tool") {
      const isLive = byId("ifLive").value === "true";
      const obj = {
        id: idx >= 0 && siteData.tools[idx].id ? siteData.tools[idx].id : ("tool_" + Date.now()),
        icon: byId("ifIcon").value.trim() || "🛠️",
        title: byId("ifTitle").value.trim(),
        description: byId("ifDesc").value.trim(),
        search: byId("ifSearch").value.trim(),
        url: byId("ifUrl").value.trim() || "#",
        installUrl: (byId("ifInstallUrl") && byId("ifInstallUrl").value.trim()) || "",
        status: isLive ? "खोलें" : "जल्द उपलब्ध",
        live: isLive
      };
      if (idx >= 0) siteData.tools[idx] = obj;
      else siteData.tools.unshift(obj);
    } else if (type === "ul") {
      const newCatIdx = Number(byId("ifCat").value);
      const obj = {
        icon: byId("ifIcon").value.trim() || "🌐",
        title: byId("ifTitle").value.trim(),
        description: byId("ifDesc").value.trim(),
        url: byId("ifUrl").value.trim(),
        keywords: byId("ifSearch").value.trim()
      };
      if (idx >= 0) {
        if (newCatIdx === catIdx) {
          siteData.usefulLinks[catIdx].links[idx] = obj;
        } else {
          siteData.usefulLinks[catIdx].links.splice(idx, 1);
          siteData.usefulLinks[newCatIdx].links.unshift(obj);
        }
      } else {
        siteData.usefulLinks[newCatIdx].links.unshift(obj);
      }
    } else {
      const arr = type === "tlink" ? siteData.teacherLinks : siteData.studentLinks;
      const obj = {
        icon: byId("ifIcon").value.trim() || "🔗",
        title: byId("ifTitle").value.trim(),
        url: byId("ifUrl").value.trim() || "#",
        status: byId("ifStatus").value.trim() || "खोलें"
      };
      if (idx >= 0) arr[idx] = obj;
      else arr.unshift(obj);
    }

    closeGyModal("gyItemEditModal");
    markModified();
    showToast("✓ बदलाव लागू — अब '☁️ क्लाउड पर लाइव सेव' दबाएँ।");
  }

  /* ===== Standard Site Helpers ===== */
  function blockDisabledLinks() {
    document.addEventListener("click", (event) => {
      const disabledLink = event.target.closest('a[data-disabled="true"]');
      if (disabledLink) event.preventDefault();
    });
  }

  function setupSearch() {
    const search = byId("toolSearch");
    const grid = byId("toolGrid");
    if (!search || !grid || search.dataset.gyBound) return;
    search.dataset.gyBound = "1";
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase("hi");
      const cards = [...grid.querySelectorAll(".card")];
      let shown = 0;
      cards.forEach((card) => {
        const haystack = (card.innerText + " " + (card.dataset.search || "")).toLocaleLowerCase("hi");
        const match = haystack.includes(query);
        card.hidden = !match;
        if (match) shown++;
      });
      const empty = byId("emptyState");
      if (empty) empty.style.display = shown ? "none" : "block";
    });
  }

  function setupNavigation() {
    const menuButton = byId("menuBtn");
    const nav = byId("navLinks");
    if (menuButton && nav) {
      menuButton.addEventListener("click", () => {
        const opened = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(opened));
      });
      nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }));
    }
  }

  async function loadLocalDataJson() {
    try {
      const response = await fetch("./data.json?v=" + Date.now(), { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const liveData = await response.json();
      if (!liveData || !Array.isArray(liveData.tools)) throw new Error("Invalid data.json structure");
      if (!Array.isArray(liveData.usefulLinks) || !liveData.usefulLinks.length) {
        liveData.usefulLinks = cloneObj(FALLBACK_DATA.usefulLinks);
      }
      liveData.site = Object.assign({}, FALLBACK_DATA.site, liveData.site || {});
      return liveData;
    } catch (err) {
      return cloneObj(FALLBACK_DATA);
    }
  }

  async function init() {
    injectEnhancedStyles();
    initDarkModeAndPwa();
    setupNavigation();
    blockDisabledLinks();
    const year = byId("year");
    if (year) year.textContent = new Date().getFullYear();

    mountLiveFooterBar();
    mountAdminUI();
    startLiveClock();

    activeMainTab = detectTabFromHash();
    window.addEventListener("hashchange", () => {
      const hTab = detectTabFromHash();
      if (hTab !== activeMainTab) switchMainTab(hTab, false);
    });

    siteData = await loadLocalDataJson();
    renderAllSiteSections();

    const cloudData = await loadCloudDataIfAvailable();
    if (cloudData) {
      const localTools = Array.isArray(siteData.tools) ? siteData.tools : [];
      const localTLinks = Array.isArray(siteData.teacherLinks) ? siteData.teacherLinks : [];
      const deletedIds = new Set(Array.isArray(cloudData._deletedToolIds) ? cloudData._deletedToolIds : []);

      if (Array.isArray(cloudData.tools)) {
        const obsoleteSoonIds = new Set(["pdf-tools", "json-tools", "excel-tools", "image-tools"]);
        cloudData.tools = cloudData.tools.filter((t) => !(t && obsoleteSoonIds.has(t.id) && t.live === false));
        const localById = new Map(localTools.filter((t) => t && t.id).map((t) => [t.id, t]));
        cloudData.tools.forEach((ct) => {
          if (ct && ct.id && ct.installUrl === undefined) {
            const lt = localById.get(ct.id);
            if (lt && lt.installUrl) ct.installUrl = lt.installUrl;
          }
        });
        const cloudToolIds = new Set(cloudData.tools.map((t) => t && t.id).filter(Boolean));
        const newLocalTools = localTools.filter((t) => t && t.id && t.live !== false && !cloudToolIds.has(t.id) && !deletedIds.has(t.id));
        if (newLocalTools.length) {
          cloudData.tools = [...cloudData.tools, ...newLocalTools];
        }
      }
      if (Array.isArray(cloudData.teacherLinks)) {
        const cloudUrls = new Set(cloudData.teacherLinks.map((t) => t && t.url).filter(Boolean));
        const newLocalTLinks = localTLinks.filter((t) => t && t.url && !cloudUrls.has(t.url));
        if (newLocalTLinks.length) {
          cloudData.teacherLinks = [...cloudData.teacherLinks, ...newLocalTLinks];
        }
      }
      const localSLinks = Array.isArray(siteData.studentLinks) ? siteData.studentLinks : [];
      if (Array.isArray(cloudData.studentLinks)) {
        const cloudSUrls = new Set(cloudData.studentLinks.map((t) => t && t.url).filter(Boolean));
        const newLocalSLinks = localSLinks.filter((t) => t && t.url && !cloudSUrls.has(t.url));
        if (newLocalSLinks.length) {
          cloudData.studentLinks = [...cloudData.studentLinks, ...newLocalSLinks];
        }
      }

      siteData = Object.assign({}, siteData, cloudData, {
        site: Object.assign({}, FALLBACK_DATA.site, siteData.site || {}, cloudData.site || {})
      });
      renderAllSiteSections();
      updateLastUpdatedTimestamp(siteData.site, cloudData.site && cloudData.site.lastUpdated);
    } else {
      updateLastUpdatedTimestamp(siteData.site, null);
    }

    startRealTimeLiveTracking(siteData.site);
    fetchLatestCircularsForHome();

    /* Open Admin Login automatically if URL contains ?admin=1 */
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") === "1") {
        setTimeout(() => {
          if (currentAdmin) openAdminPanel();
          else openAdminLoginModal();
        }, 350);
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
