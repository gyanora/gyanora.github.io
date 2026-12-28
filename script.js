/* Gyanora - site interactions, live users, auto last-updated timestamp & Useful Links */
(function () {
  "use strict";

  const FALLBACK_DATA = {"site": {"name": "Gyanora", "tagline": "ज्ञान का आधुनिक संसार", "description": "शिक्षा, तकनीक और उपयोगी संसाधन — सब कुछ एक ही जगह", "theme": {"royalBlue": "#123B80", "blue": "#2563EB", "white": "#FFFFFF", "lightBlue": "#EAF1FF"}, "lastUpdated": "28 दिसंबर 2026, 07:15 AM IST", "githubRepo": "gyanora/gyanora.github.io", "firebaseDatabaseURL": ""}, "tools": [{"id": "mdm-calculator", "icon": "🍲", "title": "MDM Calculator", "description": "दैनिक व बल्क एंट्री, स्टॉक रजिस्टर, मासिक UC, CBEO दूध सूचना, ADCF और 9-शीट लिंक्ड A4 Excel/PDF टूल।", "search": "mdm calculator mid day meal posahar uc cbeo adcf पोषाहार एमडीएम", "url": "./tools/mdm/", "status": "खोलें", "live": true}, {"id": "income-tax", "icon": "🧾", "title": "आयकर गणना (GA-55A + Form 124)", "description": "IFMS 3.0 GA-55A PDF ऑटो-सिंक, Old vs New टैक्स तुलना, A4 Landscape GA-55A व Form 124 PDF।", "search": "income tax ga55 ga-55a form 124 ifms आयकर टैक्स गणना", "url": "./tools/incometax.html", "status": "खोलें", "live": true}, {"id": "seniority-search", "icon": "🏅", "title": "Seniority Search (वरिष्ठता खोज)", "description": "Principal, Vice Principal, Lecturer, 2nd Grade व 3rd Grade मण्डलवार वरिष्ठता खोज, सीनियर गणना व आपत्ति पत्र।", "search": "seniority search principal vice principal lecturer 2nd 3rd grade वरिष्ठता", "url": "./tools/seniority-search.html", "status": "खोलें", "live": true}, {"id": "apar-acr", "icon": "📋", "title": "ACR / APAR फॉर्म मेकर (+ IPR)", "description": "वार्षिक कार्य मूल्यांकन प्रतिवेदन (भाग I से IV), स्थावर सम्पत्ति विवरण (IPR), सत्रवार वॉल्ट, Batch Print, Word व Excel।", "search": "apar acr ipr annual performance appraisal report वार्षिक कार्य मूल्यांकन प्रतिवेदन स्थावर सम्पत्ति", "url": "./tools/apar-acr.html", "status": "खोलें", "live": true}, {"id": "govt-schemes", "icon": "🏛️", "title": "सरकारी शिक्षा योजनाएँ (2026-27)", "description": "लाडो प्रोत्साहन (₹1.5 लाख), साइकिल, गार्गी, PM POSHAN, टैबलेट सहायता सहित 29 योजनाएँ — JSON से कभी भी अपडेट करें।", "search": "sarkari yojana schemes lado protsahan gargi bicycle textbook uniform tablet pm poshan सरकारी योजनाएं छात्रवृत्ति", "url": "./tools/schemes.html", "status": "खोलें", "live": true}, {"id": "sessional-marks", "icon": "📊", "title": "बोर्ड सत्रांक कैलकुलेटर (कक्षा 5 व 8)", "description": "कक्षा 5 व 8 के विषयवार सत्रांक, समेकित शीट, विद्यालय स्तरीय विषय (100 अंक/ग्रेड) व Excel बल्क अपलोड।", "search": "sessional marks board class 5 8 सत्रांक मूल्यांकन परीक्षा", "url": "./tools/sessional-marks.html", "status": "खोलें", "live": true}, {"id": "question-paper", "icon": "📄", "title": "प्रश्न पत्र मेकर (RBSE कक्षा 6–8)", "description": "अर्द्धवार्षिक व वार्षिक परीक्षा के ऑटो रैंडम प्रश्न पत्र, सभी 7 विषय (उर्दू सहित), उत्तर कुंजी व A4 PDF।", "search": "question paper maker rbse class 6 7 8 exam answer key प्रश्न पत्र परीक्षा", "url": "./tools/question-paper.html", "status": "खोलें", "live": true}, {"id": "pl-order", "icon": "📝", "title": "PL आदेश मेकर (4-in-1)", "description": "उपार्जित अवकाश (PL) जमा आवेदन, कार्यालय आदेश, 15 दिन समर्पण व नकद भुगतान आदेश (PDF/Word/Excel)।", "search": "pl order surrender earned leave application उपार्जित अवकाश समर्पण आदेश", "url": "./tools/pl-order.html", "status": "खोलें", "live": true}, {"id": "arrear-maker", "icon": "💰", "title": "एरियर मेकर (Auto & Manual)", "description": "DA एरियर, ACP/MACP, फिक्सेशन, वेतन वृद्धि व बकाया वेतन अंतर गणना शीट (A4 Landscape PDF व Excel)।", "search": "arrear maker da acp macp fixation increment salary एरियर वेतन अंतर", "url": "./tools/arrear.html", "status": "खोलें", "live": true}, {"id": "si-emi-calculator", "icon": "🏦", "title": "SI Loan Interest & EMI कैलकुलेटर", "description": "राज्य बीमा (SI) लोन ब्याज गणना (DoD स्लैब), 60+ माह कटौती, बैंक EMI व तुलनात्मक रिपोर्ट।", "search": "si loan interest emi calculator sipf राज्य बीमा लोन ब्याज ईएमआई", "url": "./tools/si-emi-calculator.html", "status": "खोलें", "live": true}, {"id": "staffing-elementary", "icon": "🏫", "title": "प्रारम्भिक शिक्षा स्टाफिंग पैटर्न 2026", "description": "PS/UPS स्वीकृत पद गणना, विषय आवंटन, अधिशेष (Surplus) विश्लेषण व 41 जिला/संभाग कोटा।", "search": "staffing pattern elementary ps ups surplus पद गणना स्टाफिंग प्रारम्भिक", "url": "./tools/staffing-tool.html", "status": "खोलें", "live": true}, {"id": "staffing-secondary", "icon": "🏛️", "title": "माध्यमिक शिक्षा स्टाफिंग पैटर्न", "description": "उ.मा.वि. (1–4 संकाय), संकायवार व्याख्याता विषय, MGGS, नवक्रमोन्नत, लैब, मंत्रालयिक व PEEO पद गणना।", "search": "secondary staffing pattern gsss mggs peeo माध्यमिक स्टाफिंग पैटर्न", "url": "./tools/secondary-staffing-tool.html", "status": "खोलें", "live": true}, {"id": "circulars", "icon": "📢", "title": "आदेश एवं परिपत्र (Circulars)", "description": "विभागीय आदेश, परिपत्र एवं नवीनतम शिक्षा सूचनाएँ — लाइव PDF प्रीव्यू व डाउनलोड।", "search": "circulars orders notification pdf आदेश परिपत्र सूचना", "url": "./tools/circular.html", "status": "खोलें", "live": true}, {"id": "pdf-tools", "icon": "📑", "title": "PDF Tools", "description": "PDF से जुड़े उपयोगी कार्यों के लिए डिजिटल टूल्स।", "search": "pdf tools पीडीएफ", "status": "जल्द उपलब्ध", "url": "#", "live": false}, {"id": "json-tools", "icon": "🧩", "title": "JSON Tools", "description": "JSON डेटा को व्यवस्थित करने और उपयोग करने की सुविधा।", "search": "json data upload download", "status": "जल्द उपलब्ध", "url": "#", "live": false}, {"id": "excel-tools", "icon": "📈", "title": "Excel Tools", "description": "डेटा और स्प्रेडशीट से जुड़े उपयोगी संसाधन।", "search": "excel spreadsheet", "status": "जल्द उपलब्ध", "url": "#", "live": false}, {"id": "image-tools", "icon": "🖼️", "title": "Image Tools", "description": "फोटो का आकार बदलने और इमेज उपयोग के टूल्स।", "search": "image photo resize compress", "status": "जल्द उपलब्ध", "url": "#", "live": false}], "teacherLinks": [{"icon": "🏛️", "title": "राजस्थान शिक्षा विभाग की योजनाएँ (2026-27)", "url": "./tools/schemes.html", "status": "खोलें"}, {"icon": "🍲", "title": "MDM कैलकुलेटर (पोषाहार व UC)", "url": "./tools/mdm/", "status": "खोलें"}, {"icon": "🧾", "title": "आयकर गणना (GA-55A + Form 124)", "url": "./tools/incometax.html", "status": "खोलें"}, {"icon": "🏅", "title": "वरिष्ठता एवं कर्मचारी खोज (Seniority)", "url": "./tools/seniority-search.html", "status": "खोलें"}, {"icon": "📋", "title": "ACR / APAR फॉर्म मेकर (IPR सहित)", "url": "./tools/apar-acr.html", "status": "खोलें"}, {"icon": "🏫", "title": "स्टाफिंग पैटर्न (प्रारम्भिक 2026)", "url": "./tools/staffing-tool.html", "status": "खोलें"}, {"icon": "🏛️", "title": "स्टाफिंग पैटर्न (माध्यमिक शिक्षा)", "url": "./tools/secondary-staffing-tool.html", "status": "खोलें"}, {"icon": "📢", "title": "विभागीय आदेश एवं परिपत्र (Circulars)", "url": "./tools/circular.html", "status": "खोलें"}], "studentLinks": [{"icon": "📄", "title": "प्रश्न पत्र मेकर (RBSE कक्षा 6–8)", "url": "./tools/question-paper.html", "status": "खोलें"}, {"icon": "📊", "title": "बोर्ड सत्रांक कैलकुलेटर (कक्षा 5 व 8)", "url": "./tools/sessional-marks.html", "status": "खोलें"}, {"icon": "🏅", "title": "छात्रवृत्ति एवं सरकारी योजनाएँ (2026-27)", "url": "./tools/schemes.html", "status": "खोलें"}], "usefulLinks": [{"id": "school-portals", "icon": "🏫", "title": "विद्यालय पोर्टल", "subtitle": "शाला दर्पण, PSP, UDISE+, RTE एवं विद्यालय प्रबंधन", "links": [{"icon": "🏛️", "title": "एकीकृत शाला दर्पण", "description": "विद्यालय, विद्यार्थी एवं स्टाफ संबंधी सभी प्रमुख कार्य।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "shala darpan integrated school portal शाला दर्पण"}, {"icon": "🔍", "title": "Schools in Rajasthan", "description": "राजस्थान के राजकीय एवं निजी विद्यालयों की खोज व जानकारी।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "schools in rajasthan school search विद्यालय जानकारी"}, {"icon": "📊", "title": "UDISE+", "description": "विद्यालय की वार्षिक जानकारी, नामांकन एवं डेटा प्रविष्टि।", "url": "https://udiseplus.gov.in/", "keywords": "udise plus annual data यूडाइस"}, {"icon": "📑", "title": "UDISE+ Report Module", "description": "UDISE रिपोर्ट, स्कूल रिपोर्ट कार्ड एवं स्कूल प्रोफाइल।", "url": "https://src.udiseplus.gov.in/", "keywords": "udise report module school profile report card"}, {"icon": "📈", "title": "Performance Grading Index (PGI)", "description": "विद्यालयी शिक्षा की गुणवत्ता एवं प्रदर्शन का राष्ट्रीय मूल्यांकन।", "url": "https://pgi.udiseplus.gov.in/", "keywords": "pgi performance grading index गुणवत्ता मूल्यांकन"}, {"icon": "🏢", "title": "राजस्थान प्राइवेट स्कूल पोर्टल (PSP)", "description": "निजी विद्यालय मान्यता, RTE एवं अन्य प्रशासनिक कार्य।", "url": "https://rajpsp.nic.in/", "keywords": "psp private school portal मान्यता"}, {"icon": "🎒", "title": "RTE Admission Portal", "description": "निःशुल्क एवं अनिवार्य बाल शिक्षा (RTE) प्रवेश आवेदन व जानकारी।", "url": "https://rajpsp.nic.in/", "keywords": "rte admission portal आरटीई प्रवेश"}, {"icon": "🤝", "title": "ज्ञान संकल्प पोर्टल", "description": "विद्यालयों की आधारभूत सुविधाओं व विकास हेतु CSR एवं दानदाता सहयोग।", "url": "https://gyansankalp.rajasthan.gov.in/", "keywords": "gyan sankalp csr donation ज्ञान संकल्प"}, {"icon": "📡", "title": "विद्या समीक्षा केंद्र (VSK)", "description": "शिक्षा संबंधी डिजिटल निगरानी एवं डेटा आधारित समीक्षा।", "url": "https://rajshiksha.gov.in/", "keywords": "vidya samiksha kendra vsk विद्या समीक्षा केंद्र"}, {"icon": "🌱", "title": "समग्र शिक्षा राजस्थान", "description": "विद्यालय विकास, प्रशिक्षण एवं समग्र शिक्षा कार्यक्रम।", "url": "https://rajsmsa.nic.in/", "keywords": "samagra shiksha smsa समग्र शिक्षा"}]}, {"id": "teacher-employee", "icon": "👨‍🏫", "title": "शिक्षक एवं कर्मचारी", "subtitle": "Staff Window, PayManager, IFMS, SIPF एवं Treasury", "links": [{"icon": "🪟", "title": "शाला दर्पण Staff Window", "description": "शिक्षक लॉगिन, प्रोफाइल, ट्रांसफर एवं स्टाफ संबंधी प्रमुख कार्य।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff window shala darpan स्टाफ विंडो"}, {"icon": "🔐", "title": "Staff Login", "description": "शिक्षक एवं कार्मिक व्यक्तिगत लॉगिन (अवकाश, APAR, प्रपत्र-10)।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff login teacher login शिक्षक लॉगिन"}, {"icon": "🪪", "title": "Staff Profile", "description": "कर्मचारी प्रोफाइल, सेवा विवरण एवं व्यक्तिगत जानकारी अपडेट।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/Home/Staff/StaffLogin.aspx", "keywords": "staff profile prapatra 10 कर्मचारी प्रोफाइल"}, {"icon": "🔄", "title": "Teacher Transfer Orders", "description": "शिक्षक स्थानांतरण आदेश, कार्यग्रहण एवं कार्यक्रम संबंधी सूचनाएँ।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "teacher transfer orders स्थानांतरण आदेश"}, {"icon": "📢", "title": "Staff Circulars", "description": "शाला दर्पण एवं शिक्षा विभाग के विभागीय परिपत्र व आदेश।", "url": "https://rajshiksha.gov.in/", "keywords": "staff circulars orders परिपत्र आदेश"}, {"icon": "💼", "title": "IFMS 3.0 Rajasthan", "description": "एकीकृत वित्तीय प्रबंधन, वेतन एवं GA-55 संबंधी सेवाएँ।", "url": "https://ifms.rajasthan.gov.in/", "keywords": "ifms 3.0 rajasthan ga55 वित्तीय प्रबंधन"}, {"icon": "💵", "title": "PayManager (कर्मचारी)", "description": "कर्मचारी वेतन पर्ची (Pay Slip), GA-55 एवं वेतन संबंधी कार्य।", "url": "https://paymanager.rajasthan.gov.in/", "keywords": "paymanager salary slip पेमैनेजर वेतन पर्ची"}, {"icon": "🧾", "title": "PayManager DDO", "description": "DDO द्वारा वेतन बिल, एरियर एवं अन्य कार्यालयी बिल तैयार करना।", "url": "https://paymanager.rajasthan.gov.in/", "keywords": "paymanager ddo salary bill वेतन बिल"}, {"icon": "🛡️", "title": "SIPF Rajasthan", "description": "GPF, राज्य बीमा (SI) एवं कर्मचारी बीमा संबंधी सेवाएँ।", "url": "https://sipf.rajasthan.gov.in/", "keywords": "sipf gpf si loan राज्य बीमा"}, {"icon": "📋", "title": "SIPF Employee Portal", "description": "कर्मचारियों हेतु GPF लेजर, SI पॉलिसी एवं लोन ऑनलाइन पोर्टल।", "url": "https://sipfportal.rajasthan.gov.in/", "keywords": "sipf employee portal gpf ledger si policy"}, {"icon": "🏦", "title": "Rajasthan Treasury (राजकोष)", "description": "कोष एवं लेखा, ई-ग्रास एवं विभागीय कोषागार संबंधी जानकारी।", "url": "https://rajkosh.rajasthan.gov.in/", "keywords": "rajasthan treasury rajkosh कोष एवं लेखा"}]}, {"id": "student-scholarship", "icon": "🎓", "title": "विद्यार्थी एवं छात्रवृत्ति", "subtitle": "Beneficiary Portal, लाडो, गार्गी, पालनहार, NMMS एवं छात्रवृत्ति", "links": [{"icon": "🎁", "title": "Beneficiary Scheme Portal (शाला दर्पण)", "description": "छात्रवृत्ति, गार्गी पुरस्कार, आपकी बेटी एवं विद्यालय स्तर की छात्र योजनाएँ।", "url": "https://rajshaladarpan.rajasthan.gov.in/SD1/BSP/Home/ApplyForScheme.aspx", "keywords": "beneficiary scheme portal bsp gargi apki beti छात्र लाभार्थी योजनाएं"}, {"icon": "💳", "title": "DBT Beneficiary Login", "description": "विद्यार्थी कल्याण योजनाओं के प्रत्यक्ष लाभ अंतरण (DBT) संबंधी कार्य।", "url": "https://dbt.rajasthan.gov.in/", "keywords": "dbt beneficiary login डीबीटी"}, {"icon": "⚖️", "title": "सामाजिक न्याय एवं अधिकारिता विभाग (SJMS)", "description": "SC, ST, OBC, EWS एवं अन्य सामाजिक सुरक्षा व छात्रवृत्ति योजनाएँ।", "url": "https://sje.rajasthan.gov.in/", "keywords": "sje sjms sc st obc scholarship सामाजिक न्याय"}, {"icon": "🏅", "title": "राजस्थान छात्रवृत्ति पोर्टल", "description": "उत्तर मैट्रिक एवं अन्य राज्य छात्रवृत्ति आवेदन व स्थिति जाँच।", "url": "https://sjmsnew.rajasthan.gov.in/scholarship/", "keywords": "rajasthan scholarship portal छात्रवृत्ति आवेदन"}, {"icon": "🇮🇳", "title": "National Scholarship Portal (NSP)", "description": "केंद्र सरकार की प्री-मैट्रिक, पोस्ट-मैट्रिक एवं मेरिट छात्रवृत्तियाँ।", "url": "https://scholarships.gov.in/", "keywords": "nsp national scholarship portal केंद्र सरकार छात्रवृत्ति"}, {"icon": "👧", "title": "लाडो प्रोत्साहन योजना", "description": "बालिका के जन्म से स्नातक शिक्षा तक ₹1.5 लाख की चरणबद्ध आर्थिक सहायता।", "url": "https://lado.rajasthan.gov.in/", "keywords": "lado protsahan yojana लाडो प्रोत्साहन योजना"}, {"icon": "🤲", "title": "पालनहार योजना", "description": "पात्र अनाथ एवं जरूरतमंद बच्चों के पालन-पोषण व शिक्षा हेतु मासिक सहायता।", "url": "https://sje.rajasthan.gov.in/", "keywords": "palanhar yojana पालनहार योजना"}, {"icon": "🎯", "title": "मुख्यमंत्री अनुप्रति कोचिंग योजना", "description": "पात्र विद्यार्थियों को प्रतियोगी परीक्षाओं की निःशुल्क कोचिंग हेतु सहायता।", "url": "https://sje.rajasthan.gov.in/", "keywords": "anuprati coaching yojana अनुप्रति कोचिंग"}, {"icon": "🏆", "title": "NMMS Scholarship", "description": "कक्षा 8 के मेधावी विद्यार्थियों हेतु राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति।", "url": "https://scholarships.gov.in/", "keywords": "nmms scholarship राष्ट्रीय साधन सह योग्यता छात्रवृत्ति"}]}, {"id": "learning-content", "icon": "📚", "title": "शिक्षण सामग्री", "subtitle": "DIKSHA, NCERT, ePathshala, RSCERT, शाला संवाद एवं ई-लर्निंग", "links": [{"icon": "📱", "title": "DIKSHA राजस्थान", "description": "राजस्थान के शिक्षकों व विद्यार्थियों के लिए डिजिटल पाठ्य सामग्री व प्रशिक्षण।", "url": "https://diksha.gov.in/rj/", "keywords": "diksha rajasthan दीक्षा राजस्थान"}, {"icon": "🌐", "title": "DIKSHA राष्ट्रीय पोर्टल", "description": "QR कोड आधारित पाठ्यपुस्तक सामग्री, वीडियो एवं ई-लर्निंग संसाधन।", "url": "https://diksha.gov.in/", "keywords": "diksha national qr code e-learning"}, {"icon": "📖", "title": "ePathshala", "description": "NCERT की कक्षा 1 से 12 तक की निःशुल्क डिजिटल पुस्तकें एवं ऑडियो-वीडियो।", "url": "https://epathshala.nic.in/", "keywords": "epathshala ncert digital books ई-पाठशाला"}, {"icon": "📘", "title": "NCERT", "description": "राष्ट्रीय पाठ्यक्रम, पाठ्यपुस्तकें, शिक्षक सामग्री एवं शैक्षणिक संसाधन।", "url": "https://ncert.nic.in/", "keywords": "ncert syllabus textbooks एनसीईआरटी"}, {"icon": "🏫", "title": "RSCERT उदयपुर", "description": "राज्य शैक्षणिक अनुसंधान, शिक्षक प्रशिक्षण, पाठ्यक्रम एवं शैक्षणिक सामग्री।", "url": "https://rscert.rajasthan.gov.in/", "keywords": "rscert udaipur training आरएससीईआरटी उदयपुर"}, {"icon": "📚", "title": "राजस्थान राज्य पाठ्यपुस्तक मंडल (RSTB)", "description": "राजकीय विद्यालयों हेतु पाठ्यपुस्तक मुद्रण एवं पुस्तक वितरण संबंधी जानकारी।", "url": "https://rstb.rajasthan.gov.in/", "keywords": "rstb textbook board पाठ्यपुस्तक मंडल"}, {"icon": "💬", "title": "शाला संवाद", "description": "SMILE, ई-कंटेंट, PRAYAS एवं विद्यार्थी अध्ययन सामग्री।", "url": "https://rajshaladarpan.rajasthan.gov.in/", "keywords": "shala samvad smile prayas शाला संवाद"}, {"icon": "🎬", "title": "शाला संवाद ई-लर्निंग", "description": "SMILE, e-Kaksha, PRAYAS, शैक्षणिक वीडियो एवं प्रश्न बैंक।", "url": "https://rajshiksha.gov.in/", "keywords": "shala samvad e-learning e-kaksha question bank"}, {"icon": "📺", "title": "PM e-Vidya", "description": "ऑनलाइन शिक्षा, टीवी चैनल एवं राष्ट्रीय डिजिटल अध्ययन सामग्री।", "url": "https://pmevidya.education.gov.in/", "keywords": "pm evidya digital learning पीएम ई-विद्या"}, {"icon": "💻", "title": "SWAYAM", "description": "भारत सरकार के निःशुल्क ऑनलाइन पाठ्यक्रम एवं प्रमाणित शिक्षा।", "url": "https://swayam.gov.in/", "keywords": "swayam online courses स्वयं"}, {"icon": "🕊️", "title": "NIOS", "description": "राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान एवं ओपन परीक्षा संबंधी जानकारी।", "url": "https://nios.ac.in/", "keywords": "nios open schooling एनआईओएस"}]}, {"id": "exams-results", "icon": "📝", "title": "परीक्षा एवं परिणाम", "subtitle": "RBSE अजमेर (कक्षा 5, 8, 10, 12), NTA एवं CBSE", "links": [{"icon": "🏛️", "title": "RBSE अजमेर", "description": "राजस्थान माध्यमिक शिक्षा बोर्ड की आधिकारिक सूचनाएँ, आदेश एवं सेवाएँ।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse ajmer bser board आरबीएसई अजमेर"}, {"icon": "🎉", "title": "RBSE Result", "description": "कक्षा 10, 12 एवं अन्य राजस्थान बोर्ड परीक्षा परिणाम पोर्टल।", "url": "https://rajresults.nic.in/", "keywords": "rbse result board parinam परीक्षा परिणाम"}, {"icon": "🗓️", "title": "RBSE Time Table", "description": "माध्यमिक एवं उच्च माध्यमिक बोर्ड परीक्षा समय सारणी।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse time table exam schedule समय सारणी"}, {"icon": "📄", "title": "RBSE Model Papers", "description": "बोर्ड परीक्षा के आधिकारिक मॉडल प्रश्न पत्र एवं अभ्यास सामग्री।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse model papers sample paper मॉडल पेपर"}, {"icon": "📑", "title": "RBSE Syllabus", "description": "कक्षा 9 से 12 तक का नवीनतम पाठ्यक्रम एवं परीक्षा योजना।", "url": "https://rajeduboard.rajasthan.gov.in/", "keywords": "rbse syllabus curriculum पाठ्यक्रम"}, {"icon": "🧪", "title": "NTA (राष्ट्रीय परीक्षा एजेंसी)", "description": "JEE, NEET, CUET सहित राष्ट्रीय स्तर की प्रतियोगी परीक्षाएँ।", "url": "https://nta.ac.in/", "keywords": "nta national testing agency jee neet cuet"}, {"icon": "🖥️", "title": "NTA Examination Portal", "description": "विभिन्न राष्ट्रीय परीक्षाओं के ऑनलाइन आवेदन, एडमिट कार्ड व परिणाम।", "url": "https://exams.nta.ac.in/", "keywords": "nta examination portal admit card application"}, {"icon": "🎓", "title": "CBSE", "description": "केंद्रीय माध्यमिक शिक्षा बोर्ड की परीक्षा, परिणाम एवं शैक्षणिक सूचनाएँ।", "url": "https://www.cbse.gov.in/", "keywords": "cbse central board सीबीएसई"}, {"icon": "📣", "title": "राष्ट्रीय परीक्षा सूचनाएँ", "description": "भारत सरकार के शिक्षा मंत्रालय की प्रवेश एवं प्रतियोगी परीक्षा अपडेट।", "url": "https://www.education.gov.in/", "keywords": "national exam updates ministry of education परीक्षा सूचनाएं"}]}, {"id": "govt-portals", "icon": "🏛️", "title": "सरकारी पोर्टल", "subtitle": "राजस्थान सरकार, SSO, जन आधार, RajKaj एवं वित्त विभाग", "links": [{"icon": "🔑", "title": "राजस्थान SSO", "description": "राजस्थान सरकार की सभी ऑनलाइन एवं विभागीय सेवाओं का एकीकृत लॉगिन।", "url": "https://sso.rajasthan.gov.in/signin", "keywords": "rajasthan sso single sign on एसएसओ"}, {"icon": "👨‍👩‍👧‍👦", "title": "जन आधार पोर्टल", "description": "जन आधार कार्ड, परिवार विवरण एवं सरकारी योजनाओं की पात्रता सेवाएँ।", "url": "https://janaadhaar.rajasthan.gov.in/", "keywords": "jan aadhaar janaadhaar जन आधार"}, {"icon": "📂", "title": "RajKaj", "description": "सरकारी कार्यालयों की ई-ऑफिस, IPR, APAR एवं फाइल ट्रैकिंग सेवाएँ।", "url": "https://rajkaj.rajasthan.gov.in/", "keywords": "rajkaj e-office ipr apar राजकाज"}, {"icon": "💰", "title": "वित्त विभाग राजस्थान", "description": "राज्य बजट, DA आदेश, वेतन नियम, वित्तीय आदेश एवं परिपत्र।", "url": "https://finance.rajasthan.gov.in/", "keywords": "finance department rajasthan budget da वित्त विभाग"}, {"icon": "🏰", "title": "राजस्थान सरकार", "description": "राजस्थान राज्य सरकार की मुख्य आधिकारिक वेबसाइट एवं विभाग निर्देशिका।", "url": "https://rajasthan.gov.in/", "keywords": "rajasthan government official portal राजस्थान सरकार"}, {"icon": "🎓", "title": "राजस्थान शिक्षा सेक्टर पोर्टल", "description": "राजस्थान शिक्षा विभाग के विभिन्न निदेशालयों एवं सेवाओं के एकीकृत लिंक।", "url": "https://education.rajasthan.gov.in/", "keywords": "rajasthan education sector portal शिक्षा सेक्टर"}, {"icon": "🏫", "title": "माध्यमिक शिक्षा विभाग", "description": "निदेशालय माध्यमिक शिक्षा बीकानेर के आधिकारिक आदेश, पदस्थापन एवं सूचनाएँ।", "url": "https://rajshiksha.gov.in/", "keywords": "secondary education department bikaner माध्यमिक शिक्षा विभाग"}]}]};

  const byId = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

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
    try {
      return num.toLocaleString("en-IN");
    } catch (e) {
      return String(num);
    }
  }

  function formatISTDateTime(dateInput) {
    const dt = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (!dt || isNaN(dt.getTime())) return null;
    try {
      const dateStr = new Intl.DateTimeFormat("hi-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "long",
        year: "numeric"
      }).format(dt);
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(dt).toUpperCase();
      return `${dateStr}, ${timeStr} IST`;
    } catch (e) {
      return dt.toLocaleString("en-IN");
    }
  }

  function injectEnhancedStyles() {
    if (byId("gyanora-enhanced-styles")) return;
    const style = document.createElement("style");
    style.id = "gyanora-enhanced-styles";
    style.textContent = [
      /* Useful Links styles */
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
      /* Live Users & Last Updated Footer Bar */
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
      ".gy-clock-text{font-size:12px;color:#b9ccec}",
      "@media(max-width:960px){.ul-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:650px){.ul-grid{grid-template-columns:1fr}.ul-cat-head{flex-direction:column;align-items:flex-start}.gy-status-bar{padding:12px 14px}.gy-status-inner{flex-direction:column;align-items:flex-start}.gy-pill{font-size:11.8px;padding:6px 11px}.gy-top-live{margin-left:6px;font-size:10.5px}}"
    ].join("");
    document.head.appendChild(style);
  }

  function renderTools(items) {
    const grid = byId("toolGrid");
    if (!grid) return;
    grid.innerHTML = items.map((item) => {
      const hasUrl = Boolean(item.url && item.url !== "#");
      const isLive = item.live !== false && hasUrl;
      const attrs = isLive
        ? `href="${safe(item.url)}" target="_blank" rel="noopener noreferrer"`
        : `href="#" aria-disabled="true" data-disabled="true"`;

      return `
      <a class="card ${isLive ? "is-live" : "is-soon"}" ${attrs} data-search="${safe(item.search || "")}">
        <div class="card-top">
          <div class="ico">${safe(item.icon)}</div>
          <span class="badge ${isLive ? "badge-live" : "badge-soon"}">${isLive ? "लाइव" : "जल्द"}</span>
        </div>
        <h3>${safe(item.title)}</h3>
        <p>${safe(item.description)}</p>
        <span class="go">${safe(item.status || (isLive ? "खोलें" : "जल्द उपलब्ध"))} →</span>
      </a>`;
    }).join("") + '<div class="empty" id="emptyState">कोई मिलान वाला टूल नहीं मिला।</div>';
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

  function scrollToUsefulLinks(event) {
    const target = byId("useful-links");
    if (!target) return;
    if (event) event.preventDefault();
    const nav = byId("navLinks") || document.querySelector("header nav");
    const menuBtn = byId("menuBtn");
    if (nav) nav.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    target.hidden = false;
    target.style.display = "block";
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function bindUsefulLinkTriggers() {
    let foundInNav = false;
    const nav = byId("navLinks") || document.querySelector("header nav");
    const allTriggers = document.querySelectorAll("a, button");

    allTriggers.forEach((el) => {
      const txt = (el.textContent || "").trim().toLowerCase();
      const href = (el.getAttribute("href") || "").trim().toLowerCase();
      const isUsefulTrigger =
        txt.includes("useful link") ||
        txt.includes("उपयोगी लिंक") ||
        href === "#useful-links" ||
        href === "#useful" ||
        href === "#usefullinks";

      if (isUsefulTrigger && !el.closest("#useful-links")) {
        if (el.tagName === "A") {
          el.setAttribute("href", "#useful-links");
          el.removeAttribute("target");
        }
        el.removeAttribute("aria-disabled");
        el.removeAttribute("data-disabled");
        if (!el.dataset.ulBound) {
          el.dataset.ulBound = "1";
          el.addEventListener("click", scrollToUsefulLinks);
        }
        if (nav && nav.contains(el)) foundInNav = true;
      }
    });

    if (nav && !foundInNav) {
      const link = document.createElement("a");
      link.href = "#useful-links";
      link.textContent = "Useful Links";
      link.dataset.ulBound = "1";
      link.addEventListener("click", scrollToUsefulLinks);
      nav.appendChild(link);
    }
  }

  function ensureUsefulLinksSection() {
    let section = byId("useful-links");
    if (!section) {
      section = document.createElement("section");
      section.className = "section ul-section";
      section.id = "useful-links";

      const main = document.querySelector("main");
      const notice = (main || document).querySelector(".notice");
      const noticeAnchor = notice ? (notice.closest("section") || notice) : null;
      const footer = document.querySelector("footer");

      if (noticeAnchor && noticeAnchor.parentNode) {
        noticeAnchor.parentNode.insertBefore(section, noticeAnchor);
      } else if (main) {
        main.appendChild(section);
      } else if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(section, footer);
      } else {
        document.body.appendChild(section);
      }
    }
    bindUsefulLinkTriggers();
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
          <p class="sub">शिक्षकों, विद्यार्थियों, प्रधानाध्यापकों एवं अभिभावकों के दैनिक कार्यों के लिए ${totalCount} आधिकारिक सरकारी पोर्टल — 6 व्यवस्थित श्रेणियों में।</p>
        </div>
        <input type="search" id="usefulSearch" class="search" placeholder="पोर्टल खोजें... (शाला दर्पण, PayManager, RBSE, DIKSHA)" aria-label="Useful Links खोजें">
      </div>
      <div class="ul-tabs" id="usefulTabs" role="tablist" aria-label="Useful Links श्रेणियाँ"></div>
      <div id="usefulContent" aria-live="polite"></div>
      <div class="ul-note">
        <strong>ℹ️ नोट:</strong> कुछ विभागीय एवं कर्मचारी पोर्टल केवल अधिकृत लॉगिन से ही उपयोग किए जा सकते हैं। सरकारी पोर्टल के लॉगिन पेज समय के साथ बदल सकते हैं — किसी भी लिंक को <code>data.json</code> से आसानी से अपडेट किया जा सकता है।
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

  /* ===== Real-Time Live Users & Bottom Page Last-Updated Bar ===== */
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
        <div class="gy-clock-text" id="gyLiveClock"></div>
      </div>
    `;

    const footer = document.querySelector("footer");
    if (footer) {
      footer.appendChild(bar);
    } else {
      document.body.appendChild(bar);
    }
  }

  function setLiveUserDisplay(count, modeLabel) {
    const safeCount = Math.max(1, Number(count) || 1);
    const formatted = formatIndianNumber(safeCount);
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
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric"
        }).format(now);
        const tStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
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
    if (siteMeta && siteMeta.githubRepo && siteMeta.githubRepo.includes("/")) {
      return siteMeta.githubRepo.trim();
    }
    const host = (window.location.hostname || "").toLowerCase();
    if (host.endsWith(".github.io")) {
      const owner = host.replace(".github.io", "");
      const segs = (window.location.pathname || "/").split("/").filter(Boolean);
      const isProjectRepo = segs.length > 0 && !segs[0].includes(".") && segs[0] !== "tools";
      return `${owner}/${isProjectRepo ? segs[0] : host}`;
    }
    return "gyanora/gyanora.github.io";
  }

  async function updateLastUpdatedTimestamp(siteMeta) {
    const target = byId("gyLastUpdated");
    if (!target) return;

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

    try {
      const headResp = await fetch("./data.json", { method: "HEAD", cache: "no-store" });
      const lm = headResp.ok ? headResp.headers.get("Last-Modified") : null;
      const formatted = lm ? formatISTDateTime(lm) : null;
      if (formatted) {
        target.textContent = formatted;
        return;
      }
    } catch (e) {}

    const docLm = document.lastModified ? formatISTDateTime(document.lastModified) : null;
    target.textContent = docLm || (siteMeta && siteMeta.lastUpdated) || FALLBACK_DATA.site.lastUpdated;
  }

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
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
      Object.keys(map).forEach((k) => {
        if (!map[k] || (now - map[k]) > 15000) delete map[k];
      });
      if (removeSelf) delete map[tabId];
      else map[tabId] = now;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch (e) {}
      const activeCount = Math.max(1, Object.keys(map).length);
      if (!removeSelf) {
        setLiveUserDisplay(activeCount, "वर्तमान में सक्रिय सत्र (सभी डिवाइस के रियल-टाइम लाइव यूजर के लिए data.json में firebaseDatabaseURL जोड़ें)");
      }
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

    window.addEventListener("storage", (ev) => {
      if (ev.key === STORAGE_KEY) pruneAndSave(false);
    });
    window.addEventListener("beforeunload", () => {
      clearInterval(intervalId);
      pruneAndSave(true);
      if (bc) {
        try { bc.postMessage({ type: "bye", tabId }); bc.close(); } catch (e) {}
      }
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
      ? siteMeta.firebaseDatabaseURL.trim().replace(/\/+$/, "")
      : "";

    if (!dbUrl || !dbUrl.startsWith("https://")) {
      startLocalPresenceFallback();
      initCounterApiVisits();
      return;
    }

    try {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js");

      if (!window.firebase) throw new Error("Firebase SDK unavailable");
      const appName = "gyanora_live_app";
      let app = window.firebase.apps.find((a) => a.name === appName);
      if (!app) {
        app = window.firebase.initializeApp({ databaseURL: dbUrl }, appName);
      }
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
        setLiveUserDisplay(Math.max(1, active), "रियल-टाइम लाइव यूजर (Firebase Realtime Database से सिंक्ड)");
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
      console.warn("Firebase live tracking fallback:", err);
      startLocalPresenceFallback();
      initCounterApiVisits();
    }
  }

  function blockDisabledLinks() {
    document.addEventListener("click", (event) => {
      const disabledLink = event.target.closest('a[data-disabled="true"]');
      if (disabledLink) event.preventDefault();
    });
  }

  function setupSearch() {
    const search = byId("toolSearch");
    const grid = byId("toolGrid");
    if (!search || !grid) return;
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

  async function loadSiteData() {
    try {
      const response = await fetch("./data.json?v=" + Date.now(), { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const liveData = await response.json();
      if (!liveData || !Array.isArray(liveData.tools)) throw new Error("Invalid data.json structure");
      if (!Array.isArray(liveData.usefulLinks) || !liveData.usefulLinks.length) {
        liveData.usefulLinks = FALLBACK_DATA.usefulLinks;
      }
      return liveData;
    } catch (err) {
      console.warn("data.json load fallback active:", err);
      return FALLBACK_DATA;
    }
  }

  async function init() {
    injectEnhancedStyles();
    setupNavigation();
    blockDisabledLinks();
    const year = byId("year");
    if (year) year.textContent = new Date().getFullYear();

    mountLiveFooterBar();
    startLiveClock();

    const data = await loadSiteData();
    const siteMeta = Object.assign({}, FALLBACK_DATA.site, data.site || {});

    try { renderTools(Array.isArray(data.tools) ? data.tools : FALLBACK_DATA.tools); } catch (e) { console.error(e); }
    try { renderQuickLinks("teacherLinks", Array.isArray(data.teacherLinks) ? data.teacherLinks : FALLBACK_DATA.teacherLinks); } catch (e) { console.error(e); }
    try { renderQuickLinks("studentLinks", Array.isArray(data.studentLinks) ? data.studentLinks : FALLBACK_DATA.studentLinks); } catch (e) { console.error(e); }
    try { renderUsefulLinks(Array.isArray(data.usefulLinks) ? data.usefulLinks : FALLBACK_DATA.usefulLinks); } catch (e) { console.error(e); }
    setupSearch();

    updateLastUpdatedTimestamp(siteMeta);
    startRealTimeLiveTracking(siteMeta);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
