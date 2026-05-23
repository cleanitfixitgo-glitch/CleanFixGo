import React, { useMemo, useState } from "react";

const services = [
  { name: "Cleaning", icon: "🧹", estimate: "₱1,500–₱6,000 or ₱35–₱80/sqm", needsArea: true, fields: ["Area size in sqm", "Type of cleaning", "Client has own cleaning materials?"] },
  { name: "Deep Cleaning", icon: "🪣", estimate: "₱2,500–₱8,000", needsArea: true, fields: ["Area size in sqm", "Type of cleaning", "Number of rooms", "Number of cleaners"] },
  { name: "Post-Construction Cleaning", icon: "🏗️", estimate: "₱1,200–₱6,000 or ₱18–₱40/sqm", needsArea: true, fields: ["Area size in sqm", "Dust level", "Trash removal needed?", "Number of cleaners"] },
  { name: "Skilled Tilers", icon: "🔲", estimate: "₱300–₱650/sqm labor only depending on tile type and complexity", needsArea: true, fields: ["Area size in sqm", "Number of tiles", "Tile size", "Price of materials", "Number of workers"] },
  { name: "Mason", icon: "🧱", estimate: "₱350–₱750/sqm labor or ₱30–₱60/block labor only", needsArea: true, fields: ["Area size in sqm", "Type of work", "Price of materials", "Number of workers"] },
  { name: "Electrician", icon: "⚡", estimate: "₱300–₱5,000 depending on work", needsArea: false, fields: ["Type of work", "Type of damage", "Price of materials", "Number of electricians"] },
  { name: "Plumber", icon: "🔧", estimate: "₱300–₱5,000", needsArea: false, fields: ["Type of work", "Type of damage", "Price of materials", "Number of plumbers"] },
  { name: "Siphoning", icon: "🚛", estimate: "₱2,500–₱10,000", needsArea: false, fields: ["Type of area", "Tank size", "Tank condition"] },
  { name: "Clogged Drain", icon: "🚿", estimate: "₱800–₱3,500", needsArea: false, fields: ["Type of clog", "Type of damage", "Damage image", "Number of drains"] },
  { name: "Clogged Bowl", icon: "🚽", estimate: "₱800–₱3,500", needsArea: false, fields: ["Type of clog", "Type of damage", "Damage image", "Number of bowls"] },
  { name: "Carpentry", icon: "🪚", estimate: "₱1,500–₱20,000", needsArea: true, fields: ["Area size in sqm if needed", "Type of work", "Price of materials", "Number of carpenters"] },
  { name: "Furniture Assembly", icon: "🪑", estimate: "₱500–₱3,000", needsArea: false, fields: ["Furniture type", "Brand/model", "Tools needed?", "Preferred schedule"] },
  { name: "Door & Lock Repair", icon: "🚪", estimate: "₱500–₱3,500", needsArea: false, fields: ["Door or lock type", "Number of locks", "Issue/problem", "Damage image", "Preferred schedule"] },
  { name: "Locksmith", icon: "🗝️", estimate: "₱500–₱6,000 depending on lock type and emergency service", needsArea: false, fields: ["Type of lock", "Lock issue/problem", "Residential or vehicle", "Emergency service needed?", "Number of locks", "Damage image"] },
  { name: "Tutor & Lessons", icon: "📚", estimate: "₱700–₱5,000/session depending on lesson type, coach, and expertise", needsArea: false, fields: ["Subject or lesson", "Elementary or high school", "Online or face-to-face", "Number of students", "Beginner or advanced", "Preferred schedule"] },
  { name: "Swimming Lessons", icon: "🏊", estimate: "₱800–₱4,500/session", needsArea: false, fields: ["Student age", "Beginner or advanced", "Private or group lesson", "Pool location", "Preferred schedule"] },
  { name: "Driving Lessons", icon: "🚘", estimate: "₱1,500–₱6,000/session", needsArea: false, fields: ["Automatic or manual", "Student age", "Beginner or advanced", "Student has vehicle?", "Preferred schedule"] },
  { name: "Biking Lessons", icon: "🚴", estimate: "₱500–₱2,500/session", needsArea: false, fields: ["Student age", "Bike available?", "Beginner or advanced", "Private or group lesson", "Preferred schedule"] },
  { name: "Musical Instrument Lessons", icon: "🎼", estimate: "₱700–₱5,000/session", needsArea: false, fields: ["Instrument type", "Student level", "Online or face-to-face", "Private or group lesson", "Preferred schedule"] },
  { name: "Chambermaid", icon: "🛏️", estimate: "₱700–₱1,500/day", needsArea: false, fields: ["Number of days", "Stay-in or stay-out", "Tasks needed"] },
  { name: "Massage", icon: "💆", estimate: "₱500–₱2,500", needsArea: false, fields: ["Type of massage", "Duration", "Number of days"] },
  { name: "Aircon Cleaning", icon: "❄️", estimate: "₱600–₱1,500/unit", needsArea: false, fields: ["Type of unit", "Number of units", "Preferred schedule"] },
  { name: "Laundry Service", icon: "🧺", estimate: "₱35–₱80/kg machine wash, ₱50–₱120/kg handwash", needsArea: false, fields: ["Kilos", "Machine wash or handwash", "Pickup/delivery option"] },
  { name: "Ironing Service", icon: "👔", estimate: "₱10–₱30/piece", needsArea: false, fields: ["Number of clothes", "Clothing type", "Pickup/delivery option"] },
  { name: "Carwash", icon: "🚗", estimate: "₱150–₱600 depending on vehicle", needsArea: false, fields: ["Type of vehicle", "Wash package", "Preferred date/time"] },
  { name: "Motorcycle Wash", icon: "🏍️", estimate: "₱80–₱150", needsArea: false, fields: ["Motorcycle type", "Wash package", "Preferred date/time"] },
  { name: "Delivery Service", icon: "📦", estimate: "₱80–₱500 depending on distance/item size", needsArea: false, fields: ["Item to deliver", "Pickup location", "Drop-off location", "Item weight/size"] },
  { name: "Errand Service", icon: "🛒", estimate: "₱150–₱700", needsArea: false, fields: ["Errand type", "Pickup/buying location", "Delivery location", "Preferred time"] },
  { name: "Washing Machine Repair", icon: "🧰", estimate: "Diagnosis ₱350–₱700 • Minor repair ₱800–₱2,500 • Major repair ₱3,000–₱8,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Type: auto/semi", "Machine condition", "Number of units", "Damage image"] },
  { name: "Electric Fan Repair", icon: "🌀", estimate: "₱300–₱1,500", needsArea: false, fields: ["Issue/problem", "Fan type", "Brand", "Number of fans", "Damage image"] },
  { name: "Radio Repair", icon: "📻", estimate: "₱300–₱2,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Type: portable/car/home", "Number of radios", "Damage image"] },
  { name: "Cellphone Repair", icon: "📱", estimate: "₱300–₱8,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Damage type", "Number of units", "Damage image"] },
  { name: "Laptop & Computer Repair", icon: "💻", estimate: "₱500–₱10,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Damage type", "Backup needed?", "Damage image"] },
  { name: "Television Repair", icon: "📺", estimate: "₱500–₱10,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Damage type", "Damage image", "Home service needed?"] },
  { name: "Refrigerator Home Service", icon: "🧊", estimate: "₱1,000–₱15,000", needsArea: false, fields: ["Issue/problem", "Brand and model", "Damage type", "Damage image", "Preferred schedule"] },
  { name: "Painting", icon: "🎨", estimate: "₱120–₱350/sqm labor", needsArea: true, fields: ["Area size in sqm", "Type of paint work", "Price of materials", "Number of painters"] },
  { name: "Basic Landscaping", icon: "🌿", estimate: "₱100–₱500/sqm", needsArea: true, fields: ["Area size in sqm", "Type of landscaping", "Plants/materials needed", "Number of workers"] },
  { name: "Garden Maintenance", icon: "🌱", estimate: "₱500–₱3,000", needsArea: true, fields: ["Area size in sqm if needed", "Grass cutting", "Plant trimming", "Waste disposal needed?", "Preferred schedule"] },
  { name: "Pest Control Assistance", icon: "🐜", estimate: "₱1,500–₱6,000", needsArea: true, fields: ["Area size in sqm", "Type of pest", "Problem area", "Photo of pest/damage", "Preferred schedule"] },
  { name: "Pet Care Visit", icon: "🐾", estimate: "₱300–₱1,000/visit", needsArea: false, fields: ["Pet type", "Feeding/walking/bathing", "Number of visits", "Special instructions"] },
  { name: "Pet Vaccination", icon: "💉", estimate: "₱500–₱3,500 depending on vaccine", needsArea: false, fields: ["Pet type", "Breed", "Age of pet", "Vaccination needed", "Vaccination record upload", "Home service or clinic visit"] },
  { name: "Babysitting Assistance", icon: "👶", estimate: "₱150–₱300/hour", needsArea: false, fields: ["Child age", "Number of hours", "Tasks needed", "Guardian contact"] },
  { name: "Home Cooking Helper", icon: "🍳", estimate: "₱500–₱2,000", needsArea: false, fields: ["Meal type", "Number of people", "Ingredients provided?", "Preferred schedule"] },
  { name: "Haircut Home Service", icon: "✂️", estimate: "₱150–₱800/person", needsArea: false, fields: ["Client type", "Haircut style", "Number of persons", "Preferred schedule"] },
  { name: "Interior Designer", icon: "🏡", estimate: "₱2,500–₱50,000 depending on project", needsArea: true, fields: ["Area size in sqm", "Design style", "Residential or commercial", "Budget range", "Preferred schedule"] },
  { name: "Sewing & Alteration", icon: "🧵", estimate: "₱150–₱5,000", needsArea: false, fields: ["Type of clothing/item", "Repair or alteration needed", "Number of items", "Pickup/delivery option"] },
  { name: "Manicure Service", icon: "💅", estimate: "₱150–₱800", needsArea: false, fields: ["Type of manicure", "Number of clients", "Home service needed?", "Preferred schedule"] },
  { name: "Pedicure Service", icon: "🦶", estimate: "₱150–₱800", needsArea: false, fields: ["Type of pedicure", "Number of clients", "Home service needed?", "Preferred schedule"] },
  { name: "Move-in / Move-out Help", icon: "🚚", estimate: "₱800–₱5,000", needsArea: false, fields: ["Packing help", "Loading/unloading", "Number of helpers", "Preferred schedule"] },
  { name: "Driving Service With Car", icon: "🚘", estimate: "₱800–₱5,000/day depending on distance", needsArea: false, fields: ["Pickup location", "Destination", "Type of vehicle", "Number of days", "Professional license type", "Preferred schedule"] },
  { name: "Driving Service Without Car", icon: "🚗", estimate: "₱500–₱3,500/day", needsArea: false, fields: ["Client vehicle type", "Pickup location", "Destination", "Number of days", "Professional license type", "Preferred schedule"] },
];

const paymentOptions = ["GCash", "PayMaya", "Bank Transfer", "Cash on Delivery", "Online Payment"];
const petVaccines = ["Anti-Rabies", "5-in-1 Vaccine", "6-in-1 Vaccine", "Deworming", "Kennel Cough Vaccine", "Cat 4-in-1 Vaccine", "Tick & Flea Treatment"];
const washingMachineConditions = ["Needs cleaning only", "Minor issue", "Not spinning", "Water leak", "Drainage issue", "Electrical issue", "Motor problem", "Needs diagnosis", "Major repair needed"];

const damageTypes = ["No power", "Cracked or broken part", "Water leak", "Overheating", "Weak performance", "Noise or vibration", "Screen/display issue", "Charging issue", "Burnt smell", "Short circuit", "Compressor issue", "Broken button", "Loose wire", "Needs diagnosis"];
const cleaningConditions = ["Light cleaning", "Regular cleaning", "Deep cleaning", "Heavy dirt", "Post-construction dust", "Move-in / move-out cleaning", "Disinfection needed", "Client has own materials", "Worker brings materials"];
const repairServices = ["Electrician", "Plumber", "Clogged Drain", "Clogged Bowl", "Door & Lock Repair", "Locksmith", "Washing Machine Repair", "Electric Fan Repair", "Radio Repair", "Cellphone Repair", "Laptop & Computer Repair", "Television Repair", "Refrigerator Home Service"];
const cleaningServices = ["Cleaning", "Deep Cleaning", "Post-Construction Cleaning", "Laundry Service", "Ironing Service", "Carwash", "Motorcycle Wash", "Aircon Cleaning"];

const serviceDescriptions = {
  Cleaning: ["Basic house cleaning", "Deep cleaning", "Move-in / move-out cleaning", "Post-party cleaning", "Office cleaning", "Client has own cleaning materials", "Worker will bring cleaning materials"],
  "Deep Cleaning": ["Kitchen deep cleaning", "Bathroom deep cleaning", "Bedroom deep cleaning", "Whole house deep cleaning", "Heavy dirt and stains", "Disinfection needed"],
  "Post-Construction Cleaning": ["Remove construction dust", "Remove paint marks", "Remove cement residue", "Final turnover cleaning", "Heavy debris cleaning"],
  "Skilled Tilers": ["Floor tile installation", "Wall tile installation", "Tile repair", "Tile removal", "Regrouting", "Bathroom tiling", "Kitchen tiling", "Outdoor tile installation", "Backsplash tiling"],
  Mason: ["Hollow block installation", "Concrete repair", "Wall repair", "Floor cement finishing", "Small construction work", "Crack repair", "Fence construction", "CHB wall extension"],
  Electrician: ["Light installation", "Outlet installation", "Wiring repair", "Breaker issue", "No power", "Short circuit", "Appliance wiring check"],
  Plumber: ["Faucet repair", "Pipe leak", "Toilet repair", "Drain repair", "Water pressure issue", "Pipe installation"],
  Siphoning: ["Septic tank siphoning", "Grease trap cleaning", "Bad smell issue", "Full tank", "Regular maintenance"],
  "Clogged Drain": ["Slow draining", "Fully blocked drain", "Bad smell", "Kitchen drain clog", "Bathroom drain clog", "Outdoor drain clog"],
  "Clogged Bowl": ["Toilet bowl clog", "Slow flush", "Overflowing toilet", "Bad smell", "Needs declogging"],
  Carpentry: ["Cabinet repair", "Door repair", "Furniture repair", "Wood partition", "Shelf installation", "Custom wood work"],
  Massage: ["Swedish massage", "Ventosa", "Foot massage", "Back massage", "Home service massage", "Relaxation massage"],
  "Aircon Cleaning": ["Window type cleaning", "Split type cleaning", "Aircon not cooling", "Water leak", "General maintenance", "Multiple units"],
  "Laundry Service": ["Machine wash", "Handwash", "Fold only", "Pickup and delivery", "Bedsheets and towels", "Delicate clothes"],
  Carwash: ["Basic wash", "Interior cleaning", "Exterior cleaning", "Vacuum cleaning", "Motorcycle wash", "SUV/van wash"],
  "Delivery Service": ["Small parcel", "Food/item delivery", "Documents delivery", "Heavy item delivery", "Same-day delivery", "Pickup and drop-off"],
  "Pet Care Visit": ["Pet feeding", "Dog walking", "Pet bathing", "Pet sitting", "Medication reminder", "Special care instructions"],
  "Pet Vaccination": ["Anti-rabies", "5-in-1 vaccine", "6-in-1 vaccine", "Deworming", "Cat 4-in-1 vaccine", "Tick and flea treatment"],
  "Driving Service With Car": ["City driving", "Airport pickup", "Out-of-town trip", "Family service", "Hourly driving", "Whole day service"],
  "Driving Service Without Car": ["Drive client's car", "City driving", "Out-of-town trip", "Family driver", "Hourly driving", "Whole day service"],
  "Interior Designer": ["Modern interior design", "Minimalist style", "Bedroom design", "Kitchen design", "Office design", "3D layout consultation", "Furniture arrangement"],
  "Sewing & Alteration": ["Clothing alteration", "Uniform repair", "Dress adjustment", "Pants shortening", "Curtain sewing", "Custom sewing"],
  "Manicure Service": ["Basic manicure", "Gel manicure", "Nail art", "French tip", "Home service manicure", "Spa manicure"],
  "Pedicure Service": ["Basic pedicure", "Foot spa", "Gel pedicure", "Nail cleaning", "Home service pedicure", "Spa pedicure"],
  "Locksmith": ["House lock opening", "Door lock replacement", "Key duplication", "Smart lock installation", "Vehicle lock assistance", "Emergency lock service"],
  "Tutor & Lessons": ["Elementary tutoring", "High school tutoring", "Reading lessons", "Math tutorial", "English lessons", "Science tutorial", "Filipino lessons", "Bible study lessons", "Online tutoring", "Face-to-face tutoring"],
  "Swimming Lessons": ["Beginner swimming", "Advanced swimming", "Kids swimming lessons", "Adult swimming lessons", "Private coach", "Group swimming lessons"],
  "Driving Lessons": ["Automatic driving lessons", "Manual driving lessons", "Defensive driving", "Beginner driving", "Parking practice", "Road safety lessons"],
  "Biking Lessons": ["Kids biking lessons", "Adult biking lessons", "Balance training", "Road biking basics", "Mountain bike basics", "Safety riding lessons"],
  "Musical Instrument Lessons": ["Guitar lessons", "Piano lessons", "Violin lessons", "Drum lessons", "Ukulele lessons", "Voice lessons", "Music theory lessons"],
  default: ["Installation", "Repair", "Cleaning", "Maintenance", "Inspection/diagnosis", "Pickup/delivery", "Home service", "Other custom request"]
};

const timeBasedServices = ["Massage", "Babysitting Assistance", "Pet Care Visit", "Errand Service", "Home Cooking Helper", "Chambermaid", "Tutor & Lessons", "Swimming Lessons", "Driving Lessons", "Biking Lessons", "Musical Instrument Lessons"];
const timeOptions = ["30 minutes", "1 hour", "1.5 hours", "2 hours", "3 hours", "4 hours", "5 hours", "6 hours", "7 hours", "8 hours", "Half day", "Whole day", "Overnight", "Custom time"];
const hourOptions = ["1 hour", "2 hours", "3 hours", "4 hours", "5 hours", "6 hours", "7 hours", "8 hours", "9 hours", "10 hours", "11 hours", "12 hours", "Whole day", "Multiple days", "Custom hours"];

const pricingRules = {
  Cleaning: { base: 1200, hourly: 250, sqm: 35 },
  "Deep Cleaning": { base: 3500, hourly: 450, sqm: 65 },
  "Post-Construction Cleaning": { base: 4500, hourly: 550, sqm: 55 },
  "Skilled Tilers": { base: 2200, hourly: 450, sqm: 350 },
  Mason: { base: 2500, hourly: 500, sqm: 420 },
  Electrician: { base: 1200, hourly: 550, damage: 1500 },
  Plumber: { base: 1200, hourly: 550, damage: 1500 },
  Siphoning: { base: 5000, hourly: 800 },
  "Clogged Drain": { base: 1500, hourly: 450, damage: 900 },
  "Clogged Bowl": { base: 1500, hourly: 450, damage: 900 },
  Carpentry: { base: 3000, hourly: 600, sqm: 450 },
  "Furniture Assembly": { base: 1200, hourly: 350 },
  "Door & Lock Repair": { base: 1500, hourly: 450, damage: 900 },
  "Locksmith": { base: 1800, hourly: 650, damage: 1500 },
  "Tutor & Lessons": { base: 900, hourly: 950 },
  "Swimming Lessons": { base: 1200, hourly: 1200 },
  "Driving Lessons": { base: 1800, hourly: 1500 },
  "Biking Lessons": { base: 800, hourly: 700 },
  "Musical Instrument Lessons": { base: 1000, hourly: 1200 },
  Chambermaid: { base: 1500, hourly: 250 },
  Massage: { base: 1200, hourly: 850 },
  "Aircon Cleaning": { base: 1500, hourly: 450 },
  "Laundry Service": { base: 350, hourly: 180 },
  "Ironing Service": { base: 250, hourly: 180 },
  Carwash: { base: 350, hourly: 250 },
  "Motorcycle Wash": { base: 180, hourly: 180 },
  "Delivery Service": { base: 250, hourly: 250 },
  "Errand Service": { base: 450, hourly: 280 },
  "Washing Machine Repair": { base: 1800, hourly: 550, damage: 2500 },
  "Electric Fan Repair": { base: 700, hourly: 280, damage: 700 },
  "Radio Repair": { base: 850, hourly: 320, damage: 850 },
  "Cellphone Repair": { base: 1200, hourly: 550, damage: 3500 },
  "Laptop & Computer Repair": { base: 1800, hourly: 650, damage: 4500 },
  "Television Repair": { base: 2200, hourly: 700, damage: 5000 },
  "Refrigerator Home Service": { base: 3500, hourly: 850, damage: 6500 },
  Painting: { base: 2500, hourly: 500, sqm: 320 },
  "Basic Landscaping": { base: 2200, hourly: 450, sqm: 250 },
  "Garden Maintenance": { base: 1500, hourly: 350, sqm: 120 },
  "Pest Control Assistance": { base: 3500, hourly: 650, sqm: 70 },
  "Pet Care Visit": { base: 700, hourly: 300 },
  "Pet Vaccination": { base: 1200, hourly: 250 },
  "Babysitting Assistance": { base: 500, hourly: 350 },
  "Home Cooking Helper": { base: 1800, hourly: 450 },
  "Haircut Home Service": { base: 450, hourly: 300 },
  "Move-in / Move-out Help": { base: 3500, hourly: 650 },
  "Driving Service With Car": { base: 3000, hourly: 650 },
  "Driving Service Without Car": { base: 1800, hourly: 500 },
  "Interior Designer": { base: 8000, hourly: 1200, sqm: 220 },
  "Sewing & Alteration": { base: 500, hourly: 250 },
  "Manicure Service": { base: 450, hourly: 250 },
  "Pedicure Service": { base: 500, hourly: 280 },
  default: { base: 1200, hourly: 300, sqm: 0, damage: 0 }
};

const highDamageTypes = ["No power", "Water leak", "Overheating", "Short circuit", "Compressor issue", "Screen/display issue", "Needs diagnosis"];

// Admin password removed from frontend for security. Use Firebase Authentication or backend authorization instead.
const ownerCommissionRows = [
  { worker: "Maria Santos", service: "Deep Cleaning", bookings: 18, weeklyWage: 7200, monthlyWage: 28500, yearlyWage: 342000, commission: 3420, progress: 94, status: "Paid" },
  { worker: "Juan Dela Cruz", service: "Electrical Repair", bookings: 12, weeklyWage: 6100, monthlyWage: 24800, yearlyWage: 297600, commission: 2976, progress: 88, status: "Pending" },
  { worker: "Ana Reyes", service: "Massage", bookings: 22, weeklyWage: 7900, monthlyWage: 31000, yearlyWage: 372000, commission: 3720, progress: 97, status: "Paid" },
  { worker: "Rico Mendoza", service: "Driving Service", bookings: 15, weeklyWage: 6500, monthlyWage: 26500, yearlyWage: 318000, commission: 3180, progress: 91, status: "Pending" },
];

const workerProgressRows = [
  { label: "Weekly", wages: 7200, jobs: 8, progress: 82, commission: 864 },
  { label: "Monthly", wages: 28500, jobs: 42, progress: 94, commission: 3420 },
  { label: "Yearly", wages: 342000, jobs: 385, progress: 89, commission: 41040 },
];



function numberFromText(value) {
  const match = String(value || "").match(/[0-9]+([.][0-9]+)?/);
  return match ? Number(match[0]) : 0;
}

function money(value) {
  return "₱" + Math.max(0, Math.round(value)).toLocaleString();
}

export default function CleanFixGoWebsite() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [activeTab, setActiveTab] = useState("book");
  const [tip, setTip] = useState("50");
  const [serviceDescription, setServiceDescription] = useState("Basic house cleaning");
  const [serviceTime, setServiceTime] = useState("1 hour");
  const [serviceHours, setServiceHours] = useState("2 hours");
  const [endTime, setEndTime] = useState("");
  const [areaSize, setAreaSize] = useState("");
  const [materialsCost, setMaterialsCost] = useState("");
  const [numberOfDays, setNumberOfDays] = useState("1");
  const [damageType, setDamageType] = useState("Needs diagnosis");
  const [cleaningCondition, setCleaningCondition] = useState("Regular cleaning");
  const [ownerInputPassword, setOwnerInputPassword] = useState("");
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const serviceNames = useMemo(() => services.map((service) => service.name), []);
  const descriptionOptions = serviceDescriptions[selectedService.name] || serviceDescriptions.default;
  const needsTime = timeBasedServices.includes(selectedService.name);
  const needsDamage = repairServices.includes(selectedService.name);
  const needsCleaningCondition = cleaningServices.includes(selectedService.name);
  const selectedPricing = pricingRules[selectedService.name] || pricingRules.default;
  const selectedHoursNumber = needsTime ? (serviceHours === "Whole day" ? 8 : serviceHours === "Multiple days" ? 8 : Math.max(1, numberFromText(serviceHours))) : 0;
  const selectedAreaNumber = selectedService.needsArea ? numberFromText(areaSize) : 0;
  const selectedDaysNumber = Math.max(1, numberFromText(numberOfDays));
  const selectedMaterialsNumber = numberFromText(materialsCost);
  const cleaningConditionFee = needsCleaningCondition ? (cleaningCondition.includes("Heavy") || cleaningCondition.includes("Post-construction") || cleaningCondition.includes("Deep") ? 250 : 0) : 0;
  const damageFee = needsDamage && selectedPricing.damage ? selectedPricing.damage * (highDamageTypes.includes(damageType) ? 1 : 0.5) : 0;
  const drivingServices = ["Driving Service With Car", "Driving Service Without Car"];
  const drivingDaysFee = drivingServices.includes(selectedService.name) ? ((selectedPricing.base || 0) * selectedDaysNumber) : 0;
  const laborPrice = (selectedPricing.base || 0) + (needsTime ? ((selectedPricing.hourly || 0) * selectedHoursNumber * selectedDaysNumber) : 0) + ((selectedPricing.sqm || 0) * selectedAreaNumber) + damageFee + cleaningConditionFee + drivingDaysFee;
  const exactEstimatedPrice = laborPrice + selectedMaterialsNumber;
  const workerShare = exactEstimatedPrice * 0.85;
  const platformShare = exactEstimatedPrice * 0.15;
  const ownerTotalWorkerEarnings = ownerCommissionRows.reduce((sum, row) => sum + row.monthlyWage, 0);
  const ownerTotalYearlyWages = ownerCommissionRows.reduce((sum, row) => sum + row.yearlyWage, 0);
  const ownerTotalCommission = ownerCommissionRows.reduce((sum, row) => sum + row.commission, 0);
  const ownerPendingCommission = ownerCommissionRows.filter((row) => row.status === "Pending").reduce((sum, row) => sum + row.commission, 0);
  const unlockOwnerDashboard = () => {
    // Temporary frontend-only access for preview/demo purposes.
    // Replace with Firebase Authentication and secure backend authorization before deployment.
    if (ownerInputPassword.trim().length >= 6) setOwnerUnlocked(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-2xl text-white shadow-lg">🏠</div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">Clean<span className="text-emerald-700">Fix</span>Go</h1>
              <p className="text-xs font-medium text-slate-500">Clean it. Fix it. We got you!</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
            <a href="#services" className="hover:text-emerald-700">Services</a>
            <a href="#booking" className="hover:text-emerald-700">Book</a>
            <a href="#workers" className="hover:text-emerald-700">Apply</a>
            <a href="#contract" className="hover:text-emerald-700">Contract</a>
            <a href="#owner" className="hover:text-emerald-700">Authorized Personnel</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-black text-emerald-800 hover:bg-emerald-50">
              👤 Client Login
            </button>

            <button className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-black text-emerald-800 hover:bg-emerald-50">
              🛠️ Worker Login
            </button>

            <button className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-black text-emerald-800 hover:bg-emerald-50 hidden lg:block">
              🔒 Personnel Login
            </button>

            <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-800">
              ✨ Sign Up
            </button>

            <a className="rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-slate-800" href="#booking">
              📅 Book Now
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {["Verified Workers", "Affordable Rates", "On-Time Service", "Secure Booking", "Trusted Home Help"].map((item) => (
                <div key={item} className="rounded-2xl border border-emerald-100 bg-white p-4 text-center text-sm font-black text-emerald-800 shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10">
          <div className="grid gap-5 md:grid-cols-4">
            <InfoCard icon="📍" title="Live Worker Tracking" text="Track cleaners, drivers, and technicians in real time like a ride-booking app." />
            <InfoCard icon="💬" title="In-App Chat & Call" text="Clients and workers can message or call directly after booking confirmation." />
            <InfoCard icon="⭐" title="Ratings & Reviews" text="Clients may rate workers after every completed booking." />
            <InfoCard icon="🟢" title="Nearby Available Workers" text="Clients can instantly see available nearby workers and estimated arrival time." />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 md:grid-cols-3">
          <InfoCard icon="📸" title="Upload Before & After Photos" text="Clients and workers can upload project images, damage photos, completed-service proof, and files securely through Google Drive cloud storage integration." />
          <InfoCard icon="❤️" title="Tip Your Pro" text="Customers may give tips directly to the worker or driver after excellent service." />
          <InfoCard icon="💳" title="Flexible Payment Options" text={paymentOptions.join(" • ")} />
        </section>

        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-8">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Production App Features</p>
              <h3 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Built for a real Grab-style home service platform.</h3>
              <p className="mt-3 max-w-3xl text-slate-600">These modules prepare CleanFixGo for real bookings, worker dispatch, secure login, payments, map tracking, and mobile app publishing.</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              <FeatureModule icon="📅" title="Real Booking System" text="Clients can submit service requests, choose schedules, upload photos, and monitor booking status." />
              <FeatureModule icon="📍" title="Live Worker Tracking" text="Map-based worker tracking for arrival updates, nearby workers, and service movement." />
              <FeatureModule icon="🔔" title="Notifications" text="Booking confirmations, worker arrival alerts, payment updates, and admin announcements." />
              <FeatureModule icon="📲" title="SMS OTP Login" text="Mobile number verification for clients, workers, and authorized personnel." />
              <FeatureModule icon="⭐" title="Ratings & Reviews" text="Clients can rate workers after completed services to build trust and quality control." />
              <FeatureModule icon="🧾" title="Booking History" text="Clients and workers can view past, pending, cancelled, and completed service records." />
              <FeatureModule icon="👛" title="Worker Wallet" text="Track worker earnings, tips, pending payouts, platform fees, and withdrawal history." />
              <FeatureModule icon="✅" title="Admin Approval System" text="Authorized personnel can approve workers, documents, services, payouts, and disputes." />
              <FeatureModule icon="🤖" title="AI Pricing Estimation" text="Smart price suggestions based on area, damage, materials, distance, urgency, and service type." />
              <FeatureModule icon="🗺️" title="Map Integration" text="Google Maps-ready system for pickup points, service areas, worker location, and route display." />
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-50 py-14">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Our Services</p>
                <h3 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Choose, describe, upload, and book.</h3>
              </div>
              <select className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm" value={selectedService.name} onChange={(event) => {
                  const nextService = services.find((service) => service.name === event.target.value) || services[0];
                  const nextDescriptions = serviceDescriptions[nextService.name] || serviceDescriptions.default;
                  setSelectedService(nextService);
                  setServiceDescription(nextDescriptions[0]);
                  setServiceTime("1 hour");
                  setServiceHours("2 hours");
                  setEndTime("");
                }}>
                {serviceNames.map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div key={service.name} className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-4xl">{service.icon}</div>
                    <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">✓</div>
                  </div>
                  <h4 className="text-lg font-black text-emerald-950">{service.name}</h4>
                  <p className="mt-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">Estimate: {service.estimate}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {service.fields.map((field) => <li key={field} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600" />{field}</li>)}
                  </ul>
                  <button onClick={() => setSelectedService(service)} className="mt-4 rounded-full border border-rose-200 px-3 py-1 text-sm font-bold text-rose-600">Tip ♡</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Booking Form</p>
            <h3 className="mt-2 text-4xl font-black tracking-tight">Tell us what needs to be done.</h3>
            <p className="mt-4 text-slate-600">For services that need measurement, clients can enter the area size in square meters for easier price estimation. Final pricing depends on service type, number of workers or cleaners needed, materials, damage description, images, working hours if applicable, and worker assessment.</p>
            <div className="mt-5 rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
              <h4 className="font-black text-emerald-900">Selected Service Estimate</h4>
              <p className="mt-2 text-2xl font-black text-slate-950">{selectedService.estimate}</p>
              <div className="mt-5 rounded-3xl bg-emerald-700 p-5 text-white">
                <p className="text-sm font-bold uppercase tracking-wide text-emerald-100">Exact Estimated Price</p>
                <p className="mt-1 text-5xl font-black">{money(exactEstimatedPrice)}</p>
                <p className="mt-2 text-sm text-emerald-50">Updates after selecting service, condition or damage if needed, driving days if applicable, number of workers or cleaners, area size, and materials.</p>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Labor</p><p className="font-black text-slate-950">{money(laborPrice)}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Materials</p><p className="font-black text-slate-950">{money(selectedMaterialsNumber)}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Condition/Damage Fee</p><p className="font-black text-slate-950">{money(damageFee + cleaningConditionFee)}</p></div>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-500">{selectedService.needsArea ? "Area size is needed for better estimation." : "Area size may not be required for this service."}</p>
              {needsTime && <p className="mt-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">Hours affect pricing. Selected hours: {serviceHours}</p>}
              {needsTime && endTime && <p className="mt-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">Service end time selected: {endTime}</p>}
              {needsTime && <p className="mt-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">Time duration also affects pricing. Selected duration: {serviceTime}</p>}
            </div>
            {selectedService.name === "Pet Vaccination" && (
              <div className="mb-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                <h4 className="font-black text-emerald-900">Available Pet Vaccines</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {petVaccines.map((vaccine) => <span key={vaccine} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700">{vaccine}</span>)}
                </div>
              </div>
            )}

            {selectedService.name === "Washing Machine Repair" && (
              <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                <h4 className="font-black text-emerald-900">Washing Machine Condition & Pricing Guide</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {washingMachineConditions.map((condition) => <span key={condition} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700">{condition}</span>)}
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">🧼 Cleaning / maintenance only: ₱350–₱800</div>
                  <div className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">🔧 Minor repair: ₱800–₱2,500</div>
                  <div className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">⚡ Electrical or motor issue: ₱2,500–₱5,000</div>
                  <div className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">🛠️ Major parts replacement: ₱5,000–₱8,000+</div>
                </div>
              </div>
            )}

            {needsDamage && (
              <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                <h4 className="font-black text-emerald-900">Damage types for repair services</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {damageTypes.map((type) => <span key={type} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700">{type}</span>)}
                </div>
              </div>
            )}
            {needsCleaningCondition && (
              <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                <h4 className="font-black text-emerald-900">Cleaning/service conditions</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cleaningConditions.map((condition) => <span key={condition} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700">{condition}</span>)}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-xl">
            <div className="mb-5 rounded-3xl bg-emerald-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-emerald-700">Nearest Worker</p>
                  <h4 className="text-xl font-black text-emerald-950">5 mins away</h4>
                </div>
                <div className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-black text-white">LIVE</div>
              </div>
              <div className="mt-4 h-40 rounded-3xl bg-gradient-to-br from-emerald-200 to-slate-100 p-4">
                <div className="flex h-full items-center justify-center text-6xl">📍🚗</div>
              </div>
            </div>
            <div className="mb-5 grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1 text-sm font-bold">
              {["book", "photos", "pay"].map((tab) => <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-xl px-3 py-2 capitalize ${activeTab === tab ? "bg-white text-emerald-800 shadow" : "text-slate-500"}`}>{tab}</button>)}
            </div>

            {activeTab === "book" && (
              <div className="space-y-4">
                <FormSelect label="Service" value={selectedService.name} options={serviceNames} onChange={(value) => {
                  const nextService = services.find((service) => service.name === value) || services[0];
                  setSelectedService(nextService);
                  const nextDescriptions = serviceDescriptions[nextService.name] || serviceDescriptions.default;
                  setServiceDescription(nextDescriptions[0]);
                  setServiceTime("1 hour");
                  setServiceHours("2 hours");
                }} />
                <FormSelect label="Service Description" value={serviceDescription} options={descriptionOptions} onChange={setServiceDescription} />
                {needsTime && <FormSelect label="Estimated Service Hours" value={serviceHours} options={hourOptions} onChange={setServiceHours} />}
                {needsDamage && <FormSelect label="Type of Damage" value={damageType} options={damageTypes} onChange={setDamageType} />}
                {needsCleaningCondition && <FormSelect label="Cleaning / Service Condition" value={cleaningCondition} options={cleaningConditions} onChange={setCleaningCondition} />}
                {needsTime && <FormSelect label="Service Time / Duration" value={serviceTime} options={timeOptions} onChange={setServiceTime} />}
                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput label="Preferred Date" type="date" />
                  {!["Cleaning", "Siphoning", "Clogged Drain", "Clogged Bowl", "Door & Lock Repair", "Aircon Cleaning", "Washing Machine Repair", "Electric Fan Repair", "Radio Repair", "Cellphone Repair", "Furniture Assembly", "Delivery Service", "Errand Service", "Pet Vaccination", "Haircut Home Service", "Carpentry", "Painting", "Basic Landscaping"].includes(selectedService.name) && (
                    <FormInput label="Number of Days" value={numberOfDays} onChange={setNumberOfDays} placeholder="Example: 1 day" />
                  )}
                  {needsTime && (
                    <div className="grid gap-4 md:col-span-2 md:grid-cols-2">
                      <FormInput label="Start Time" type="time" />
                      <label className="block">
                        <span className="mb-2 block text-sm font-black text-slate-700">End Time</span>
                        <input value={endTime} onChange={(event) => setEndTime(event.target.value)} type="time" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" />
                      </label>
                    </div>
                  )}
                </div>
                <FormInput label="Location" placeholder="Barangay / City" />
                {selectedService.needsArea && <FormInput label="Area Size" value={areaSize} onChange={setAreaSize} placeholder="Example: 25 sqm or 5m x 5m" />}
                <FormInput label="Estimated Materials Cost" value={materialsCost} onChange={setMaterialsCost} placeholder="Example: ₱2,500 if applicable" />
                <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                  <p className="text-sm font-black uppercase tracking-wide text-emerald-700">Computed Price Summary</p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-4xl font-black text-emerald-950">{money(exactEstimatedPrice)}</p>
                      <p className="mt-1 text-sm text-slate-600">Labor + materials + condition/damage + driving days fee if applicable. Construction pricing may vary depending on tile size, tile design, cutting difficulty, surface preparation, adhesive materials, grout requirements, number of workers, and project complexity.</p>
                    </div>
                    <div className="text-right text-xs font-bold text-slate-600">
                      <p>Worker 85%: {money(workerShare)}</p>
                      <p>CleanFixGo 15%: {money(platformShare)}</p>
                    </div>
                  </div>
                </div>
                <textarea className="min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" placeholder={`Add more details about: ${serviceDescription}`} />
                <button className="w-full rounded-2xl bg-emerald-700 py-4 font-bold text-white hover:bg-emerald-800">📅 Submit Booking Request</button>
              </div>
            )}

            {activeTab === "photos" && (
              <div className="space-y-4">
                <div className="rounded-3xl border-2 border-dashed border-emerald-200 bg-emerald-50 p-8 text-center">
                  <div className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-sm font-black text-emerald-800">☁️ Google Drive Cloud Upload Enabled</p>
                    <p className="mt-2 text-xs leading-6 text-slate-600">Uploaded client and worker files may be securely stored and organized using the official CleanFixGo Google Drive account: cleanitfixitgo@gmail.com</p>
                  </div>
                  <div className="text-4xl">📸</div>
                  <h4 className="mt-3 font-black">Upload damage, before, and after images</h4>
                  <p className="mt-2 text-sm text-slate-600">Pictures help workers estimate materials, tools, and time.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <PhotoBox label="Before" />
                  <PhotoBox label="After" />
                </div>
              </div>
            )}

            {activeTab === "pay" && (
              <div className="space-y-4">
                {paymentOptions.map((option) => (
                  <details key={option} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition">
                    <summary className="flex cursor-pointer list-none items-center justify-between bg-gradient-to-r from-white to-emerald-50 p-4 font-black text-slate-800 hover:bg-emerald-50">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💳</span>
                        <span>{option}</span>
                      </div>
                      <span className="text-lg text-emerald-700">▼</span>
                    </summary>

                    <div className="border-t border-slate-100 bg-slate-50 p-4">
                      {option === "GCash" && (
                        <div>
                          <div className="mb-3 flex items-center gap-2">
                            <span className="text-2xl">📱</span>
                            <div>
                              <h4 className="font-black text-emerald-950">GCash QR Payment</h4>
                              <p className="text-xs text-slate-500">Scan the QR code to pay securely.</p>
                            </div>
                          </div>

                          <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3">
                            <img src="/mnt/data/d9733632-5e05-4947-9955-080156ff32fc.jpg" alt="GCash QR Code" className="mx-auto h-auto max-h-[320px] w-full max-w-[240px] object-contain" />
                          </div>
                        </div>
                      )}

                      {option === "Bank Transfer" && (
                        <div>
                          <div className="mb-4 flex items-center gap-2">
                            <span className="text-2xl">🏦</span>
                            <div>
                              <h4 className="font-black text-emerald-950">Bank Transfer Details</h4>
                              <p className="text-xs text-slate-500">Secure bank payment options.</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-black text-blue-700">BPI Account</p>
                                  <p className="mt-1 text-lg font-black text-slate-950">8239543821</p>
                                </div>
                                <span className="text-3xl">🏛️</span>
                              </div>
                            </div>

                            <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-sm">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-black text-amber-700">BDO Account</p>
                                  <p className="mt-1 text-lg font-black text-slate-950">008458010207</p>
                                </div>
                                <span className="text-3xl">💳</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {option !== "GCash" && option !== "Bank Transfer" && (
                        <div className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-600 shadow-sm">
                          Payment option available for CleanFixGo bookings.
                        </div>
                      )}
                    </div>
                  </details>
                ))}

                

                <div className="rounded-3xl bg-slate-50 p-4">
                  <label className="text-sm font-black text-slate-700">Optional tip for worker</label>
                  <div className="mt-2 flex gap-2">
                    {["50", "100", "200"].map((amount) => <button key={amount} onClick={() => setTip(amount)} className={`rounded-full px-4 py-2 font-bold ${tip === amount ? "bg-emerald-700 text-white" : "bg-white text-slate-700"}`}>₱{amount}</button>)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="workers" className="bg-emerald-950 py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">Worker Application</p>
              <h3 className="mt-2 text-4xl font-black tracking-tight">Apply as a trusted CleanFixGo professional.</h3>
              <p className="mt-4 leading-8 text-emerald-50">Applicants complete a profile, submit IDs and clearance, provide emergency contact notification and reference information, pass examination and interview, agree to contract terms, and commit to Godly values, honesty, integrity, and safe work.</p>
              <div className="mt-6 rounded-3xl border border-emerald-700 bg-emerald-900 p-5">
                <h4 className="font-black">Worker Earnings & Commission</h4>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl bg-white/10 p-5 text-center backdrop-blur">
                    <p className="text-sm font-bold uppercase tracking-wide text-emerald-200">Worker Share</p>
                    <p className="mt-2 text-5xl font-black text-white">85%</p>
                    <p className="mt-2 text-sm text-emerald-100">Workers receive 85% of every completed booking payment.</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-5 text-center backdrop-blur">
                    <p className="text-sm font-bold uppercase tracking-wide text-emerald-200">CleanFixGo Share</p>
                    <p className="mt-2 text-5xl font-black text-white">15%</p>
                    <p className="mt-2 text-sm text-emerald-100">Platform support, operations, marketing, worker verification, cloud storage, and service management fee.</p>
                  </div>
                </div>
                <div className="mt-5 rounded-3xl bg-emerald-800/70 p-4">
                  <p className="text-sm leading-7 text-emerald-50">The highest paid worker of the month may receive additional incentives, homepage recognition, achievement badges, and special rewards based on performance, ratings, and completed bookings.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 text-slate-950">
              <div className="space-y-4">
                <FormInput label="Full Name" placeholder="Worker name" />
                <FormInput label="Skill / Service Offered" placeholder="Cleaning, repair, delivery, etc." />
                <FormInput label="Experience" placeholder="Example: 3 years" />
                <div className="grid gap-4 md:grid-cols-2">
                  <FormInput label="Contact Number" placeholder="09XXXXXXXXX" />
                <FormInput label="Emergency Contact Person" placeholder="Full name of emergency contact" />
                <FormInput label="Emergency Contact Number" placeholder="09XXXXXXXXX" />
                <FormInput label="Reference Person" placeholder="Former employer, barangay official, or trusted reference" />
                <FormInput label="Reference Contact Number" placeholder="09XXXXXXXXX" />
                  <FormInput label="Religion" placeholder="Enter religion" />
                </div>
                <FormInput label="Hobbies" placeholder="Example: Cleaning, fixing appliances, gardening" />
                <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                  <h4 className="text-lg font-black text-emerald-950">Driving Service Qualification</h4>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <FormInput label="Professional Driver's License Number" placeholder="Enter professional license number" />
                    <FormSelect label="License Restriction Code" value="Professional" options={["Professional", "Non-Professional", "Restriction 1", "Restriction 2", "Restriction 3", "Restriction 4"]} onChange={() => {}} />
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <UploadCard icon="🚘" title="Driver's License Upload" text="Upload clear front and back image of driver's license" />
                    <UploadCard icon="📄" title="Driving Experience Proof" text="Optional driving certificates or work experience" />
                  </div>
                </div>
                <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                  <h4 className="text-lg font-black text-emerald-950">Required Documents, Contact Notification & References</h4>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <UploadCard icon="🪪" title="Valid Government ID" text="Upload clear front and back photo of valid ID" />
                    <UploadCard icon="📜" title="NCII Certificate" text="TESDA NCII certificates and training records" />
                    <UploadCard icon="🛡️" title="NBI Clearance" text="Upload latest NBI clearance copy" />
                    <UploadCard icon="🏘️" title="Barangay Clearance" text="Upload latest barangay clearance" />
                    <UploadCard icon="📞" title="Emergency Contact Verification" text="Emergency contact may be notified for safety and verification purposes" />
                    <UploadCard icon="👥" title="Character Reference" text="Provide reference person for worker verification and trust validation" />
                  </div>
                </div>
                <textarea className="min-h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" placeholder="Why do you want to join CleanFixGo?" />
                <button className="w-full rounded-2xl bg-emerald-700 py-4 font-bold text-white hover:bg-emerald-800">✅ Submit Application</button>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboard" className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Worker Dashboard</p>
            <h3 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Track income, progress, jobs, ratings, and rewards.</h3>
            <div className="mt-8 grid gap-5 md:grid-cols-4">
              <DashboardCard icon="💰" title="Weekly Wages" value={money(workerProgressRows[0].wages)} text="Current week income" />
              <DashboardCard icon="📅" title="Monthly Wages" value={money(workerProgressRows[1].wages)} text="Current month income" />
              <DashboardCard icon="📈" title="Yearly Wages" value={money(workerProgressRows[2].wages)} text="Year-to-date income" />
              <DashboardCard icon="🏆" title="Top Worker" value="#1" text="Highest paid worker of the month" />
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {workerProgressRows.map((item) => (
                <ProgressCard key={item.label} label={item.label} wages={item.wages} jobs={item.jobs} progress={item.progress} commission={item.commission} />
              ))}
            </div>
            <div className="mt-8 rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-xl">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h4 className="text-2xl font-black text-emerald-950">🏆 Highest Paid Worker of the Month</h4>
                  <p className="mt-2 text-slate-600">The dashboard highlights weekly, monthly, and yearly wages, completed jobs, ratings, client compliments, progress level, and bonus eligibility.</p>
                </div>
                <div className="rounded-3xl bg-emerald-700 px-6 py-4 text-center text-white">
                  <p className="text-sm font-bold">Reward Status</p>
                  <p className="text-2xl font-black">Bonus Qualified</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="owner" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Authorized Personnel Only</p>
                <h3 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Operations, workforce, and financial monitoring dashboard.</h3>
                <p className="mt-3 max-w-2xl text-slate-600">Authorized personnel may securely monitor workforce analytics, financial operations, active services, platform commission, reports, verification records, and operational controls.</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-black text-emerald-800">🔒 Authorized Personnel Only</div>
            </div>

            {!ownerUnlocked ? (
              <div className="mx-auto max-w-xl rounded-[2rem] border border-emerald-100 bg-slate-50 p-6 shadow-xl">
                <h4 className="text-2xl font-black text-emerald-950">Authorized Personnel Access</h4>
                <p className="mt-2 text-slate-600">This protected operations center is available only to authorized personnel with verified management credentials.</p>
                <div className="mt-5 space-y-4">
                  <FormInput label="Management Password" type="password" value={ownerInputPassword} onChange={setOwnerInputPassword} placeholder="Enter authorized personnel password" />
                  <button onClick={unlockOwnerDashboard} className="w-full rounded-2xl bg-emerald-700 py-4 font-bold text-white hover:bg-emerald-800">Access Operations Dashboard</button>
                  {ownerInputPassword && ownerInputPassword.trim().length < 6 && <p className="text-center text-sm font-bold text-rose-600">Access requires secure backend authentication before production deployment.</p>}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid gap-5 md:grid-cols-4">
                  <DashboardCard icon="📊" title="Overview Analytics" value="Live" text="Real-time operational and workforce analytics" />
                  <DashboardCard icon="💰" title="Financial Monitoring" value={money(ownerTotalCommission)} text="Revenue, wages, and platform commission tracking" />
                  <DashboardCard icon="👷" title="Worker Performance" value="94%" text="Average worker productivity and completion rate" />
                  <DashboardCard icon="🚗" title="Active Services" value="128" text="Current active and ongoing service bookings" />
                </div>

                <div className="grid gap-5 md:grid-cols-4">
                  <DashboardCard icon="🏦" title="Commission Tracking" value="15%" text="Platform commission collection monitoring" />
                  <DashboardCard icon="🛡️" title="Security & Verification" value="Secured" text="Worker verification and document monitoring" />
                  <DashboardCard icon="📁" title="Reports & Exports" value="Ready" text="Generate payroll, booking, and commission reports" />
                  <DashboardCard icon="⚙️" title="Platform Controls" value="Enabled" text="Administrative management and operational controls" />
                </div>

                <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-xl">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <h4 className="text-2xl font-black text-emerald-950">🛡️ Safety & Verification Monitoring</h4>
                      <p className="mt-2 text-slate-600">Authorized personnel may monitor worker document validity, complaints, incidents, verification records, and safety alerts.</p>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-black text-emerald-800">Live Security Monitoring</div>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    <div className="rounded-3xl border border-rose-100 bg-rose-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-rose-700">Expired NBI Alerts</h5>
                        <span className="text-3xl">🚨</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Workers with expired NBI clearance requiring renewal.</p>
                      <div className="mt-4 rounded-2xl bg-white p-3 font-black text-rose-700">3 workers require update</div>
                    </div>

                    <div className="rounded-3xl border border-amber-100 bg-amber-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-amber-700">Expired Licenses</h5>
                        <span className="text-3xl">🪪</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Monitor expired professional licenses and certifications.</p>
                      <div className="mt-4 rounded-2xl bg-white p-3 font-black text-amber-700">2 licenses expiring soon</div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-slate-700">Missing Documents</h5>
                        <span className="text-3xl">📄</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Track workers with incomplete uploaded requirements.</p>
                      <div className="mt-4 rounded-2xl bg-white p-3 font-black text-slate-700">5 pending submissions</div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-emerald-700">Verification Status Tracker</h5>
                        <span className="text-3xl">✅</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Track approved, pending, suspended, and under-review workers.</p>
                      <div className="mt-4 space-y-2 text-sm font-bold text-slate-700">
                        <div className="flex justify-between rounded-2xl bg-white p-3"><span>Verified Workers</span><span className="text-emerald-700">124</span></div>
                        <div className="flex justify-between rounded-2xl bg-white p-3"><span>Pending Review</span><span className="text-amber-700">11</span></div>
                        <div className="flex justify-between rounded-2xl bg-white p-3"><span>Suspended Accounts</span><span className="text-rose-700">2</span></div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-blue-700">Complaint Management</h5>
                        <span className="text-3xl">📣</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Review customer complaints, worker disputes, and service issues.</p>
                      <div className="mt-4 space-y-2 text-sm font-bold text-slate-700">
                        <div className="rounded-2xl bg-white p-3">2 unresolved customer complaints</div>
                        <div className="rounded-2xl bg-white p-3">1 worker dispute under review</div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-purple-100 bg-purple-50 p-5">
                      <div className="flex items-center justify-between">
                        <h5 className="text-lg font-black text-purple-700">Incident Reports</h5>
                        <span className="text-3xl">🚔</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">Monitor workplace incidents, safety concerns, and emergency reports.</p>
                      <div className="mt-4 space-y-2 text-sm font-bold text-slate-700">
                        <div className="rounded-2xl bg-white p-3">1 active incident investigation</div>
                        <div className="rounded-2xl bg-white p-3">0 emergency escalations today</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-4">
                  <DashboardCard icon="💼" title="Monthly Worker Wages" value={money(ownerTotalWorkerEarnings)} text="Total monthly wages monitored" />
                  <DashboardCard icon="📈" title="Yearly Worker Wages" value={money(ownerTotalYearlyWages)} text="Total yearly wages monitored" />
                  <DashboardCard icon="🏦" title="Platform Commission" value={money(ownerTotalCommission)} text="CleanFixGo 15% monthly total" />
                  <DashboardCard icon="⏳" title="Pending Commission" value={money(ownerPendingCommission)} text="For collection or review" />
                </div>

                <div className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-xl">
                  <div className="border-b border-emerald-100 bg-emerald-50 p-5">
                    <h4 className="text-2xl font-black text-emerald-950">Worker Commission Records</h4>
                    <p className="mt-1 text-sm text-slate-600">Monitor worker earnings, completed bookings, and CleanFixGo commission collection.</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-5 py-4">Worker</th>
                          <th className="px-5 py-4">Service</th>
                          <th className="px-5 py-4">Bookings</th>
                          <th className="px-5 py-4">Weekly Wages</th>
                          <th className="px-5 py-4">Monthly Wages</th>
                          <th className="px-5 py-4">Yearly Wages</th>
                          <th className="px-5 py-4">Progress</th>
                          <th className="px-5 py-4">15% Commission</th>
                          <th className="px-5 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ownerCommissionRows.map((row) => (
                          <tr key={row.worker} className="border-t border-slate-100">
                            <td className="px-5 py-4 font-black text-slate-950">{row.worker}</td>
                            <td className="px-5 py-4 text-slate-600">{row.service}</td>
                            <td className="px-5 py-4 font-bold">{row.bookings}</td>
                            <td className="px-5 py-4 font-bold">{money(row.weeklyWage)}</td>
                            <td className="px-5 py-4 font-bold">{money(row.monthlyWage)}</td>
                            <td className="px-5 py-4 font-bold">{money(row.yearlyWage)}</td>
                            <td className="px-5 py-4"><ProgressBar value={row.progress} /></td>
                            <td className="px-5 py-4 font-black text-emerald-700">{money(row.commission)}</td>
                            <td className="px-5 py-4"><span className={`rounded-full px-3 py-1 text-xs font-black ${row.status === "Paid" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{row.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-emerald-100 bg-emerald-950 p-6 text-white shadow-xl">
                  <h4 className="text-2xl font-black">Authorized Personnel Controls</h4>
                  <p className="mt-2 text-sm text-emerald-100">Manage workers, monitor operations, control platform settings, and respond to emergency service situations.</p>

                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      ✅ Approve Workers
                      <p className="mt-2 text-xs font-medium text-emerald-100">Review and approve new worker applications and verification documents.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      🚫 Suspend Accounts
                      <p className="mt-2 text-xs font-medium text-emerald-100">Temporarily suspend workers with complaints, incidents, or incomplete verification.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      💰 Edit Commission Rates
                      <p className="mt-2 text-xs font-medium text-emerald-100">Adjust platform commission percentages and worker payout settings.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      📁 Export Reports
                      <p className="mt-2 text-xs font-medium text-emerald-100">Generate downloadable reports for payroll, revenue, bookings, and worker analytics.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      📢 Send Announcements
                      <p className="mt-2 text-xs font-medium text-emerald-100">Broadcast updates, reminders, and emergency notices to workers and clients.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20">
                      🏆 Reward Top Workers
                      <p className="mt-2 text-xs font-medium text-emerald-100">Provide incentives, bonuses, badges, and recognition for outstanding workers.</p>
                    </button>

                    <button className="rounded-2xl bg-white/10 p-4 text-left font-bold hover:bg-white/20 md:col-span-3">
                      🚨 Emergency Service Override
                      <p className="mt-2 text-xs font-medium text-emerald-100">Prioritize urgent bookings, dispatch emergency workers, and override normal scheduling during critical situations.</p>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="contract" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-6">
            <div className="rounded-3xl border border-emerald-100 bg-white p-7">
              <div className="mb-4 flex items-center gap-3 text-emerald-800"><span className="text-3xl">📄</span><h3 className="text-3xl font-black text-slate-950">Contract & Disclosure</h3></div>
              <p className="leading-8 text-slate-600">Public customer pages do not display internal platform commission deductions. Company service fees, worker incentives, payment handling, duties, penalties, and monthly commission arrangements should be disclosed in the worker/client contract before acceptance.</p>

              <div className="mt-6 rounded-[2rem] border border-emerald-100 bg-emerald-50 p-6">
                <h4 className="text-2xl font-black text-emerald-950">📌 Service Guidelines & Client Responsibilities</h4>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h5 className="text-lg font-black text-emerald-900">🍽️ Meals, Snacks & Transportation</h5>
                    <p className="mt-2 leading-7 text-slate-600">Workers should receive proper meals during whole-day or extended services. Snacks and additional refreshments are optional and remain at the discretion of the client as a gesture of hospitality. Worker transportation expenses are generally managed by the worker unless otherwise agreed before booking confirmation.</p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h5 className="text-lg font-black text-emerald-900">🧴 Cleaning Materials & Supplies</h5>
                    <p className="mt-2 leading-7 text-slate-600">Workers are responsible for bringing standard cleaning materials and basic cleaning solutions. Clients should disclose during booking if they already have preferred cleaning materials to be used. Additional charges may apply for heavy-duty chemicals, specialized sanitation products, pressure washing solutions, polishing compounds, or industrial-grade cleaning supplies.</p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h5 className="text-lg font-black text-emerald-900">🧹 Basic Cleaning Equipment</h5>
                    <p className="mt-2 leading-7 text-slate-600">Cleaners are expected to bring basic cleaning tools and standard cleaning solutions such as mops, brushes, cloths, gloves, sprays, and sanitation essentials when applicable.</p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h5 className="text-lg font-black text-emerald-900">⚠️ Specialized Materials & Construction Workforce</h5>
                    <p className="mt-2 leading-7 text-slate-600">Specialized chemicals, heavy-duty cleaning equipment, construction materials, paints, replacement parts, and large machinery may require additional client-provided materials or separate billing. Construction-related services should always indicate the number of workers needed for better pricing and workforce planning.</p>

                    <div className="mt-4 rounded-2xl bg-emerald-50 p-4">
                      <h6 className="font-black text-emerald-900">👷 Authorized Workforce & Buddy System</h6>
                      <p className="mt-2 text-sm leading-7 text-slate-600">Only officially verified and authorized CleanFixGo workers are permitted to participate in client bookings, projects, construction work, cleaning services, and heavy labor assistance. Unauthorized helpers, personal assistants, relatives, friends, or outside workers are strictly prohibited from joining any booking or entering the client premises without platform approval.</p>

                      <div className="mt-4 rounded-2xl border border-emerald-100 bg-white p-4">
                        <h6 className="font-black text-emerald-900">🤝 CleanFixGo Buddy Assistance Program</h6>
                        <p className="mt-2 text-sm leading-7 text-slate-600">If additional manpower, assistance, or heavy-lifting support is required, CleanFixGo may officially assign another verified platform worker or authorized buddy helper depending on project size, safety requirements, and workload assessment. This ensures worker accountability, client safety, platform insurance tracking, and professional service quality.</p>
                      </div>

                      <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
                        <p className="text-sm font-semibold leading-7 text-slate-700">⚠️ For security and liability purposes, workers are not allowed to independently bring non-registered assistants, subcontractors, or companions during client service appointments without prior authorization from CleanFixGo management.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 rounded-[2rem] border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-4xl">✅</div>
                  <div>
                    <h4 className="text-2xl font-black text-emerald-950">Client Agreement & Disclosure Confirmation</h4>
                    <p className="mt-3 leading-8 text-slate-700">Before submitting a booking request, the client confirms that they have fully read, understood, and agreed to the CleanFixGo service agreement, pricing estimates, payment handling policies, workforce rules, safety guidelines, photo proof policies, cancellation terms, and platform disclosures. The client also acknowledges that pricing may change depending on actual site conditions, materials, additional manpower requirements, emergency requests, specialized equipment, hidden damages, and final worker assessment.</p>

                    <div className="mt-5 rounded-3xl border border-amber-200 bg-white p-5">
                      <h5 className="text-lg font-black text-amber-700">⚠️ Important Client Disclosure</h5>
                      <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                        <li>• Clients must provide accurate information, photos, and service descriptions during booking.</li>
                        <li>• Additional charges may apply for specialized chemicals, emergency requests, replacement parts, industrial equipment, excessive dirt, hidden damage, or extended working hours.</li>
                        <li>• Clients are responsible for securing valuables, fragile items, pets, confidential belongings, and restricted areas before service begins.</li>
                        <li>• CleanFixGo reserves the right to cancel unsafe, illegal, abusive, or hazardous service requests.</li>
                        <li>• Platform-approved workers only are allowed to perform booked services.</li>
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <label className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                        <input type="checkbox" className="mt-1 h-5 w-5 rounded border-emerald-300 text-emerald-700 focus:ring-emerald-500" />
                        <span className="text-sm font-semibold leading-7 text-slate-700">I have read, understood, and agreed to the CleanFixGo Contract, Service Agreement, Payment Policies, Workforce Rules, Safety Policies, Pricing Terms, and Platform Disclosures.</span>
                      </label>

                      <button className="rounded-2xl bg-emerald-700 px-8 py-4 text-lg font-black text-white shadow-lg transition hover:bg-emerald-800">
                        ✅ Agree & Continue Booking
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">📄 Service Agreement</h5>
                  <p className="mt-3 leading-7 text-slate-600">By confirming a booking through CleanFixGo, both the client and worker agree to follow platform policies, safety guidelines, pricing transparency, respectful communication, and professional conduct standards. Service requests, schedules, pricing estimates, and agreed responsibilities must be clearly discussed before work begins. CleanFixGo reserves the right to suspend, investigate, or terminate accounts involved in fraudulent, abusive, unsafe, illegal, or misleading activities.</p>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">💳 Payment Handling Policy</h5>
                  <p className="mt-3 leading-7 text-slate-600">Payments may be processed through GCash, Maya, bank transfer, cash on delivery, or other approved payment methods available on the platform. Clients are encouraged to pay only through official CleanFixGo payment channels for transparency and booking protection. Workers are prohibited from requesting unauthorized advance payments outside approved platform arrangements unless clearly approved by the client and platform management.</p>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">📸 Photo Proof Policy</h5>
                  <p className="mt-3 leading-7 text-slate-600">Workers and clients may upload before-and-after photos, damage images, receipts, accomplishment proof, and work progress documentation for verification, quality assurance, dispute resolution, and service completion confirmation. Uploaded content must remain respectful, lawful, work-related, and free from inappropriate or misleading material. CleanFixGo may review uploaded files for operational and security purposes.</p>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">👷 Worker Responsibilities</h5>
                  <p className="mt-3 leading-7 text-slate-600">Workers are expected to arrive on time, wear appropriate attire, communicate professionally, complete assigned tasks honestly, maintain cleanliness, protect client property, follow safety procedures, and comply with platform standards. Workers must immediately report accidents, emergencies, damages, incidents, or client concerns to CleanFixGo management. Unauthorized substitutions, hidden charges, abusive behavior, and unsafe work practices are strictly prohibited.</p>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">🏆 Incentive & Commission Terms</h5>
                  <p className="mt-3 leading-7 text-slate-600">Workers receive 85% of completed booking payments while CleanFixGo retains a 15% platform service fee for operations, worker verification, platform maintenance, support systems, cloud storage, marketing, and administrative management. Incentives, bonuses, badges, featured worker recognition, and promotional rewards may be granted based on performance ratings, completed bookings, professionalism, attendance, and customer satisfaction. Incentive programs may be modified depending on operational policies and business requirements.</p>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-slate-50 p-5">
                  <h5 className="text-xl font-black text-emerald-900">🛡️ Safety & Conduct Rules</h5>
                  <p className="mt-3 leading-7 text-slate-600">All users of CleanFixGo are expected to maintain professionalism, honesty, respect, and safe behavior during bookings and communications. Harassment, threats, discrimination, intoxication, illegal activity, theft, violence, property damage, unsafe conduct, or inappropriate behavior may result in immediate suspension, account termination, investigation, or legal action. CleanFixGo prioritizes worker safety, client protection, and responsible service operations at all times.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Recommended Tools & Supplies</p>
              <h3 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Trusted tools, materials, and home service essentials.</h3>
              <p className="mt-3 max-w-3xl text-slate-600">Explore recommended cleaning materials, hardware tools, electrical supplies, plumbing equipment, and construction essentials from trusted suppliers and marketplace partners.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-black text-emerald-800">🛒 Trusted Marketplace Partners</div>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            <ToolCard icon="🧹" title="Cleaning Tools" text="Professional cleaning materials, brushes, disinfectants, and sanitation equipment." />
            <ToolCard icon="🧰" title="Repair Equipment" text="Trusted tools for appliance repair, diagnostics, maintenance, and troubleshooting." />
            <ToolCard icon="🪣" title="Home Supplies" text="Buckets, detergents, sprays, gloves, masks, and household essentials." />
            <ToolCard icon="🔧" title="Construction Tools" text="Equipment for electrical work, plumbing, masonry, carpentry, and installations." />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-emerald-100 text-5xl shadow-inner">🤝</div>
              <h4 className="mt-6 text-3xl font-black text-emerald-950">Supplier Partnership Program</h4>
              <p className="mt-4 leading-8 text-slate-600">Partner with hardware stores, cleaning suppliers, construction brands, and trusted tool companies to provide quality materials and exclusive marketplace deals for workers and clients.</p>
              <div className="mt-5 space-y-3 text-sm font-bold text-slate-700">
                <div className="rounded-2xl bg-white p-4 shadow-sm">🏪 Trusted Hardware Suppliers</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">🧴 Cleaning Materials Partnerships</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">🔨 Construction Supply Collaborations</div>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-emerald-100 text-5xl shadow-inner">🛍️</div>
              <h4 className="mt-6 text-3xl font-black text-emerald-950">Affiliate Product Recommendations</h4>
              <p className="mt-4 leading-8 text-slate-600">Recommend products, tools, and home essentials to clients and workers through affiliate marketplace partnerships while generating additional platform income.</p>
              <div className="mt-5 space-y-3 text-sm font-bold text-slate-700">
                <div className="rounded-2xl bg-white p-4 shadow-sm">💳 Affiliate Marketplace Links</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">🪛 Recommended Professional Tools</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">🧹 Home Cleaning Essentials</div>
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-emerald-100 text-5xl shadow-inner">🧰</div>
              <h4 className="mt-6 text-3xl font-black text-emerald-950">Worker Tool Marketplace</h4>
              <p className="mt-4 leading-8 text-slate-600">Provide workers with access to affordable tools, repair kits, cleaning equipment, safety gear, and professional materials directly through the platform marketplace.</p>
              <div className="mt-5 space-y-3 text-sm font-bold text-slate-700">
                <div className="rounded-2xl bg-white p-4 shadow-sm">🪜 Equipment & Safety Gear</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">🔧 Repair Kits & Power Tools</div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">📦 Worker Essentials Marketplace</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-10 shadow-xl">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-black uppercase tracking-[0.2em] text-emerald-800">
                  Godly Mission & Vision
                </div>
                <h3 className="mt-5 text-5xl font-black tracking-tight text-emerald-950">Serving homes and families with honesty, care, and integrity.</h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">CleanFixGo is committed to providing safe, reliable, and professional home services while creating livelihood opportunities for hardworking Filipino workers guided by Godly values.</p>
              </div>

              <div className="grid gap-5">
                <div className="rounded-[2rem] border border-emerald-100 bg-white p-7 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-4xl">🙏</div>
                    <div>
                      <h4 className="text-2xl font-black text-emerald-950">Mission</h4>
                      <p className="mt-2 leading-7 text-slate-600">To serve families with honest, safe, clean, and excellent home services guided by Godly values, professionalism, and compassion.</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-emerald-100 bg-white p-7 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-4xl">🌍</div>
                    <div>
                      <h4 className="text-2xl font-black text-emerald-950">Vision</h4>
                      <p className="mt-2 leading-7 text-slate-600">To become a trusted home service platform that empowers workers, protects homes, supports communities, and delivers reliable services across the Philippines.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-100 bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black">Clean<span className="text-emerald-400">Fix</span>Go</h2>
            <p className="mt-1 text-sm text-slate-400">Home services made simple, safe, and God-centered.</p>
            <p className="mt-2 text-xs text-slate-500">© 2026 CleanFixGo. All rights reserved. Unauthorized copying, reproduction, distribution, or use of CleanFixGo content, branding, service structure, platform materials, and digital assets is prohibited.</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>📱 Mobile Number: 09399017541</p>
              <p>📧 Email: cleanitfixitgo@gmail.com</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <button className="rounded-2xl bg-emerald-600 px-5 py-3 font-bold hover:bg-emerald-700">📩 Contact Support 24/7</button>
            <div className="flex flex-wrap gap-3 text-xs text-slate-400">
              <a href="#contract" className="hover:text-emerald-300">Terms & Conditions</a>
              <span>•</span>
              <a href="#contract" className="hover:text-emerald-300">Privacy Policy</a>
              <span>•</span>
              <a href="#contract" className="hover:text-emerald-300">Service Agreement</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureModule({ icon, title, text }) {
  return (
    <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">{icon}</div>
      <h3 className="text-lg font-black text-emerald-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
      <div className="mt-4 rounded-full bg-white px-3 py-2 text-center text-xs font-black text-emerald-700 shadow-sm">Firebase / App Ready</div>
    </div>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-700">{icon}</div>
      <h3 className="text-xl font-black text-slate-950">{title}</h3>
      <p className="mt-2 leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function FormInput({ label, type = "text", placeholder = "", value, onChange }) {
  const inputProps = value !== undefined ? { value } : {};

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-slate-700">{label}</span>
      <input
        type={type}
        {...inputProps}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
      />
    </label>
  );
}

function FormSelect({ label, value, options, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-slate-700">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function PhotoBox({ label }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center">
      <div className="text-2xl">📸</div>
      <p className="mt-2 text-sm font-black">{label} Photo</p>
    </div>
  );
}

function ToolCard({ icon, title, text }) {
  return (
    <div className="rounded-[2.5rem] border border-emerald-100 bg-white p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl">
      <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-emerald-50 text-6xl shadow-inner">{icon}</div>
      <h3 className="mt-6 text-2xl font-black text-emerald-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function UploadCard({ icon, title, text }) {
  const [uploadStatus, setUploadStatus] = useState("No file selected");

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">{icon}</div>
        <div>
          <h4 className="font-black text-slate-900">{title}</h4>
          <p className="text-xs text-slate-500">{text}</p>
        </div>
      </div>

      <label className="mt-4 block cursor-pointer rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50 p-5 text-center transition hover:bg-emerald-100">
        <input
          type="file"
          className="hidden"
          accept="image/*,.pdf,.doc,.docx"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) {
              setUploadStatus("No file selected");
              return;
            }
            setUploadStatus(`Selected: ${file.name}`);
          }}
        />
        <p className="text-sm font-bold text-emerald-800">Click to Upload File</p>
        <p className="mt-2 text-xs font-semibold text-slate-600">{uploadStatus}</p>
      </label>

      <p className="mt-3 text-xs leading-5 text-slate-500">
        Preview mode only: file selection works, but real cloud upload requires Firebase Storage or Google Drive API connection.
      </p>
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="min-w-32">
      <div className="mb-1 flex justify-between text-xs font-bold text-slate-600">
        <span>{value}%</span>
        <span>Progress</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-emerald-100">
        <div className="h-full rounded-full bg-emerald-600" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ProgressCard({ label, wages, jobs, progress, commission }) {
  return (
    <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-xl">
      <div className="flex items-center justify-between">
        <h4 className="text-2xl font-black text-emerald-950">{label} Progress</h4>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-black text-emerald-700">{progress}%</span>
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex justify-between rounded-2xl bg-slate-50 p-3"><span className="font-bold text-slate-600">Total Wages</span><span className="font-black text-slate-950">{money(wages)}</span></div>
        <div className="flex justify-between rounded-2xl bg-slate-50 p-3"><span className="font-bold text-slate-600">Completed Jobs</span><span className="font-black text-slate-950">{jobs}</span></div>
        <div className="flex justify-between rounded-2xl bg-slate-50 p-3"><span className="font-bold text-slate-600">15% Platform Share</span><span className="font-black text-emerald-700">{money(commission)}</span></div>
      </div>
      <div className="mt-5">
        <ProgressBar value={progress} />
      </div>
    </div>
  );
}

function DashboardCard({ icon, title, value, text }) {
  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <div className="text-3xl">{icon}</div>
      <h4 className="mt-3 text-sm font-black uppercase tracking-wide text-slate-500">{title}</h4>
      <p className="mt-2 text-3xl font-black text-emerald-800">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}
