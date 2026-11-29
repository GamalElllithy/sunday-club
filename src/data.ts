import hero from './assets/img/hero.jpg'
import spread from './assets/img/spread.jpg'
import panBlue from './assets/img/panBlue.jpg'
import panRed from './assets/img/panRed.jpg'
import panHoney from './assets/img/panHoney.jpg'
import frenchToast from './assets/img/frenchToast.jpg'
import waffle from './assets/img/waffle.jpg'
import crepe from './assets/img/crepe.jpg'
import eggs from './assets/img/eggs.jpg'
import eggToast from './assets/img/eggToast.jpg'
import avocado from './assets/img/avocado.jpg'
import croissant from './assets/img/croissant.jpg'
import croissant2 from './assets/img/croissant2.jpg'
import latte from './assets/img/latte.jpg'
import latte2 from './assets/img/latte2.jpg'
import latte3 from './assets/img/latte3.jpg'
import juice from './assets/img/juice.jpg'
import grilled from './assets/img/grilled.jpg'
import bread from './assets/img/bread.jpg'
import fruit from './assets/img/fruit.jpg'
import yogurt from './assets/img/yogurt.jpg'
import cafe from './assets/img/cafe.jpg'

export const IMG = { hero, spread, panBlue, panRed, panHoney, frenchToast, waffle, crepe, eggs, eggToast, avocado, croissant, croissant2, latte, latte2, latte3, juice, grilled, bread, fruit, yogurt, cafe }

export type Cat = 'breakfast' | 'sweet' | 'bakery' | 'coffee' | 'sand' | 'juice'
export interface Dish { id: string; cat: Cat; img: string; en: string; ar: string; den: string; dar: string; price: number; tag?: [string, string] }

export const CATS: { id: Cat | 'all'; en: string; ar: string }[] = [
  { id: 'all', en: 'All', ar: 'الكل' }, { id: 'breakfast', en: 'Breakfast', ar: 'فطار' },
  { id: 'sweet', en: 'Pancakes & Waffles', ar: 'بانكيك ووافل' }, { id: 'bakery', en: 'Bakery', ar: 'مخبوزات' },
  { id: 'coffee', en: 'Coffee', ar: 'قهوة' }, { id: 'sand', en: 'Sandwiches', ar: 'ساندوتشات' }, { id: 'juice', en: 'Juices', ar: 'عصاير' },
]

export const DISHES: Dish[] = [
  { id: 'b1', cat: 'breakfast', img: eggs, en: 'Slow Eggs', ar: 'سلو إيجز', den: 'Sunny eggs, crisp toast, bacon-free and buttery.', dar: 'بيض صنّي، توست مقرمش وزبدة.', price: 145 },
  { id: 'b2', cat: 'breakfast', img: avocado, en: 'Avocado Egg Toast', ar: 'أفوكادو توست بالبيض', den: 'Smashed avocado, soft egg, chili honey, seeds.', dar: 'أفوكادو مهروس، بيض مسلوق، عسل بالشطة وبذور.', price: 175, tag: ['Veg', 'نباتي'] },
  { id: 'b3', cat: 'breakfast', img: yogurt, en: 'Berry Yogurt Pot', ar: 'زبادي بالتوت', den: 'Thick yogurt, strawberries, house granola.', dar: 'زبادي كثيف، فراولة وجرانولا بيتي.', price: 95, tag: ['Veg', 'نباتي'] },
  { id: 'b4', cat: 'breakfast', img: fruit, en: 'Sunrise Fruit Bowl', ar: 'بول فواكه سانرايز', den: 'Seasonal fruit, honey, mint.', dar: 'فواكه الموسم، عسل ونعناع.', price: 110, tag: ['Fresh', 'طازج'] },
  { id: 's1', cat: 'sweet', img: panHoney, en: 'The Lazy Stack', ar: 'ذا ليزي ستاك', den: 'Fluffy pancakes, whipped butter, warm honey.', dar: 'بانكيك هش، زبدة مخفوقة وعسل سخن.', price: 140, tag: ['Favorite', 'المفضل'] },
  { id: 's2', cat: 'sweet', img: panBlue, en: 'Blueberry Cloud', ar: 'بلوبيري كلاود', den: 'Ricotta pancakes, blueberries, maple syrup.', dar: 'بانكيك ريكوتا، توت أزرق وشراب القيقب.', price: 155 },
  { id: 's3', cat: 'sweet', img: panRed, en: 'Banana Berry Stack', ar: 'ستاك موز وتوت', den: 'Pancakes, banana, blueberries, syrup.', dar: 'بانكيك، موز، توت أزرق وسيرب.', price: 150 },
  { id: 's4', cat: 'sweet', img: frenchToast, en: 'Golden French Toast', ar: 'فرنش توست دهبي', den: 'Brioche, banana, blueberries, vanilla cream.', dar: 'بريوش، موز، توت أزرق وكريمة فانيليا.', price: 160 },
  { id: 's5', cat: 'sweet', img: waffle, en: 'Golden Hour Waffle', ar: 'وافل جولدن آور', den: 'Belgian waffles, blueberries, powdered sugar.', dar: 'وافل بلجيكي، توت أزرق وسكر ناعم.', price: 150 },
  { id: 's6', cat: 'sweet', img: crepe, en: 'Strawberry Cloud Crêpes', ar: 'كريب فراولة كلاود', den: 'Thin crêpes, whipped cream, fresh strawberries.', dar: 'كريب رفيع، كريمة مخفوقة وفراولة طازجة.', price: 165, tag: ['Seasonal', 'موسمي'] },
  { id: 'k1', cat: 'bakery', img: croissant, en: 'Butter Croissant', ar: 'كرواسون زبدة', den: 'Laminated for 3 days. Flaky, golden, warm.', dar: 'معمول على ٣ أيام. هش ودهبي وسخن.', price: 60 },
  { id: 'k2', cat: 'bakery', img: croissant2, en: 'Golden Croissant Duo', ar: 'كرواسون دهبي (٢)', den: 'Two warm croissants with a pot of honey.', dar: 'كرواسونين سخنين مع عسل.', price: 110, tag: ['New', 'جديد'] },
  { id: 'k3', cat: 'bakery', img: bread, en: 'Sourdough Loaf', ar: 'عيش سوردو', den: 'Slow-fermented, crackly crust, baked daily.', dar: 'متخمر ببطء، قشرة مقرمشة ومخبوز يوميًا.', price: 90 },
  { id: 'c1', cat: 'coffee', img: latte, en: 'Flat White', ar: 'فلات وايت', den: 'Double ristretto, silky steamed milk.', dar: 'ريستريتو دبل وحليب مبخر ناعم.', price: 70 },
  { id: 'c2', cat: 'coffee', img: latte2, en: 'Cappuccino', ar: 'كابتشينو', den: 'Rich espresso, thick milk foam, cocoa dust.', dar: 'إسبريسو غني ورغوة حليب كثيفة.', price: 75 },
  { id: 'c3', cat: 'coffee', img: latte3, en: 'Honey Oat Latte', ar: 'لاتيه عسل وشوفان', den: 'Espresso, oat milk, a spoon of wild honey.', dar: 'إسبريسو، حليب شوفان وملعقة عسل.', price: 85, tag: ['Vegan', 'نباتي'] },
  { id: 'w1', cat: 'sand', img: grilled, en: 'Golden Grilled Cheese', ar: 'جريلد تشيز دهبي', den: 'Sourdough, three cheeses, pickles on the side.', dar: 'خبز سوردو، ٣ أنواع جبنة ومخلل.', price: 140, tag: ['Veg', 'نباتي'] },
  { id: 'w2', cat: 'sand', img: eggToast, en: 'Egg Brioche Toast', ar: 'توست بريوش بيض', den: 'Fried egg, greens, toasted brioche.', dar: 'بيض مقلي، خضار وبريوش محمص.', price: 165 },
  { id: 'j1', cat: 'juice', img: juice, en: 'Sunrise Squeeze', ar: 'سانرايز سكويز', den: 'Fresh orange juice, pressed to order.', dar: 'عصير برتقال طازج بيتعصر وقت الطلب.', price: 75, tag: ['Vegan', 'نباتي'] },
]
export const dishById = (id: string) => DISHES.find((d) => d.id === id)!

export const WA = '201069770082' // demo number: replace with the cafe's WhatsApp
export const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
