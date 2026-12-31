/*
  VIDYORA SETTINGS
  1. Replace whatsappNumber with your WhatsApp number including country code.
     India example: 919876543210 (no +, spaces or hyphens).
  2. Edit the sample books below. Set price in INR.
  3. Keep actual paid PDF files OFF this public website/repository.
*/
const VIDYORA_CONFIG = {
  whatsappNumber: "91XXXXXXXXXX",
  contactMessage: "Hello VIDYORA, I have a question about your e-books.",
  books: [
    {id:"bams-quick", title:"BAMS Anatomy Quick Revision", teTitle:"BAMS అనాటమీ త్వరిత పునశ్చరణ", category:"Ayurveda & BAMS", teCategory:"ఆయుర్వేదం & BAMS", description:"A concise revision companion for key anatomy topics.", teDescription:"ముఖ్యమైన అనాటమీ అంశాల కోసం సంక్షిప్త పునశ్చరణ పుస్తకం.", price:149, cover:"ANATOMY\\nQUICK REVISION", color:"#55736b"},
    {id:"rsbk-guide", title:"RSBK Practical Study Guide", teTitle:"RSBK ప్రాక్టికల్ స్టడీ గైడ్", category:"Ayurveda & BAMS", teCategory:"ఆయుర్వేదం & BAMS", description:"Organised practical-study notes and revision prompts.", teDescription:"ప్రాక్టికల్ చదువుకు క్రమబద్ధమైన నోట్స్ మరియు పునశ్చరణ అంశాలు.", price:199, cover:"RSBK\\nSTUDY GUIDE", color:"#8b5e53"},
    {id:"rrb-starter", title:"RRB Exam Starter Guide", teTitle:"RRB పరీక్ష ప్రారంభ గైడ్", category:"Competitive Exams", teCategory:"పోటీ పరీక్షలు", description:"A beginner-friendly study organiser for railway exam preparation.", teDescription:"రైల్వే పరీక్షల సిద్ధతకు ప్రారంభ స్థాయి స్టడీ ఆర్గనైజర్.", price:149, cover:"RRB\\nSTARTER", color:"#395b83"},
    {id:"gk-handbook", title:"General Knowledge Handbook", teTitle:"జనరల్ నాలెడ్జ్ హ్యాండ్‌బుక్", category:"Competitive Exams", teCategory:"పోటీ పరీక్షలు", description:"A compact GK learning resource. Check edition and coverage before ordering.", teDescription:"సంక్షిప్త GK అధ్యయన వనరు. ఆర్డర్‌కు ముందు ఎడిషన్ వివరాలు చూడండి.", price:99, cover:"GENERAL\\nKNOWLEDGE", color:"#9b7442"},
    {id:"growth-planner", title:"30-Day Productivity Planner", teTitle:"30 రోజుల ఉత్పాదకత ప్లానర్", category:"Self Development", teCategory:"వ్యక్తిగత అభివృద్ధి", description:"A practical planner for goals, habits and daily reflection.", teDescription:"లక్ష్యాలు, అలవాట్లు మరియు రోజువారీ సమీక్ష కోసం ప్లానర్.", price:79, cover:"30 DAY\\nGROWTH PLAN", color:"#765b91"},
    {id:"spoken-english", title:"Spoken English Starter", teTitle:"స్పోకెన్ ఇంగ్లీష్ ప్రారంభ పుస్తకం", category:"Language Learning", teCategory:"భాషా అభ్యాసం", description:"Everyday English practice prompts for beginners.", teDescription:"ప్రారంభ స్థాయి వారికి రోజువారీ ఇంగ్లీష్ అభ్యాస అంశాలు.", price:99, cover:"SPOKEN\\nENGLISH", color:"#9a596f"}
  ]
};