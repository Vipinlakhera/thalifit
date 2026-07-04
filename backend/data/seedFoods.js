require('dotenv').config();
const mongoose = require('mongoose');
const Food = require('../models/Food');

const foods = [
  // ANAJ (grains: roti/rice)
  { name: 'Roti (Whole Wheat)', hindiName: 'रोटी', thaliCategory: 'anaj', region: 'north', dietType: 'veg', unit: '1 roti', caloriesPerUnit: 80, proteinG: 3, carbsG: 15, fatG: 0.5, fiberG: 2 },
  { name: 'Steamed Rice', hindiName: 'चावल', thaliCategory: 'anaj', region: 'any', dietType: 'veg', unit: '1 katori (150g)', caloriesPerUnit: 200, proteinG: 4, carbsG: 45, fatG: 0.4, fiberG: 0.6 },
  { name: 'Jeera Rice', hindiName: 'जीरा राइस', thaliCategory: 'anaj', region: 'any', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 220, proteinG: 4, carbsG: 42, fatG: 4, fiberG: 1 },
  { name: 'Bajra Roti', hindiName: 'बाजरा रोटी', thaliCategory: 'anaj', region: 'west', dietType: 'veg', unit: '1 roti', caloriesPerUnit: 100, proteinG: 3.5, carbsG: 18, fatG: 1.5, fiberG: 2.5 },
  { name: 'Dosa (Plain)', hindiName: 'डोसा', thaliCategory: 'anaj', region: 'south', dietType: 'veg', unit: '1 dosa', caloriesPerUnit: 130, proteinG: 3, carbsG: 22, fatG: 3, fiberG: 1 },
  { name: 'Idli', hindiName: 'इडली', thaliCategory: 'anaj', region: 'south', dietType: 'veg', unit: '2 pieces', caloriesPerUnit: 80, proteinG: 3, carbsG: 16, fatG: 0.3, fiberG: 1 },
  { name: 'Luchi', hindiName: 'लूची', thaliCategory: 'anaj', region: 'east', dietType: 'veg', unit: '2 pieces', caloriesPerUnit: 180, proteinG: 4, carbsG: 24, fatG: 8, fiberG: 1 },
  { name: 'Brown Rice', thaliCategory: 'anaj', region: 'any', dietType: 'vegan', unit: '1 katori (150g)', caloriesPerUnit: 170, proteinG: 4, carbsG: 36, fatG: 1.5, fiberG: 2 },

  // DAL / PROTEIN
  { name: 'Dal Tadka', hindiName: 'दाल तड़का', thaliCategory: 'dal_protein', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 150, proteinG: 9, carbsG: 20, fatG: 4, fiberG: 6 },
  { name: 'Sambar', hindiName: 'सांबर', thaliCategory: 'dal_protein', region: 'south', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 130, proteinG: 7, carbsG: 18, fatG: 3, fiberG: 5 },
  { name: 'Rajma', hindiName: 'राजमा', thaliCategory: 'dal_protein', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 180, proteinG: 10, carbsG: 25, fatG: 4, fiberG: 8 },
  { name: 'Chole', hindiName: 'छोले', thaliCategory: 'dal_protein', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 190, proteinG: 9, carbsG: 27, fatG: 5, fiberG: 7 },
  { name: 'Paneer Bhurji', hindiName: 'पनीर भुर्जी', thaliCategory: 'dal_protein', region: 'any', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 220, proteinG: 14, carbsG: 6, fatG: 16, fiberG: 1 },
  { name: 'Egg Curry', hindiName: 'अंडा करी', thaliCategory: 'dal_protein', region: 'any', dietType: 'eggetarian', unit: '2 eggs', caloriesPerUnit: 240, proteinG: 16, carbsG: 6, fatG: 17, fiberG: 1 },
  { name: 'Chicken Curry', hindiName: 'चिकन करी', thaliCategory: 'dal_protein', region: 'any', dietType: 'non_veg', unit: '150g', caloriesPerUnit: 280, proteinG: 26, carbsG: 5, fatG: 17, fiberG: 1 },
  { name: 'Fish Curry (Bengali)', hindiName: 'माछ झोल', thaliCategory: 'dal_protein', region: 'east', dietType: 'non_veg', unit: '150g', caloriesPerUnit: 220, proteinG: 24, carbsG: 4, fatG: 11, fiberG: 0.5 },
  { name: 'Moong Dal', hindiName: 'मूंग दाल', thaliCategory: 'dal_protein', region: 'any', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 120, proteinG: 8, carbsG: 18, fatG: 1, fiberG: 6 },
  { name: 'Soya Chunks Curry', thaliCategory: 'dal_protein', region: 'any', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 160, proteinG: 17, carbsG: 12, fatG: 5, fiberG: 5 },

  // SABZI (cooked vegetable)
  { name: 'Aloo Gobi', hindiName: 'आलू गोभी', thaliCategory: 'sabzi', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 140, proteinG: 3, carbsG: 18, fatG: 6, fiberG: 4 },
  { name: 'Bhindi Masala', hindiName: 'भिंडी मसाला', thaliCategory: 'sabzi', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 120, proteinG: 2.5, carbsG: 12, fatG: 7, fiberG: 4 },
  { name: 'Palak Paneer', hindiName: 'पालक पनीर', thaliCategory: 'sabzi', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 190, proteinG: 9, carbsG: 8, fatG: 14, fiberG: 3 },
  { name: 'Baingan Bharta', hindiName: 'बैंगन भर्ता', thaliCategory: 'sabzi', region: 'north', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 110, proteinG: 2, carbsG: 12, fatG: 6, fiberG: 5 },
  { name: 'Avial', hindiName: 'अवियल', thaliCategory: 'sabzi', region: 'south', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 130, proteinG: 3, carbsG: 14, fatG: 7, fiberG: 4 },
  { name: 'Poriyal (Beans)', thaliCategory: 'sabzi', region: 'south', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 90, proteinG: 2.5, carbsG: 10, fatG: 4, fiberG: 4 },
  { name: 'Shukto', hindiName: 'শুক্তো', thaliCategory: 'sabzi', region: 'east', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 100, proteinG: 2, carbsG: 11, fatG: 5, fiberG: 4 },
  { name: 'Undhiyu', thaliCategory: 'sabzi', region: 'west', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 160, proteinG: 4, carbsG: 18, fatG: 8, fiberG: 6 },
  { name: 'Mixed Veg Sabzi', thaliCategory: 'sabzi', region: 'any', dietType: 'vegan', unit: '1 katori', caloriesPerUnit: 100, proteinG: 3, carbsG: 12, fatG: 4, fiberG: 4 },

  // SALAD / RAITA
  { name: 'Cucumber-Tomato Salad', hindiName: 'सलाद', thaliCategory: 'salad_raita', region: 'any', dietType: 'vegan', unit: '1 plate', caloriesPerUnit: 40, proteinG: 1.5, carbsG: 8, fatG: 0.3, fiberG: 2 },
  { name: 'Boondi Raita', hindiName: 'बूंदी रायता', thaliCategory: 'salad_raita', region: 'north', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 110, proteinG: 4, carbsG: 10, fatG: 6, fiberG: 0.5 },
  { name: 'Plain Curd', hindiName: 'दही', thaliCategory: 'salad_raita', region: 'any', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 90, proteinG: 5, carbsG: 7, fatG: 4, fiberG: 0 },
  { name: 'Kachumber', thaliCategory: 'salad_raita', region: 'any', dietType: 'vegan', unit: '1 plate', caloriesPerUnit: 45, proteinG: 1.5, carbsG: 9, fatG: 0.3, fiberG: 2 },
  { name: 'Pachadi', hindiName: 'పచ్చడి', thaliCategory: 'salad_raita', region: 'south', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 70, proteinG: 3, carbsG: 6, fatG: 4, fiberG: 1 },

  // ACHAR / CHUTNEY (extras, small quantity, not scored)
  { name: 'Mango Pickle', hindiName: 'आम का अचार', thaliCategory: 'achar_chutney', region: 'any', dietType: 'vegan', unit: '1 tsp', caloriesPerUnit: 25, proteinG: 0, carbsG: 2, fatG: 2, fiberG: 0.3 },
  { name: 'Coconut Chutney', thaliCategory: 'achar_chutney', region: 'south', dietType: 'veg', unit: '2 tbsp', caloriesPerUnit: 60, proteinG: 1, carbsG: 3, fatG: 5, fiberG: 1 },
  { name: 'Papad (Roasted)', hindiName: 'पापड़', thaliCategory: 'achar_chutney', region: 'any', dietType: 'vegan', unit: '1 piece', caloriesPerUnit: 35, proteinG: 2, carbsG: 5, fatG: 0.5, fiberG: 0.5 },

  // MISHTAAN (dessert, extras)
  { name: 'Gulab Jamun', hindiName: 'गुलाब जामुन', thaliCategory: 'mishtaan', region: 'any', dietType: 'veg', unit: '1 piece', caloriesPerUnit: 150, proteinG: 2, carbsG: 20, fatG: 7, fiberG: 0 },
  { name: 'Rasgulla', hindiName: 'रसगुल्ला', thaliCategory: 'mishtaan', region: 'east', dietType: 'veg', unit: '1 piece', caloriesPerUnit: 106, proteinG: 2, carbsG: 22, fatG: 1, fiberG: 0 },
  { name: 'Kheer', hindiName: 'खीर', thaliCategory: 'mishtaan', region: 'any', dietType: 'veg', unit: '1 katori', caloriesPerUnit: 180, proteinG: 4, carbsG: 28, fatG: 6, fiberG: 0.5 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Seeding foods...');
  await Food.deleteMany({});
  await Food.insertMany(foods);
  console.log(`Seeded ${foods.length} Indian foods into the database.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
