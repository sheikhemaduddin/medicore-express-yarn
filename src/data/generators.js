const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pickN = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);
const pad = (n, len = 3) => String(n).padStart(len, "0");
const dateOffset = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
};

const FIRST = ["James","Maria","Robert","Linda","Michael","Sarah","David","Emily","William","Jessica","Richard","Ashley","Joseph","Amanda","Thomas","Jennifer","Charles","Elizabeth","Daniel","Michelle","Matthew","Laura","Anthony","Stephanie","Mark","Rebecca","Donald","Sharon","Steven","Cynthia","Paul","Kathleen","Andrew","Amy","Joshua","Angela","Kenneth","Melissa","Kevin","Deborah","Brian","Dorothy","George","Lisa","Edward","Nancy","Ronald","Karen","Timothy","Betty","Jason","Helen","Jeffrey","Sandra","Ryan","Donna","Jacob","Carol","Gary","Ruth","Nicholas","Sharon","Eric","Michelle","Jonathan","Laura","Stephen","Emily","Larry","Kimberly","Justin","Deborah","Scott","Amy","Brandon","Angela","Benjamin","Ashley","Samuel","Brenda","Raymond","Emma","Gregory","Olivia","Frank","Sophia","Alexander","Isabella","Patrick","Mia","Jack","Charlotte","Dennis","Amelia","Jerry","Harper","Tyler","Evelyn","Aaron","Abigail","Jose","Emily","Adam","Elizabeth","Nathan","Sofia","Henry","Avery","Douglas","Ella","Zachary","Scarlett","Peter","Grace","Kyle","Chloe","Noah","Victoria","Ethan","Riley","Jeremy","Aria","Keith","Lily","Roger","Aurora","Terry","Zoey","Gerald","Penelope","Carl","Layla","Arthur","Riley","Lawrence","Nora","Sean","Camila","Christian","Hannah","Albert","Lillian","Joe","Addison","Ethan","Eleanor","Wayne","Natalie","Ralph","Luna","Roy","Savannah","Eugene","Brooklyn","Louis","Leah","Philip","Zoe","Johnny","Stella","Bobby","Hazel","Howard","Ellie","Harry","Paisley","Vincent","Audrey","Bruce","Skylar","Alan","Violet","Juan","Claire","Russell","Bella","Willie","Lucy","Gabriel","Anna","Logan","Caroline","Randy","Genesis","Wayne","Aaliyah","Roy","Kennedy","Ralph","Kinsley","Eugene","Allison","Louis","Maya","Philip","Willow","Johnny","Naomi","Bobby","Elena","Howard","Sarah","Harry","Ariana","Vincent","Allison","Bruce","Gabriella","Alan","Alice","Russell","Madelyn","Willie","Cora","Gabriel","Ruby","Logan","Eva","Randy","Serenity","Wayne","Autumn","Roy","Adeline","Ralph","Hailey","Eugene","Gianna","Louis","Valentina","Philip","Isla","Johnny","Eliana","Bobby","Quinn","Howard","Nevaeh","Harry","Ivy","Vincent","Sadie","Bruce","Piper","Alan","Lydia","Russell","Alexa","Willie","Josephine","Gabriel","Emilia","Logan","Arianna","Randy","Peyton","Wayne","Paisley","Roy","Everly","Ralph","Madeline","Eugene","Aubrey","Louis","Brooklynn","Philip","Julia","Johnny","Sophie","Bobby","Delilah","Howard","Isabelle","Harry","Nova","Vincent","Emery","Bruce","Iris","Alan","Jade","Russell","Liliana","Willie","Mariah","Gabriel","Jasmine","Logan","Melody","Randy","Rose","Wayne","Iris","Roy","Lyla","Ralph","Margaret","Eugene","Laila","Louis","Adalynn","Philip","Rylee","Johnny","Adalyn","Bobby","Katherine","Howard","Arya","Harry","Norah","Vincent","Presley","Bruce","Alaina","Alan","Catalina","Russell","Adriana","Willie","Cecilia","Gabriel","Juliana","Logan","Mckenzie","Randy","Payton","Wayne","Jane","Roy","Raelyn","Ralph","Lila","Eugene","Adrianna","Louis","Lola","Philip","Alana","Johnny","Mckenna","Bobby","Angie","Howard","Miriam","Harry","Alivia","Vincent","Anastasia","Bruce","Charlee","Alan","Bianca","Russell","Lilliana","Willie","Kali","Gabriel","Maeve","Logan","Maggie","Randy","Esme","Wayne","Sage","Roy","Daphne","Ralph","Lyra","Eugene","Fiona","Louis","Mabel","Philip","Rosalie","Johnny","Sienna","Bobby","Tessa","Howard","Vera","Harry","Willa","Vincent","Zara","Bruce","Ada","Alan","Clementine","Russell","Della","Willie","Eloise","Gabriel","Flora","Logan","Gemma","Randy","Hattie","Wayne","Helena","Roy","Imogen","Ralph","Juno","Eugene","Keira","Louis","Lena","Philip","Mae","Johnny","Nell","Bobby","Opal","Howard","Pearl","Harry","Quinn","Vincent","Rhea","Bruce","Sasha","Alan","Talia","Russell","Uma","Willie","Vera","Gabriel","Wren","Logan","Xena","Randy","Yara","Wayne","Zelda"];
const LAST = ["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez","Hernandez","Lopez","Gonzalez","Wilson","Anderson","Thomas","Taylor","Moore","Jackson","Martin","Lee","Perez","Thompson","White","Harris","Sanchez","Clark","Ramirez","Lewis","Robinson","Walker","Young","Allen","King","Wright","Scott","Torres","Nguyen","Hill","Flores","Green","Adams","Nelson","Baker","Hall","Rivera","Campbell","Mitchell","Carter","Roberts","Gomez","Phillips","Evans","Turner","Diaz","Parker","Cruz","Edwards","Collins","Reyes","Stewart","Morris","Morales","Murphy","Cook","Rogers","Gutierrez","Ortiz","Morgan","Cooper","Peterson","Bailey","Reed","Kelly","Howard","Ramos","Kim","Cox","Ward","Richardson","Watson","Brooks","Chavez","Wood","James","Bennett","Gray","Mendoza","Ruiz","Hughes","Price","Alvarez","Castillo","Sanders","Patel","Myers","Long","Ross","Foster","Jimenez","Powell","Jenkins","Perry","Russell","Sullivan","Bell","Coleman","Butler","Henderson","Barnes","Gonzales","Fisher","Vasquez","Simmons","Romero","Jordan","Patterson","Alexander","Hamilton","Graham","Reynolds","Griffin","Wallace","Moreno","West","Cole","Hayes","Bryant","Herrera","Gibson","Ellis","Tran","Medina","Aguilar","Stevens","Murray","Ford","Castro","Marshall","Owens","Harrison","Fernandez","Mcdonald","Woods","Washington","Kennedy","Wells","Vargas","Henry","Chen","Freeman","Webb","Tucker","Guzman","Burns","Crawford","Olson","Simpson","Porter","Hunter","Gordon","Mendez","Silva","Shaw","Snyder","Mason","Dixon","Munoz","Hunt","Hicks","Holmes","Palmer","Wagner","Black","Robertson","Boyd","Rose","Stone","Salazar","Fox","Warren","Mills","Meyer","Rice","Schmidt","Garza","Daniels","Ferguson","Nichols","Stephens","Soto","Weaver","Ryan","Gardner","Payne","Grant","Dunn","Kelley","Spencer","Hawkins","Arnold","Pierce","Vazquez","Hansen","Peters","Santos","Hart","Bradley","Knight","Elliott","Cunningham","Duncan","Armstrong","Hudson","Carroll","Lane","Riley","Andrews","Alvarado","Ray","Delgado","Berry","Perkins","Hoffman","Johnston","Matthews","Pena","Richards","Wheeler","Larson","Carlson","Harper","George","Greene","Burke","Guzman","Morrison","Jacobs","Obrien","Lawson","Franklin","Lynch","Bishop","Carr","Salazar","Austin","Mendez","Gilbert","Jensen","Williamson","Montgomery","Harvey","Oliver","Howell","Dean","Hanson","Weber","Garrett","Sims","Burton","Fuller","Soto","Mccoy","Welch","Chen","Schultz","Walters","Reid","Fields","Walsh","Little","Fowler","Bowman","Davidson","May","Day","Schneider","Newman","Brewer","Lucas","Holland","Wong","Stanley","Banks","Santos","Curtis","Pearson","Delgado","Valdez","Pena","Rios","Douglas","Sandoval","Barrett","Hopkins","Keller","Guerrero","Stanley","Bates","Alvarado","Beck","Ortega","Wade","Estrada","Contreras","Barnett","Caldwell","Santiago","Lambert","Powers","Chambers","Nunez","Craig","Leonard","Lowe","Rhodes","Byrd","Gregory","Shelton","Frazier","Becker","Maldonado","Carr","Townsend","Chandler","Blair","Cross","Simon","Dennis","Oconnor","Quinn","Gross","Navarro","Moss","Fitzgerald","Doyle","Mclaughlin","Rojas","Rodgers","Stevenson","Singh","Yang","Figueroa","Harmon","Newton","Paul","Manning","Garner","Mcgee","Reese","Francis","Burgess","Adkins","Goodman","Curry","Brady","Christensen","Potter","Walton","Goodwin","Mullins","Molina","Webster","Fischer","Campos","Avila","Sherman","Todd","Chang","Blake","Malone","Wolf","Hodges","Juarez","Gill","Farmer","Hines","Gallagher","Durham","Wall","Barr","Mckee","Bauer","Rivers","Everett","Bradshaw","Pugh","Velez","Rush","Estes","Dodson","Morse","Sheppard","Weeks","Camacho","Bean","Barron","Livingston","Middleton","Spears","Branch","Blevins","Chen","Kerr","Mcconnell","Hat  hen","Hatfield","Harding","Ashley","Solis","Herman","Frost","Giles","Blackburn","William","Pennington","Woodward","Finley","Mcintosh","Koch","Best","Solomon","Mccall","Leach","Odonnell","Kline","Barry","York","Knox","Gentry","Marks","Russo","Underwood","Bean","Buck","Barrera","Velazquez","Le","Bauer","Rivers","Everett","Bradshaw","Pugh","Velez","Rush","Estes","Dodson","Morse","Sheppard","Weeks","Camacho","Bean","Barron","Livingston","Middleton","Spears","Branch","Blevins","Chen","Kerr","Mcconnell","Hatfield","Harding","Ashley","Solis","Herman","Frost","Giles","Blackburn","William","Pennington","Woodward","Finley","Mcintosh","Koch","Best","Solomon","Mccall","Leach","Odonnell","Kline","Barry","York","Knox","Gentry","Marks","Russo","Underwood"];

const WARDS = [
  { id: "W01", name: "ICU", total: 24, floor: 4, facility: "Main Campus" },
  { id: "W02", name: "Cardiology", total: 32, floor: 3, facility: "Main Campus" },
  { id: "W03", name: "General Medicine", total: 48, floor: 2, facility: "Main Campus" },
  { id: "W04", name: "Maternity", total: 20, floor: 5, facility: "Main Campus" },
  { id: "W05", name: "Orthopedics", total: 28, floor: 3, facility: "Main Campus" },
  { id: "W06", name: "Oncology", total: 16, floor: 6, facility: "Main Campus" },
  { id: "W07", name: "Pediatrics", total: 24, floor: 2, facility: "Main Campus" },
  { id: "W08", name: "Emergency", total: 36, floor: 1, facility: "Main Campus" },
  { id: "W09", name: "Surgery Recovery", total: 20, floor: 4, facility: "Main Campus" },
  { id: "W10", name: "Neurology", total: 18, floor: 5, facility: "North Wing" },
  { id: "W11", name: "Psychiatry", total: 14, floor: 3, facility: "North Wing" },
  { id: "W12", name: "Rehabilitation", total: 22, floor: 1, facility: "South Pavilion" },
];

const SPECIALTIES = [
  { name: "Cardiology", dept: "Cardiology" },
  { name: "Internal Medicine", dept: "General Medicine" },
  { name: "Obstetrics", dept: "Maternity" },
  { name: "Orthopedics", dept: "Orthopedics" },
  { name: "Oncology", dept: "Oncology" },
  { name: "Pediatrics", dept: "Pediatrics" },
  { name: "Neurology", dept: "Neurology" },
  { name: "Emergency Medicine", dept: "Emergency" },
  { name: "General Surgery", dept: "Surgery" },
  { name: "Radiology", dept: "Radiology" },
  { name: "Anesthesiology", dept: "Surgery" },
  { name: "Psychiatry", dept: "Psychiatry" },
  { name: "Pulmonology", dept: "General Medicine" },
  { name: "Nephrology", dept: "General Medicine" },
  { name: "Dermatology", dept: "Outpatient" },
];

const CONDITIONS = ["Hypertension","Type 2 Diabetes","Pneumonia","COPD","Atrial Fibrillation","Heart Failure","Fracture","Osteoarthritis","Breast Cancer","Lymphoma","Stroke","Seizure Disorder","Depression","Anxiety","Asthma","CKD Stage 3","Appendicitis","Gallstones","UTI","Migraine","Hypothyroidism","Anemia","GERD","Obesity","Sleep Apnea","Rheumatoid Arthritis","Psoriasis","Hepatitis C","HIV","Post-op recovery","Pregnancy","Pre-eclampsia","Neonatal jaundice","Pediatric asthma","Sports injury","Spinal stenosis","Diabetic neuropathy","DVT","Pulmonary embolism","Sepsis","Acute MI","Angina","Arrhythmia","Valve disease","Liver cirrhosis","Pancreatitis","Colitis","Crohn's disease","Ulcerative colitis","IBS"];
const ALLERGIES = ["Penicillin","Sulfa","Codeine","NSAIDs","Latex","Aspirin","Morphine","Iodine","Shellfish","Peanuts","Eggs","Bee stings","Contrast dye","Vancomycin","Cephalosporins"];
const BLOOD_TYPES = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
const STATUSES = ["admitted","critical","stable","outpatient","discharged","observation"];
const LAB_TESTS = ["CBC","CMP","Lipid Panel","HbA1c","TSH","Urinalysis","PT/INR","D-Dimer","Troponin","BNP","Blood Culture","ABG","Liver Panel","Renal Panel","CRP","ESR","Ferritin","Vitamin D","PSA","Mammogram Marker","HCG","Glucose","Coagulation Panel"];
const IMAGING = ["Chest X-Ray","CT Head","CT Abdomen","MRI Brain","MRI Spine","Ultrasound Abdomen","Mammography","DEXA Scan","Echocardiogram","PET Scan","Fluoroscopy","Nuclear Medicine","Angiography","Bone Scan","CT Angiography"];
const DRUGS = ["Lisinopril 10mg","Metformin 500mg","Amoxicillin 500mg","Aspirin 75mg","Atorvastatin 20mg","Omeprazole 20mg","Levothyroxine 50mcg","Amlodipine 5mg","Metoprolol 25mg","Furosemide 40mg","Warfarin 5mg","Insulin Glargine","Albuterol Inhaler","Prednisone 10mg","Gabapentin 300mg","Sertraline 50mg","Tramadol 50mg","Oxycodone 5mg","Morphine 10mg","Vancomycin 1g","Heparin 5000u","Piperacillin-Tazobactam","Ceftriaxone 1g","Diazepam 5mg","Lorazepam 1mg","Hydrocortisone 100mg","Epinephrine 1mg","Nitroglycerin 0.4mg","Clopidogrel 75mg","Losartan 50mg","Carvedilol 6.25mg","Spironolactone 25mg","Digoxin 0.25mg","Diltiazem 120mg","Pantoprazole 40mg","Ondansetron 4mg","Acetaminophen 500mg","Ibuprofen 400mg","Ciprofloxacin 500mg","Azithromycin 250mg"];
const SUPPLIES = ["Surgical Gloves (Box)","N95 Masks (Box)","IV Catheter 18G","IV Catheter 20G","Syringe 10ml","Syringe 5ml","Foley Catheter","Central Line Kit","Defibrillator Pads","ECG Electrodes","Gauze Pads","Bandages","Surgical Sutures","Scalpel Blades","Blood Collection Tubes","Urinalysis Strips","Oxygen Cannula","Ventilator Circuit","Wheelchair","Hospital Bed Linens","Patient Gown","Wheelchair Cushion","Crutches","Walker","Surgical Drape","Sterile Water 500ml","Saline 0.9% 1L","Heparin Lock","Tourniquet","Stethoscope","Pulse Oximeter Probe","Thermometer Probe Covers"];

function generateDoctors(count = 18) {
  return Array.from({ length: count }, (_, i) => {
    const spec = SPECIALTIES[i % SPECIALTIES.length];
    const fn = pick(["Dr. Sarah","Dr. Marcus","Dr. Aisha","Dr. James","Dr. Elena","Dr. Raj","Dr. Mei","Dr. Carlos","Dr. Fatima","Dr. David","Dr. Priya","Dr. Michael","Dr. Anna","Dr. Robert","Dr. Lisa","Dr. Thomas","Dr. Nina","Dr. Omar"]);
    const ln = pick(LAST);
    return {
      id: `D${pad(i + 1)}`,
      name: `${fn} ${ln}`,
      specialty: spec.name,
      dept: spec.dept,
      license: `MD-${1000 + i}`,
      phone: `ext.${2200 + i}`,
      schedule: pick(["Mon-Fri 8AM-5PM","Mon-Thu 9AM-6PM","24/7 on-call","Tue-Sat 8AM-4PM","Mon-Wed-Fri 7AM-3PM","Rotating shifts"]),
      patients: Math.floor(Math.random() * 12) + 1,
      experience: Math.floor(Math.random() * 25) + 3,
      facility: pick(["Main Campus","North Wing","South Pavilion"]),
      status: pick(["on_duty","on_duty","on_duty","off_duty","on_call"]),
      email: `doctor${i + 1}@medicore.com`,
    };
  });
}

function generatePatients(count = 60, doctors) {
  const wardNames = WARDS.map(w => w.name);
  return Array.from({ length: count }, (_, i) => {
    const fn = FIRST[i % FIRST.length];
    const ln = LAST[i % LAST.length];
    const ward = pick(wardNames);
    const status = i < 8 ? pick(["admitted","critical","stable"]) : pick(STATUSES);
    const admitted = ["admitted","critical","stable","observation"].includes(status);
    const prefix = ward.substring(0, 1).toUpperCase();
    return {
      id: `P${pad(i + 1)}`,
      mrn: `MRN-${10001 + i}`,
      firstName: fn,
      lastName: ln,
      dob: `${1950 + Math.floor(Math.random() * 50)}-${pad(Math.floor(Math.random() * 12) + 1, 2)}-${pad(Math.floor(Math.random() * 28) + 1, 2)}`,
      gender: pick(["M","F"]),
      bloodType: pick(BLOOD_TYPES),
      phone: `555-${pad(Math.floor(Math.random() * 9000) + 1000, 4)}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@email.com`,
      address: `${Math.floor(Math.random() * 999) + 1} ${pick(["Oak","Elm","Pine","Cedar","Maple","Birch"])} ${pick(["St","Ave","Rd","Ln","Dr"])}, NY`,
      ward,
      bed: admitted ? `${prefix}-${pad(Math.floor(Math.random() * 30) + 1, 2)}` : null,
      status,
      admittedAt: admitted ? dateOffset(-Math.floor(Math.random() * 14)) : null,
      allergies: Math.random() > 0.6 ? pickN(ALLERGIES, Math.floor(Math.random() * 2) + 1) : [],
      conditions: pickN(CONDITIONS, Math.floor(Math.random() * 3) + 1),
      doctorId: pick(doctors).id,
      facility: pick(["Main Campus","North Wing","South Pavilion"]),
      insuranceProvider: pick(["BlueCross","Aetna","UnitedHealth","Cigna","Medicare","Medicaid","Humana","Kaiser"]),
      emergencyContact: `${pick(FIRST)} ${pick(LAST)} · ${pick(["Spouse","Parent","Sibling","Child"])} · 555-${pad(Math.floor(Math.random() * 9000) + 1000, 4)}`,
    };
  });
}

function generateAppointments(count, patients, doctors) {
  const types = ["Follow-up","Check-up","Consultation","Post-op","Physical Therapy","Lab Review","Pre-op","Discharge","New Patient","Specialist Referral","Telehealth","Emergency Follow-up"];
  return Array.from({ length: count }, (_, i) => ({
    id: `A${pad(i + 1)}`,
    patientId: pick(patients).id,
    doctorId: pick(doctors).id,
    type: pick(types),
    date: dateOffset(Math.floor(Math.random() * 14) - 3),
    time: `${pad(Math.floor(Math.random() * 8) + 8, 2)}:${pick(["00","15","30","45"])}`,
    duration: pick([15, 20, 30, 45, 60]),
    status: pick(["scheduled","scheduled","completed","in_progress","cancelled","no_show"]),
    notes: pick(["Routine visit","Medication review","Post-surgical assessment","Symptom evaluation","Annual physical","Specialist consultation",""]),
    facility: pick(["Main Campus","North Wing","South Pavilion"]),
  }));
}

function generatePrescriptions(count, patients, doctors) {
  return Array.from({ length: count }, (_, i) => ({
    id: `RX${pad(i + 1)}`,
    patientId: pick(patients).id,
    doctorId: pick(doctors).id,
    drug: pick(DRUGS),
    frequency: pick(["Once daily","Twice daily","Three times daily","Every 4 hours","Every 6 hours","As needed","Weekly"]),
    duration: pick(["7 days","10 days","30 days","60 days","90 days","Ongoing"]),
    instructions: pick(["Take with water","Take with meals","Take before bed","Take on empty stomach","Do not crush","Complete full course"]),
    status: pick(["active","active","active","completed","cancelled","pending_refill"]),
    issuedAt: dateOffset(-Math.floor(Math.random() * 30)),
    pharmacyStatus: pick(["dispensed","pending","partial","ready"]),
  }));
}

function generateBilling(count, patients) {
  const items = [
    { desc: "Room & Board", amount: () => Math.floor(300 + Math.random() * 700) * Math.floor(1 + Math.random() * 10) },
    { desc: "Consultation", amount: () => Math.floor(200 + Math.random() * 400) },
    { desc: "Lab tests", amount: () => Math.floor(150 + Math.random() * 600) },
    { desc: "Imaging", amount: () => Math.floor(400 + Math.random() * 1200) },
    { desc: "Medications", amount: () => Math.floor(80 + Math.random() * 500) },
    { desc: "Surgery", amount: () => Math.floor(5000 + Math.random() * 15000) },
    { desc: "Emergency visit", amount: () => Math.floor(800 + Math.random() * 2000) },
    { desc: "Physical therapy", amount: () => Math.floor(100 + Math.random() * 300) * Math.floor(1 + Math.random() * 6) },
  ];
  return Array.from({ length: count }, (_, i) => {
    const billItems = pickN(items, Math.floor(Math.random() * 4) + 2).map(it => ({ desc: it.desc, amount: it.amount() }));
    const total = billItems.reduce((s, it) => s + it.amount, 0);
    return {
      id: `B${pad(i + 1)}`,
      patientId: pick(patients).id,
      items: billItems,
      total,
      status: pick(["pending","partial","paid","pending","overdue","submitted"]),
      insuranceCoverage: pick([60, 70, 80, 85, 90, 95]),
      dueDate: dateOffset(Math.floor(Math.random() * 30) + 7),
      claimId: Math.random() > 0.3 ? `CLM-${10000 + i}` : null,
    };
  });
}

function generateLabOrders(count, patients, doctors) {
  const priorities = ["routine","urgent","stat"];
  const statuses = ["ordered","collected","processing","completed","cancelled"];
  return Array.from({ length: count }, (_, i) => {
    const test = pick(LAB_TESTS);
    const status = pick(statuses);
    return {
      id: `LAB${pad(i + 1)}`,
      patientId: pick(patients).id,
      orderedBy: pick(doctors).id,
      test,
      priority: pick(priorities),
      status,
      orderedAt: dateOffset(-Math.floor(Math.random() * 7)),
      completedAt: status === "completed" ? dateOffset(-Math.floor(Math.random() * 3)) : null,
      results: status === "completed" ? generateLabResult(test) : null,
      facility: pick(["Main Campus","North Wing","South Pavilion"]),
    };
  });
}

function generateLabResult(test) {
  const results = {
    CBC: { WBC: "7.2 K/uL", RBC: "4.8 M/uL", Hgb: "14.2 g/dL", Hct: "42%", Plt: "245 K/uL" },
    CMP: { Glucose: "98 mg/dL", BUN: "15 mg/dL", Creatinine: "0.9 mg/dL", Na: "140 mEq/L", K: "4.1 mEq/L" },
    Troponin: { Troponin_I: pick(["<0.01 ng/mL (Normal)","0.04 ng/mL (Elevated)","0.12 ng/mL (Critical)"]) },
    "Lipid Panel": { Total_Chol: "195 mg/dL", LDL: "110 mg/dL", HDL: "52 mg/dL", Trig: "145 mg/dL" },
  };
  return results[test] || { Result: pick(["Normal","Abnormal","Borderline","Critical"]), Value: `${(Math.random() * 100).toFixed(1)}`, Unit: "units", Flag: pick(["","H","L","CRIT"]) };
}

function generateRadiology(count, patients, doctors) {
  return Array.from({ length: count }, (_, i) => {
    const modality = pick(IMAGING);
    const status = pick(["scheduled","in_progress","completed","reported","cancelled"]);
    return {
      id: `RAD${pad(i + 1)}`,
      patientId: pick(patients).id,
      orderedBy: pick(doctors).id,
      modality,
      bodyPart: pick(["Chest","Head","Abdomen","Spine","Pelvis","Extremity","Heart","Breast"]),
      status,
      priority: pick(["routine","urgent","stat"]),
      scheduledAt: dateOffset(Math.floor(Math.random() * 5)),
      reportedAt: ["completed","reported"].includes(status) ? dateOffset(-Math.floor(Math.random() * 2)) : null,
      findings: status === "reported" ? pick(["No acute findings","Mild infiltrate noted","Fracture identified","Mass requiring follow-up","Normal study","Degenerative changes","Effusion present","Consolidation in lower lobe"]) : null,
      radiologist: pick(["Dr. Kim Radiologist","Dr. Patel Imaging","Dr. Wong Radiology","Dr. Singh Neuroradiology"]),
    };
  });
}

function generatePharmacyInventory() {
  return DRUGS.map((drug, i) => ({
    id: `PH${pad(i + 1)}`,
    drug,
    category: pick(["Cardiovascular","Antibiotic","Analgesic","Psychiatric","Endocrine","Respiratory","Oncology","Emergency"]),
    stock: Math.floor(Math.random() * 500) + 50,
    reorderLevel: 100,
    unit: pick(["tablets","vials","units","bottles","ampules"]),
    expiryDate: dateOffset(Math.floor(Math.random() * 365) + 30),
    supplier: pick(["McKesson","Cardinal Health","AmerisourceBergen","Pfizer Direct","Generic Pharma Co"]),
    costPerUnit: +(Math.random() * 50 + 0.5).toFixed(2),
    location: pick(["Central Pharmacy","ICU Satellites","ED Cart","Oncology Unit","OR Pharmacy"]),
  }));
}

function generateAdmissions(count, patients) {
  return Array.from({ length: count }, (_, i) => {
    const patient = patients[i % patients.length];
    return {
      id: `ADM${pad(i + 1)}`,
      patientId: patient.id,
      type: pick(["emergency","elective","transfer","observation","maternity"]),
      ward: patient.ward,
      bed: patient.bed,
      admittedAt: patient.admittedAt || dateOffset(-Math.floor(Math.random() * 10)),
      dischargedAt: patient.status === "discharged" ? dateOffset(-Math.floor(Math.random() * 3)) : null,
      status: patient.status === "discharged" ? "discharged" : pick(["active","active","pending_discharge","transfer_pending"]),
      admittingPhysician: patient.doctorId,
      diagnosis: pick(CONDITIONS),
      acuity: pick(["low","medium","high","critical"]),
    };
  });
}

function generateInventory() {
  return SUPPLIES.map((name, i) => ({
    id: `INV${pad(i + 1)}`,
    name,
    category: pick(["Consumables","Equipment","Surgical","Diagnostic","PPE","Mobility"]),
    stock: Math.floor(Math.random() * 200) + 20,
    reorderLevel: Math.floor(Math.random() * 30) + 10,
    unit: pick(["box","each","pack","case","unit"]),
    location: pick(["Central Supply","ICU","ED","OR","Ward Stock","Pharmacy"]),
    lastRestocked: dateOffset(-Math.floor(Math.random() * 14)),
    supplier: pick(["MedSupply Co","HealthPro","Surgical Direct","Global Medical"]),
    costPerUnit: +(Math.random() * 100 + 1).toFixed(2),
  }));
}

function generateEmergencyCases(count, patients) {
  const triage = ["ESI-1","ESI-2","ESI-3","ESI-4","ESI-5"];
  const complaints = ["Chest pain","Shortness of breath","Abdominal pain","Head injury","Fracture","Stroke symptoms","Allergic reaction","Overdose","Seizure","Burn","Laceration","Psychiatric crisis","Pediatric fever","Pregnancy complications","Back pain"];
  return Array.from({ length: count }, (_, i) => ({
    id: `ED${pad(i + 1)}`,
    patientId: pick(patients).id,
    triageLevel: pick(triage),
    chiefComplaint: pick(complaints),
    arrivalTime: new Date(Date.now() - Math.floor(Math.random() * 8) * 3600000).toISOString(),
    status: pick(["waiting","triaged","in_treatment","admitted","discharged","transferred","left_ama"]),
    assignedTo: pick(["Dr. Emergency Team A","Dr. Emergency Team B","NP Johnson","PA Martinez"]),
    bed: pick(["ED-01","ED-02","ED-03","ED-04","ED-05","ED-06","ED-07","ED-08","Trauma-1","Trauma-2",null]),
    vitalsStable: Math.random() > 0.3,
  }));
}

function generateClaims(count, patients, billing) {
  return billing.filter(b => b.claimId).slice(0, count).map((b, i) => ({
    id: b.claimId,
    billId: b.id,
    patientId: b.patientId,
    provider: pick(patients).insuranceProvider,
    amount: b.total,
    approvedAmount: +(b.total * (b.insuranceCoverage / 100)).toFixed(2),
    status: pick(["submitted","processing","approved","partial","denied","appealed"]),
    submittedAt: dateOffset(-Math.floor(Math.random() * 20)),
    processedAt: Math.random() > 0.4 ? dateOffset(-Math.floor(Math.random() * 10)) : null,
    denialReason: null,
  }));
}

function generateSchedules(staff) {
  const shifts = ["Day 7AM-3PM","Evening 3PM-11PM","Night 11PM-7AM","On-call","Off"];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return staff.filter(s => ["doctor","nurse","pharmacist","lab_tech","radiologist"].includes(s.role)).map(s => ({
    staffId: s.id,
    name: s.name,
    role: s.role,
    dept: s.dept,
    week: days.map(d => ({ day: d, shift: pick(shifts) })),
  }));
}

function generateNotifications() {
  const types = [
    { type: "critical", msg: "Critical lab result flagged — Troponin elevated", module: "lab" },
    { type: "warning", msg: "ICU bed occupancy at 92%", module: "dashboard" },
    { type: "info", msg: "3 insurance claims pending review", module: "claims" },
    { type: "critical", msg: "Code Blue — ICU Room C-12", module: "emergency" },
    { type: "warning", msg: "Pharmacy stock low: Heparin 5000u", module: "pharmacy" },
    { type: "info", msg: "New admission — Emergency Dept", module: "admissions" },
    { type: "warning", msg: "Radiology report overdue — RAD0042", module: "radiology" },
    { type: "info", msg: "Staff schedule change — Night shift", module: "staff" },
    { type: "critical", msg: "Patient allergy alert — Penicillin", module: "patients" },
    { type: "warning", msg: "Equipment maintenance due — Ventilator V-03", module: "inventory" },
  ];
  return types.map((t, i) => ({
    id: `N${pad(i + 1)}`,
    ...t,
    read: i > 4,
    timestamp: new Date(Date.now() - i * 900000).toISOString(),
  }));
}

function generateAuditLog(count, staff) {
  const actions = ["VIEW","CREATE","UPDATE","DELETE","LOGIN","EXPORT","PRINT","APPROVE","DENY"];
  const resources = ["patient","appointment","prescription","billing","lab_order","radiology","admission","claim","staff","inventory"];
  return Array.from({ length: count }, (_, i) => {
    const user = pick(staff);
    return {
      id: `AUD${pad(i + 1)}`,
      userId: user.id,
      userName: user.name,
      role: user.role,
      action: pick(actions),
      resource: pick(resources),
      resourceId: `${pick(resources).toUpperCase().slice(0, 3)}-${Math.floor(Math.random() * 999)}`,
      ip: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      timestamp: new Date(Date.now() - i * 1800000).toISOString(),
      details: pick(["Record accessed","Record modified","Authentication event","Report generated","Permission check"]),
    };
  });
}

function generateEquipment() {
  const items = ["Ventilator","Patient Monitor","Defibrillator","Infusion Pump","ECG Machine","Ultrasound","X-Ray Portable","Wheelchair","Hospital Bed","Surgical Light","Anesthesia Machine","Dialysis Machine","CT Scanner","MRI Scanner","Lab Analyzer","Blood Gas Analyzer"];
  return items.map((name, i) => ({
    id: `EQ${pad(i + 1)}`,
    name,
    serialNumber: `SN-${100000 + i}`,
    location: pick(["ICU","ED","OR","Radiology","Lab","Ward","Maintenance"]),
    status: pick(["operational","operational","operational","maintenance","out_of_service"]),
    lastMaintenance: dateOffset(-Math.floor(Math.random() * 90)),
    nextMaintenance: dateOffset(Math.floor(Math.random() * 60) + 15),
    manufacturer: pick(["Philips","GE Healthcare","Siemens","Medtronic","Stryker","Baxter"]),
  }));
}

module.exports = {
  WARDS, SPECIALTIES, pick, pickN, pad, dateOffset,
  generateDoctors, generatePatients, generateAppointments, generatePrescriptions,
  generateBilling, generateLabOrders, generateRadiology, generatePharmacyInventory,
  generateAdmissions, generateInventory, generateEmergencyCases, generateClaims,
  generateSchedules, generateNotifications, generateAuditLog, generateEquipment,
};
