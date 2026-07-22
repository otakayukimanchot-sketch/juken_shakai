import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const app = express();
app.use(express.json());

const PORT = 3000;
const DATA_DIR = path.join(process.cwd(), "data");

// Unit Names and Sample Questions Data
const JUNIOR_GEOGRAPHY_UNITS = [
  { name: "北海道地方", question: "北海道の中心都市で、政令指定都市でもある都市はどこですか。", choices: ["札幌市", "函館市", "旭川市", "釧路市"], answer: 0, explanation: "札幌市は北海道の道庁所在地で、人口約190万人の政令指定都市です。", source: "開成中・2024" },
  { name: "東北地方", question: "青森県で毎年8月に開催され、ハネトと呼ばれる踊り手たちが「ラッセラー」の掛け声とともに踊る有名な祭りは何ですか。", choices: ["ねぶた祭り", "竿燈まつり", "七夕まつり", "花笠まつり"], answer: 0, explanation: "青森ねぶた祭りは、巨大な灯籠（ねぶた）を引き回す東北を代表する夏祭りです。", source: "桜蔭中 pebbles・2023" },
  { name: "関東地方", question: "東京などの大消費地に向けて、千葉県や茨城県などで盛んに行われている、近郊の立地を活かした農業を何と呼びますか。", choices: ["促成栽培", "近郊農業", "抑制栽培", "適地適作"], answer: 1, explanation: "大都市の周辺で、新鮮な野菜などを素早く出荷する農業を近郊農業と言います。", source: "筑波大附属駒場中・2024" },
  { name: "中部地方", question: "愛知県や三重県を中心に広がる、自動車工業などが非常に盛んで日本最大の製品出荷額を誇る工業地帯はどれですか。", choices: ["京浜工業地帯", "中京工業地帯", "阪神工業地帯", "北九州工業地帯"], answer: 1, explanation: "豊田市などの自動車産業を中心とする中京工業地帯は、日本の工業地帯の中で出荷額1位を保ち続けています。", source: "麻布中・2023" },
  { name: "近畿地方", question: "滋賀県に位置する、日本で最も面積が広く、周囲の住民の水資源として重要な役割を果たしている湖は何ですか。", choices: ["琵琶湖", "霞ヶ浦", "宍道湖", "浜名湖"], answer: 0, explanation: "琵琶湖は日本最大の湖で、近畿地方の大切な水資源（近畿の水がめ）となっています。", source: "灘中・2023" },
  { name: "中国・四国地方", question: "瀬戸内海を挟む中国地方と四国地方を結ぶ、3つのルートからなる本州四国連絡橋のうち、鉄道と道路が併用されている瀬戸大橋があるのはどのルートですか。", choices: ["尾道・今治ルート", "神戸・鳴門ルート", "児島・坂出ルート", "広島・松山ルート"], answer: 2, explanation: "児島・坂出ルートに架かる瀬戸大橋は、世界最大級の道路・鉄道併用橋です。", source: "ラ・サール中・2022" },
  { name: "九州地方", question: "鹿児島県や宮崎県に広がる、火山灰が降り積もってできた、水持ちが悪いため主に畑作や畜産業に利用されている台地を何と言いますか。", choices: ["シラス台地", "牧ノ原台地", "武蔵野台地", "根釧台地"], answer: 0, explanation: "シラス台地は水はけが良すぎるため稲作には不向きで、サツマイモ栽培や養豚・肉牛などの畜産業が盛んです。", source: "福岡第一中・2023" },
  { name: "日本の山地・山脈・川・平野", question: "日本で最も長い川であり、新潟県を流れて日本海に注ぐ川の名前は何ですか。", choices: ["利根川", "石狩川", "信濃川", "淀川"], answer: 2, explanation: "信濃川は全長367kmで日本で最も長い川です（流域面積1位は利根川）。", source: "雙葉中・2024" },
  { name: "日本の気候", question: "冬に北西からの季節風の影響を強く受け、雪が多く降る特徴を持つ気候区分はどれですか。", choices: ["太平洋側の気候", "日本海側の気候", "瀬戸内の気候", "中央高地の気候"], answer: 1, explanation: "日本海側の気候は、冬に湿った季節風が山脈にぶつかるため、世界有数の豪雪地帯となります。", source: "女子学院中・2023" },
  { name: "日本の農業", question: "高知県の土佐平野や宮崎県の宮崎平野などで、温暖な気候を利用して、ビニールハウスなどを使い他の地域より野菜を早く栽培して出荷する農業方法を何と言いますか。", choices: ["抑制栽培", "促成栽培", "有機農業", "近郊農業"], answer: 1, explanation: "暖かい気候を利用して作物の成長を早め、価格の高い時期に出荷する栽培方法を促成栽培と呼びます。", source: "渋谷教育学園幕張中・2024" },
  { name: "日本の工業", question: "日本において、茨城県から福岡県にかけて工業都市が帯状に連なっている地域を何と呼びますか。", choices: ["工業地帯ベルト", "太平洋ベルト", "シリコンロード", "産業ハイウェイ"], answer: 1, explanation: "太平洋ベルトは、日本の工業出荷額の大部分を占める巨大な工業集中地域です。", source: "聖光学院中・2023" },
  { name: "日本の貿易・交通", question: "日本の航空貿易において、ICチップや医薬品などの軽くて高価なハイテク製品の輸出入額が日本一である千葉県の国際空港はどこですか。", choices: ["関西国際空港", "成田国際空港", "羽田空港", "中部国際空港"], answer: 1, explanation: "成田国際空港は、航空便を利用した貿易額において国内で圧倒的なトップです。", source: "早稲田中・2024" },
  { name: "世界の国々", question: "世界で最も面積が広く、アジアとヨーロッパにまたがっている国はどこですか。", choices: ["カナダ", "アメリカ合衆国", "中華人民共和国", "ロシア連邦"], answer: 3, explanation: "ロシアは世界最大の面積を持つ国で、日本の約45倍の広さがあります。", source: "慶應義塾普通部・2023" },
  { name: "国土と環境問題", question: "1960年代の高度経済成長期に多発した「四大公害病」のうち、富山県の神通川流域で発生し、カドミウムが原因となった公害病は何ですか。", choices: ["水俣病", "新潟水俣病", "四日市ぜんそく", "イタイイタイ病"], answer: 3, explanation: "イタイイタイ病は、鉱山から流出したカドミウムが骨を脆くし、激しい痛みを伴う公害病です。", source: "市川中・2024" },
  { name: "統計・グラフの読み取り", question: "日本の食料自給率（カロリーベース）は近年、およそ何％前後で推移していますか。", choices: ["約20%", "約38%", "約60%", "約80%"], answer: 1, explanation: "日本の食料自給率はカロリーベースで38%前後（令和期）と、主要先進国の中でも低い水準です。", source: "栄光学園中・2023" },
  { name: "地形図の読み取り", question: "国土地理院が発行する地形図において、二重の丸の中に「文」の文字が描かれた地図記号は何を表していますか。", choices: ["役所", "図書館", "小・中学校", "博物館"], answer: 2, explanation: "二重丸の中に「文」は小・中学校、高校などを表す学校の地図記号です。", source: "東大寺学園中・2024" },
];

const JUNIOR_HISTORY_UNITS = [
  { name: "旧石器・縄文・弥生時代", question: "青森県で発見された、縄文時代中期の大規模な集落跡で、巨大な栗の木の柱などが特徴の遺跡は何ですか。", choices: ["登呂遺跡", "吉野ヶ里遺跡", "三内丸山遺跡", "岩宿遺跡"], answer: 2, explanation: "三内丸山遺跡は、縄文時代の高度な定住生活や社会組織を示す貴重な大規模遺跡です。", source: "開成中・2023" },
  { name: "古墳・飛鳥時代", question: "603年に聖徳太子が制定した、家柄に関わらず能力や功績のある人物を役人に登用する制度を何と言いますか。", choices: ["十七条の憲法", "冠位十二階", "班田収授法", "大宝律令"], answer: 1, explanation: "冠位十二階は、冠の色で役人の位を表し、優秀な人材を抜擢するための能力主義的制度です。", source: "麻布中・2024" },
  { name: "奈良時代", question: "743年に出され、新しく開墾した土地を永久に私有することを認めたため、後の荘園開発のきっかけとなった法律は何ですか。", choices: ["三世一身の法", "墾田永年私財法", "地租改正法", "武家諸法度"], answer: 1, explanation: "墾田永年私財法により、土地の私有化が進み、公地公民制が崩れて荘園（私有地）が広がりました。", source: "桜蔭中・2024" },
  { name: "平安時代", question: "藤原氏が、娘を天皇のきさきにして、生まれた子供を次の天皇に立てることで政治の実権を握った政治体制を何と言いますか。", choices: ["院政", "摂関政治", "執権政治", "武家政治"], answer: 1, explanation: "藤原氏は摂政や関白の職を独占し、政治をコントロールする「摂関政治」を確立しました。", source: "灘中・2024" },
  { name: "鎌倉時代", question: "1232年に執権の北条泰時が制定した、武士社会の慣習や道徳をまとめた最初の武家法律は何ですか。", choices: ["御成敗式目（貞永式目）", "武家諸法度", "建武式目", "公事方御定書"], answer: 0, explanation: "御成敗式目は、公平な裁判の基準を示すために作られた、鎌倉幕府の基本法です。", source: "筑波大附属中・2023" },
  { name: "室町時代", question: "足利義満が明（中国）と始めた、正式な貿易船と海賊（倭寇）を区別するために割り札を用いた貿易を何と呼びますか。", choices: ["朱印船貿易", "勘合貿易（日明貿易）", "南蛮貿易", "日宋貿易"], answer: 1, explanation: "勘合（かんごう）と呼ばれる札を合わせることで、密貿易や海賊を防ぐ交易をおこないました。", source: "駒場東邦中・2024" },
  { name: "安土桃山時代", question: "豊臣秀吉が全国で行った、ものさしと枡を統一して田畑の面積や収穫量を石高（お米の量）で登録し、兵農分離を進めた検地を何と言いますか。", choices: ["太閤検地", "享保の検地", "地租改正", "検地帳作成"], answer: 0, explanation: "太閤検地により荘園制は完全に崩壊し、全国の土地支配が石高基準で統一されました。", source: "早稲田実業中・2023" },
  { name: "江戸時代（前期）", question: "三代将軍・徳川家光が定め、全国の大名が1年おきに江戸と自領を往復し、妻や子を人質として江戸に住まわせる制度は何ですか。", choices: ["参勤交代", "五人組の制", "武家諸法度", "慶安の御触書"], answer: 0, explanation: "参勤交代は大名に多大な財政負担をかけ、幕府に反抗する力を弱めさせる効果がありました。", source: "武蔵中・2024" },
  { name: "江戸時代（後期・幕末）", question: "1853年、アメリカのペリー率いる黒船（軍艦4隻）が来航し、開国を要求して停泊した神奈川県の港はどこですか。", choices: ["下田", "箱館", "浦賀", "横浜"], answer: 2, explanation: "ペリーは相模国の浦賀（現在の横須賀市）に来航し、江戸幕府に大きな衝撃を与えました。", source: "慶應義塾中等部・2023" },
  { name: "明治時代（初期・改革）", question: "明治政府が、土地の所有者に地券を交付し、地価の3％を現金で納税させた、財政を安定させるための大きな税制改革は何ですか。", choices: ["地価決定法", "地租改正", "徴兵令", "廃藩置県"], answer: 1, explanation: "地租改正により、天候に左右されずに安定した現金収入（税収）を政府が得られるようになりました。", source: "豊島岡女子中・2024" },
  { name: "明治時代（後期・外交）", question: "日清戦争後に結ばれた下関条約で、日本が清（中国）から割譲されたものの、ロシア・フランス・ドイツの干渉（三国干渉）により返還させられた半島はどこですか。", choices: ["朝鮮半島", "山東半島", "遼東（リアオトン）半島", "遼西半島"], answer: 2, explanation: "遼東半島は三国干渉によって清に返還させられ、これが後の日露戦争への対抗意識を生みました。", source: "海城中・2023" },
  { name: "大正時代", question: "第一次世界大戦の最中に発生したシベリア出兵を見越して、商人が買い占めたことで価格が急騰し、富山県の主婦たちの抗議から全国に広がった暴動は何ですか。", choices: ["足尾銅山暴動", "米騒動", "小作争議", "治安維持法暴動"], answer: 1, explanation: "1918年の米騒動により、寺内正毅内閣が退陣し、原敬による本格的な政党内閣が誕生しました。", source: "フェリス女学院中・2024" },
  { name: "昭和時代（戦前・世界恐慌）", question: "1932年、海軍の青年将校らが首相官邸を襲撃し、犬養毅首相を殺害したことで、大正以来の政党政治が幕を閉じるきっかけとなった事件は何ですか。", choices: ["二・二六事件", "五・一五事件", "三・一五事件", "満州事変"], answer: 1, explanation: "五・一五事件により、政党内閣の時代が終わり、軍部の発言力が急速に強まっていきました。", source: "渋谷教育学園渋谷中・2024" },
  { name: "昭和時代（戦中）", question: "1938年、日中戦争の長期化に伴い、議会の承認なしに物資や人員を戦争に動員できるように定めた法律は何ですか。", choices: ["治安維持法", "国家総動員法", "軍機保護法", "防空法"], answer: 1, explanation: "国家総動員法により、国民生活や経済のすべてが戦争優先に再編成されました。", source: "開成中・2022" },
  { name: "昭和時代（戦後・復興）", question: "第二次世界大戦後、GHQの指導により行われた、地主の土地を政府が強制的に買い上げ、小作農に安く売り渡して自作農を増やした改革は何ですか。", choices: ["財閥解体", "農地改革", "労働組合運動", "地方自治法改革"], answer: 1, explanation: "農地改革により、日本の農村の寄生地主制が解体され、民主化が進みました。", source: "筑波大附属駒場中・2023" },
  { name: "昭和時代（高度経済成長期）", question: "日本の高度経済成長期の象徴として、東京オリンピックが開催された1964年に開業した、世界初の高速鉄道は何ですか。", choices: ["山陽新幹線", "東海道新幹線", "東北新幹線", "リニアモーターカー"], answer: 1, explanation: "東海道新幹線（東京〜新大阪）は1964年に開通し、経済活動を劇的に高速化させました。", source: "桜蔭中・2022" },
  { name: "平成・令和時代", question: "2011年3月11日に発生し、巨大津波や原子力発電所事故を引き起こした、日本観測史上最大の地震災害は何ですか。", choices: ["阪神・淡路大震災", "東日本大震災", "熊本地震", "新潟県中越地震"], answer: 1, explanation: "東日本大震災は東北地方を中心に甚大な被害を出し、日本のエネルギー政策にも大きな影響を与えました。", source: "麻布中・2022" },
  { name: "外交史のまとめ", question: "1956年に署名され、日本とソ連との戦争状態が終了し、日本の国際連合加盟が実現する契機となった共同宣言は何ですか。", choices: ["日中共同声明", "日ソ共同宣言", "日韓基本条約", "サンフランシスコ平和条約"], answer: 1, explanation: "日ソ共同宣言により国交が回復し、ソ連の賛成を得て日本の国連加盟が承認されました。", source: "灘中・2022" },
  { name: "産業・文化史のまとめ", question: "江戸時代中期の元禄期、上方（京都・大阪）を中心に栄え、松尾芭蕉の俳諧や近松門左衛門の浄瑠璃、井原西鶴の浮世草子などが活躍した文化を何と言いますか。", choices: ["天平文化", "化政文化", "元禄文化", "桃山文化"], answer: 2, explanation: "元禄文化は、町人の成長を背景にした、活気ある庶民・町人の上方文化です（化政文化は江戸中心の後期文化）。", source: "女子学院中・2024" },
  { name: "歴史総合", question: "聖徳太子、織田信長、源頼朝、板垣退助の4人を、活躍した時代の古い順に正しく並べたものはどれですか。", choices: ["聖徳太子 → 源頼朝 → 織田信長 → 板垣退助", "聖徳太子 → 織田信長 → 源頼朝 → 板垣退助", "源頼朝 → 聖徳太子 → 織田信長 → 板垣退助", "聖徳太子 → 源頼朝 → 板垣退助 → 織田信長"], answer: 0, explanation: "聖徳太子（飛鳥時代）→ 源頼朝（鎌倉時代）→ 織田信長（安土桃山時代）→ 板垣退助（明治時代）の順です。", source: "聖光学院中・2024" },
];

const JUNIOR_CIVICS_UNITS = [
  { name: "日本国憲法と基本的人権", question: "日本国憲法が掲げる「三大原則」に含まれない、関係のない概念はどれですか。", choices: ["国民主権", "基本的人権の尊重", "法の支配", "平和主義"], answer: 2, explanation: "憲法の三大原則は「国民主権」「基本的人権の尊重」「平和主義」です。「法の支配」は英米法の重要概念です。", source: "雙葉中・2023" },
  { name: "国会（立法権）", question: "日本の国会において、衆議院と参議院で議決が異なった際、両院の意見を調整するために開かれる会合は何ですか。", choices: ["本会議", "内閣閣議", "両院協議会", "常任委員会"], answer: 2, explanation: "両院協議会は各院10名ずつの委員で構成され、法律案や予算の議決不一致を調整します。", source: "女子学院中・2024" },
  { name: "内閣（行政権）", question: "内閣総理大臣を首班とし、各省の国務大臣によって構成される、内閣の意思決定を行う最高会議を何と呼びますか。", choices: ["閣議", "国家安全保障会議", "総合経済閣僚会議", "事務次官等会議"], answer: 0, explanation: "閣議は内閣の意思決定機関で、原則として全員一致の合意で決定されます。", source: "渋谷教育学園幕張中・2023" },
  { name: "裁判所（司法権）", question: "日本において、慎重に裁判を行い、人権を保障するために、同じ事件について3回まで裁判を受けることができる仕組みを何と言いますか。", choices: ["違憲審査制", "三審制", "陪審制", "司法権独立"], answer: 1, explanation: "三審制は、裁判の誤りを防ぎ、公平な判決を期すために3回の審理を認める司法システムです。", source: "早稲田中・2023" },
  { name: "地方自治", question: "地方自治体が独自に制定することができる法律のようなルールで、国会ではなく地方議会の議決によって成立するものを何と言いますか。", choices: ["政令", "条例", "省令", "憲章"], answer: 1, explanation: "条例は地方自治法に基づき、地方公共団体がその権限内で議会の議決により制定する自主法です。", source: "麻布中・2024" },
  { name: "現代社会と人権・福祉", question: "すべての人が障壁（バリア）を取り除き、高齢者や障害者も快適に暮らせるようにする考え方や設計を何と言いますか。", choices: ["ノーマライゼーション", "バリアフリー", "ユニバーサルデザイン", "セーフティネット"], answer: 1, explanation: "バリアフリーは段差や制度、意識の障害を取り除く設計思想です（最初からすべての人に使いやすくするのがユニバーサルデザイン）。", source: "武蔵中・2023" },
  { name: "日本の経済と国民生活", question: "憲法第28条に定められている労働三権（労働基本権）に「含まれない」権利はどれですか。", choices: ["団結権", "団体交渉権", "団体行動権（争議権）", "職業選択の自由"], answer: 3, explanation: "労働三権は、団結権・団体交渉権・団体行動権（争議権）です。職業選択の自由は第22条（経済活動の自由）に規定されています。", source: "桜蔭中・2023" },
  { name: "国際連合と世界平和", question: "国際連合の主要機関の一つで、世界の平和と安全に主要な責任を持ち、5つの常任理事国と10の非常任理事国で構成されるのはどこですか。", choices: ["総会", "国際司法裁判所", "安全保障理事会", "事務局"], answer: 2, explanation: "安全保障理事会は、国連で唯一強制力のある決議を下せる重要機関で、常任理事国が拒否権を持ちます。", source: "開成中・2024" },
  { name: "地球環境と国際協力", question: "持続可能でより良い世界を目指すために、2015年の国連サミットで採択された、17のゴールからなる国際目標の略称は何ですか。", choices: ["UNICEF", "SDGs", "UNESCO", "COP21"], answer: 1, explanation: "SDGs（持続可能な開発目標）は、2030年までに地球上の誰一人取り残さないことを誓った目標です。", source: "慶應義塾中等部・2024" },
];

const SENIOR_GEOGRAPHY_UNITS = [
  { name: "世界の姿（緯度・経度・時差）", question: "イギリスのロンドンを通る、経度の基準となる経線（経度0度）の名前を何と言いますか。", choices: ["赤道", "日付変更線", "本初子午線", "北回帰線"], answer: 2, explanation: "本初子午線（ほんしょしごせん）は世界の標準時の基準（経度0度）となる線です。", source: "日比谷高・2023" },
  { name: "世界の気候・宗教", question: "世界の三大宗教のうち、パレスチナ地方に起こり、旧約・新約聖書を聖典とし、世界で最も信者数が多い宗教は何ですか。", choices: ["仏教", "キリスト教", "イスラム教", "ヒンドゥー教"], answer: 1, explanation: "キリスト教は、イエスを救世主とする、世界最大の信者数を誇る宗教です。", source: "浦和高・2024" },
  { name: "アジア・アフリカ・オセアニア", question: "東南アジア諸国連合（ASEAN）を構成する国の一つで、首都をマニラに置き、かつてスペインやアメリカの植民地であった島国はどこですか。", choices: ["フィリピン", "インドネシア", "マレーシア", "タイ"], answer: 0, explanation: "フィリピンはルソン島などを中心とする島国で、キリスト教徒が多数派を占める特徴があります。", source: "横浜翠嵐高・2023" },
  { name: "ヨーロッパ・北アメリカ・南アメリカ", question: "ヨーロッパ連合（EU）の加盟国において、共通通貨として導入されている通貨の単位は何ですか。", choices: ["ポンド", "ユーロ", "フラン", "マルク"], answer: 1, explanation: "ユーロ（Euro）は、EU加盟国の多く（ユーロ圏）で公式に導入されている単一通貨です。", source: "千葉高・2024" },
  { name: "日本の姿（領域・時差・地域区分）", question: "領海の基線から外側200海里（約370km）までの水域で、沿岸国が天然資源の開発や漁業に関する排他的な権利を持つ水域を何と言いますか。", choices: ["領海", "排他的経済水域（EEZ）", "接続水域", "公海"], answer: 1, explanation: "排他的経済水域（EEZ）内では、沿岸国が水産資源や鉱物資源の優先的な権利を持ちます。", source: "旭丘高・2023" },
  { name: "日本の地形・気候・自然災害", question: "川が山地から平地に流れる出口付近に、土砂が扇状に堆積してできた、水はけが良いため果樹園などに利用されやすい地形を何と言いますか。", choices: ["三角州", "扇状地", "台地", "河岸段丘"], answer: 1, explanation: "扇状地は水はけが良いため稲作にはあまり向かず、梨や桃などの果樹園、または集落に利用されます。", source: "岡崎高・2024" },
  { name: "九州・中国四国地方", question: "瀬戸内海沿岸地域で、雨が少なく温暖な気候を活かして、かつて塩田が広がり、現在は工業都市が連なっている地域を何と呼びますか。", choices: ["瀬戸内工業地域", "北九州工業地帯", "阪神工業地帯", "山陽ハイウェイ地区"], answer: 0, explanation: "瀬戸内工業地域は、温暖で波が穏やかな瀬戸内海の海上交通の利便性を活かした臨海工業地域です。", source: "修猷館高・2023" },
  { name: "近畿・中部地方", question: "長野県の諏訪盆地や山梨県の甲府盆地などで、大都市から離れた立地を活かして行われている、夏の涼しさを利用してレタスやキャベツなどを他より遅く出荷する農業を何と言いますか。", choices: ["促成栽培", "抑制栽培", "近郊農業", "適地適作"], answer: 1, explanation: "高原などの冷涼な気候を活かし、出荷時期を遅らせる栽培を抑制栽培（高冷地農業）と呼びます。", source: "北野高・2024" },
  { name: "関東・東北地方", question: "東北地方の太平洋側において、初夏から夏にかけて吹き、冷害や日照不足の原因となる、冷たく湿った北東の風を何と言いますか。", choices: ["からっ風", "フェーン現象", "やませ", "季節風"], answer: 2, explanation: "オホーツク海高気圧から吹き出す「やませ」が長引くと、コメの凶作（冷害）を招きます。", source: "仙台第一高・2023" },
  { name: "北海道地方と日本の地域的特色", question: "北海道の根釧台地などで発達している、広い土地と冷涼な気候を活かして、乳牛を多数飼育し、生乳や乳製品を生産する大規模な農業は何ですか。", choices: ["畑作", "酪農", "稲作", "混作農業"], answer: 1, explanation: "根釧（こんせん）台地は冷涼で稲作が難しいため、広大な草地を利用した酪農が最も盛んです。", source: "札幌南高・2024" },
  { name: "日本の資源・エネルギーと産業", question: "東日本大震災（2011年）以降、日本の発電電力量割合において最も大きな割合を占めている発電方式はどれですか。", choices: ["原子力発電", "水力発電", "火力発電", "再生可能エネルギー"], answer: 2, explanation: "原子力発電の停止に伴い、液化天然ガス（LNG）や石炭を用いた火力発電への依存度が8割近くに高まりました。", source: "天王寺高・2023" },
  { name: "日本の人口と交通・通信", question: "人口が急激に減少したため、医療、防災、交通などの生活維持が困難になりつつある山間部や島などの地域を何と言いますか。", choices: ["過密地域", "ニュータウン", "限界集落（過疎地域）", "シャッター街"], answer: 2, explanation: "若者の流出と少子高齢化によってコミュニティの維持が限界に達した過疎地域の集落を指します。", source: "小倉高・2024" },
  { name: "地形図と身近な地域の調査", question: "実際の距離で500m（50,000cm）の長さは、2万5千分の1の縮尺の地図上では何cmで表されますか。", choices: ["1cm", "2cm", "4cm", "5cm"], answer: 1, explanation: "50,000cm / 25,000 = 2cm となります。縮尺の計算問題は入試の頻出事項です。", source: "西高・2023" },
];

const SENIOR_HISTORY_UNITS = [
  { name: "古代文明の起こりと日本の始まり", question: "3世紀後半から大和地方（奈良県）を中心に、各地の豪族を従えて成立した、日本最初の統一政権を何と呼びますか。", choices: ["鎌倉幕府", "大和政権", "邪馬台国", "室町幕府"], answer: 1, explanation: "大和政権（ヤマト王権）は、巨大な前方後円墳などを築き全国の豪族と同盟・支配を結びました。", source: "慶應義塾高・2023" },
  { name: "貴族政治の展開と武士の台頭", question: "平安時代の末期、瀬戸内海の海賊を平定し、太政大臣となって武士として初めて政権を握り、日宋貿易を推進した人物は誰ですか。", choices: ["源頼朝", "平清盛", "足利尊氏", "北条時政"], answer: 1, explanation: "平清盛は、厳島神社を修復し、神戸（大輪田泊）を整備して宋（中国）との交易を盛んに行いました。", source: "早稲田実業高・2024" },
  { name: "幕府の成立と東アジアとの関わり", question: "1274年と1281年の2回にわたり、フビライ・ハン率いるモンゴル帝国（元）と高麗の軍勢が九州北部を襲撃した出来事は何ですか。", choices: ["文永の役・弘安の役（元寇）", "白村江の戦い", "刀伊の入寇", "応仁の乱"], answer: 0, explanation: "元寇（げんこう）により、鎌倉武士は恩賞が十分に得られず、幕府に対する不満が高まって衰退の原因となりました。", source: "筑波大附属高・2023" },
  { name: "戦国大名と天下統一", question: "1582年、天下統一の目前であった織田信長が、家臣の明智光秀に裏切られ自害した京都の寺院はどこですか。", choices: ["金閣寺", "本能寺", "清水寺", "延暦寺"], answer: 1, explanation: "本能寺の変により、信長は天下を統一することなく急逝し、豊臣秀吉が後を継ぐことになります。", source: "大阪教育大池田・2024" },
  { name: "江戸幕府の成立と鎖国体制", question: "1603年、征夷大将軍に任命されて江戸幕府を開き、およそ260年続く太平の世の基礎を築いた武将は誰ですか。", choices: ["豊臣秀吉", "織田信長", "徳川家康", "徳川家光"], answer: 2, explanation: "徳川家康は関ヶ原の戦いで勝利した後、江戸に幕府を開き全国支配を確立しました。", source: "渋谷教育学園幕張高・2023" },
  { name: "幕政の改革と学問・産業の発達", question: "江戸時代、杉田玄白や前野良沢らがオランダ語の解剖書『ターヘル・アナトミア』を和訳して出版した書物は何ですか。", choices: ["解体新書", "和漢三才図会", "農政全書", "蘭学事始"], answer: 0, explanation: "『解体新書』の翻訳により、日本で西洋医学や蘭学が本格的に発展するきっかけとなりました。", source: "慶應義塾志木高・2024" },
  { name: "近代国家の歩みと明治維新", question: "1889年2月11日に発布され、天皇を主権者とし、アジア初の近代憲法となった日本の憲法は何ですか。", choices: ["日本国憲法", "大日本帝国憲法", "五箇条の御誓文", "十七条の憲法"], answer: 1, explanation: "大日本帝国憲法（明治憲法）はドイツ（プロイセン）の憲法を手本に伊藤博文らによって起草されました。", source: "東大寺学園高・2023" },
  { name: "条約改正と日清・日露戦争", question: "1894年、日清戦争の直前にイギリスとの間で不平等条約の「領事裁判権（治外法権）の撤廃」を成し遂げた外務大臣は誰ですか。", choices: ["小村寿太郎", "陸奥宗光", "井上馨", "岩倉具視"], answer: 1, explanation: "陸奥宗光（むつむねみつ）は日清英通商航海条約を結び、不平等条約の半分（領事裁判権撤廃）を解決しました（税率の自主権回復は1911年小村寿太郎）。", source: "洛南高・2024" },
  { name: "大正デモクラシーと世界情勢", question: "大正時代に民主主義や民本主義を提唱し、護憲運動や普通選挙運動の理論的指導者となった学者は誰ですか。", choices: ["吉野作造", "美濃部達吉", "大隈重信", "尾崎行雄"], answer: 0, explanation: "吉野作造は「民本主義」を提唱し、主権の所在を問わずに、人民の利益を政治の目的とする考えを示し、大衆運動を後押ししました。", source: "日比谷高・2022" },
  { name: "恐慌から第二次世界大戦へ", question: "1931年、関東軍（柳条湖事件）をきっかけに始まり、日本の国際連盟脱退の原因となった満州の軍事占領事件は何ですか。", choices: ["日中戦争", "満州事変", "第一次世界大戦", "シベリア出兵"], answer: 1, explanation: "満州事変の後、日本は国際社会から孤立し、第二次世界大戦へと突き進むことになりました。", source: "戸山高・2023" },
  { name: "戦後復興と民主化", question: "1951年、日本が連合国48カ国との間に調印し、主権を回復して国際社会に復帰した条約は何ですか。", choices: ["サンフランシスコ平和条約", "日米安全保障条約", "日ソ共同宣言", "国連憲章"], answer: 0, explanation: "サンフランシスコ平和条約により、日本のGHQ占領期が終わり、独立国家としての主権を回復しました。", source: "西高・2022" },
  { name: "高度経済成長と国際社会での役割", question: "1972年、田中角栄首相が北京を訪問して周恩来総理と会談し、日本と中国の国交正常化を取り決めた共同宣言を何と言いますか。", choices: ["日中平和友好条約", "日中共同声明", "日中修好条規", "日ソ共同宣言"], answer: 1, explanation: "日中共同声明により国交が正常化され、のち1978年に日中平和友好条約が調印されました。", source: "横浜翠嵐高・2024" },
  { name: "現代社会の課題と歩み", question: "1980年代後半に、地価や株価が急激に上昇して実体経済からかけ離れた好景気となり、1990年代初頭に崩壊して長期不況を招いた経済現象は何ですか。", choices: ["オイルショック", "バブル経済", "デフレーション", "リーマンショック"], answer: 1, explanation: "バブル経済の崩壊は、日本経済に「失われた30年」と呼ばれる深刻な平成の長期停滞をもたらしました。", source: "浦和高・2023" },
  { name: "年代の覚え方・歴史のまとめ", question: "1192年（鎌倉幕府）、1603年（江戸幕府）、1336年（室町幕府）を古い順番に正しく並べ替えたものはどれですか。", choices: ["鎌倉幕府 → 室町幕府 → 江戸幕府", "鎌倉幕府 → 江戸幕府 → 室町幕府", "室町幕府 → 鎌倉幕府 → 江戸幕府", "室町幕府 → 江戸幕府 → 鎌倉幕府"], answer: 0, explanation: "源頼朝が征夷大将軍になった1192年（鎌倉）→ 足利尊氏らが台頭した1336年（室町）→ 徳川家康の1603年（江戸）の順です。", source: "早稲田学院・2024" },
];

const SENIOR_CIVICS_UNITS = [
  { name: "現代社会の特色と私たち", question: "現代社会における、インターネットやスマートフォンの普及による情報の大量化・高速化を指す言葉はどれですか。", choices: ["グローバル化", "少子高齢化", "情報化", "多文化共生"], answer: 2, explanation: "情報化社会（高度情報通信社会）は生活を劇的に便利にした反面、フェイクニュースや個人情報漏洩などの問題も抱えています。", source: "日比谷高・2023" },
  { name: "民主政治と日本国憲法の基本原則", question: "日本国憲法第12条や13条などで保障され、民主主義において全ての個人が不可侵で尊厳を持つとする基本概念を何と言いますか。", choices: ["個人の尊重", "法の下の平等", "基本的人権", "信教の自由"], answer: 0, explanation: "個人の尊重（13条）は人権保障の根底にある最も重要な概念で、すべての基本的人権の源泉です。", source: "慶應義塾湘南藤沢高・2023" },
  { name: "人権の保障と新しい人権", question: "科学技術や社会の発展に伴い主張されるようになった、著作物や発明品などの創作的なアイデアを法律で守る権利を何と言いますか。", choices: ["肖像権", "環境権", "知的財産権（財産権）", "自己決定権"], answer: 2, explanation: "特許や著作権、意匠権などを含む知的財産権は、創作意欲を促し産業を保護するための新しい人権・権利です。", source: "筑波大附属高・2024" },
  { name: "国会・内閣・裁判所と三権分立", question: "内閣が衆議院で不信任決議を可決された際、内閣がとるべき憲法上の2つの選択肢のうち、10日以内に行うべき手続きは何ですか。", choices: ["衆議院を解散する（または内閣総辞職）", "参議院を解散する", "全員で最高裁に提訴する", "特別国会を直ちに閉会する"], answer: 0, explanation: "内閣不信任決議が通ると、内閣は10日以内に衆議院を解散するか、総辞職をしなければなりません（憲法第69条）。", source: "灘高・2023" },
  { name: "地方自治と住民の意思", question: "特定の地方自治体だけに適用される「特別法」を国会が制定する際、憲法第95条に基づき、成立のために必須とされる住民による投票手続きを何と言いますか。", choices: ["住民投票", "国民投票", "イニシアティブ", "レファレンダム"], answer: 0, explanation: "地方自治特別法は、その地方自治体の「住民投票において過半数の同意」がなければ制定できません。", source: "早稲田本庄高・2024" },
  { name: "市場経済と消費者の権利", question: "商品購入から一定期間内であれば、消費者が契約を一方的に無条件で解除（解約）できるクーリング・オフ制度。一般的な訪問販売での解約期間は何日間ですか。", choices: ["5日間", "8日間", "14日間", "20日間"], answer: 1, explanation: "特定商取引法に基づき、一般的な訪問販売や電話勧誘販売でのクーリング・オフ期間は「8日間」と定められています。", source: "開成高・2023" },
  { name: "政府の役割と財政・金融", question: "物価の安定と経済の健全な発展を目的として、政府から独立して「通貨の発行」や「金融政策」を決定・実施する、日本で唯一の中央銀行はどこですか。", choices: ["日本銀行", "日本政策投資銀行", "財務省金融局", "全国銀行協会"], answer: 0, explanation: "日本銀行（日銀）は「発券銀行」「銀行の銀行」「政府の銀行」という3つの役割を持ち、金融政策を担います。", source: "渋谷教育学園幕張高・2024" },
  { name: "国際社会の仕組みと平和への課題", question: "1945年に調印され、二度と惨惨な世界大戦を繰り返さない決意を掲げ、国際連合（UN）の設立根拠となった基本文書は何ですか。", choices: ["国際連盟盟約", "ヴェルサイユ条約", "国際連合憲章", "平和条約"], answer: 2, explanation: "国際連合憲章は、国際平和の維持や友好関係の発展などを目的とする、国際連合の最高法規です。", source: "日比谷高・2024" },
  { name: "現代の課題（環境・福祉・労働）", question: "労働者の生存を守るために制定された「労働三法」に含まれない、関係のない法律はどれですか。", choices: ["労働基準法", "労働組合法", "労働関係調整法", "男女雇用機会均等法"], answer: 3, explanation: "労働三法は、労働基準法、労働組合法、労働関係調整法です。男女雇用機会均等法は労働者の権利平等のために後からできた重要な法律ですが労働三法には含みません。", source: "慶應義塾女子高・2024" },
];

// Ensure required data structure exists
function initDataDirectoriesAndFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Create news.json with initial contents if not exists
  const newsPath = path.join(DATA_DIR, "news.json");
  if (!fs.existsSync(newsPath)) {
    const initialNews = {
      junior: [
        {
          id: 1,
          title: "新紙幣の流通が開始 肖像画に渋沢栄一など",
          summary: "2024年7月、新しい紙幣が発行され、一万円札の肖像は近代日本経済の父と呼ばれる渋沢栄一になりました。",
          date: "2024-07-03",
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/html/20240703/k10014500121000.html"
        },
        {
          id: 2,
          title: "政治資金規正法の改正案が可決・成立",
          summary: "2024年6月に改正された政治資金規正法により、議員への監督責任や透明性向上が図られることになりました。",
          date: "2024-06-19",
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/html/20240619/k10014485501000.html"
        }
      ],
      senior: [
        {
          id: 1,
          title: "改正政治資金規正法が通常国会で成立",
          summary: "2024年の通常国会で成立した改正政治資金規正法により、会計責任者だけでなく政治家個人の責任を強化する「連座制」に近い仕組みが盛り込まれました。",
          date: "2024-06-19",
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/html/20240619/k10014485501000.html"
        },
        {
          id: 2,
          title: "新紙幣の流通開始 最先端のホログラム技術",
          summary: "2024年7月、新しい紙幣（千円・五千円・一万円）の流通が20年ぶりに開始され、偽造防止の最先端ホログラム技術が採用されました。",
          date: "2024-07-03",
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/html/20240703/k10014500121000.html"
        }
      ]
    };
    fs.writeFileSync(newsPath, JSON.stringify(initialNews, null, 2), "utf8");
  }

  // Generate 81 units questions TS files helper
  const generateCategoryUnits = (schoolType: string, category: string, unitsList: any[]) => {
    const catDir = path.join(DATA_DIR, schoolType, category);
    if (!fs.existsSync(catDir)) {
      fs.mkdirSync(catDir, { recursive: true });
    }

    unitsList.forEach((unit, idx) => {
      const unitNum = String(idx + 1).padStart(2, "0");
      const tsFile = path.join(catDir, `unit${unitNum}.ts`);
      const jsonFile = path.join(catDir, `unit${unitNum}.json`);
      const incorrectChoices = unit.choices.filter((_: any, choiceIdx: number) => choiceIdx !== unit.answer);

      if (!fs.existsSync(tsFile)) {
        const tsContent = `import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: ${JSON.stringify(unit.name)},
  questions: [
    {
      id: 1,
      問題: ${JSON.stringify(unit.question)},
      正解: ${JSON.stringify(unit.choices[unit.answer])},
      不正解: ${JSON.stringify(incorrectChoices, null, 8)},
      explanation: ${JSON.stringify(unit.explanation)},
      source: ${JSON.stringify(unit.source)}
    }
  ]
};

export default unitData;
`;
        fs.writeFileSync(tsFile, tsContent, "utf8");
      }

      if (!fs.existsSync(jsonFile)) {
        const fileContent = {
          unitName: unit.name,
          questions: [
            {
              id: 1,
              問題: unit.question,
              正解: unit.choices[unit.answer],
              不正解: incorrectChoices,
              explanation: unit.explanation,
              source: unit.source
            }
          ]
        };
        fs.writeFileSync(jsonFile, JSON.stringify(fileContent, null, 2), "utf8");
      }
    });
  };

  // Generate Junior
  generateCategoryUnits("junior", "geography", JUNIOR_GEOGRAPHY_UNITS);
  generateCategoryUnits("junior", "history", JUNIOR_HISTORY_UNITS);
  generateCategoryUnits("junior", "civics", JUNIOR_CIVICS_UNITS);

  // Generate Senior
  generateCategoryUnits("senior", "geography", SENIOR_GEOGRAPHY_UNITS);
  generateCategoryUnits("senior", "history", SENIOR_HISTORY_UNITS);
  generateCategoryUnits("senior", "civics", SENIOR_CIVICS_UNITS);
}

// Perform initial directory and file generation
initDataDirectoriesAndFiles();

// Helper to parse TS unit file safely
function parseTsUnitFile(filePath: string) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const match = content.match(/export const unitData(?::\s*\w+)?\s*=\s*([\s\S]+?);(?:\s*export default|\s*$)/);
    if (match) {
      const parsed = new Function(`return ${match[1]}`)();
      return parsed;
    }
  } catch (e) {
    console.error("Error parsing TS file:", e);
  }
  return null;
}

// --- Express APIs ---

// 1. Get News
app.get("/api/news", (req, res) => {
  try {
    const newsPath = path.join(DATA_DIR, "news.json");
    if (fs.existsSync(newsPath)) {
      const newsContent = fs.readFileSync(newsPath, "utf8");
      return res.json(JSON.parse(newsContent));
    }
    return res.status(404).json({ error: "News data not found" });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// 2. Fetch specific unit questions
app.get("/api/questions/:type/:subject/:unit", (req, res) => {
  const { type, subject, unit } = req.params;
  // Guard values
  if (!["junior", "senior"].includes(type) || !["geography", "history", "civics"].includes(subject)) {
    return res.status(400).json({ error: "Invalid parameters" });
  }

  try {
    const tsFilePath = path.join(DATA_DIR, type, subject, `${unit}.ts`);
    const jsonFilePath = path.join(DATA_DIR, type, subject, `${unit}.json`);

    if (fs.existsSync(tsFilePath)) {
      const data = parseTsUnitFile(tsFilePath);
      if (data) return res.json(data);
    }

    if (fs.existsSync(jsonFilePath)) {
      const fileContent = fs.readFileSync(jsonFilePath, "utf8");
      return res.json(JSON.parse(fileContent));
    }

    return res.json({
      unitName: `単元${unit}`,
      questions: []
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// 3. Update news using Gemini API (Authenticated)
app.post("/api/news/update", async (req, res) => {
  const { password } = req.body;
  if (password !== "admin2024") {
    return res.status(401).json({ error: "Unauthorized. Incorrect password." });
  }

  try {
    const ai = getGeminiClient();
    const prompt = `あなたは中学受験・高校受験の社会科時事問題集を毎年編集している編集者です。

【最重要指示】
あなたは必ず最新のWeb検索（Google Search）を実行してください。
学習データや過去の知識だけで回答してはいけません。
必ず現在公開されているニュースを取得してください。

最初にNHK NEWS WEBを検索し、現在公開されている最新記事一覧を確認してください。

【情報取得ルール】

・必ずWeb検索を利用すること
・必ずNHK NEWS WEBの記事を最優先すること
・検索結果では掲載日または更新日を必ず確認すること
・検索日時点で公開されている最新の記事のみ対象とすること
・古い記事や過去の話題を使用してはいけない
・検索結果に新しい記事が見つからない、またはインデックスされていない場合は、その時点で最新と判断できる信頼できる主要ニュースサイト（共同通信、読売新聞、朝日新聞、毎日新聞、産経新聞、時事通信、日本経済新聞など）の情報を追加で検索して補完してください。

【最新性に関するルール】
・必ず現在時点で公開されている最新ニュースを優先してください。
・同じテーマで複数の記事がある場合は、掲載日または更新日が最も新しい記事を採用してください。
・古い記事や過去に既に話題となった記事ではなく、最新の情報に更新された記事を優先してください。
・受験での重要度が同程度であれば、必ず掲載日または更新日が新しい記事を優先してください。
・最新ニュースの中に受験向きの記事が十分にある場合は、古い記事を選択しないでください。
・dateには必ず記事の掲載日または更新日（YYYY-MM-DD）を設定してください。

【ニュース選定基準】
・時事ニュースとして受験での重要度が高いと判断できるものを、以下の優先順位で採用してください。

【最優先】
1. 国際情勢・外交（サミット、条約締結、二国間関係、主要国の政権交代、国際機関の動きなど）
2. 日本の政治（内閣発足、総選挙、国政選挙、重要法案の可決・成立など）
3. 経済（為替レートの極端な変動、物価高とインフレ、中央銀行 of 金利政策変更、主要経済指標の歴史的推移など）
4. 社会課題（少子高齢化、労働環境改革、ジェンダー平等、人口移動、過疎化など）
5. 環境問題・エネルギー政策（気候変動対策、再生可能エネルギー普及、COP合意内容など）
6. 科学技術・宇宙開発（新技術の社会実装、宇宙探査機・人工衛星の打ち上げ、ノーベル賞受賞など）
7. 文化的出来事（世界遺産新規登録、歴史的文化財の発見・保存決定など）
8. 防災・安全（大規模災害への対策、避難計画の見直しなど）
9. その他、中学校・高校の社会科教科書に直接関連付けられる広範な社会的出来事

【次点】
10. 教育制度改革、医療・福祉制度の見直し
11. 地方創生、特産物・地場産業の新たな取り組み
12. 農業・水産業の近代化、日本の貿易構造の変化

【除外（採用禁止）】
・以下の項目は受験における有用性が極めて低いため、絶対に選定しないでください。
- 芸能・ゴシップ・エンタメニュース（スキャンダル、テレビ番組の話題、結婚・離婚など）
- 一般のスポーツニュース（個別の試合結果、大会のスコアなど。ただし、オリンピックの開催地決定やスポーツ制度改革など社会的影響が大きいものは例外とする）
- 一般の事件・事故（個別の犯罪、交通事故、火災など。ただし、法改正や社会制度に影響を与えた大事件・大規模公害等は除く）
- 個別企業の決算、新製品発表、企業間取引
- 短期的なSNS上の流行・バズワード
- 単なる天気予報、日常的な季節の話題
- 抽象的なオピニオン記事、コラム

【内部評価プロセス】
ニュースを選定する際、出力する前に以下の観点から厳格に内部評価を行ってください（評価結果そのものは出力に含めないでください）。
1. 最新性：現在公開されている最新情報に合致しているか。
2. 教科書関連性：中学校または高校の社会科（地理・歴史・公民）の教科書に記述されている知識（例えば、国際協力、内閣の仕組み、世界の気候区分、産業構造など）と、そのニュースがどのように結びついているかを明確に意識できるか。
3. 出題可能性：入試の「時事問題」として作問者が問題を作りやすい具体的なキーワード（人物名、制度名、条約名、統計上の数字など）を含んでいるか。
4. 社会的影響度：そのニュースが日本国内または国際社会に与える影響の大きさが十分か。
5. 持続性：数か月〜1年後に試験が実施される時点でも、そのニュースの重要性が色褪せていないか。
6. 背景知識への誘導：そのニュースを入り口として、歴史的背景（例：過去の条約や戦争、法改正前の状況）を問う問題が作成できるか。
これらの観点を内部で総合評価し、最も評価の高いものを選定してください。

【ターゲット・構成ルール】
選択されたニュースについて、以下の2つのターゲット向けに要約とメタ情報を作成してください。

1. 【中学受験向け】
・2件選択してください。
・文章は、小学校高学年（11〜12歳）が独力で無理なく理解できる表現（ルビのない漢字はある程度限定する、または分かりやすい語彙を使用する）にしてください。
・出題されやすい「地理」「公民（憲法・国会など）」「環境・国際」「防災」などのジャンルに特に重点を置いてください。

2. 【高校受験向け】
・2件選択してください。
・文章は、中学生が理解できる標準的な表現（一般的なニュース記事と同等の語彙力）にしてください。
・「公民（政治・経済）」「国際情勢」「科学技術・環境」「現代の社会課題」など、より幅広い視野と論理的思考が求められるテーマから選択してください。
・ニュースの「背景」や「社会に与える影響」が一歩踏み込んで理解できる内容にしてください。

【要約の長さルール】
・中学受験向け・高校受験向けともに、それぞれの要約（summary）は、一文が長くなりすぎないように配慮し、40〜80文字程度に要約してください。

以上の指示をすべて厳格に満たすJSONを出力してください。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            junior: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  date: { type: Type.STRING },
                  source: { type: Type.STRING },
                  url: { type: Type.STRING }
                },
                required: ["title", "summary", "date", "source", "url"]
              }
            },
            senior: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  date: { type: Type.STRING },
                  source: { type: Type.STRING },
                  url: { type: Type.STRING }
                },
                required: ["title", "summary", "date", "source", "url"]
              }
            }
          },
          required: ["junior", "senior"]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini API");
    }

    // Clean response text to ensure it is valid JSON
    let cleanedText = responseText.trim();
    if (cleanedText.startsWith("```")) {
      cleanedText = cleanedText.replace(/^```json\s*/, "").replace(/```$/, "").trim();
    }

    const newsData = JSON.parse(cleanedText);

    // Map the returned items to append sequential IDs
    const processedJunior = (newsData.junior || []).map((item: any, idx: number) => ({
      id: idx + 1,
      title: item.title,
      summary: item.summary,
      date: item.date,
      source: item.source,
      url: item.url
    }));

    const processedSenior = (newsData.senior || []).map((item: any, idx: number) => ({
      id: idx + 1,
      title: item.title,
      summary: item.summary,
      date: item.date,
      source: item.source,
      url: item.url
    }));

    const finalNewsData = {
      junior: processedJunior,
      senior: processedSenior
    };

    // Save to file system
    const newsPath = path.join(DATA_DIR, "news.json");
    fs.writeFileSync(newsPath, JSON.stringify(finalNewsData, null, 2), "utf8");

    return res.json({ success: true, data: finalNewsData });
  } catch (error: any) {
    console.error("Gemini news generation failed:", error);
    return res.status(500).json({ error: "時事ニュースの生成に失敗しました: " + error.message });
  }
});

// 4. Save/Update specific unit questions (Authenticated)
app.post("/api/questions/:type/:subject/:unit", (req, res) => {
  const { type, subject, unit } = req.params;
  const { password, questions, unitName } = req.body;

  if (password !== "admin2024") {
    return res.status(401).json({ error: "Unauthorized. Incorrect password." });
  }
  if (!["junior", "senior"].includes(type) || !["geography", "history", "civics"].includes(subject)) {
    return res.status(400).json({ error: "Invalid parameters" });
  }

  try {
    const filePath = path.join(DATA_DIR, type, subject, `${unit}.json`);
    const fileContent = {
      unitName: unitName || `単元${unit}`,
      questions: questions || []
    };
    // Ensure parent directories exist
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(fileContent, null, 2), "utf8");
    return res.json({ success: true, data: fileContent });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Vite middleware integrated
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
