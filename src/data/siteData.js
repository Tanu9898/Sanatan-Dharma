// All site content lives here. Edit this file to update text, timings, festivals, etc.
import garbhagriha from "../assets/images/shivling-garbhagriha.jpeg";
import shringar from "../assets/images/shivling-shringar.jpeg";
import shivParvati from "../assets/images/shiv-parvati-nandi.jpeg";
import altar from "../assets/images/deities-altar.jpeg";

export const images = { garbhagriha, shringar, shivParvati, altar };

export const contact = {
  name: "Australian Sanatan Dharma Association INC",
  shortName: "Shiv Mandir",
  addressLine1: "10 Junia Avenue",
  addressLine2: "Toongabbie NSW 2145",
  addressShort: "10 Junia Avenue, Toongabbie NSW 2145",
  phone: "+61 488 942 872",
  phoneHref: "tel:+61488942872",
  email: "Australiansanatandharma@gmail.com",
  emailHref: "mailto:Australiansanatandharma@gmail.com",
  mapEmbed:
    "https://maps.google.com/maps?q=10%20Junia%20Avenue%2C%20Toongabbie%20NSW%202145&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=10+Junia+Avenue+Toongabbie+NSW+2145",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Poojas & Festivals" },
  { to: "/contact", label: "Contact" },
];

// NOTE: sample timings, confirm with the mandir committee
export const timings = [
  { day: "Monday to Friday", time: "7:00 am – 10:00 am", time2: "5:00 pm – 8:30 pm" },
  { day: "Saturday and Sunday", time: "7:00 am – 1:00 pm", time2: "4:00 pm – 9:00 pm" },
  { day: "Morning Aarti", time: "7:30 am daily" },
  { day: "Evening Aarti", time: "7:00 pm daily" },
  { day: "Somvar Abhishek", time: "Every Monday, 7:00 pm" },
];

export const homeServices = [
  { title: "Rudrabhishek", text: "Abhishek of the Shivling with milk, water, honey and bilva patra, accompanied by the chanting of Shri Rudram." },
  { title: "Daily Aarti", text: "Morning and evening aarti are performed every day. Devotees are welcome to attend." },
  { title: "Havan", text: "Havan for special occasions, Navgrah Shanti and the purification of a new home." },
  { title: "Sanskaar Ceremonies", text: "Naamkaran, Mundan, Griha Pravesh, Vivah and other ceremonies at the mandir or at home." },
];

export const homeFestivals = [
  { month: "Feb / Mar", title: "Maha Shivratri", text: "Four prahar puja, Rudrabhishek and bhajans through the night." },
  { month: "Jul / Aug", title: "Shravan Maas", text: "Special abhishek on every Monday of the holy month of Shiva." },
  { month: "Oct / Nov", title: "Navratri and Diwali", text: "Durga Puja, Lakshmi Puja and Deepotsav with the community." },
];

export const gallery = [
  { src: garbhagriha, alt: "Shivling in the garbhagriha", caption: "The garbhagriha" },
  { src: shringar, alt: "Shivling decorated with flowers", caption: "Shivling shringar" },
  { src: shivParvati, alt: "Murti of Shiva and Parvati seated on Nandi", caption: "Shiva and Parvati on Nandi" },
  { src: altar, alt: "Deities decorated with flowers during aarti", caption: "Evening aarti" },
];

export const mission = [
  { title: "Our Mission", text: "To maintain a place of worship for Bhagwan Shiva in Western Sydney and to keep the traditions, festivals and teachings of Sanatan Dharma alive in Australia." },
  { title: "Our Vision", text: "A united Hindu community in Sydney, grounded in dharma, seva and bhakti, and open to everyone who wishes to visit." },
  { title: "Our Youth", text: "Bal Sanskaar classes, Hindi and Sanskrit learning, and festivals that help children grow up connected to their heritage." },
];

export const deities = [
  { name: "Bhagwan Shiva", text: "The presiding deity of the mandir, worshipped in the form of the Shivling." },
  { name: "Maa Parvati", text: "The Divine Mother and consort of Bhagwan Shiva." },
  { name: "Shri Ganesh", text: "Remover of obstacles, worshipped at the start of every puja." },
  { name: "Shri Kartikeya", text: "Son of Shiva and Parvati, also worshipped as Murugan." },
  { name: "Nandi", text: "The vahan of Bhagwan Shiva, seated facing the garbhagriha." },
];

export const values = [
  { title: "Bhakti", text: "Devotion to the Divine in daily worship." },
  { title: "Seva", text: "Service to the mandir and to the wider community." },
  { title: "Satya", text: "Truth and honesty in how we conduct ourselves." },
  { title: "Ahimsa", text: "Compassion towards all living beings." },
];

export const templePoojas = [
  { title: "Rudrabhishek", text: "Abhishek of the Shivling with panchamrit, gangajal and bilva patra while Shri Rudram is chanted. Performed for health, peace and the removal of obstacles.", note: "By booking" },
  { title: "Somvar Shiv Puja", text: "Special abhishek, Shiv Chalisa and aarti every Monday evening. Families may sponsor the puja.", note: "Every Monday" },
  { title: "Navgrah Shanti", text: "Puja and havan offered to the nine planets.", note: "By booking" },
  { title: "Satyanarayan Katha", text: "Katha and puja of Bhagwan Vishnu, held on Purnima and for family occasions.", note: "Purnima / booking" },
  { title: "Ganesh Puja", text: "Performed before a new beginning such as a new home, business or vehicle.", note: "By booking" },
  { title: "Maha Mrityunjaya Jaap", text: "Recitation of the Maha Mrityunjaya mantra for good health and long life.", note: "By booking" },
];

export const sanskaars = [
  "Naamkaran",
  "Annaprashan",
  "Mundan",
  "Upanayan (Janeu)",
  "Engagement and Vivah",
  "Griha Pravesh",
  "Vastu Shanti",
  "Birthday and anniversary puja",
  "Antim Sanskaar",
  "Shraddh and Pitru Puja",
];

export const festivals = [
  { month: "January", title: "Makar Sankranti", text: "Til-gud prasad and special puja." },
  { month: "Jan / Feb", title: "Vasant Panchami", text: "Saraswati Puja and blessings for students." },
  { month: "Feb / Mar", title: "Maha Shivratri", text: "All-night four prahar puja, Rudrabhishek and jagran." },
  { month: "March", title: "Holi", text: "Holika Dahan and celebration with the community." },
  { month: "Mar / Apr", title: "Chaitra Navratri and Ram Navami", text: "Nine days of Durga Puja, followed by Ram Navami." },
  { month: "Jul / Aug", title: "Shravan Maas", text: "Abhishek on every Shravan Somvar." },
  { month: "Aug / Sep", title: "Janmashtami and Ganesh Chaturthi", text: "Midnight Krishna Janmotsav and Ganpati sthapana." },
  { month: "Sep / Oct", title: "Sharad Navratri and Dussehra", text: "Durga Puja, garba and Vijaya Dashami." },
  { month: "Oct / Nov", title: "Diwali and Annakut", text: "Lakshmi Puja, Deepotsav and Govardhan Puja." },
];

export const programs = [
  { title: "Bhajan Sandhya", text: "Weekly kirtan and bhajans." },
  { title: "Bal Sanskaar", text: "Stories, shlokas and values for children." },
  { title: "Yoga and Meditation", text: "Regular sessions for all ages." },
  { title: "Bhandara", text: "Community meals on festival days." },
];

export const donations = [
  { title: "Daily Puja Seva", text: "Sponsor the daily abhishek, flowers and aarti on behalf of your family." },
  { title: "Festival Sponsorship", text: "Support the celebration of Maha Shivratri, Navratri, Diwali and other festivals." },
  { title: "Mandir Development", text: "Contribute towards the maintenance and future development of the mandir." },
];
