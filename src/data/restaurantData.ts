/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review, ContactInfo } from '../types';

export const contactInfo: ContactInfo = {
  name: "Inti Bhojanam",
  teluguName: "ఇంటి భోజనం",
  address: "Archi Center, Laalkula road, ayyappa nagar, archi centre",
  locationDetails: "Vijayawada, Andhra Pradesh",
  city: "Vijayawada",
  pincode: "520007",
  phone: "074167 71771",
  whatsappNumber: "+917416771771",
  plusCode: "FMPC+R5 Vijayawada, Andhra Pradesh",
  // Google Maps embed URL centered on Ayyappa Nagar, Vijayawada or specifically pointing to the location
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.2638890252126!2d80.6558448!3d16.5122177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fabeb4a5b8a5%3A0xc3cf277f06ea462f!2sArchi%20Center%2C%20Laalkula%20road%2C%20ayyappa%20nagar%2C%20Vijayawada!5e0!3m2!1sen!2sin!4v1718635609160!5m2!1sen!2sin",
  timing: {
    days: "Monday - Sunday",
    hours: "11:00 AM - 10:30 PM"
  }
};

export const menuItems: MenuItem[] = [
  // Categories: 'bhojanam' | 'tiffins' | 'specialties' | 'pickles' | 'drinks'
  {
    id: "bhojanam-special",
    name: "Special Telugu Inti Bhojanam",
    teluguName: "స్పెషల్ తెలుగు ఇంటి భోజనం",
    description: "The complete traditional feast served with steam-cooked premium Sona Masoori rice, Neyyi (pure ghee), authentic Mudda Pappu, rich Sambar, Majjiga Pulusu, two varieties of fresh daily curries (Vepudu & Koora), Charu (rasam), fresh homemade Perugu (curd), spicy Avakaya pickle, Appadam, and a traditional sweet.",
    price: 180,
    category: "bhojanam",
    imageUrl: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    isSpicy: "medium",
    tags: ["Authentic", "Unlimited Rice", "Local Favorite"]
  },
  {
    id: "bhojanam-regular",
    name: "Pappu Charu Bhojanam",
    teluguName: "పప్పు చారు భోజనం",
    description: "A comforting daily meal featuring hot rice, traditional Andhra Pappu (spiced lentil dal), flavorful Pappu Charu, dry stir-fry curry, homemade pickle, fresh butter milk, and appadam. Brings back memories of grandma's kitchen.",
    price: 130,
    category: "bhojanam",
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isSpicy: "medium",
    tags: ["Daily Comfort", "Authentic"]
  },
  {
    id: "gutti-vankaya-meals",
    name: "Gutti Vankaya Special Combo",
    teluguName: "గుత్తి వంకాయ స్పెషల్ భోజనం",
    description: "Traditional Andhra meal served with the crown jewel of Telugu cuisine: slow-cooked Gutti Vankaya Koora (Stuffed Brinjal in rich peanut-sesame masala gravy), hot rice with ghee, dal, rasam, and curd.",
    price: 210,
    category: "bhojanam",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    isSpicy: "high",
    tags: ["Chef Special", "Stuffed Brinjal"]
  },
  {
    id: "tiffin-idli",
    name: "Ghee Karam Podi Idli",
    teluguName: "నెయ్యి కారం పొడి ఇడ్లీ",
    description: "Steam-fresh soft spongy idlis (3 pcs) generously smeared with fresh pure ghee (Aavu Neyyi) and a mountain of traditional spiced gun powder (Nallakaram podi). Served with fresh coconut chutney and piping hot sambar.",
    price: 60,
    category: "tiffins",
    imageUrl: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    isSpicy: "medium",
    tags: ["Famous Breakfast", "Kids Love It"]
  },
  {
    id: "tiffin-dosa",
    name: "Andhra Allam Masala Dosa",
    teluguName: "ఆంధ్రా అల్లం మసాలా దోశ",
    description: "Super crispy golden crepe spread with our signature spicy allam pachadi (ginger pickle paste) and filled with traditional potato masala. Served with peanut chutney and sambar.",
    price: 80,
    category: "tiffins",
    imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isSpicy: "high",
    tags: ["Crispy", "Spicy Ginger"]
  },
  {
    id: "tiffin-pesarattu",
    name: "Ghee MLA Pesarattu Upma",
    teluguName: "నేతి ఎమ్మెల్యే పెసరట్టు ఉప్మా",
    description: "A true Andhra classic: healthy green gram (moong dal) crepe topped with chopped ginger, green chillies, and onions, stuffed with savory suji upma and doused in fragrant pure ghee. Ultimate comfort food.",
    price: 100,
    category: "tiffins",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    isSpicy: "medium",
    tags: ["Royal Icon", "High Protein"]
  },
  {
    id: "special-pulihora",
    name: "Kovela Tamarind Pulihora",
    teluguName: "కోవెల చింతపండు పులిహోర",
    description: "Temple-style tamarind rice simmered with custom-ground spices, seasoned with mustard seeds, chana dal, urad dal, green chillies, fresh ginger, and a generous heap of roasted crunchy peanuts and cashew nuts.",
    price: 110,
    category: "specialties",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isSpicy: "medium",
    tags: ["Temple Style", "Tangy & Nutty"]
  },
  {
    id: "ulvacharu-biryani",
    name: "Ulavacharu Veg Biryani",
    teluguName: "ఉలవచారు వెజ్ బిర్యానీ",
    description: "Rich, fragrant basmati rice slow-cooked with fresh local vegetables, layered with the famous rich and tangy Ulavacharu (Andhra brown horse gram extract soup) and ghee. Served with raita and mirchi ka salan.",
    price: 220,
    category: "specialties",
    imageUrl: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    isSpicy: "high",
    tags: ["Andhra Special", "Tangy Spicy"]
  },
  {
    id: "pickle-avakaya",
    name: "Andhra Avakaya Pachadi (Bottle)",
    teluguName: "ఆంధ్రా ఆవకాయ పచ్చడి (సంచీ/సీసా)",
    description: "A bottle of our signature home-grown, sun-dried raw mango pickle made with pure double-filtered cold-pressed sesame oil, premium Guntur red chilli powder, and hand-selected locally sourced raw mango pieces.",
    price: 150,
    category: "pickles",
    imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isSpicy: "high",
    tags: ["Retail Packs", "Traditional Store"]
  },
  {
    id: "pickle-allam",
    name: "Kottu Allam Pachadi",
    teluguName: "కొట్టు అల్లం పచ్చడి",
    description: "Traditional semi-coarse ginger pickle packed with sweet-sour jaggery tamarind notes. Best accompanied with home foods or breakfasts. (250g Jar)",
    price: 140,
    category: "pickles",
    isVeg: true,
    isSpicy: "high",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
    tags: ["Sweet & Sharp", "Ginger Health"]
  },
  {
    id: "drink-buttermilk",
    name: "Masala Perugu Majjiga",
    teluguName: "మసాలా పెరుగు మజ్జిగ",
    description: "Cool, digestive buttermilk churned from fresh home-set thick yogurt, infused with crushed ginger, green chillies, aromatic curry leaves, fresh coriander, and a hint of salt.",
    price: 35,
    category: "drinks",
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isSpicy: "low",
    tags: ["Ultimate Cooler", "Digestive Helper"]
  },
  {
    id: "drink-coffee",
    name: "Traditional South Filter Coffee",
    teluguName: "ఫిల్టర్ కాఫీ",
    description: "Brewed with premium fresh-roasted chicory blend coffee powder in modern brass double-drip filter, mixed with boiling rich foaming full-cream milk.",
    price: 45,
    category: "drinks",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isPopular: true,
    tags: ["Morning Classic", "Freshly Brewed"]
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    name: "Satish Kumar Rao",
    rating: 5,
    text: "Pure bliss! The Special Telugu Inti Bhojanam feels exactly like eating in a traditional home back in the village. The Pappu with pure ghee and Avakaya combination is heavenly. The quality is extremely consistent and pure. Easily the best meal spot in Vijayawada currently!",
    date: "2 weeks ago",
    initials: "SR",
    verified: true
  },
  {
    id: "rev-2",
    name: "Sujatha Reddy",
    rating: 5,
    text: "The Gutti Vankaya Koora is out of this world! It has the exact depth of fresh roasted spices and peanuts. Very light on stomach too because they use excellent cold-pressed oils. Highly recommend ordering in advance/early for afternoons as they get crowded fast.",
    date: "1 month ago",
    initials: "SR",
    verified: true
  },
  {
    id: "rev-3",
    name: "Kalyan Ram",
    rating: 5,
    text: "Extremely tidy place, humble hospitality. MLA Pesarattu with Upma has that genuine ghee smell and crispy texture. Filter coffee was strong and perfect finish to a wonderful breakfast. Real values!",
    date: "3 weeks ago",
    initials: "KR",
    verified: true
  },
  {
    id: "rev-4",
    name: "Anitha Venkatesh",
    rating: 4.8,
    text: "We ordered regular delivery of Pappu Charu meals via WhatsApp. Quick service and wonderfully packed in eco-friendly banana-leaf lined boxes. Extremely traditional and healthy option for office lunches. God bless!",
    date: "1 month ago",
    initials: "AV",
    verified: true
  },
  {
    id: "rev-5",
    name: "Srinivas Rao K",
    rating: 5,
    text: "Great experience at Inti Bhojanam. As the name says it is literally high standard home food. No artificial colors, no heavy tasting salts. Pure Andhra culinary art. Highly rated with good reason!",
    date: "3 days ago",
    initials: "SK",
    verified: true
  },
  {
    id: "rev-6",
    name: "Pranathi G",
    rating: 5,
    text: "Their ginger pickle (Allam Pachadi) is amazing, bought 2 bottles on my visit to Ayyappa Nagar clinic. Absolutely traditional. If you love clean homestyle food in Vijayawada, please do not search further.",
    date: "2 months ago",
    initials: "PG",
    verified: true
  }
];
