const photo = (folder, stem, widths, { alt, caption, category, width, height }) => ({
  src: `/assets/images/${folder}/${stem}-${widths[widths.length - 1]}.webp`,
  srcSet: widths.map((w) => `/assets/images/${folder}/${stem}-${w}.webp ${w}w`).join(', '),
  alt,
  caption,
  category,
  width,
  height,
});

export const brand = {
  name: 'NIFES Conference Centre',
  shortName: 'Conference Centre',
  parent: 'Nigeria Fellowship of Evangelical Students',
  tagline: 'Land of Promise',
  url: 'https://conferencecentre.nifes.org.ng',
  sourceUrl: 'https://conferencecentre.nifes.org.ng',
  phone: '+234 816 285 2239',
  phoneHref: '+2348162852239',
  email: 'info@nifes.org.ng',
  office: 'No. 22 JD Gomwalk Boulevard, GRA, Jos, Plateau State.',
  site: 'NIFES Conference Centre, Kwali, Abuja.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=NIFES+Conference+Centre+Kwali+Abuja',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.8176077382286!2d7.01227267576319!3d8.80319969248108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e8b99e55b4c4f%3A0x61a3c323e0998062!2sNigeria%20Fellowship%20of%20Evangelical%20Student%20(NIFES)%20conference%20center%20Kwali%2C%20Abuja!5e0!3m2!1sen!2sng!4v1714832337995!5m2!1sen!2sng',
  nationalUrl: 'https://nifes.org.ng/',
  youtubeUrl: 'https://www.youtube.com/@nifesnational',
  social: {
    facebook: 'https://facebook.com/nifeshq',
    x: 'https://twitter.com/nifesnational',
    instagram: 'https://www.instagram.com/nifesnational',
  },
};

export const nav = [
  ['The Centre', '/about/'],
  ['Project', '/project/'],
  ['Gallery', '/gallery/'],
  ['Videos', '/videos/'],
  ['Contact', '/contact/'],
];

export const heroImage = photo('hero', 'masterplan', [1200, 1920], {
  alt: 'Official masterplan render of the NIFES Conference Centre campus in Kwali, Abuja',
  caption: 'The Conference Centre masterplan, Kwali, Abuja.',
  category: 'Masterplan & renders',
  width: 1920,
  height: 1080,
});

export const vision = {
  statement: 'To be a movement of Christ-like students in Nigeria’s tertiary institutions transforming the campus, and society upon graduation.',
  label: 'Our Vision Statement',
};

export const mission = {
  statement: 'NIFES exists to reach out to students through evangelism and discipleship training, to mobilize them upon graduation to impact the Campus, Church and Society with godly values.',
  label: 'Our Mission Statement',
};

export const story = {
  lead: 'NIFES has spent more than five decades shaping the destinies of students on campus towards national transformation.',
  body: 'With over 30,000 students under the mentorship of the Nigeria Fellowship of Evangelical Students, the organisation runs with the vision of producing Christ-like students on campus who will change the narrative of the campus, church and society upon graduation. We do this by organising trainings and conferences geared towards training students to be agents of transformation. With limited resources, we have trained numbers of graduates who currently work in Nigeria and in the diaspora, and we call them associates.',
};

export const project = {
  lead: 'NIFES, in the bid to deliver the God-given vision, is building a Conference Centre to train and disciple more students across the nation, with a desire to create a serene environment for training.',
  body: 'We have pursued this project tirelessly over the past years. Now we are calling you to be part of this great work by donating towards the NIFES Conference Centre Project as we set out to raise ₦5 billion for the total completion of the project.',
  update: 'Project Update | Auditorium Construction',
  overview: 'Project Overview',
};

export const stats = [
  ['55', 'years of shaping students'],
  ['30,000+', 'students under mentorship'],
  ['₦5bn', 'total completion project'],
];

export const team = {
  name: 'Faithfulness Ibrahim',
  role: 'NCCD Desk Officer',
  image: photo('people', 'faithfulness-ibrahim', [450, 900], {
    alt: 'Faithfulness Ibrahim, NCCD Desk Officer',
    caption: 'Faithfulness Ibrahim, NCCD Desk Officer.',
    category: 'People',
    width: 900,
    height: 600,
  }),
  bio: 'Faithfulness Ibrahim is a highly skilled and results-driven marketer with a passion for advancing the kingdom of God. With a strong educational background and extensive experience in marketing strategy, customer engagement, and branded content creation, Faithfulness is a valuable asset to any organization seeking to drive growth and success.',
  expertise: [
    'Marketing Strategy & Execution',
    'Customer Profiling & Engagement',
    'Branded Content Creation',
    'Lead Generation & Business Growth',
  ],
  qualities: [
    'Goal-oriented and driven',
    'Passionate about kingdom advancement',
    'Excellent communication and interpersonal skills',
    'Proven ability to work effectively in team environments',
  ],
};

export const videos = [
  {
    id: 'pb6Rc8gBGEo',
    title: 'NIFES Conference Center Development',
    author: 'Nifes National',
    url: 'https://www.youtube.com/watch?v=pb6Rc8gBGEo',
    embed: 'https://www.youtube-nocookie.com/embed/pb6Rc8gBGEo?autoplay=1&rel=0',
    poster: photo('video', 'conference-centre-development', [640, 1280], {
      alt: 'Video: NIFES Conference Center Development',
      caption: 'NIFES Conference Center Development.',
      category: 'Videos',
      width: 1280,
      height: 720,
    }),
  },
  {
    id: 'jxaV0mmP0tg',
    title: 'The #5 Billion Project',
    author: 'Nifes National',
    url: 'https://www.youtube.com/watch?v=jxaV0mmP0tg',
    embed: 'https://www.youtube-nocookie.com/embed/jxaV0mmP0tg?autoplay=1&rel=0',
    poster: photo('video', 'five-billion-project', [480], {
      alt: 'Video: The #5 Billion Project',
      caption: 'The #5 Billion Project.',
      category: 'Videos',
      width: 480,
      height: 360,
    }),
  },
];

const renderData = [
  ['masterplan', heroImage, 'The Conference Centre masterplan, Kwali, Abuja.'],
  ['aerial-01', photo('renders', 'aerial-01', [800, 1600], { alt: 'Aerial render of the proposed NIFES Conference Centre campus', caption: 'Aerial view of the proposed Conference Centre campus.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Aerial view of the proposed Conference Centre campus.'],
  ['aerial-02', photo('renders', 'aerial-02', [800, 1600], { alt: 'Aerial render of the proposed NIFES Conference Centre buildings and grounds', caption: 'Aerial view of the proposed campus buildings and grounds.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Aerial view of the proposed campus buildings and grounds.'],
  ['aerial-03', photo('renders', 'aerial-03', [800, 1600], { alt: 'Aerial render of the proposed NIFES Conference Centre layout', caption: 'Aerial view of the proposed campus layout.', category: 'Masterplan & renders', width: 1152, height: 648 }), 'Aerial view of the proposed campus layout.'],
  ['ground-01', photo('renders', 'ground-01', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre', caption: 'Official architectural render of the proposed campus.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official architectural render of the proposed campus.'],
  ['ground-02', photo('renders', 'ground-02', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre entrance', caption: 'Official render of the proposed campus entrance.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus entrance.'],
  ['ground-03', photo('renders', 'ground-03', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre grounds', caption: 'Official render of the proposed campus grounds.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus grounds.'],
  ['ground-04', photo('renders', 'ground-04', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre courtyard', caption: 'Official render of the proposed campus courtyard.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus courtyard.'],
  ['ground-05', photo('renders', 'ground-05', [800, 1600], { alt: 'Architectural render of a proposed NIFES Conference Centre building', caption: 'Official render of a proposed campus building.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of a proposed campus building.'],
  ['ground-06', photo('renders', 'ground-06', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre approach', caption: 'Official render of the proposed campus approach.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus approach.'],
  ['ground-07', photo('renders', 'ground-07', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre parking', caption: 'Official render of proposed parking and circulation.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of proposed parking and circulation.'],
  ['ground-08', photo('renders', 'ground-08', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre drive', caption: 'Official render of the proposed campus drive.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus drive.'],
  ['ground-09', photo('renders', 'ground-09', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre gateway', caption: 'Official render of the proposed campus gateway.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus gateway.'],
  ['ground-10', photo('renders', 'ground-10', [800, 1600], { alt: 'Architectural render of the proposed NIFES Conference Centre frontage', caption: 'Official render of the proposed campus frontage.', category: 'Masterplan & renders', width: 1600, height: 900 }), 'Official render of the proposed campus frontage.'],
];

const constructionData = Array.from({ length: 13 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return [
    `progress-${number}`,
    photo('construction', `progress-${number}`, [700, 1400], {
      alt: `Auditorium construction progress photograph ${index + 1}`,
      caption: `Auditorium construction progress, photograph ${index + 1}.`,
      category: 'Construction progress',
      width: 1400,
      height: 934,
    }),
    `Auditorium construction progress, photograph ${index + 1}.`,
  ];
});

export const gallery = [...renderData, ...constructionData, ['faithfulness', team.image, team.image.caption]].map(([id, image, caption]) => ({
  id,
  ...image,
  caption,
}));

export const galleryCategories = ['All', 'Masterplan & renders', 'Construction progress', 'People'];

export const donation = {
  intro: 'Give to NIFES Conference Centre today',
  online: [
    { label: 'One Time Payment', href: 'https://flutterwave.com/pay/cseivklxn4r7' },
    { label: 'Monthly Payment', href: 'https://flutterwave.com/pay/ucu7qz0i688h' },
    { label: 'Quarterly Payment', href: 'https://flutterwave.com/pay/owuftzwhbubx' },
    { label: 'Biannual Payment', href: 'https://flutterwave.com/pay/zsb5uslt4uzc' },
  ],
  bank: {
    accountName: 'NIFES',
    accountNumber: '4110033245',
    bank: 'Fidelity Bank',
  },
  action: 'https://flutterwave.com/pay/cseivklxn4r7',
};

export const routeMeta = {
  '/': ['NIFES Conference Centre | Land of Promise, Kwali Abuja', 'The NIFES Conference Centre at Kwali, Abuja: a project to train and disciple more students in a serene environment. Explore the vision, project progress, gallery and giving options.'],
  '/about/': ['About the Conference Centre | NIFES Land of Promise', 'The vision, mission and story behind the NIFES Conference Centre project in Kwali, Abuja, and the people leading the work.'],
  '/project/': ['Project Overview | NIFES Conference Centre', 'Project update on the NIFES Conference Centre: the auditorium construction, the wider masterplan and the ₦5 billion completion project.'],
  '/gallery/': ['Gallery | NIFES Conference Centre', 'Official masterplan renders, architectural visuals and construction progress photographs from the NIFES Conference Centre in Kwali, Abuja.'],
  '/videos/': ['Videos | NIFES Conference Centre', 'Watch NIFES Conference Center Development and The #5 Billion Project from the NIFES National YouTube channel.'],
  '/donate/': ['Give to NIFES Conference Centre today', 'Support the NIFES Conference Centre project by online payment through Flutterwave or direct bank transfer to NIFES, Fidelity Bank.'],
  '/contact/': ['Contact the Conference Centre project team | NIFES', 'Contact the NIFES Conference Centre project team, find the Kwali site and reach the NCCD desk by phone or email.'],
};
