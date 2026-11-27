export interface Project {
  id: string;
  title: string;
  subtitle: [string, string];
  description: [string, string];
  label: [string, string];
  features: [string, string][];
  image: string;
  link: string;
  theme: string;
  video?: string;
  captions?: { en: string; ar: string };
}
const media = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;
export const projects: Project[] = [
  {
    id: 'terraline',
    title: 'Terraline',
    label: ['REAL ESTATE SOFTWARE', 'نظام إدارة العقارات'],
    theme: 'terraline',
    subtitle: [
      'Complex numbers. Clear decisions.',
      'عروض البيع وخطط السداد في مكان واحد.',
    ],
    description: [
      'A property sales workspace that brings offers, payment plans, and investment calculations together. Compare a client’s proposal with the approved plan, explore repayment schedules, and model potential returns in one place.',
      'نظام يساعد فرق المبيعات العقارية على إعداد العروض ومقارنتها بخطط السداد المعتمدة، مع مراجعة جداول الأقساط. يضم أيضًا حاسبة لتجربة سيناريوهات الاستثمار وتقدير العائد المتوقع.',
    ],
    features: [
      ['Sales offers', 'عروض البيع'],
      ['Payment schedules', 'جداول السداد'],
      ['ROI calculator', 'حاسبة العائد'],
    ],
    image: media('terraline.webp'),
    link: 'https://real-state-demo-chi.vercel.app/',
    video: media('terraline-demo.webm'),
    captions: { en: media('terraline-en.vtt'), ar: media('terraline-ar.vtt') },
  },
  {
    id: 'glow',
    title: 'The Glow From Inside',
    label: ['SKINCARE & CONSULTATIONS', 'العناية بالبشرة والاستشارات'],
    theme: 'glow',
    subtitle: [
      'A softer side of digital.',
      'العناية بالبشرة تبدأ باستشارة مناسبة.',
    ],
    description: [
      'A welcoming website for Dr. Youmna Salman’s skincare consultations. It introduces personalized care services, explains consultation plans, and helps visitors find their way to a one-to-one consultation and a tailored routine.',
      'موقع للدكتورة يمنى سلمان يعرض خدمات العناية بالبشرة وباقات الاستشارات بطريقة واضحة. يساعد الزائر على التعرف على الخيارات المتاحة والوصول إلى استشارة فردية تناسب احتياجات بشرته.',
    ],
    features: [
      ['Consultation plans', 'باقات الاستشارات'],
      ['Service discovery', 'عرض الخدمات'],
      ['Bilingual experience', 'العربية والإنجليزية'],
    ],
    image: media('glow.webp'),
    link: 'https://the-glow-from-inside.web.app/',
  },
  {
    id: 'abo-samra',
    title: 'Abo Samra',
    label: ['E-COMMERCE', 'متجر إلكتروني'],
    theme: 'samra',
    subtitle: [
      'Good taste, a few clicks away.',
      'تسوّق المنتجات الطبيعية بسهولة.',
    ],
    description: [
      'An Arabic storefront for nuts, dates, and natural products. Product categories, highlighted offers, and a shopping cart give customers a straightforward path from browsing the collection to building their order.',
      'متجر إلكتروني للمكسرات والتمور والمنتجات الطبيعية، بواجهة عربية وتصنيفات تسهّل الوصول إلى المنتجات. يجمع بين عرض العروض وإضافة المنتجات إلى السلة، لتجربة تسوّق بسيطة من التصفّح إلى تجهيز الطلب.',
    ],
    features: [
      ['Product catalog', 'كتالوج المنتجات'],
      ['Shopping cart', 'سلة المشتريات'],
      ['Arabic storefront', 'واجهة عربية'],
    ],
    image: media('abo-samra.webp'),
    link: 'https://abo-samra-bc019.web.app/',
  },
  {
    id: 'fae',
    title: 'FAE Consult',
    label: ['ENGINEERING & ARCHITECTURE', 'الهندسة والاستشارات'],
    theme: 'fae',
    subtitle: [
      'Built on a strong foundation.',
      'واجهة تعكس خبرة المكتب ومشاريعه.',
    ],
    description: [
      'A corporate presence for Fahad Alreshoodi Engineering Consultancy. The website introduces the practice, presents its engineering services and project portfolio, and connects prospective clients with the team.',
      'موقع تعريفي لمكتب فهد الرشودي للاستشارات الهندسية. يعرض تخصصات المكتب وخدماته ونماذج من مشاريعه، ويتيح للعملاء التعرف على خبراته والتواصل مع فريقه لمناقشة مشاريعهم.',
    ],
    features: [
      ['Service portfolio', 'عرض الخدمات'],
      ['Project showcase', 'عرض المشاريع'],
      ['Client enquiries', 'استفسارات العملاء'],
    ],
    image: media('fae.webp'),
    link: 'https://fae.sa/',
  },
  {
    id: 'proaladdin',
    title: 'ProAladdin',
    label: ['DIGITAL & CREATIVE AGENCY', 'وكالة تسويق وإبداع'],
    theme: 'aladdin',
    subtitle: [
      'A digital stage for bold brands.',
      'خدمات الوكالة وأعمالها، بصورة واضحة.',
    ],
    description: [
      'An agency website that connects creative services with business needs. Visitors can explore digital marketing capabilities, discover the agency’s work, and take the next step toward a consultation.',
      'موقع لوكالة متخصصة في التسويق الرقمي والخدمات الإبداعية. يقدّم خدماتها وأعمالها لمساعدة أصحاب المشاريع على معرفة ما يناسبهم، مع إمكانية التواصل لطلب استشارة.',
    ],
    features: [
      ['Digital services', 'الخدمات الرقمية'],
      ['Agency showcase', 'أعمال الوكالة'],
      ['Consultation booking', 'حجز الاستشارات'],
    ],
    image: media('proaladdin.webp'),
    link: 'https://www.proaladdin.com/en/home/',
  },
];
