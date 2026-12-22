// All site content lives here – edit this file to update text, timings, festivals, etc.
import garbhagriha from "../assets/images/shivling-garbhagriha.jpeg";
import shringar from "../assets/images/shivling-shringar.jpeg";
import shivParvati from "../assets/images/shiv-parvati-nandi.jpeg";
import altar from "../assets/images/deities-altar.jpeg";

export const images = { garbhagriha, shringar, shivParvati, altar };

export const contact = {
  name: "Australian Sanatan Dharma Association INC",
  shortName: "Shiv Mandir",
  addressLine1: "10 Junia Avenue",
  addressLine2: "Toongabbie NSW 2145, Australia",
  addressShort: "10 Junia Avenue, Toongabbie NSW 2145",
  phone: "+61 488 942 872",
  phoneHref: "tel:+61488942872",
  email: "Australiansanatandharma@gmail.com",
  emailHref: "mailto:Australiansanatandharma@gmail.com",
  mapEmbed:
    "https://maps.google.com/maps?q=10%20Junia%20Avenue%2C%20Toongabbie%20NSW%202145&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Poojas & Events" },
  { to: "/contact", label: "Contact" },
];

// NOTE: sample timings – confirm with the mandir committee
export const timings = [
  { day: "Monday – Friday", time: "7:00 AM – 10:00 AM  |  5:00 PM – 8:30 PM" },
  { day: "Saturday & Sunday", time: "7:00 AM – 1:00 PM  |  4:00 PM – 9:00 PM" },
  { day: "Morning Aarti", time: "7:30 AM (daily)" },
  { day: "Evening Aarti", time: "7:00 PM (daily)" },
  { day: "Somvar (Monday)", time: "Special Shiv Abhishek – 7:00 PM" },
];

export const homeServices = [
  { icon: "🔱", title: "Rudrabhishek", text: "Sacred abhishek of the Shivling with milk, water, honey and Vedic mantras for peace and prosperity." },
  { icon: "🪔", title: "Daily Aarti", text: "Join the morning and evening aarti and receive the blessings of Bholenath every day." },
  { icon: "🔥", title: "Havan & Yagya", text: "Havan for special occasions, Navgrah shanti and purification of home and mind." },
  { icon: "🌸", title: "Sanskaar Poojas", text: "Naamkaran, Mundan, Griha Pravesh, Vivah and other ceremonies, at the mandir or your home." },
];

export const homeFestivals = [
  { date: "🕉️ Phalguna · Feb / Mar", title: "Maha Shivratri", text: "Our biggest night of the year — four prahar puja, Rudrabhishek, bhajans and jagran through the night." },
  { date: "🌧️ Shravan · Jul / Aug", title: "Shravan Maas", text: "The holy month of Bhagwan Shiva, with special abhishek every Shravan Somvar and Kanwar jal offering." },
  { date: "🪔 Kartik · Oct / Nov", title: "Diwali & Navratri", text: "Durga puja, garba, Lakshmi puja and deepotsav — celebrated together with the whole community." },
];

export const gallery = [
  { src: garbhagriha, alt: "Shivling in the garbhagriha with golden arch", caption: "Garbhagriha" },
  { src: shringar, alt: "Shivling shringar with flowers", caption: "Shivling Shringar" },
  { src: shivParvati, alt: "Shiv Parvati seated on Nandi", caption: "Shiv–Parvati on Nandi" },
  { src: altar, alt: "Deities decorated with flowers during aarti", caption: "Aarti Darshan" },
];

export const mission = [
  { icon: "🕉️", title: "Mission", text: "To provide a sacred space for worship of Bhagwan Shiva and to promote the teachings, culture and festivals of Sanatan Dharma in Australia." },
  { icon: "🌏", title: "Vision", text: "A strong, united Hindu community in Sydney that carries the eternal values of dharma, seva and bhakti into the future." },
  { icon: "👨‍👩‍👧‍👦", title: "Next Generation", text: "Bal Sanskaar classes, Hindi and Sanskrit learning, and festivals that help our children understand and love their heritage." },
];

export const deities = [
  { name: "Bhagwan Shiva (Shivling)", text: "Mahadev, the auspicious one, destroyer of ignorance and giver of liberation." },
  { name: "Maa Parvati", text: "the Divine Mother, embodiment of shakti, love and devotion." },
  { name: "Shri Ganesh", text: "Vighnaharta, remover of obstacles, worshipped first in every puja." },
  { name: "Kartikeya (Murugan)", text: "the commander of the divine forces, giver of courage and wisdom." },
  { name: "Nandi Maharaj", text: "the devoted vahan of Shiva, who carries our prayers to Mahadev." },
];

export const values = [
  { icon: "🙏", title: "Bhakti", text: "Pure devotion to the Divine in every act of worship." },
  { icon: "🤝", title: "Seva", text: "Selfless service to the mandir and to society." },
  { icon: "📿", title: "Satya", text: "Living with truth, honesty and integrity." },
  { icon: "🕊️", title: "Ahimsa", text: "Compassion and non-violence towards all beings." },
];

export const templePoojas = [
  { icon: "🔱", title: "Rudrabhishek", text: "Abhishek of the Shivling with panchamrit, gangajal and bilva patra while chanting Shri Rudram. For health, peace and removal of obstacles.", tag: "Book on request →" },
  { icon: "🌙", title: "Somvar Shiv Puja", text: "Every Monday evening — special abhishek, Shiv chalisa and aarti. Devotees can sponsor the puja for their family.", tag: "Every Monday →" },
  { icon: "🪐", title: "Navgrah Shanti", text: "Puja and havan to the nine planets to reduce doshas and bring harmony and balance into life.", tag: "Book on request →" },
  { icon: "📖", title: "Satyanarayan Katha", text: "Katha and puja of Bhagwan Vishnu, performed on Purnima and on any auspicious occasion for the family.", tag: "Purnima & on request →" },
  { icon: "🐘", title: "Ganesh Puja", text: "Worship of Shri Ganesh before any new beginning — a new home, business, vehicle or journey.", tag: "Book on request →" },
  { icon: "📿", title: "Maha Mrityunjaya Jaap", text: "Jaap of the Maha Mrityunjaya mantra for good health, long life and protection from illness.", tag: "Book on request →" },
];

export const sanskaars = [
  "Naamkaran (naming ceremony)",
  "Annaprashan & Mundan",
  "Upanayan (Janeu) sanskaar",
  "Vivah (Hindu wedding) & engagement",
  "Griha Pravesh & Vastu Shanti",
  "Birthday & anniversary puja",
  "Antim Sanskaar, Shraddh & Pitru puja",
];

export const festivals = [
  { date: "Jan / Feb", title: "Makar Sankranti & Vasant Panchami", text: "Til-gud prasad, Saraswati puja and blessings for students." },
  { date: "Feb / Mar", title: "Maha Shivratri", text: "All-night four prahar puja, Rudrabhishek, bhajan sandhya and jagran." },
  { date: "Mar", title: "Holi", text: "Holika dahan and a joyful celebration of colours with the community." },
  { date: "Mar / Apr", title: "Chaitra Navratri & Ram Navami", text: "Nine days of Durga puja, followed by the birth celebration of Shri Ram." },
  { date: "Jul / Aug", title: "Shravan Maas & Raksha Bandhan", text: "Shravan Somvar abhishek every Monday of the holy month of Shiva." },
  { date: "Aug / Sep", title: "Janmashtami & Ganesh Chaturthi", text: "Midnight Krishna janm celebration and Ganpati sthapana with visarjan." },
  { date: "Sep / Oct", title: "Sharad Navratri & Dussehra", text: "Durga puja, garba & dandiya nights and Vijaya Dashami." },
  { date: "Oct / Nov", title: "Diwali & Annakut", text: "Lakshmi puja, deepotsav and Govardhan annakut prasad." },
  { date: "Nov / Dec", title: "Kartik Purnima & Gita Jayanti", text: "Deep daan, Satyanarayan katha and recitation of the Bhagavad Gita." },
];

export const programs = [
  { icon: "🎶", title: "Bhajan Sandhya", text: "Weekly kirtan and bhajans with the community." },
  { icon: "🧒", title: "Bal Sanskaar", text: "Stories, shlokas and values for children." },
  { icon: "🧘", title: "Yoga & Meditation", text: "Sessions for physical and spiritual well-being." },
  { icon: "🍛", title: "Prasad & Bhandara", text: "Community meals served on festival days." },
];

export const donations = [
  { icon: "🪔", title: "Daily Puja Seva", text: "Sponsor the daily abhishek, flowers and aarti in the name of your family." },
  { icon: "🎉", title: "Festival Sponsorship", text: "Help us celebrate Maha Shivratri, Navratri, Diwali and other festivals." },
  { icon: "🏛️", title: "Mandir Development", text: "Contribute towards the upkeep and future growth of the mandir." },
];
