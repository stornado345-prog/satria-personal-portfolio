import { CertificateCategoryId, ProjectCategoryId } from '../i18n/translations/en';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface ProjectMeta {
  id: string;
  title: string;
  categoryId: Exclude<ProjectCategoryId, 'all'>;
  techStack: string[];
  repoUrl: string;
  releaseUrl?: string;
  releaseTag?: string;
  releaseArtifact?: string;
  liveDemoUrl?: string;
  coverImage?: string;
}

export interface ExperienceMeta {
  id: string;
  company: string;
  certificateId?: string;
}

export interface CertificateMeta {
  id: string;
  categoryId: Exclude<CertificateCategoryId, 'all'>;
  imagePath: string;
  pdfPath: string;
}

export const EXPERTISE_COVER_IMAGES: Record<string, string> = {
  '01': asset('assets/aistudio/Android_developer_chibi_mascot_c__3e527ed3_60ee6e03.jpg'),
  '02': asset('assets/aistudio/Web_developer_chibi_character_co__9690eb26_129fd36d.jpg'),
  '03': asset('assets/aistudio/3D_artist_modeling_chibi_character_d9ee5d5b_d4833f49.jpg'),
};

export const PROFILE_META = {
  name: 'Satria Tornado',
  email: 'stornado345@gmail.com',
  portraitPath: asset('assets/aistudio/Gemini_Generated_Image_75n2m475n2m475n2_1_0acef91e.png'),
  cvPdfPath: asset('assets/aistudio/CV_Satria_Tornado_Portfolio.pdf'),
  certificatesPdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  educationSchool: 'SMA Muhammadiyah 3 Palembang',
  socials: {
    github: 'https://github.com/stornado345-prog',
    linkedin: 'https://www.linkedin.com/in/satria-tornado-868192345/',
    youtube: 'https://youtube.com/@st.portofolio',
    behance: 'https://www.behance.net/satriatornado',
  },
};

export const PROJECTS_META: ProjectMeta[] = [
  {
    id: 'smart-expense-tracker',
    title: 'SmartExpense Tracker',
    categoryId: 'android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Room Database',
      'Coroutines',
      'StateFlow',
    ],
    repoUrl: 'https://github.com/stornado345-prog/SmartExpenseTracker',
    releaseUrl: 'https://github.com/stornado345-prog/SmartExpenseTracker/releases/tag/v.1.0.0',
    releaseTag: 'v.1.0.0',
    releaseArtifact: 'app-debug.apk',
    coverImage: asset('assets/aistudio/smartexpensetracker_launch_1600x900_adab40b7.jpg'),
  },
  {
    id: 'gudangku',
    title: 'GudangKu',
    categoryId: 'android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Room Database',
      'Coroutines',
      'Kotlin Flow',
    ],
    repoUrl: 'https://github.com/stornado345-prog/Gudangku',
    releaseUrl: 'https://github.com/stornado345-prog/Gudangku/releases/tag/v1.0.0',
    releaseTag: 'v1.0.0',
    releaseArtifact: 'app-debug.apk',
    coverImage: asset('assets/aistudio/gudangku_1600x900_300-500kb_d3b5dc72.jpg'),
  },
  {
    id: 'noteme',
    title: 'Noteme',
    categoryId: 'android',
    techStack: ['Kotlin', 'Jetpack Compose', 'Material Design', 'Android Studio'],
    repoUrl: 'https://github.com/stornado345-prog/Noteme',
    releaseUrl: 'https://github.com/stornado345-prog/Noteme/releases/tag/v.1.0.0',
    releaseTag: 'v.1.0.0',
    releaseArtifact: 'app-debug.apk',
    coverImage: asset('assets/aistudio/noteflow_launch_1600x900_daee37b5.jpg'),
  },
  {
    id: 'habitflow',
    title: 'HabitFlow',
    categoryId: 'android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Room Database',
      'Coroutines',
      'Kotlin Flow',
    ],
    repoUrl: 'https://github.com/stornado345-prog/HabitFlow',
    coverImage: asset('assets/aistudio/Gemini_Generated_Image_mm0j3zmm0j3zmm0j_30af58ba.jfif'),
  },
  {
    id: 'smart-cyclist-maps',
    title: 'SmartCyclistMaps',
    categoryId: 'android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Google Maps',
      'Room Database',
      'Retrofit',
      'OkHttp',
      'Coroutines',
    ],
    repoUrl: 'https://github.com/stornado345-prog/SmartCyclistMaps',
    coverImage: asset('assets/aistudio/Gemini_Generated_Image_o73crlo73crlo73c_6add6f78.jfif'),
  },
  {
    id: 'putra-food-pos',
    title: 'Poetra Food_ Apps POS',
    categoryId: 'android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Room Database',
      'Navigation Compose',
      'Coroutines',
      'Coil',
    ],
    repoUrl: 'https://github.com/stornado345-prog/Potrea-Food-Apps--Pos',
    coverImage: asset('assets/aistudio/poetra_food_1600x900_under_500kb_f71ff15e.jpg'),
  },
  {
    id: 'gudangku-landing',
    title: 'Gudangku Product Landing Page',
    categoryId: 'web',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repoUrl: 'https://github.com/stornado345-prog/gudangku-android-inventory-landing-page',
    liveDemoUrl: 'https://stornado345-prog.github.io/gudangku-android-inventory-landing-page/',
    coverImage: asset('assets/aistudio/gudangku_1600x900_300-500kb.jpg_3d0a91e4_33e679bb.jpg'),
  },
  {
    id: 'aam-interior-landing',
    title: 'A.A.M Interior — Landing Page',
    categoryId: 'web',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repoUrl: 'https://github.com/stornado345-prog/aam-interior-palembang',
    liveDemoUrl: 'https://stornado345-prog.github.io/aam-interior-palembang/',
    coverImage: asset('assets/aistudio/aam-interior-cover-upku07.jpg'),
  },
  {
    id: 'melody-baby-shop',
    title: 'Melody Baby Shop — Baby Product Catalog',
    categoryId: 'web',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion'],
    repoUrl: 'https://github.com/stornado345-prog/web_Melody_Baby_Shope',
    liveDemoUrl: 'https://stornado345-prog.github.io/web_Melody_Baby_Shope/',
    coverImage: asset('assets/projects/melody-baby-shop-cover.jpg'),
  },
  {
    id: 'movexa-landing',
    title: 'MOVEXA — Smart Cinema Self-Service',
    categoryId: 'web',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    repoUrl: 'https://github.com/stornado345-prog/movexa-landing-page',
    liveDemoUrl: 'https://stornado345-prog.github.io/movexa-landing-page/',
    coverImage: asset('assets/aistudio/cover.png_e5f2b7a3_6d0fa3e9.jpg'),
  },
  {
    id: 'baitullah-journey',
    title: 'Baitullah Journey — Travel Umroh',
    categoryId: 'web',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'SQL',
      'Vite',
      'Zod',
    ],
    repoUrl: 'https://github.com/stornado345-prog/Baitullah-Jorney-Travel_Umroh-',
    liveDemoUrl: 'https://stornado345-prog.github.io/Baitullah-Jorney-Travel_Umroh-/',
    coverImage: asset('assets/aistudio/Gemini_Generated_Image_ifn51eifn51eifn5_9bd16318.jfif'),
  },
];

export const EXPERIENCE_META: ExperienceMeta[] = [
  {
    id: 'folie-a-trois',
    company: 'Folie A Trois Solution',
    certificateId: 'exp-folie-a-trois',
  },
  {
    id: 'anisa-cahaya-agung',
    company: 'PT. Anisa Cahaya Agung',
    certificateId: 'exp-anisa-cahaya-agung',
  },
];

export const CERTIFICATES_META: CertificateMeta[] = [
  {
    id: 'udemy-jetpack-compose-adv',
    categoryId: 'android',
    imagePath: asset('assets/certificates/cert_udemy_jetpack_compose_adv.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-jetpack-compose-beg',
    categoryId: 'android',
    imagePath: asset('assets/certificates/cert_udemy_jetpack_compose_beg.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-web-design-figma',
    categoryId: 'web-uiux',
    imagePath: asset('assets/certificates/cert_udemy_web_design_figma.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-figma-webflow',
    categoryId: 'web-uiux',
    imagePath: asset('assets/certificates/cert_udemy_figma_webflow.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-frontend-web',
    categoryId: 'web-uiux',
    imagePath: asset('assets/certificates/cert_udemy_frontend_web.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-blender-house',
    categoryId: '3d-blender',
    imagePath: asset('assets/certificates/cert_udemy_blender_house.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'udemy-blender-texturing',
    categoryId: '3d-blender',
    imagePath: asset('assets/certificates/cert_udemy_blender_texturing.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'speaking-partner-basic-1',
    categoryId: 'language',
    imagePath: asset('assets/certificates/cert_speaking_partner.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'exp-folie-a-trois',
    categoryId: 'work-experience',
    imagePath: asset('assets/certificates/exp_folie_a_trois.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
  {
    id: 'exp-anisa-cahaya-agung',
    categoryId: 'work-experience',
    imagePath: asset('assets/certificates/exp_anisa_cahaya_agung.png'),
    pdfPath: asset('assets/aistudio/Experience___Licenses__certifications._23650280.pdf'),
  },
];
