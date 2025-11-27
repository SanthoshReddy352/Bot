import type { Scheme } from '@/types/chat';

export const GOVERNMENT_SCHEMES: Scheme[] = [
  {
    id: 'pmjay',
    name: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    nameTranslations: {
      en: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
      hi: 'प्रधानमंत्री जन आरोग्य योजना (पीएम-जेएवाई)',
      te: 'ప్రధాన మంత్రి జన ఆరోగ్య యోజన (PM-JAY)',
      ta: 'பிரதம மந்திரி ஜன் ஆரோக்ய யோஜனா (PM-JAY)',
      mr: 'प्रधानमंत्री जन आरोग्य योजना (पीएम-जेएवाय)',
      bn: 'প্রধানমন্ত্রী জন আরোগ্য যোজনা (PM-JAY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (PM-JAY)',
    },
    description: 'Health insurance scheme providing coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
    descriptionTranslations: {
      en: 'Health insurance scheme providing coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
      hi: 'स्वास्थ्य बीमा योजना जो द्वितीयक और तृतीयक देखभाल अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का कवरेज प्रदान करती है।',
      te: 'ద్వితీయ మరియు తృతీయ సంరక్షణ ఆసుపత్రిలో చేరడం కోసం కుటుంబానికి సంవత్సరానికి ₹5 లక్షల వరకు కవరేజ్ అందించే ఆరోగ్య బీమా పథకం.',
      ta: 'இரண்டாம் நிலை மற்றும் மூன்றாம் நிலை பராமரிப்பு மருத்துவமனையில் சேர்க்கைக்கு குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை காப்பீடு வழங்கும் சுகாதார காப்பீட்டு திட்டம்.',
      mr: 'दुय्यम आणि तृतीयक काळजी रुग्णालयात दाखल होण्यासाठी प्रति कुटुंब प्रति वर्ष ₹5 लाख पर्यंत कव्हरेज प्रदान करणारी आरोग्य विमा योजना.',
      bn: 'মাধ্যমিক এবং তৃতীয় পর্যায়ের যত্ন হাসপাতালে ভর্তির জন্য পরিবার প্রতি বছরে ₹5 লক্ষ পর্যন্ত কভারেজ প্রদান করে স্বাস্থ্য বীমা প্রকল্প।',
      kn: 'ದ್ವಿತೀಯ ಮತ್ತು ತೃತೀಯ ಆರೈಕೆ ಆಸ್ಪತ್ರೆಗೆ ಸೇರಿಸಲು ಕುಟುಂಬಕ್ಕೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ರಕ್ಷಣೆ ನೀಡುವ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 0,
      maxAge: 100,
    },
    benefits: 'Free treatment at empaneled hospitals, cashless transactions, coverage for pre and post-hospitalization expenses.',
    benefitsTranslations: {
      en: 'Free treatment at empaneled hospitals, cashless transactions, coverage for pre and post-hospitalization expenses.',
      hi: 'सूचीबद्ध अस्पतालों में मुफ्त उपचार, कैशलेस लेनदेन, अस्पताल में भर्ती से पहले और बाद के खर्चों का कवरेज।',
      te: 'ఎంపానల్ చేయబడిన ఆసుపత్రులలో ఉచిత చికిత్స, నగదు రహిత లావాదేవీలు, ఆసుపత్రిలో చేరడానికి ముందు మరియు తరువాత ఖర్చుల కవరేజ్.',
      ta: 'பட்டியலிடப்பட்ட மருத்துவமனைகளில் இலவச சிகிச்சை, பணமில்லா பரிவர்த்தனைகள், மருத்துவமனையில் சேர்வதற்கு முன்னும் பின்னும் செலவுகளுக்கான காப்பீடு.',
      mr: 'सूचीबद्ध रुग्णालयांमध्ये मोफत उपचार, कॅशलेस व्यवहार, रुग्णालयात दाखल होण्यापूर्वी आणि नंतरच्या खर्चाचे कव्हरेज.',
      bn: 'তালিকাভুক্ত হাসপাতালে বিনামূল্যে চিকিৎসা, নগদহীন লেনদেন, হাসপাতালে ভর্তির আগে এবং পরে খরচের কভারেজ।',
      kn: 'ಎಂಪ್ಯಾನಲ್ ಮಾಡಿದ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಚಿಕಿತ್ಸೆ, ನಗದು ರಹಿತ ವಹಿವಾಟುಗಳು, ಆಸ್ಪತ್ರೆಗೆ ಸೇರಿಸುವ ಮೊದಲು ಮತ್ತು ನಂತರದ ಖರ್ಚುಗಳ ರಕ್ಷಣೆ.',
    },
    category: 'Health',
    department: 'Ministry of Health and Family Welfare',
  },
  {
    id: 'pmkisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    nameTranslations: {
      en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      hi: 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
      te: 'PM-KISAN (ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి)',
      ta: 'PM-KISAN (பிரதம மந்திரி கிசான் சம்மான் நிதி)',
      mr: 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधी)',
      bn: 'PM-KISAN (প্রধানমন্ত্রী কিষাণ সম্মান নিধি)',
      kn: 'PM-KISAN (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)',
    },
    description: 'Income support scheme for farmers providing ₹6,000 per year in three equal installments.',
    descriptionTranslations: {
      en: 'Income support scheme for farmers providing ₹6,000 per year in three equal installments.',
      hi: 'किसानों के लिए आय सहायता योजना जो तीन समान किस्तों में प्रति वर्ष ₹6,000 प्रदान करती है।',
      te: 'రైతులకు మూడు సమాన వాయిదాలలో సంవత్సరానికి ₹6,000 అందించే ఆదాయ మద్దతు పథకం.',
      ta: 'விவசாயிகளுக்கு மூன்று சம தவணைகளில் ஆண்டுக்கு ₹6,000 வழங்கும் வருமான ஆதரவு திட்டம்.',
      mr: 'शेतकऱ्यांसाठी उत्पन्न समर्थन योजना जी तीन समान हप्त्यांमध्ये प्रति वर्ष ₹6,000 प्रदान करते.',
      bn: 'কৃষকদের জন্য আয় সহায়তা প্রকল্প যা তিনটি সমান কিস্তিতে বছরে ₹6,000 প্রদান করে।',
      kn: 'ರೈತರಿಗೆ ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ವರ್ಷಕ್ಕೆ ₹6,000 ಒದಗಿಸುವ ಆದಾಯ ಬೆಂಬಲ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 18,
      maxAge: 100,
    },
    benefits: 'Direct cash transfer to bank accounts, financial assistance for agricultural needs.',
    benefitsTranslations: {
      en: 'Direct cash transfer to bank accounts, financial assistance for agricultural needs.',
      hi: 'बैंक खातों में सीधे नकद हस्तांतरण, कृषि आवश्यकताओं के लिए वित्तीय सहायता।',
      te: 'బ్యాంక్ ఖాతాలకు ప్రత్యక్ష నగదు బదిలీ, వ్యవసాయ అవసరాలకు ఆర్థిక సహాయం.',
      ta: 'வங்கி கணக்குகளுக்கு நேரடி பண பரிமாற்றம், விவசாய தேவைகளுக்கான நிதி உதவி.',
      mr: 'बँक खात्यांमध्ये थेट रोख हस्तांतरण, कृषी गरजांसाठी आर्थिक सहाय्य.',
      bn: 'ব্যাংক অ্যাকাউন্টে সরাসরি নগদ স্থানান্তর, কৃষি প্রয়োজনের জন্য আর্থিক সহায়তা।',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆಗಳಿಗೆ ನೇರ ನಗದು ವರ್ಗಾವಣೆ, ಕೃಷಿ ಅಗತ್ಯಗಳಿಗೆ ಹಣಕಾಸಿನ ಸಹಾಯ.',
    },
    category: 'Agriculture',
    department: 'Ministry of Agriculture and Farmers Welfare',
  },
  {
    id: 'pmuy',
    name: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    nameTranslations: {
      en: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
      hi: 'प्रधानमंत्री उज्ज्वला योजना (पीएमयूवाई)',
      te: 'ప్రధాన మంత్రి ఉజ్జ్వల యోజన (PMUY)',
      ta: 'பிரதம மந்திரி உஜ்வலா யோஜனா (PMUY)',
      mr: 'प्रधानमंत्री उज्ज्वला योजना (पीएमयूवाय)',
      bn: 'প্রধানমন্ত্রী উজ্জ্বলা যোজনা (PMUY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಉಜ್ಜ್ವಲಾ ಯೋಜನೆ (PMUY)',
    },
    description: 'Free LPG connection scheme for women from Below Poverty Line (BPL) households.',
    descriptionTranslations: {
      en: 'Free LPG connection scheme for women from Below Poverty Line (BPL) households.',
      hi: 'गरीबी रेखा से नीचे (बीपीएल) परिवारों की महिलाओं के लिए मुफ्त एलपीजी कनेक्शन योजना।',
      te: 'పేదరిక రేఖకు దిగువన (BPL) ఉన్న కుటుంబాల మహిళలకు ఉచిత LPG కనెక్షన్ పథకం.',
      ta: 'வறுமைக் கோட்டுக்குக் கீழே (BPL) உள்ள குடும்பங்களைச் சேர்ந்த பெண்களுக்கு இலவச LPG இணைப்பு திட்டம்.',
      mr: 'दारिद्र्य रेषेखालील (बीपीएल) कुटुंबातील महिलांसाठी मोफत एलपीजी कनेक्शन योजना.',
      bn: 'দারিদ্র্য সীমার নিচে (BPL) পরিবারের মহিলাদের জন্য বিনামূল্যে LPG সংযোগ প্রকল্প।',
      kn: 'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಗಳ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ LPG ಸಂಪರ್ಕ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 18,
      maxAge: 100,
      gender: ['Female'],
    },
    benefits: 'Free LPG connection, financial assistance for first refill, EMI facility for stove and regulator.',
    benefitsTranslations: {
      en: 'Free LPG connection, financial assistance for first refill, EMI facility for stove and regulator.',
      hi: 'मुफ्त एलपीजी कनेक्शन, पहली रिफिल के लिए वित्तीय सहायता, स्टोव और रेगुलेटर के लिए ईएमआई सुविधा।',
      te: 'ఉచిత LPG కనెక్షన్, మొదటి రీఫిల్ కోసం ఆర్థిక సహాయం, స్టవ్ మరియు రెగ్యులేటర్ కోసం EMI సౌకర్యం.',
      ta: 'இலவச LPG இணைப்பு, முதல் ரீஃபில்க்கான நிதி உதவி, அடுப்பு மற்றும் ரெகுலேட்டருக்கான EMI வசதி.',
      mr: 'मोफत एलपीजी कनेक्शन, पहिल्या रिफिलसाठी आर्थिक सहाय्य, स्टोव्ह आणि रेग्युलेटरसाठी ईएमआय सुविधा.',
      bn: 'বিনামূল্যে LPG সংযোগ, প্রথম রিফিলের জন্য আর্থিক সহায়তা, চুলা এবং নিয়ন্ত্রকের জন্য EMI সুবিধা।',
      kn: 'ಉಚಿತ LPG ಸಂಪರ್ಕ, ಮೊದಲ ರೀಫಿಲ್‌ಗೆ ಹಣಕಾಸಿನ ಸಹಾಯ, ಸ್ಟೌವ್ ಮತ್ತು ರೆಗ್ಯುಲೇಟರ್‌ಗೆ EMI ಸೌಲಭ್ಯ.',
    },
    category: 'Energy',
    department: 'Ministry of Petroleum and Natural Gas',
  },
  {
    id: 'pmay',
    name: 'Pradhan Mantri Awas Yojana (PMAY)',
    nameTranslations: {
      en: 'Pradhan Mantri Awas Yojana (PMAY)',
      hi: 'प्रधानमंत्री आवास योजना (पीएमएवाई)',
      te: 'ప్రధాన మంత్రి ఆవాస్ యోజన (PMAY)',
      ta: 'பிரதம மந்திரி ஆவாஸ் யோஜனா (PMAY)',
      mr: 'प्रधानमंत्री आवास योजना (पीएमएवाय)',
      bn: 'প্রধানমন্ত্রী আবাস যোজনা (PMAY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY)',
    },
    description: 'Housing scheme providing financial assistance for construction or purchase of houses for economically weaker sections.',
    descriptionTranslations: {
      en: 'Housing scheme providing financial assistance for construction or purchase of houses for economically weaker sections.',
      hi: 'आर्थिक रूप से कमजोर वर्गों के लिए घरों के निर्माण या खरीद के लिए वित्तीय सहायता प्रदान करने वाली आवास योजना।',
      te: 'ఆర్థికంగా బలహీన వర్గాలకు ఇళ్ల నిర్మాణం లేదా కొనుగోలుకు ఆర్థిక సహాయం అందించే గృహ పథకం.',
      ta: 'பொருளாதார ரீதியாக பலவீனமான பிரிவினருக்கு வீடுகளை கட்டுவதற்கு அல்லது வாங்குவதற்கு நிதி உதவி வழங்கும் வீட்டுத் திட்டம்.',
      mr: 'आर्थिकदृष्ट्या कमकुवत घटकांसाठी घरांच्या बांधकामासाठी किंवा खरेदीसाठी आर्थिक सहाय्य प्रदान करणारी गृहनिर्माण योजना.',
      bn: 'অর্থনৈতিকভাবে দুর্বল শ্রেণীর জন্য ঘর নির্মাণ বা ক্রয়ের জন্য আর্থিক সহায়তা প্রদান করে আবাসন প্রকল্প।',
      kn: 'ಆರ್ಥಿಕವಾಗಿ ದುರ್ಬಲ ವರ್ಗಗಳಿಗೆ ಮನೆಗಳ ನಿರ್ಮಾಣ ಅಥವಾ ಖರೀದಿಗೆ ಹಣಕಾಸಿನ ಸಹಾಯ ನೀಡುವ ವಸತಿ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 21,
      maxAge: 70,
    },
    benefits: 'Subsidy on home loans, financial assistance up to ₹2.67 lakhs, interest subsidy on loans.',
    benefitsTranslations: {
      en: 'Subsidy on home loans, financial assistance up to ₹2.67 lakhs, interest subsidy on loans.',
      hi: 'गृह ऋण पर सब्सिडी, ₹2.67 लाख तक की वित्तीय सहायता, ऋण पर ब्याज सब्सिडी।',
      te: 'గృహ రుణాలపై సబ్సిడీ, ₹2.67 లక్షల వరకు ఆర్థిక సహాయం, రుణాలపై వడ్డీ సబ్సిడీ.',
      ta: 'வீட்டுக் கடன்களில் மானியம், ₹2.67 லட்சம் வரை நிதி உதவி, கடன்களில் வட்டி மானியம்.',
      mr: 'गृह कर्जावर सबसिडी, ₹2.67 लाख पर्यंत आर्थिक सहाय्य, कर्जावर व्याज सबसिडी.',
      bn: 'গৃহ ঋণে ভর্তুকি, ₹2.67 লক্ষ পর্যন্ত আর্থিক সহায়তা, ঋণে সুদ ভর্তুকি।',
      kn: 'ಗೃಹ ಸಾಲಗಳ ಮೇಲೆ ಸಬ್ಸಿಡಿ, ₹2.67 ಲಕ್ಷದವರೆಗೆ ಹಣಕಾಸಿನ ಸಹಾಯ, ಸಾಲಗಳ ಮೇಲೆ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ.',
    },
    category: 'Housing',
    department: 'Ministry of Housing and Urban Affairs',
  },
  {
    id: 'atal-pension',
    name: 'Atal Pension Yojana (APY)',
    nameTranslations: {
      en: 'Atal Pension Yojana (APY)',
      hi: 'अटल पेंशन योजना (एपीवाई)',
      te: 'అటల్ పెన్షన్ యోజన (APY)',
      ta: 'அடல் பென்ஷன் யோஜனா (APY)',
      mr: 'अटल पेन्शन योजना (एपीवाय)',
      bn: 'অটল পেনশন যোজনা (APY)',
      kn: 'ಅಟಲ್ ಪೆನ್ಷನ್ ಯೋಜನೆ (APY)',
    },
    description: 'Pension scheme for unorganized sector workers providing guaranteed pension after 60 years of age.',
    descriptionTranslations: {
      en: 'Pension scheme for unorganized sector workers providing guaranteed pension after 60 years of age.',
      hi: 'असंगठित क्षेत्र के श्रमिकों के लिए पेंशन योजना जो 60 वर्ष की आयु के बाद गारंटीड पेंशन प्रदान करती है।',
      te: '60 సంవత్సరాల వయస్సు తర్వాత హామీ పెన్షన్ అందించే అసంఘటిత రంగ కార్మికులకు పెన్షన్ పథకం.',
      ta: '60 வயதுக்குப் பிறகு உத்தரவாதமான ஓய்வூதியம் வழங்கும் அமைப்புசாரா துறை தொழிலாளர்களுக்கான ஓய்வூதியத் திட்டம்.',
      mr: 'असंघटित क्षेत्रातील कामगारांसाठी पेन्शन योजना जी 60 वर्षांच्या वयानंतर हमी पेन्शन प्रदान करते.',
      bn: 'অসংগঠিত ক্ষেত্রের শ্রমিকদের জন্য পেনশন প্রকল্প যা 60 বছর বয়সের পরে গ্যারান্টিযুক্ত পেনশন প্রদান করে।',
      kn: '60 ವರ್ಷ ವಯಸ್ಸಿನ ನಂತರ ಖಾತರಿಪಡಿಸಿದ ಪಿಂಚಣಿ ನೀಡುವ ಅಸಂಘಟಿತ ವಲಯ ಕಾರ್ಮಿಕರಿಗೆ ಪಿಂಚಣಿ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 18,
      maxAge: 40,
    },
    benefits: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after 60 years, government co-contribution for eligible subscribers.',
    benefitsTranslations: {
      en: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after 60 years, government co-contribution for eligible subscribers.',
      hi: '60 वर्ष के बाद ₹1,000 से ₹5,000 की गारंटीड मासिक पेंशन, पात्र ग्राहकों के लिए सरकारी सह-योगदान।',
      te: '60 సంవత్సరాల తర్వాత ₹1,000 నుండి ₹5,000 వరకు హామీ నెలవారీ పెన్షన్, అర్హత కలిగిన చందాదారులకు ప్రభుత్వ సహ-సహకారం.',
      ta: '60 ஆண்டுகளுக்குப் பிறகு ₹1,000 முதல் ₹5,000 வரை உத்தரவாதமான மாதாந்திர ஓய்வூதியம், தகுதியான சந்தாதாரர்களுக்கு அரசாங்க இணை பங்களிப்பு.',
      mr: '60 वर्षांनंतर ₹1,000 ते ₹5,000 ची हमी मासिक पेन्शन, पात्र सदस्यांसाठी सरकारी सह-योगदान.',
      bn: '60 বছরের পরে ₹1,000 থেকে ₹5,000 গ্যারান্টিযুক্ত মাসিক পেনশন, যোগ্য গ্রাহকদের জন্য সরকারি সহ-অবদান।',
      kn: '60 ವರ್ಷಗಳ ನಂತರ ₹1,000 ರಿಂದ ₹5,000 ವರೆಗೆ ಖಾತರಿಪಡಿಸಿದ ಮಾಸಿಕ ಪಿಂಚಣಿ, ಅರ್ಹ ಚಂದಾದಾರರಿಗೆ ಸರ್ಕಾರದ ಸಹ-ಕೊಡುಗೆ.',
    },
    category: 'Pension',
    department: 'Ministry of Finance',
  },
  {
    id: 'sukanya-samriddhi',
    name: 'Sukanya Samriddhi Yojana (SSY)',
    nameTranslations: {
      en: 'Sukanya Samriddhi Yojana (SSY)',
      hi: 'सुकन्या समृद्धि योजना (एसएसवाई)',
      te: 'సుకన్య సమృద్ధి యోజన (SSY)',
      ta: 'சுகன்யா சம்ரித்தி யோஜனா (SSY)',
      mr: 'सुकन्या समृद्धी योजना (एसएसवाय)',
      bn: 'সুকন্যা সমৃদ্ধি যোজনা (SSY)',
      kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
    },
    description: 'Savings scheme for girl child providing high interest rates and tax benefits for education and marriage expenses.',
    descriptionTranslations: {
      en: 'Savings scheme for girl child providing high interest rates and tax benefits for education and marriage expenses.',
      hi: 'बालिकाओं के लिए बचत योजना जो शिक्षा और विवाह खर्चों के लिए उच्च ब्याज दरें और कर लाभ प्रदान करती है।',
      te: 'విద్య మరియు వివాహ ఖర్చులకు అధిక వడ్డీ రేట్లు మరియు పన్ను ప్రయోజనాలను అందించే బాలికల కోసం పొదుపు పథకం.',
      ta: 'கல்வி மற்றும் திருமண செலவுகளுக்கு அதிக வட்டி விகிதங்கள் மற்றும் வரி சலுகைகளை வழங்கும் பெண் குழந்தைகளுக்கான சேமிப்பு திட்டம்.',
      mr: 'शिक्षण आणि विवाह खर्चासाठी उच्च व्याज दर आणि कर लाभ प्रदान करणारी मुलींसाठी बचत योजना.',
      bn: 'শিক্ষা এবং বিবাহ খরচের জন্য উচ্চ সুদের হার এবং কর সুবিধা প্রদান করে মেয়ে শিশুদের জন্য সঞ্চয় প্রকল্প।',
      kn: 'ಶಿಕ್ಷಣ ಮತ್ತು ಮದುವೆ ಖರ್ಚುಗಳಿಗೆ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ದರಗಳು ಮತ್ತು ತೆರಿಗೆ ಪ್ರಯೋಜನಗಳನ್ನು ಒದಗಿಸುವ ಹೆಣ್ಣು ಮಗುವಿಗೆ ಉಳಿತಾಯ ಯೋಜನೆ.',
    },
    eligibility: {
      minAge: 0,
      maxAge: 10,
      gender: ['Female'],
    },
    benefits: 'High interest rate (currently 8.2%), tax exemption under Section 80C, maturity amount fully tax-free.',
    benefitsTranslations: {
      en: 'High interest rate (currently 8.2%), tax exemption under Section 80C, maturity amount fully tax-free.',
      hi: 'उच्च ब्याज दर (वर्तमान में 8.2%), धारा 80सी के तहत कर छूट, परिपक्वता राशि पूरी तरह से कर मुक्त।',
      te: 'అధిక వడ్డీ రేటు (ప్రస్తుతం 8.2%), సెక్షన్ 80C కింద పన్ను మినహాయింపు, పరిపక్వత మొత్తం పూర్తిగా పన్ను రహితం.',
      ta: 'அதிக வட்டி விகிதம் (தற்போது 8.2%), பிரிவு 80C இன் கீழ் வரி விலக்கு, முதிர்வு தொகை முழுவதும் வரி இல்லாதது.',
      mr: 'उच्च व्याज दर (सध्या 8.2%), कलम 80सी अंतर्गत कर सूट, परिपक्वता रक्कम पूर्णपणे करमुक्त.',
      bn: 'উচ্চ সুদের হার (বর্তমানে 8.2%), ধারা 80C এর অধীনে কর ছাড়, পরিপক্কতা পরিমাণ সম্পূর্ণ করমুক্ত।',
      kn: 'ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ದರ (ಪ್ರಸ್ತುತ 8.2%), ವಿಭಾಗ 80C ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ವಿನಾಯಿತಿ, ಪರಿಪಕ್ವತೆ ಮೊತ್ತ ಸಂಪೂರ್ಣವಾಗಿ ತೆರಿಗೆ ಮುಕ್ತ.',
    },
    category: 'Savings',
    department: 'Ministry of Finance',
  },
];

export function filterSchemesByEligibility(
  schemes: Scheme[],
  age: number,
  gender: 'Male' | 'Female' | 'Other',
  state?: string
): Scheme[] {
  return schemes.filter((scheme) => {
    const { eligibility } = scheme;
    
    if (eligibility.minAge !== undefined && age < eligibility.minAge) {
      return false;
    }
    
    if (eligibility.maxAge !== undefined && age > eligibility.maxAge) {
      return false;
    }
    
    if (eligibility.gender && !eligibility.gender.includes(gender)) {
      return false;
    }
    
    if (eligibility.states && state && !eligibility.states.includes(state)) {
      return false;
    }
    
    return true;
  });
}
