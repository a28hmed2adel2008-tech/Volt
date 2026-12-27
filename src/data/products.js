import heroImg from '../assets/images/hero.webp'
import x1Img from '../assets/images/volt-x1.webp'
import budsImg from '../assets/images/volt-buds.webp'
import g7Img from '../assets/images/volt-g7.webp'
import g9Img from '../assets/images/volt-g9.webp'
import airImg from '../assets/images/volt-air.webp'
import standImg from '../assets/images/volt-stand.webp'
import studioImg from '../assets/images/volt-studio.webp'
import sportImg from '../assets/images/volt-sport.webp'
import micImg from '../assets/images/volt-mic.webp'
import caseImg from '../assets/images/volt-case.webp'
import fallbackImg from '../assets/images/fallback.webp'

let cats = [
  { id: 'headphones', name: 'سماعات رأس', img: x1Img },
  { id: 'earbuds', name: 'إيربودز', img: budsImg },
  { id: 'gaming', name: 'جيمنج', img: g9Img },
  { id: 'accessories', name: 'إكسسوارات', img: standImg }
]

let products = [
  {
    id: 1,
    name: 'سماعة عزل ضوضاء',
    model: 'VOLT X1',
    brand: 'VOLT',
    cat: 'headphones',
    price: 4999,
    oldPrice: 6499,
    img: x1Img,
    hero: heroImg,
    battery: '30 ساعة',
    spec: '30 ساعة · بلوتوث 5.3 · عزل ضوضاء',
    tag: 'ضمان وكيل',
    stock: true,
    featured: true
  },
  {
    id: 2,
    name: 'إيربودز بعلبة شحن',
    model: 'VOLT Buds',
    brand: 'VOLT',
    cat: 'earbuds',
    price: 2499,
    oldPrice: 3199,
    img: budsImg,
    battery: '24 ساعة',
    spec: '24 ساعة مع العلبة · بلوتوث 5.3',
    tag: 'تقسيط',
    stock: true,
    featured: true
  },
  {
    id: 3,
    name: 'سماعة جيمنج بمايك',
    model: 'VOLT G7',
    brand: 'VOLT',
    cat: 'gaming',
    price: 3299,
    oldPrice: 0,
    img: g7Img,
    battery: '40 ساعة',
    spec: '40 ساعة · مايك قابل للفصل',
    tag: 'ضمان وكيل',
    stock: true,
    featured: true
  },
  {
    id: 4,
    name: 'سماعة خفيفة للسفر',
    model: 'VOLT Air',
    brand: 'VOLT',
    cat: 'headphones',
    price: 3799,
    oldPrice: 4499,
    img: airImg,
    battery: '35 ساعة',
    spec: '35 ساعة · وزن 210 جرام',
    tag: '',
    stock: true,
    featured: true
  },
  {
    id: 5,
    name: 'سماعة جيمنج بإضاءة',
    model: 'VOLT G9',
    brand: 'VOLT',
    cat: 'gaming',
    price: 4199,
    oldPrice: 0,
    img: g9Img,
    battery: '45 ساعة',
    spec: '45 ساعة · صوت محيطي',
    tag: 'تقسيط',
    stock: false,
    featured: false
  },
  {
    id: 6,
    name: 'حامل سماعة معدني',
    model: 'VOLT Stand',
    brand: 'VOLT',
    cat: 'accessories',
    price: 699,
    oldPrice: 899,
    img: standImg,
    battery: '',
    spec: 'قاعدة ثابتة · مناسب لكل السماعات',
    tag: '',
    stock: true,
    featured: false
  },
  {
    id: 7,
    name: 'سماعة استوديو سلكية',
    model: 'VOLT Studio',
    brand: 'VOLT',
    cat: 'headphones',
    price: 5499,
    oldPrice: 0,
    img: studioImg,
    battery: '',
    spec: 'صوت متوازن · وسائد جلد مريحة',
    tag: 'ضمان وكيل',
    stock: true,
    featured: false
  },
  {
    id: 8,
    name: 'إيربودز رياضية بخطاف',
    model: 'VOLT Sport',
    brand: 'VOLT',
    cat: 'earbuds',
    price: 1999,
    oldPrice: 2599,
    img: sportImg,
    battery: '28 ساعة',
    spec: '28 ساعة مع العلبة · مقاومة للعرق',
    tag: 'تقسيط',
    stock: true,
    featured: true
  },
  {
    id: 9,
    name: 'ذراع مايك للبث والجيمنج',
    model: 'VOLT Mic Arm',
    brand: 'VOLT',
    cat: 'gaming',
    price: 1499,
    oldPrice: 0,
    img: micImg,
    battery: '',
    spec: 'ذراع معدني قابل للتعديل · قاعدة ثابتة',
    tag: '',
    stock: true,
    featured: false
  },
  {
    id: 10,
    name: 'شنطة حماية صلبة',
    model: 'VOLT Case',
    brand: 'VOLT',
    cat: 'accessories',
    price: 449,
    oldPrice: 599,
    img: caseImg,
    battery: '',
    spec: 'حماية من الصدمات · مكان للكابلات',
    tag: '',
    stock: true,
    featured: false
  }
]

export { cats, products, fallbackImg }
