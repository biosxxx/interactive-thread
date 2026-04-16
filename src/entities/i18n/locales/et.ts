import type { LocaleDictionary } from '../lib/types';

export const et: LocaleDictionary = {
  language: 'et',
  meta: {
    title: 'Interactive Thread Compatibility Configurator 2.0',
    description:
      'CAD-stiilis BSP, BSPT, NPT ja NPTF keermeühilduvuse tööriist koos tehnilise eelvaate, diagnostika ja maatriksiga.',
  },
  shell: {
    eyebrow: 'Insenerlik visuaalne konfiguraator',
    title: 'Interactive Thread Compatibility Configurator 2.0',
    subtitle:
      'Hinda BSP, BSPT, NPT ja NPTF paare geomeetria, tihendusloogika ja visuaalsete diagnostikamärkide kaudu, mitte ainult staatuse järgi.',
  },
  controls: {
    languageLabel: 'Keel',
    previewMode: 'Eelvaate režiim',
    maleStandard: 'Isane standard',
    maleSize: 'Isase mõõt',
    femaleStandard: 'Emane standard',
    femaleSize: 'Emase mõõt',
    previewSection: 'Lõikevaade',
    previewTechnical: 'Tehniline vaade',
    matrix: 'Maatriks',
    help: 'Insenerimärkused',
    standards: 'Standardite kataloog',
    familyFilter: 'Perekonna filter',
    clickToApply: 'Paari rakendamiseks klõpsa maatriksi lahtril.',
  },
  preview: {
    title: 'Reaalajas keerme sobivuse eelvaade',
    subtitle:
      'Eelvaade näitab profiilinurka, koonilisust, haardetsooni, tihenduskohta ja mittevastavuse märgiseid.',
    assemblyDirection: 'Koostamise suund',
    engagement: 'Haardetsoon',
    sectionView: 'Lõikevaade',
    technicalView: 'Lihtsustatud tehniline vaade',
    male: 'Isane detail',
    female: 'Emane detail',
    sealZone: 'Tihendustsoon',
    centerline: 'Telgjoon',
    overlapBlocked: 'Blokeeritud kattuvus',
    fitEnvelope: 'Sobivuskontuur',
  },
  panels: {
    compatibility: 'Ühilduvus',
    why: 'Miks',
    sealing: 'Tihendamine',
    adapter: 'Adapter',
    standards: 'Standardid',
    fieldNotes: 'Praktilised märkused',
    diagnostics: 'Diagnostika',
    matrixLegend: 'Legend',
    helpTitle: 'Inseneri viide',
    helpSubtitle:
      'Kasuta maatriksit kiireks paaride otsinguks ja allolevaid kaarte tihenduse ning geomeetria põhimõtete mõistmiseks.',
    compatiblePair: 'Valitud paar',
  },
  legend: {
    ok: 'Ühilduv',
    caution: 'Ühilduv piirangutega',
    no: 'Mitteühilduv',
  },
  standards: {
    G: {
      label: 'G / BSPP (ISO 228)',
      short: 'G',
      blurb:
        'Paralleelne BSP-keere. Tihendus toimub pinnal, tihendi, seibi või O-rõnga abil, mitte keerme harjal.',
    },
    Rp: {
      label: 'Rp / BSPP emane (ISO 7-1)',
      short: 'Rp',
      blurb:
        'Sisemine paralleelne BSP-keere, mida kasutatakse rõhutihedates ühendustes koos koonilise isase keermega.',
    },
    R: {
      label: 'R / BSPT isane (ISO 7-1)',
      short: 'R',
      blurb: 'Väline kooniline BSP-keere standardseks keermetihenduseks.',
    },
    Rc: {
      label: 'Rc / BSPT emane (ISO 7-1)',
      short: 'Rc',
      blurb: 'Sisemine kooniline BSP-keere standardseks kooniliseks ühenduseks.',
    },
    NPT: {
      label: 'NPT (ASME B1.20.1)',
      short: 'NPT',
      blurb: '60° kooniline torukeere. Tavaliselt vajab keermel tihendit.',
    },
    NPTF: {
      label: 'NPTF / Dryseal',
      short: 'NPTF',
      blurb:
        '60° kuivtihendusega kooniline torukeere, mis võib õigel töötlusel tihendada metall-metall kontaktiga.',
    },
  },
  families: {
    BSP: 'BSP perekond',
    NPT: 'NPT perekond',
  },
  diagnostics: {
    'geometry-aligned': {
      label: 'GEOMEETRIA KLAPIB',
      description: 'Profiilinurk ja kuju vastavad standardsele ühendusele.',
    },
    'size-mismatch': {
      label: 'MÕÕT EI KLAPI',
      description: 'Nominaalsed keerme mõõdud ei ühti. Standardne ühendus ei ole lubatud.',
    },
    'angle-mismatch': {
      label: 'NURGA ERINEVUS',
      description: 'BSP 55° ja NPT 60° profiilid ei tihenda ega koorma korrektselt koos.',
    },
    'taper-parallel': {
      label: 'KOONUS / PARALLEEL',
      description: 'Kooniline ja paralleelne geomeetria on segatud, seega sõltub tulemus pesast ja tihenduspinnast.',
    },
    'thread-seal-required': {
      label: 'KEERMETIHENDUS VAJALIK',
      description: 'Tihendus saavutatakse keermel PTFE teibi, pasta või hermeetikuga.',
    },
    'face-seal-required': {
      label: 'PINDTIHENDUS VAJALIK',
      description: 'Keere ainult positsioneerib detaili. Tihendus peab toimuma tihendi, seibi või O-rõnga pinnal.',
    },
    'adapter-required': {
      label: 'ADAPTER VAJALIK',
      description: 'Standardile vastav ühendus vajab keermeadapterit.',
    },
    'dryseal-capable': {
      label: 'DRYSEAL VÕIMALIK',
      description: 'Korralikult töödeldud NPTF võib tihendada metall-metall kontaktiga ilma lisahermeetikuta.',
    },
    'nonstandard-engagement': {
      label: 'MITTESTANDARDNE SOBITUS',
      description: 'Osaline mehhaaniline sobivus võib olla võimalik, kuid see ei ole standardne ühendus.',
    },
  },
  notes: {
    'size-mismatch': ({ male, female }) =>
      `Mõõt ei klapi: ${male.size}" isast keeret ei saa standardselt ühendada ${female.size}" emase keermega.`,
    'invalid-gender': () => 'Sisemine konfiguratsiooniviga: vale isase/emase keerme paar.',
    'rule-r-rc': () => 'Standardne BSPT kooniline paar: R isane Rc emase sees.',
    'rule-r-rp': () => 'ISO 7-1 järgi lubatud paar: R kooniline isane Rp paralleelse emase sees koos keermetihendusega.',
    'rule-g-g-1': () => 'Paralleelne BSPP keere tsentreerib detailid, kuid ei tihenda keermel.',
    'rule-g-g-2': () => 'Vajalik on lame tihend, bonded seal või O-rõnga iste.',
    'rule-g-rp-1': () => 'Keermeline haardumine on võimalik, kuid tihendus ei teki keermel.',
    'rule-g-rp-2': () => 'Kasuta ainult siis, kui emane pesa annab õige pinnatihenduse istme.',
    'rule-r-g-1': () => 'Paar võib mehhaaniliselt haakuda, kuid G port ei ole mõeldud keermetihenduseks.',
    'rule-r-g-2': () => 'Kasuta ainult siis, kui olemas on lame pind ja tihend või bonded seal.',
    'rule-npt-npt': () => 'Standardne NPT kooniline paar keermetihendusega.',
    'rule-nptf-nptf': () => 'Standardne NPTF dryseal paar metall-metall tihendusega, kui töötlus on korrektne.',
    'rule-nptf-npt': () => 'NPTF läheb NPT-sse, kuid dryseal pole garanteeritud. Kasuta hermeetikut.',
    'rule-npt-nptf': () => 'NPT läheb NPTF-sse, kuid dryseal ei teki. Kasuta hermeetikut.',
    'rule-npt-bsp': () =>
      'NPT 60° ja BSP 55° erinevad nii nurga kui sammu poolest. Osaline sobivus võib tekkida, kuid tihedus ja tugevus ei vasta standardile.',
    'rule-bsp-npt': () =>
      'BSP 55° ja NPT 60° ei ole standardi järgi ühilduvad isegi siis, kui mõned keerud näivad haakuvat.',
    'rule-g-rc': () => 'G paralleelne isane Rc koonilise emase sees on mittestandardne ega anna usaldusväärset tihendust.',
    'rule-default': () => 'Selle kombinatsiooni jaoks pole standardset paari. Kasuta adapterit või muuda paari.',
  },
  seals: {
    'seal-thread-hemp': 'Tihenda keermel lina ja pastaga, kui see vastab praktilisele töövõttele.',
    'seal-thread-ptfe': 'Kasuta PTFE teipi või samaväärset keermetihendit.',
    'seal-thread-paste': 'Kasuta torukeerme pastat või sobivat vedelhermeetikut.',
    'seal-thread-lubricant': 'Standardi järgi hermeetikut ei kasutata; lubatud on vaid minimaalne koostemäärdeaine.',
    'seal-face-gasket': 'Kasuta pinnal lamedat tihendit või seibi.',
    'seal-face-bonded': 'Kasuta bonded seal tüüpi tihendit või elastomeeriga metallseibi.',
    'seal-face-oring': 'Kasuta O-rõnga istet, kui port või liitmik selle võimaldab.',
    'seal-use-adapter': 'Ära looda ainult hermeetikule. Muuda geomeetriat õige adapteriga.',
  },
  adapters: {
    'adapter-g-to-r-rp': 'Kui pinnatihendus puudub, kasuta G → R/Rp adapterit.',
    'adapter-g-male-to-r-male': 'Kui emases pordis puudub tihenduspind, eelista G isane → R isane adapterit.',
    'adapter-npt-bsp': 'Kasuta NPT ↔ BSP adapterit.',
    'adapter-bsp-npt': 'Kasuta BSP ↔ NPT adapterit.',
    'adapter-g-to-r': 'Kasuta G → R üleminekut või sisestust.',
    'adapter-consider': 'Kaalu adapterit või teist standardset paari.',
  },
  helpSections: [
    {
      title: 'Keermeperekondade põhitõed',
      body: 'BSP kasutab 55° profiili, NPT ja NPTF kasutavad 60° profiili. See nurga erinevus on peamine põhjus, miks otsene BSP ↔ NPT ühendus ei ole standardne.',
    },
    {
      title: 'Kooniline vs paralleelne',
      body: 'Koonilised keermed võivad tihendada keermel endal. Paralleelne BSPP ainult positsioneerib detailid ja vajab tavaliselt eraldi pinnatihendust.',
    },
    {
      title: 'Tihenduspõhimõtted',
      body: 'R/Rc ja NPT toetuvad hermeetikule või profiili deformatsioonile. G / BSPP vajab tihendit, bonded seal-i või O-rõnga pinda.',
    },
    {
      title: 'Millal adapterit kasutada',
      body: 'Kui nurk, geomeetria või tihendusviis ei klapi, on õige lahendus adapter, mitte jõuga kokkukeeramine.',
    },
  ],
  empty: {
    none: 'Puudub',
  },
};
