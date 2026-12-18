import floralCornerImg from '../assets/images/floral_corner_roses_transparent.png';
import ganeshEmblemImg from '../assets/images/ganpati_transparent.png';
import heroBackdropImg from '../assets/images/heritage_palace_arch_1796878885798.jpg';
import closingBackdropImg from '../assets/images/editorial_mandap_floral_1796878887736.jpg';
import monogramLogoImg from '../assets/images/monogram_ar_transparent.png';
import designerLogoImg from '../assets/images/designer_logo_transparent.png';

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
    groomShort: 'आकाश',
    brideShort: 'राणी',
    displayTitle: 'आकाश आणि राणी',
    groomOfficial: 'आकाश सोनवणे',
    brideOfficial: 'राणी पडोळकर',
    groomInvitationName: 'आकाश अशोक सोनवणे',
    brideInvitationName: 'राणी भरत पडोळकर',
    formalBanner: 'आकाश सोनवणे व राणी पडोळकर',
  },
  families: {
    groom: {
      relation: 'सुपुत्र',
      father: 'श्री. अशोक ओंकार सोनवणे',
      mother: 'सौ. लक्ष्मी अशोक सोनवणे',
    },
    bride: {
      relation: 'सुकन्या',
      father: 'श्री. भरत फकीरा पडोळकर',
      mother: 'सौ. कविता भरत पडोळकर',
    },
    closingFamilies: 'सोनवणे आणि पडोळकर परिवार',
  },
  date: {
    display: '११ फेब्रुवारी २०२७',
    dayAndDisplay: 'गुरुवार, ११ फेब्रुवारी २०२७',
    varmalaLabel: 'वरमाला सोहळा',
    varmalaTime: 'दुपारी १२:३० वाजता',
    isoTarget: '2027-02-11T12:30:00+05:30',
  },
  location: {
    eyebrow: 'विवाह स्थळ',
    heading: 'शुभमंगल सोहळ्याचे ठिकाण',
    venueName: 'श्री संत सावता माळी मंगल कार्यालय, कळवाडी',
    venueAddress:
      'श्री संत सावता माळी मंगल कार्यालय, कळवाडी, ता. मालेगाव, जि. नाशिक.',
    mapsUrl: 'https://maps.app.goo.gl/Msb4eGSc6RK85JDb7?g_st=ac',
    coords: [20.551863, 74.750516] as [number, number],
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
      badge: 'सोहळा पहिला',
      title: 'मेहंदी सोहळा',
      date: '९ फेब्रुवारी २०२७',
      timeLabel: 'वेळ',
      time: 'सायंकाळी ७:०० वाजता',
      description:
        'रंग, संगीत, हास्य आणि सुंदर आठवणींनी सजलेली आनंददायी संध्याकाळ.',
      venue: '',
      theme: 'mehendi',
      imageUrl: '',
    },
    {
      id: 'fn-haldi',
      badge: 'सोहळा दुसरा',
      title: 'हळदी समारंभ',
      date: '१० फेब्रुवारी २०२७',
      timeLabel: 'वेळ',
      time: 'सायंकाळी ६:३० वाजता',
      description: 'प्रेम, आशीर्वाद आणि स्नेहाने न्हाऊन निघणारा आनंदाचा सोहळा.',
      venue: '',
      theme: 'haldi',
      imageUrl: '',
    },
    {
      id: 'fn-wedding',
      badge: 'सोहळा तिसरा',
      title: 'शुभविवाह सोहळा',
      date: '११ फेब्रुवारी २०२७',
      timeLabel: 'शुभ मुहूर्त',
      time: 'दुपारी १२:३० वाजता',
      description:
        'परिवाराच्या शुभाशीर्वादाने आकाश आणि राणी आपल्या सहजीवनाच्या सुंदर प्रवासाला सुरुवात करीत आहेत.',
      venue: '',
      theme: 'wedding',
      imageUrl: '',
    },
  ] as WeddingFunction[],
  gallery: [
    {
      id: 'gal-1',
      gridClass: 'gal-1',
      slotLabel: 'आकाश आणि राणी — छायाचित्र १',
      caption: 'प्रेम आणि स्नेहात गुंफलेले सुंदर नाते.',
      imageUrl:
        '/assets/aistudio/file_00000000d88882088b85ad196d09ee67_e54cc747.png',
      alt: 'आकाश आणि राणी यांचे एकत्र उभे असलेले छायाचित्र',
    },
    {
      id: 'gal-2',
      gridClass: 'gal-2',
      slotLabel: 'आकाश आणि राणी — छायाचित्र २',
      caption: 'हातात हात गुंफून, नव्या स्वप्नांच्या दिशेने.',
      imageUrl:
        '/assets/aistudio/file_00000000667c8208b81332ce8272f211_e18e168f.png',
      alt: 'आकाश आणि राणी एकमेकांच्या हातात हात धरून पाहतानाचे छायाचित्र',
    },
    {
      id: 'gal-3',
      gridClass: 'gal-3',
      slotLabel: 'आकाश आणि राणी — छायाचित्र ३',
      caption: 'सहजीवनाच्या नव्या अध्यायाची मंगल सुरुवात.',
      imageUrl:
        '/assets/aistudio/file_000000004bac82089a3fa049b3e87f7e_6b3a5efd.png',
      alt: 'आकाश आणि राणी यांचे एकत्रित समोरील छायाचित्र',
    },
  ] as GalleryItem[],
  music: {
    trackTitle: 'सुनेहरा – लॉस्ट स्टोरीज व जय धीर',
    audioUrl: '/assets/aistudio/Lost_Stories___JAI_DHIR_-_Sunehra_2d50f788.mp3',
  },
  branding: {
    designerName: 'हिमांशू क्रिएशन',
    designerRole: 'ग्राफिक डिझायनर',
    logoUrl: designerLogoImg,
    instagramUrl:
      'https://www.instagram.com/himanshucreationss?knvt=MWw5bHp6NHpsZnZ0eg==',
  },
  artwork: {
    floralCorner: floralCornerImg,
    ganeshEmblem: ganeshEmblemImg,
    heroBackdrop: heroBackdropImg,
    closingBackdrop: closingBackdropImg,
    monogramLogo: monogramLogoImg,
  },
};
