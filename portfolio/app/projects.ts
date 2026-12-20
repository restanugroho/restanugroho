import ndaki from '../images/projects/ndaki.jpg'
import yho from '../images/projects/yho.jpg'
import anres from '../images/projects/anres.jpg'

export const ribbonTravel = 125
export const cardTravel = 80

export const projects = [
  {
    slug: 'ndaki', name: 'Ndaki App', href: 'https://ndaki.site/', thumbnail: ndaki,
    description: 'Plan hikes with trail maps and track your location along the route.',
    role: 'Mobile engineering',
    summary: 'I work on the mobile app at PT Yhoiki Digital Nusantara. Ndaki brings trail planning and location tracking together so hikers can follow a route on their phones.',
    work: [
      ['Mobile development', 'I help build the hiking companion for mobile devices. The app combines trail maps, location tracking and AI-assisted exploration.'],
      ['Product team', 'I founded PT Yhoiki Digital Nusantara, the company behind Ndaki. The app is one of the outdoor products we develop together.'],
    ],
  },
  {
    slug: 'yho-agency', name: 'Yho Agency', href: 'https://www.yhoikidigitalnusantara.my.id/#business-units', thumbnail: yho,
    description: 'A digital agency building websites, mobile apps and brand identities.',
    role: 'Founder of PT Yhoiki Digital Nusantara',
    summary: 'I founded PT Yhoiki Digital Nusantara. Through Yho Agency, our digital services team, I work on both the design and development of products for businesses.',
    work: [
      ['Web and mobile', 'I design and build websites and mobile apps as part of our agency work.'],
      ['Visual identity', 'I work on brand identities and how they carry through to the interfaces people use on the web and on mobile.'],
    ],
  },
  {
    slug: 'anres-store', name: 'Anres Store', href: 'https://anresstore.site/', thumbnail: anres,
    description: 'Top up games, buy mobile credit and browse premium app subscriptions.',
    role: 'Brand design & web development',
    summary: 'I designed the identity customers see on Instagram, built the storefront and connected the services behind each purchase.',
    work: [
      ['Brand identity', 'I designed the logo, created brand guidelines and applied the visual identity to the Instagram feed.'],
      ['Storefront', 'I built the website where customers can browse digital products, from game top-ups to premium app subscriptions.'],
      ['Commerce integrations', 'I connected the payment gateway and product providers to the store. I also integrated a WhatsApp bot.'],
    ],
  },
]
