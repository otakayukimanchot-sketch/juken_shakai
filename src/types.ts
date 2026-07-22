export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  source: string;
  url: string;
}

export interface NewsData {
  junior: NewsItem[];
  senior: NewsItem[];
}

export interface Question {
  id: number;
  問題: string;
  正解: string;
  不正解: string[];
  explanation?: string;
  source?: string;
  // Fallbacks for compatibility
  word?: string;
  meaning?: string;
  choices?: string[];
  question?: string;
  answer?: number;
}

export interface UnitData {
  unitName: string;
  questions: Question[];
}

export interface ScoreRecord {
  correct: number;
  total: number;
}

// Static definition of all units for client-side navigation and list display
export interface UnitInfo {
  id: string; // e.g. "unit01"
  name: string;
}

export interface SubjectInfo {
  id: "geography" | "history" | "civics";
  name: string;
  colorClass: string;
  units: UnitInfo[];
}

export const JUNIOR_SUBJECTS: SubjectInfo[] = [
  {
    id: "geography",
    name: "地理",
    colorClass: "bg-blue-600 hover:bg-blue-700 text-white",
    units: [
      { id: "unit01", name: "北海道地方" },
      { id: "unit02", name: "東北地方" },
      { id: "unit03", name: "関東地方" },
      { id: "unit04", name: "中部地方" },
      { id: "unit05", name: "近畿地方" },
      { id: "unit06", name: "中国・四国地方" },
      { id: "unit07", name: "九州地方" },
      { id: "unit08", name: "日本の山・川・平野" },
      { id: "unit09", name: "日本の気候" },
      { id: "unit10", name: "日本の農業" },
      { id: "unit11", name: "日本の工業" },
      { id: "unit12", name: "日本の貿易・交通" },
      { id: "unit13", name: "世界の国々" },
      { id: "unit14", name: "国土と環境問題" },
      { id: "unit15", name: "統計・グラフの読取" },
      { id: "unit16", name: "地形図の読み取り" },
    ],
  },
  {
    id: "history",
    name: "歴史",
    colorClass: "bg-indigo-600 hover:bg-indigo-700 text-white",
    units: [
      { id: "unit01", name: "旧石器・縄文・弥生" },
      { id: "unit02", name: "古墳・飛鳥時代" },
      { id: "unit03", name: "奈良時代" },
      { id: "unit04", name: "平安時代" },
      { id: "unit05", name: "鎌倉時代" },
      { id: "unit06", name: "室町時代" },
      { id: "unit07", name: "安土桃山時代" },
      { id: "unit08", name: "江戸時代（前期）" },
      { id: "unit09", name: "江戸時代（後期・幕末）" },
      { id: "unit10", name: "明治時代（初期・改革）" },
      { id: "unit11", name: "明治時代（後期・外交）" },
      { id: "unit12", name: "大正時代" },
      { id: "unit13", name: "昭和時代（戦前・世界恐慌）" },
      { id: "unit14", name: "昭和時代（戦中）" },
      { id: "unit15", name: "昭和時代（戦後・復興）" },
      { id: "unit16", name: "昭和時代（高度成長期）" },
      { id: "unit17", name: "平成・令和時代" },
      { id: "unit18", name: "外交史のまとめ" },
      { id: "unit19", name: "産業・文化史のまとめ" },
      { id: "unit20", name: "歴史総合" },
    ],
  },
  {
    id: "civics",
    name: "公民",
    colorClass: "bg-cyan-600 hover:bg-cyan-700 text-white",
    units: [
      { id: "unit01", name: "日本国憲法と基本的人権" },
      { id: "unit02", name: "国会（立法権）" },
      { id: "unit03", name: "内閣（行政権）" },
      { id: "unit04", name: "裁判所（司法権）" },
      { id: "unit05", name: "地方自治" },
      { id: "unit06", name: "現代社会と人権・福祉" },
      { id: "unit07", name: "日本の経済と国民生活" },
      { id: "unit08", name: "国際連合と世界平和" },
      { id: "unit09", name: "地球環境と国際協力" },
    ],
  },
];

export const SENIOR_SUBJECTS: SubjectInfo[] = [
  {
    id: "geography",
    name: "地理",
    colorClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
    units: [
      { id: "unit01", name: "世界の姿（緯度・時差）" },
      { id: "unit02", name: "世界の気候・宗教" },
      { id: "unit03", name: "アジア・アフリカ・オセアニア" },
      { id: "unit04", name: "欧州・北米・南米" },
      { id: "unit05", name: "日本の姿（領域・時差）" },
      { id: "unit06", name: "日本の地形・気候・災害" },
      { id: "unit07", name: "九州・中国四国地方" },
      { id: "unit08", name: "近畿・中部地方" },
      { id: "unit09", name: "関東・東北地方" },
      { id: "unit10", name: "北海道地方と日本の地域特色" },
      { id: "unit11", name: "日本の資源・エネルギー産業" },
      { id: "unit12", name: "日本の人口と交通・通信" },
      { id: "unit13", name: "地形図と身近な地域調査" },
    ],
  },
  {
    id: "history",
    name: "歴史",
    colorClass: "bg-teal-600 hover:bg-teal-700 text-white",
    units: [
      { id: "unit01", name: "古代文明と日本の始まり" },
      { id: "unit02", name: "貴族政治と武士の台頭" },
      { id: "unit03", name: "幕府成立と東アジア関わり" },
      { id: "unit04", name: "戦国大名と天下統一" },
      { id: "unit05", name: "江戸幕府成立と鎖国体制" },
      { id: "unit06", name: "幕政改革と学問産業発達" },
      { id: "unit07", name: "近代国家と明治維新" },
      { id: "unit08", name: "条約改正と日清日露戦争" },
      { id: "unit09", name: "大正デモクラシーと世界" },
      { id: "unit10", name: "恐慌から第二次世界大戦" },
      { id: "unit11", name: "戦後復興と民主化" },
      { id: "unit12", name: "高度成長と国際社会役割" },
      { id: "unit13", name: "現代社会の課題と歩み" },
      { id: "unit14", name: "年代覚え方・歴史まとめ" },
    ],
  },
  {
    id: "civics",
    name: "公民",
    colorClass: "bg-green-600 hover:bg-green-700 text-white",
    units: [
      { id: "unit01", name: "現代社会特色と私たち" },
      { id: "unit02", name: "民主政治と日本国憲法" },
      { id: "unit03", name: "人権の保障と新しい人権" },
      { id: "unit04", name: "国会・内閣・裁判所・三権" },
      { id: "unit05", name: "地方自治と住民の意思" },
      { id: "unit06", name: "市場経済と消費者権利" },
      { id: "unit07", name: "政府の役割と財政・金融" },
      { id: "unit08", name: "国際社会仕組みと平和課題" },
      { id: "unit09", name: "現代の課題（環境福祉労働）" },
    ],
  },
];
