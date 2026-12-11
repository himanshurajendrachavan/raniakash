export interface WeddingFunction {
  id: string;
  badge: string;
  title: string;
  date: string;
  timeLabel: string;
  time: string;
  description: string;
  venue: string;
  theme: 'mehendi' | 'haldi' | 'wedding';
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  gridClass: string;
  slotLabel: string;
  caption: string;
  imageUrl: string;
  alt: string;
}

export const weddingData = {
  couple: {
    groomShort: 'Akash',
    brideShort: 'Rani',
    displayTitle: 'Akash & Rani',
    groomOfficial: 'Akash Sonawane',
    brideOfficial: 'Rani Padolkar',
    groomInvitationName: 'Akash Ashok Sonawane',
    brideInvitationName: 'Rani Bharat Padolkar',
    formalBanner: 'AKASH SONAWANE & RANI PADOLKAR',
  },
  families: {
    groom: {
      relation: 'Son of',
      father: 'Mr. Ashok Omkar Sonawane',
      mother: 'Mrs. Lakshmi Ashok Sonawane',
    },
    bride: {
      relation: 'Daughter of',
      father: 'Mr. Bharat Padolkar',
      mother: 'Mrs. Kavita Bharat Padolkar',
    },
    closingFamilies: 'Sonawane & Padolkar Families',
  },
  date: {
    display: '11 February 2027',
    dayAndDisplay: 'Thursday, 11 February 2027',
    varmalaLabel: 'VARMALA',
    varmalaTime: '12:30 PM',
    isoTarget: '2027-02-11T12:30:00+05:30',
  },
  location: {
    eyebrow: 'Wedding Location',
    heading: 'THE WEDDING DESTINATION',
    venueName: 'Sawata Mali Mangal Karyalaya, Kalwadi',
    venueAddress: 'Sawata Mali Mangal Karyalaya, Kalwadi, Maharashtra 423105',
    mapsUrl: 'https://maps.app.goo.gl/kkYE8N3kJ8b86fGj7?g_st=aw',
    coords: [20.5501, 74.7508] as [number, number],
  },
  portraits: {
    invitationPortraitUrl:
      '/assets/aistudio/file_000000003cf082118ea1b538482ac790_5c1565ae.png',
    saveTheDatePortraitUrl: '',
    closingPortraitUrl:
      '/assets/aistudio/file_0000000065ac82089968ecbe4083054a_edaa32ae.png',
  },
  functions: [
    {
      id: 'fn-mehendi',
      badge: 'Celebration I',
      title: 'MEHENDI',
      date: '9 February 2027',
      timeLabel: 'Time',
      time: '7:00 PM',
      description:
        'An evening filled with colours, music, laughter and beautiful memories.',
      venue: '',
      theme: 'mehendi',
      imageUrl: '',
    },
    {
      id: 'fn-haldi',
      badge: 'Celebration II',
      title: 'HALDI',
      date: '10 February 2027',
      timeLabel: 'Time',
      time: '6:30 PM',
      description: 'A joyful celebration of love, blessings and togetherness.',
      venue: '',
      theme: 'haldi',
      imageUrl: '',
    },
    {
      id: 'fn-wedding',
      badge: 'Celebration III',
      title: 'WEDDING CEREMONY',
      date: '11 February 2027',
      timeLabel: 'Wedding Muhurat',
      time: '12:30 PM',
      description:
        'With the blessings of our families, Akash & Rani begin their beautiful journey together.',
      venue: '',
      theme: 'wedding',
      imageUrl: '',
    },
  ] as WeddingFunction[],
  gallery: [
    {
      id: 'gal-1',
      gridClass: 'gal-1',
      slotLabel: 'Akash & Rani — Portrait 1',
      caption: 'Together in love and grace.',
      imageUrl:
        '/assets/aistudio/file_000000008df482109b4e0359955bb584_9438ac30.png',
      alt: 'Close photograph of Akash and Rani standing together',
    },
    {
      id: 'gal-2',
      gridClass: 'gal-2',
      slotLabel: 'Akash & Rani — Portrait 2',
      caption: 'Hand in hand, looking toward forever.',
      imageUrl:
        '/assets/aistudio/file_000000009998821093189ca60a4e190e_7d3cfc30.png',
      alt: 'Full-length photograph of Akash and Rani holding hands and looking at each other',
    },
    {
      id: 'gal-3',
      gridClass: 'gal-3',
      slotLabel: 'Akash & Rani — Portrait 3',
      caption: 'Side by side, beginning our new chapter.',
      imageUrl:
        '/assets/aistudio/file_00000000f8388210af39656cb46f99e1_ef6ecc21.png',
      alt: 'Photograph of Akash and Rani standing side by side facing the camera',
    },
  ] as GalleryItem[],
  music: {
    trackTitle: 'Sunehra – Lost Stories & JAI DHIR',
    audioUrl: '/assets/aistudio/Lost_Stories___JAI_DHIR_-_Sunehra_2d50f788.mp3',
  },
  branding: {
    designerName: 'Himanshu Creation',
    designerRole: 'Graphic Designer',
    logoUrl: '/assets/aistudio/image_024b065f.png',
    instagramUrl:
      'https://www.instagram.com/himanshucreationn?lqvp=Z3c1M2F3Y205bHg=',
  },
  artwork: {
    floralCorner: '/src/assets/images/floral_corner_roses_1796879410187.jpg',
    ganeshEmblem: '/src/assets/images/ganesh_emblem_gold_1796879410726.jpg',
    heroBackdrop: '/src/assets/images/heritage_palace_arch_1796878885798.jpg',
    closingBackdrop: '/src/assets/images/editorial_mandap_floral_1796878887736.jpg',
    monogramLogo: '/assets/aistudio/file_00000000be3482109b76804ea3a673ed_8c9cb9c6.png',
  },
};
