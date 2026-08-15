export const hotels = [
  {
    id: 1,
    name: "Chitlang Organic Village Resort",
    type: "mid",
    price: 3500,
    rating: 5,
    phone: "9815369883",
    features: ["Free Breakfast", "WiFi", "Parking", "Campfire"],
    desc: "First resort in Chitlang (est. 2010). Community-based agro-tourism with pear orchards.",
    emoji: "🌲",
    color: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  {
    id: 2,
    name: "Chitlang Resort Pvt. Ltd.",
    type: "luxury",
    price: 5500,
    rating: 5,
    phone: "9815369883",
    features: ["Hot Water", "Private Bath", "Garden", "Restaurant"],
    desc: "The most upscale accommodation in town. Spacious rooms with stunning hill views.",
    emoji: "🏨",
    color: "linear-gradient(135deg, #f093fb, #f5576c)"
  },
  {
    id: 3,
    name: "Goat Cheese Homestay",
    type: "budget",
    price: 1500,
    rating: 4,
    phone: "9815369883",
    features: ["Cheese Tour", "Home Cooked", "Farm Stay", "WiFi"],
    desc: "Stay with the family that brought goat cheese to Nepal. Learn from France-trained experts.",
    emoji: "🧀",
    color: "linear-gradient(135deg, #4facfe, #00f2fe)"
  },
  {
    id: 4,
    name: "Om Adhyay Retreat Resort",
    type: "luxury",
    price: 6000,
    rating: 5,
    phone: "9815369883",
    features: ["Swimming Pool", "Restaurant", "Bar", "Garden"],
    desc: "Located in nearby Tistung with pool and restaurant. Popular among celebrities.",
    emoji: "🏊",
    color: "linear-gradient(135deg, #fa709a, #fee140)"
  },
  {
    id: 5,
    name: "Joshi Homestay",
    type: "budget",
    price: 1200,
    rating: 4,
    phone: "9815369883",
    features: ["Local Food", "Cultural Show", "Clean Rooms", "Guide"],
    desc: "Authentic Newari hospitality with traditional home-cooked meals and cultural immersion.",
    emoji: "🏠",
    color: "linear-gradient(135deg, #a8edea, #fed6e3)"
  },
  {
    id: 6,
    name: "Chitlang View Holidays Inn",
    type: "mid",
    price: 2800,
    rating: 4,
    phone: "9815369883",
    features: ["Valley View", "Balcony", "Room Service", "Parking"],
    desc: "Perfect for families with panoramic valley views and easy access to hiking trails.",
    emoji: "⛰️",
    color: "linear-gradient(135deg, #ffecd2, #fcb69f)"
  },
    {
    id: 6,
    name: "28 homes chitlang",
    type: "mid",
    price: 2500,
    rating: 4,
    phone: "9815369883",
    features: ["Valley View", "Balcony", "Room Service", "Parking"],
    desc: "Perfect for families with panoramic valley views and easy access to hiking trails.",
    emoji: "⛰️",
    color: "linear-gradient(135deg, #ffecd2, #fcb69f)"
  }

];

export const routines = [
  { time: "06:00 AM", emoji: "☀️", title: "Sunrise at Chandragiri", desc: "Start your day with breathtaking sunrise from Chandragiri Hills (8,289 ft). Take the cable car or hike up for panoramic Himalayan views." },
  { time: "08:00 AM", emoji: "🍽️", title: "Traditional Breakfast", desc: "Enjoy authentic Newari breakfast — Bara, Chatamari, and fresh organic tea from Chitlang's gardens." },
  { time: "10:00 AM", emoji: "🥾", title: "Village Heritage Walk", desc: "Explore Lichchavi stone inscriptions, visit the Ashoka Chaitya, and admire traditional Newari wood carvings." },
  { time: "12:30 PM", emoji: "🧀", title: "Goat Cheese Factory Tour", desc: "Visit Nepal's first goat cheese factory. Learn the art from France-trained experts and taste fresh organic cheese." },
  { time: "03:00 PM", emoji: "💧", title: "Indrasarovar Lake", desc: "Trek to Kulekhani — Nepal's largest man-made lake. Enjoy boating, fishing for giant trout, and village exploration." },
  { time: "07:00 PM", emoji: "🔥", title: "Campfire & Cultural Night", desc: "End your day with a campfire under the stars. Enjoy traditional music, dance performances, and Dal-Bhat dinner." }
];

export const news = [
  { id: 1, date: "Aug 10, 2026", emoji: "🛣️", color: "linear-gradient(135deg, #2d5a3d, #4a7c59)", title: "New Road Connectivity", desc: "Thankot-Chitlang road reduces travel time by 40%, making this hidden gem more accessible.", modalKey: "road" },
  { id: 2, date: "Jul 28, 2026", emoji: "🌿", color: "linear-gradient(135deg, #f093fb, #f5576c)", title: "Organic Tourism Zone", desc: "Chitlang declared Nepal's first Organic Tourism Zone promoting sustainable farming.", modalKey: "organic" },
  { id: 3, date: "Jul 15, 2026", emoji: "🎓", color: "linear-gradient(135deg, #4facfe, #00f2fe)", title: "Madan Bhandari University", desc: "New university campus inaugurated in Chitlang, boosting local economy.", modalKey: "university" },
  { id: 4, date: "Jun 30, 2026", emoji: "🍐", color: "linear-gradient(135deg, #fa709a, #fee140)", title: "Annual Pear Festival", desc: "Pear Garden harvest festival this September with cultural programs and farm tours.", modalKey: "festival" },
  { id: 5, date: "Jun 12, 2026", emoji: "🏡", color: "linear-gradient(135deg, #a8edea, #fed6e3)", title: "10 New Homestays", desc: "New homestays offering authentic Newari hospitality. Capacity increased by 30%.", modalKey: "homestay" },
  { id: 6, date: "May 22, 2026", emoji: "🎣", color: "linear-gradient(135deg, #ffecd2, #fcb69f)", title: "Trout Fishing Season", desc: "Indrasarovar trout season opens. Anglers can expect catches up to 5kg.", modalKey: "fishing" }
];

export const attractions = [
  { key: "ashoka", title: "Ashoka Chaitya", subtitle: "Ancient stone stupa 2,000+ years old", img: "images/ashoka-chaitya.jpg", emoji: "🛕" },
  { key: "satdhara", title: "Satdhara (Seven Taps)", subtitle: "Historic stone water spouts", img: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600", emoji: "💧" },
  { key: "pear", title: "Pear Garden", subtitle: "1,000+ organic pear trees", img: "https://images.unsplash.com/photo-1514756331096-7f14285e2e3d?w=600", emoji: "🍐" },
  { key: "indrasarovar", title: "Indrasarovar Lake", subtitle: "Nepal's largest man-made lake", img: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600", emoji: "🚣" },
  { key: "cablecar", title: "Chandragiri Cable Car", subtitle: "Scenic ride to 8,289 ft peak", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600", emoji: "🚡" },
  { key: "markhu", title: "Markhu Village", subtitle: "Suspension bridge & rustic lifestyle", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", emoji: "🌉" }
];

export const modalData = {
  road: { title: "New Road Connectivity to Chitlang", content: "The Nepal government completed the Thankot-Chitlang road via Tistung. This black-topped road reduced travel time from Kathmandu by 40%. Features scenic viewpoints and rest stops for travelers." },
  organic: { title: "Chitlang Declared Organic Tourism Zone", content: "The Ministry of Tourism declared Chitlang as Nepal's first 'Organic Tourism Zone.' Promotes sustainable farming, bans chemical fertilizers in tourist areas, and encourages organic meals at homestays." },
  university: { title: "Madan Bhandari University Inaugurated", content: "The Madan Bhandari University of Science and Technology opened in Chitlang. Offers agriculture, tourism management, and environmental science courses. Expected to boost local economy and employment." },
  festival: { title: "Annual Pear Festival Announced", content: "September 15-25, 2026 at Chitlang Pear Garden. Over 1,000 organic pear trees. Includes pear tasting, farm tours, cultural programs by Newar and Tamang communities, and farmers' market." },
  homestay: { title: "10 New Homestays Registered", content: "Ten new homestays registered under Nepal Tourism Board's program. Family-run accommodations with authentic Newari hospitality, traditional meals, and cultural experiences. Total now 35 homestays." },
  fishing: { title: "Trout Fishing Season Opens", content: "Indrasarovar River trout fishing season runs May through October. Best catches during monsoon. Some trout weigh up to 5kg. Permits available at local tourism office." },
  ashoka: { title: "Ashoka Chaitya", content: "Ancient stone stupa believed erected by Emperor Ashoka over 2,000 years ago. One of Nepal's earliest Buddhist monuments. Gives Chitlang its name (Newari 'Chaittya Lhown' = stone chaitya). Protected archaeological site." },
  satdhara: { title: "Satdhara (Seven Taps)", content: "Historic stone water spout system with seven taps from the Malla period. Intricate stone carvings and continuous fresh mountain water flow. Remarkable example of ancient Nepali engineering." },
  pear: { title: "Chitlang Pear Garden", content: "Over 1,000 pear trees across terraced hillsides. Seasonal pear picking, fresh pear juice tasting, and organic farming education. Part of Chitlang Organic Village Resort." },
  indrasarovar: { title: "Indrasarovar Lake (Kulekhani)", content: "Nepal's largest man-made lake from Kulekhani Dam. About 40 minutes on foot from Chitlang. Boating (NPR 200-500), trout fishing, and stunning hill views. Considered sacred by locals." },
  cablecar: { title: "Chandragiri Cable Car", content: "Ride to 8,289 feet for panoramic views of Kathmandu Valley and Himalayan ranges. From top station, scenic 2-hour downhill hike to Chitlang through lush forests and terraced fields." },
  markhu: { title: "Markhu Village & Suspension Bridge", content: "Picturesque village on Indrasarovar River banks. Iconic suspension bridge — one of the most photographed views in the region. Friendly locals, village temple, and rustic lifestyle." }
};

export const stats = [
  { value: "2,200+", label: "Meters Altitude" },
  { value: "300+", label: "Years of History" },
  { value: "160+", label: "Flora Species" },
  { value: "22km", label: "From Kathmandu" }
];
