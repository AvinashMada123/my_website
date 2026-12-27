export interface WorkItem {
  number: string;
  image: string;
  imageAlt: string;
  title: string;
  today: string;
  withStockmark: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  fullName: 'Animesh Mahato',
  firstName: 'Animesh',
  businessName: 'Stockmark',
  city: 'Hyderabad',
  eyebrow: 'For small retail fashion business owners in Hyderabad',
  headlineLead: 'Know what ',
  headlineAccent: 'sells',
  headlineEnd: ' before the season ends.',
  heroSubline:
    'I set up a simple style tracker you open every day, with a counter form, a status board, and a Monday digest from Claude.',
  bookingLabel: 'Book a 20 minute call',
  bookingPillLabel: 'Book a call',
  bookingUrl: 'https://cal.com/animesh-mahato-mzru35/20-minute-intro-call',
  whatsappNumber: '9989898989',
  whatsappLabel: 'Message me on WhatsApp',
  whatsappUrl: 'https://wa.me/9989898989',
  email: 'animesh@freedomwithai.com',
  price: 'Rs 15,000 setup + Rs 4,000 a month',
  aboutHeading: 'A note from Animesh Mahato',
  aboutBody:
    "I'm Animesh. I have been doing AI implementation for different companies over the last 5 years, and I am very passionate about the fashion business market. I want to help local business owners go to the next level.",
  problemSentence:
    'By the time you check every rack and piece together what moved, the styles your customers kept asking for are already gone, and the slow ones stay on your shelves for the rest of the season.',
  images: {
    logo: '/logo.png',
    me: '/me.jpg',
  },
};

export const WORK_ITEMS: WorkItem[] = [
  {
    number: '01',
    image: '/work-1.jpg',
    imageAlt: 'Counter form for updating style stock at Stockmark',
    title: 'Short form at the counter',
    today:
      'Sales and stock updates wait until closing time, or get scattered across slips and memory.',
    withStockmark:
      'A short form at the counter keeps the sheet current as customers buy.',
  },
  {
    number: '02',
    image: '/work-2.jpg',
    imageAlt: 'Status board sorting retail fashion styles from new to reorder',
    title: 'Status board from new to reorder',
    today:
      'You walk the racks and ask the same stock questions, again and again, just to know what is moving.',
    withStockmark:
      'A status board sorts each style from new to reorder so the fast movers show up before the season ends.',
  },
  {
    number: '03',
    image: '/work-3.jpg',
    imageAlt: 'Monday digest from Claude showing styles to reorder and drop',
    title: 'Monday digest from Claude',
    today:
      'Deciding what to order again and what to leave behind becomes guesswork by the middle of the season.',
    withStockmark:
      'A Monday digest from Claude tells you what to reorder and what to drop, replacing guesswork instead of a habit.',
  },
];

export const BEFORE_ITEMS: string[] = [
  'You close the store and try to recall which styles customers asked for again and again.',
  'Fast movers run low on the rack before anyone flags them to reorder.',
  'Slow styles keep taking up shelf space while you guess what should replace them.',
  'Tracking feels like another chore, so the sheet stops getting opened.',
];

export const AFTER_ITEMS: string[] = [
  'The short form at the counter kept the sheet current while customers were in the store.',
  'You open the status board and see each style sorted clearly from new to reorder.',
  'You check the Monday digest from Claude showing what to reorder and what to drop.',
  'You end the evening knowing what sells before the season ends.',
];

export const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'A 20 minute call',
    description:
      'We look at how you track styles in your store today and where guesswork gets in the way.',
  },
  {
    number: '02',
    title: 'A plan for your fashion store',
    description:
      'I map the counter form, the status board, and the Monday digest from Claude around the way your team already works.',
  },
  {
    number: '03',
    title: 'I set it up and show your team',
    description:
      'I build the style tracker, walk your team through how to use it at the counter, and hand it over ready to open every day.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is this for?',
    answer:
      'Stockmark is for small retail fashion business owners in Hyderabad who want to know what sells before the season ends.',
  },
  {
    question: 'What exactly do you set up?',
    answer:
      'I set up a simple style tracker you open every day. It includes a short form at the counter to keep the sheet current, a status board that sorts each style from new to reorder, and a Monday digest from Claude that tells you what to reorder and what to drop.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'We agree on the setup schedule together on the 20 minute call, based on your store and your team.',
  },
  {
    question: 'What does it cost?',
    answer:
      'The pricing is shown under How we start above. We go through every detail clearly on the call.',
  },
  {
    question: 'How do we start?',
    answer:
      'Book a 20 minute call using the button on this page, or reach out on WhatsApp or email. We start with a short conversation about your store.',
  },
];
