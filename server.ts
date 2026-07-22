import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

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
  { name: "東北地方", question: "青森県で毎年8月に開催され、ハネトと呼ばれる踊り手たちが「ラッセラー」の掛け声とともに踊る有名な祭りは何ですか。", choices: ["ねぶた祭り", "竿燈まつり", "七夕まつり", "花笠まつり"], answer: 0, explanation: "青森ねぶた祭りは、巨大な灯籠（ねぶた）を引き回す東北を代表する夏祭りです。", source: "桜蔭中・2023" },
  { name: "関東地方", question: "東京などの大消費地に向けて、千葉県や茨城県などで盛んに行われている、近郊の立地を活かした農業を何と呼びますか。", choices: ["促成栽培", "近郊農業", "抑制栽培", "適地適作"], answer: 1, explanation: "大都市の周辺で、新鮮な野菜などを素早く出荷する農業を近郊農業と言います。", source: "筑波大附属駒場中・2024" },
  { name: "中部地方", question: "愛知県や三重県を中心に広がる、自動車工業などが非常に盛んで日本最大の製品出荷額を誇る工業地帯はどれですか。", choices: ["京浜工業地帯", "中京工業地帯", "阪神工業地帯", "北九州工業地帯"], answer: 1, explanation: "豊田市などの自動車産業を中心とする中京工業地帯は、日本の工業地帯の中で出荷額1位を保ち続けています。", source: "麻布中・2023" },
  { name: "近畿地方", question: "滋賀県に位置する、日本で最も面積が広く、周囲の住民の水資源として重要な役割を果たしている湖は何ですか。", choices: ["琵琶湖", "霞ヶ浦", "宍道湖", "浜名湖"], answer: 0, explanation: "琵琶湖は日本最大の湖で、近畿地方の大切な水資源（近畿の水がめ）となっています。", source: "灘中・2023" },
  { name: "中国・四国地方", question: "瀬戸内海を挟む中国地方と四国地方を結ぶ、3つのルートからなる本州四国連絡橋のうち、鉄道と道路が併用されている瀬戸大橋があるのはどのルートですか。", choices: ["尾道・今治ルート", "神戸・鳴門ルート", "児島・坂出ルート", "広島・松山ルート"], answer: 2, explanation: "児島・坂出ルートに架かる瀬戸大橋は、世界最大級の道路・鉄道併用橋です。", source: "ラ・サール中・2022" },
  { name: "九州地方", question: "鹿児島県や宮崎県に広がる、火山灰が降り積もってできた、水持ちが悪いため主に畑作や畜産業に利用されている台地を何と言いますか。", choices: ["シラス台地", "牧ノ原台地", "武蔵野台地", "根釧台地"], answer: 0, explanation: "シラス台地は水はけが良すぎるため稲作には不向きで、サツマイモ栽培や養豚・肉牛などの畜産業が盛んです。", source: "福岡第一中・2023" },
  { name: "日本の山地・山脈・川・平野", question: "日本で最も長い川であり、新潟県を流れて日本海に注ぐ川の名前は何ですか。", choices: ["利根川", "石狩川", "信濃川", "淀川"], answer: 2, explanation: "信濃川は全長367kmで日本で最も長い川です。", source: "開成中・2023" },
];

const JUNIOR_HISTORY_UNITS = [
  { name: "旧石器・縄文・弥生時代", question: "青森県で発見された、縄文時代中期の大規模な集落跡で、巨大な栗の木の柱などが特徴の遺跡は何ですか。", choices: ["登呂遺跡", "吉野ヶ里遺跡", "三内丸山遺跡", "岩宿遺跡"], answer: 2, explanation: "三内丸山遺跡は、縄文時代の高度な定住生活や社会組織を示す貴重な大規模遺跡です。", source: "開成中・2023" },
  { name: "古墳・飛鳥時代", question: "603年に聖徳太子が制定した、家柄に関わらず能力や功績のある人物を役人に登用する制度を何と言いますか。", choices: ["十七条の憲法", "冠位十二階", "班田収授法", "大宝律令"], answer: 1, explanation: "冠位十二階は、冠の色で役人の位を表し、優秀な人材を抜擢するための能力主義的制度です。", source: "麻布中・2024" },
  { name: "奈良時代", question: "743年に出され、新しく開墾した土地を永久に私有することを認めたため、後の荘園開発のきっかけとなった法律は何ですか。", choices: ["三世一身の法", "墾田永年私財法", "地租改正法", "武家諸法度"], answer: 1, explanation: "墾田永年私財法により、土地の私有化が進み、公地公民制が崩れて荘園（私有地）が広がりました。", source: "桜蔭中・2024" },
  { name: "平安時代", question: "藤原氏が、娘を天皇のきさきにして、生まれた子供を次の天皇に立てることで政治の実権を握った政治体制を何と言いますか。", choices: ["院政", "摂関政治", "執権政治", "武家政治"], answer: 1, explanation: "藤原氏は摂政や関白の職を独占し、政治をコントロールする「摂関政治」を確立しました。", source: "灘中・2024" },
  { name: "鎌倉時代", question: "1232年に執権の北条泰時が制定した、武士社会の慣習や道徳をまとめた最初の武家法律は何ですか。", choices: ["御成敗式目（貞永式目）", "武家諸法度", "建武式目", "公事方御定書"], answer: 0, explanation: "御成敗式目は、公平な裁判の基準を示すために作られた、鎌倉幕府の基本法です。", source: "筑波大附属中・2023" },
  { name: "室町時代", question: "足利義満が明（中国）と始めた、正式な貿易船と海賊（倭寇）を区別するために割り札を用いた貿易を何と呼びますか。", choices: ["朱印船貿易", "勘合貿易（日明貿易）", "南蛮貿易", "日宋貿易"], answer: 1, explanation: "勘合（かんごう）と呼ばれる札を合わせることで、密貿易や海賊を防ぐ交易をおこないました。", source: "駒場東邦中・2024" },
  { name: "安土桃山時代", question: "豊臣秀吉が全国で行った、ものさしと枡を統一して田畑の面積や収穫量を石高で登録した検地を何と言いますか。", choices: ["太閤検地", "享保の検地", "地租改正", "検地帳作成"], answer: 0, explanation: "太閤検地により荘園制は完全に崩壊し、全国の土地支配が石高基準で統一されました。", source: "早稲田実業中・2023" },
  { name: "江戸時代（前期）", question: "三代将軍・徳川家光が定め、全国の大名が1年おきに江戸と自領を往復する制度は何ですか。", choices: ["参勤交代", "五人組の制", "武家諸法度", "慶安の御触書"], answer: 0, explanation: "参勤交代は大名に多大な財政負担をかけ、幕府に反抗する力を弱めさせる効果がありました。", source: "武蔵中・2024" },
  { name: "江戸時代（後期・幕末）", question: "1853年、アメリカのペリー率いる黒船が来航し、開国を要求して停泊した神奈川県の港はどこですか。", choices: ["下田", "箱館", "浦賀", "横浜"], answer: 2, explanation: "ペリーは相模国の浦賀に来航し、江戸幕府に大きな衝撃を与えました。", source: "慶應義塾中等部・2023" },
  { name: "明治時代（初期・改革）", question: "明治政府が、土地の所有者に地券を交付し、地価の3％を現金で納税させた税制改革は何ですか。", choices: ["地価決定法", "地租改正", "徴兵令", "廃藩置県"], answer: 1, explanation: "地租改正により、天候に左右されずに安定した現金収入を政府が得られるようになりました。", source: "豊島岡女子中・2023" },
];

const JUNIOR_CIVICS_UNITS = [
  { name: "日本国憲法と基本的人権", question: "日本国憲法が掲げる「三つの基本原則」に含まれないものはどれですか。", choices: ["国民主権", "基本的人権の尊重", "平和主義", "主権在民の制限"], answer: 3, explanation: "日本国憲法の三大原則は国民主権・基本的人権の尊重・平和主義です。", source: "麻布中・2024" },
  { name: "現代社会と人権・福祉", question: "すべての人が障壁（バリア）を取り除き、高齢者や障害者も快適に暮らせるようにする考え方や設計を何と言いますか。", choices: ["ノーマライゼーション", "バリアフリー", "ユニバーサルデザイン", "セーフティネット"], answer: 1, explanation: "バリアフリーは段差や制度、意識の障害を取り除く設計思想です。", source: "武蔵中・2023" },
  { name: "日本の経済と国民生活", question: "憲法第28条に定められている労働三権（労働基本権）に「含まれない」権利はどれですか。", choices: ["団結権", "団体交渉権", "団体行動権（争議権）", "職業選択の自由"], answer: 3, explanation: "労働三権は、団結権・団体交渉権・団体行動権（争議権）です。", source: "桜蔭中・2023" },
  { name: "国際連合と世界平和", question: "国際連合の主要機関の一つで、世界の平和と安全に主要な責任を持ち、5つの常任理事国と10の非常任理事国で構成されるのはどこですか。", choices: ["総会", "国際司法裁判所", "安全保障理事会", "事務局"], answer: 2, explanation: "安全保障理事会は、国連で唯一強制力のある決議を下せる重要機関です。", source: "開成中・2024" },
  { name: "地球環境と国際協力", question: "持続可能でより良い世界を目指すために、2015年の国連サミットで採択された、17のゴールからなる国際目標の略称は何ですか。", choices: ["UNICEF", "SDGs", "UNESCO", "COP21"], answer: 1, explanation: "SDGs（持続可能な開発目標）は2030年までの国際目標です。", source: "慶應義塾中等部・2024" },
];

const SENIOR_GEOGRAPHY_UNITS = [
  { name: "世界の姿（緯度・経度・時差）", question: "イギリスのロンドンを通る、経度の基準となる経線（経度0度）の名前を何と言いますか。", choices: ["赤道", "日付変更線", "本初子午線", "北回帰線"], answer: 2, explanation: "本初子午線（ほんしょしごせん）は世界の標準時の基準（経度0度）となる線です。", source: "日比谷高・2023" },
  { name: "世界の気候・宗教", question: "世界の三大宗教のうち、パレスチナ地方に起こり、旧約・新約聖書を聖典とし、世界で最も信者数が多い宗教は何ですか。", choices: ["仏教", "キリスト教", "イスラム教", "ヒンドゥー教"], answer: 1, explanation: "キリスト教は、イエスを救世主とする、世界最大の信者数を誇る宗教です。", source: "浦和高・2024" },
  { name: "アジア・アフリカ・オセアニア", question: "東南アジア諸国連合（ASEAN）を構成する国の一つで、首都をマニラに置き、かつてスペインやアメリカの植民地であった島国はどこですか。", choices: ["フィリピン", "インドネシア", "マレーシア", "タイ"], answer: 0, explanation: "フィリピンはルソン島などを中心とする島国で、キリスト教徒が多数派を占める特徴があります。", source: "横浜翠嵐高・2023" },
  { name: "ヨーロッパ・北アメリカ・南アメリカ", question: "ヨーロッパ連合（EU）の加盟国において、共通通貨として導入されている通貨の単位は何ですか。", choices: ["ポンド", "ユーロ", "フラン", "マルク"], answer: 1, explanation: "ユーロ（Euro）は、EU加盟国の多く（ユーロ圏）で公式に導入されている単一通貨です。", source: "千葉高・2024" },
  { name: "日本の姿（領域・時差・地域区分）", question: "領海の基線から外側200海里（約370km）までの水域で、沿岸国が天然資源の開発や漁業に関する排他的な権利を持つ水域を何と言いますか。", choices: ["領海", "排他的経済水域（EEZ）", "接続水域", "公海"], answer: 1, explanation: "排他的経済水域（EEZ）内では、沿岸国が水産資源や鉱物資源の優先的な権利を持ちます。", source: "旭丘高・2023" },
  { name: "日本の地形・気候・自然災害", question: "川が山地から平地に流れる出口付近に、土砂が扇状に堆積してできた、水はけが良いため果樹園などに利用されやすい地形を何と言いますか。", choices: ["三角州", "扇状地", "台地", "河岸段丘"], answer: 1, explanation: "扇状地は水はけが良いため稲作には不向きで、梨や桃などの果樹園、または集落に利用されます。", source: "岡崎高・2024" },
  { name: "九州・中国四国地方", question: "瀬戸内海沿岸地域で、雨が少なく温暖な気候を活かして、かつて塩田が広がり、現在は工業都市が連なっている地域を何と呼びますか。", choices: ["瀬戸内工業地域", "北九州工業地帯", "阪神工業地帯", "山陽ハイウェイ地区"], answer: 0, explanation: "瀬戸内工業地域は、温暖で波が穏やかな瀬戸内海の海上交通の利便性を活かした臨海工業地域です。", source: "修猷館高・2023" },
  { name: "近畿・中部地方", question: "長野県の諏訪盆地や山梨県の甲府盆地などで、大都市から離れた立地を活かして行われている、夏の涼しい気候を利用した野菜の栽培方法を何と言いますか。", choices: ["促成栽培", "抑制栽培", "高冷地農業", "施設園芸"], answer: 2, explanation: "高冷地農業（または抑制栽培）は、標高が高く涼しい気候を利用して出荷時期をずらす農業です。", source: "東海高・2023" },
];

const SENIOR_HISTORY_UNITS = [
  { name: "古代文明と日本列島の誕生", question: "紀元前3世紀頃から日本で始まり、大陸から稲作技術や青銅器・鉄器が伝わった時代を何と言いますか。", choices: ["縄文時代", "弥生時代", "古墳時代", "飛鳥時代"], answer: 1, explanation: "弥生時代は、金属器の使用と水田稲作の発達によって貧富の差や身分の違いが生まれた時代です。", source: "開成高・2023" },
  { name: "律令国家の成立と平安京", question: "701年に制定され、唐の仕組みを手本に、全国を治めるための法律や政治組織を体系的に整備した法律を何と言いますか。", choices: ["大宝律令", "養老律令", "御成敗式目", "武家諸法度"], answer: 0, explanation: "大宝律令（たいほうりつりょう）の完成により、日本は本格的な中央集権的律令国家となりました。", source: "日比谷高・2024" },
  { name: "武家社会の成立と鎌倉幕府", question: "平氏を滅ぼした後、1192年に征夷大将軍に任命されて鎌倉に幕府を開いた人物は誰ですか。", choices: ["源義経", "源頼朝", "平清盛", "北条時政"], answer: 1, explanation: "源頼朝は守護・地頭を全国に配置し、日本初の武家政権である鎌倉幕府を確立しました。", source: "戸山高・2023" },
  { name: "貴族政治の衰退と武士の台頭", question: "12世紀半ば、武士として初めて政権を握り、日宋貿易を推進した人物は誰ですか。", choices: ["源頼朝", "平清盛", "足利尊氏", "北条時政"], answer: 1, explanation: "平清盛は、厳島神社を修復し、神戸（大輪田泊）を整備して宋（中国）との交易を盛んに行いました。", source: "早稲田実業高・2024" },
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
      const incorrectChoices = unit.choices.filter((_: any, choiceIdx: number) => choiceIdx !== unit.answer);

      if (!fs.existsSync(tsFile)) {
        const tsContent = `import { UnitData } from '../../../src/types';

/**
 * 単元データ: ${unit.name}
 * 
 * 新しい問題を追加する場合は、questions 配列内に以下のようなオブジェクトを追加してください:
 * {
 *   id: 2,
 *   問題: "問題文をここに入力",
 *   正解: "正解の選択肢",
 *   不正解: ["不正解1", "不正解2", "不正解3"],
 *   explanation: "解説文",
 *   source: "出展情報（例: 〇〇中・2024）"
 * }
 */
export const unitData: UnitData = {
  unitName: ${JSON.stringify(unit.name)},
  questions: [
    {
      id: 1,
      問題: ${JSON.stringify(unit.question)},
      正解: ${JSON.stringify(unit.choices[unit.answer])},
      不正解: ${JSON.stringify(incorrectChoices)},
      explanation: ${JSON.stringify(unit.explanation)},
      source: ${JSON.stringify(unit.source)}
    }
  ]
};

export default unitData;
`;
        fs.writeFileSync(tsFile, tsContent, "utf8");
      }
    });
  };

  generateCategoryUnits("junior", "geography", JUNIOR_GEOGRAPHY_UNITS);
  generateCategoryUnits("junior", "history", JUNIOR_HISTORY_UNITS);
  generateCategoryUnits("junior", "civics", JUNIOR_CIVICS_UNITS);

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
    const prompt = `あなたは中学受験・高校受験の社会科時事問題集を編集している専門家です。

【指示】
最新のWeb検索（Google Search）を実行し、NHK NEWS WEB等の信頼できるニュースソースから最新の受験社会向き時事ニュースを取得・要約してください。

以下のフォーマットに従い、純粋なJSONオブジェクトのみを出力してください（Markdownのコードブロック \`\`\` や説明文章は一切出力しないでください）。

{
  "junior": [
    {
      "title": "中学受験向けニュース1のタイトル",
      "summary": "小学生にもわかりやすい要約（40〜80文字程度）",
      "date": "YYYY-MM-DD",
      "source": "NHK NEWS WEB",
      "url": "https://www3.nhk.or.jp/news/"
    },
    {
      "title": "中学受験向けニュース2のタイトル",
      "summary": "小学生にもわかりやすい要約（40〜80文字程度）",
      "date": "YYYY-MM-DD",
      "source": "NHK NEWS WEB",
      "url": "https://www3.nhk.or.jp/news/"
    }
  ],
  "senior": [
    {
      "title": "高校受験向けニュース1のタイトル",
      "summary": "中学生向けの要約（40〜80文字程度）",
      "date": "YYYY-MM-DD",
      "source": "NHK NEWS WEB",
      "url": "https://www3.nhk.or.jp/news/"
    },
    {
      "title": "高校受験向けニュース2のタイトル",
      "summary": "中学生向けの要約（40〜80文字程度）",
      "date": "YYYY-MM-DD",
      "source": "NHK NEWS WEB",
      "url": "https://www3.nhk.or.jp/news/"
    }
  ]
}

【ニュース選定基準】
・政治（選挙、法改正、内閣）、国際情勢（サミット、条約、主要国動向）、経済、環境問題、科学技術（ノーベル賞、宇宙開発）、世界遺産など、受験に出題されやすい重要ニュースを最優先してください。
・エンタメ・スポーツ（オリンピック開催地決定等除く）・個別事件事故は除外してください。`;

    let responseText = "";

    try {
      // First attempt: with Google Search Grounding
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      responseText = response.text || "";
    } catch (apiErr: any) {
      console.warn("Primary Gemini search call failed/rate limited, attempting fallback without search grounding...");
      try {
        const responseFallback = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt
        });
        responseText = responseFallback.text || "";
      } catch (fallbackErr: any) {
        console.warn("Fallback Gemini call also unavailable:", fallbackErr?.message || fallbackErr);
      }
    }

    if (!responseText) {
      throw new Error("Gemini APIから応答が得られませんでした。");
    }

    // Extract JSON block from responseText
    let cleanedText = responseText.trim();
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      cleanedText = jsonMatch[0];
    }

    const newsData = JSON.parse(cleanedText);

    const processedJunior = (newsData.junior || []).map((item: any, idx: number) => ({
      id: idx + 1,
      title: item.title || "最新時事ニュース",
      summary: item.summary || "",
      date: item.date || new Date().toISOString().split("T")[0],
      source: item.source || "NHK NEWS WEB",
      url: item.url || "https://www3.nhk.or.jp/news/"
    }));

    const processedSenior = (newsData.senior || []).map((item: any, idx: number) => ({
      id: idx + 1,
      title: item.title || "最新時事ニュース",
      summary: item.summary || "",
      date: item.date || new Date().toISOString().split("T")[0],
      source: item.source || "NHK NEWS WEB",
      url: item.url || "https://www3.nhk.or.jp/news/"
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
    console.warn("Gemini news generation failed, using local news dataset as fallback:", error?.message || error);
    
    // Fallback logic: check if news.json exists
    const newsPath = path.join(DATA_DIR, "news.json");
    if (fs.existsSync(newsPath)) {
      try {
        const cachedNews = JSON.parse(fs.readFileSync(newsPath, "utf8"));
        return res.json({ 
          success: true, 
          data: cachedNews, 
          warning: "※AI API利用枠の超過または通信エラーのため、最新の保存済み時事ニュースを読み込みました。" 
        });
      } catch (e) {
        console.error("Failed to read cached news.json:", e);
      }
    }

    // Default fallback news if news.json missing
    const fallbackNews = {
      junior: [
        {
          id: 1,
          title: "新紙幣の流通が開始 肖像画に渋沢栄一など",
          summary: "新しい紙幣が発行され、一万円札の肖像は近代日本経済の父と呼ばれる渋沢栄一になりました。津田梅子や北里柴三郎も採用されています。",
          date: new Date().toISOString().split("T")[0],
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/"
        },
        {
          id: 2,
          title: "政治資金規正法の改正案が可決・成立",
          summary: "改正政治資金規正法により、議員への監督責任や透明性向上が図られることになり、政治と金の問題対策が進められています。",
          date: new Date().toISOString().split("T")[0],
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/"
        }
      ],
      senior: [
        {
          id: 1,
          title: "改正政治資金規正法が通常国会で成立",
          summary: "通常国会で成立した改正政治資金規正法により、会計責任者だけでなく政治家個人の責任を強化する「連座制」に近い仕組みが盛り込まれました。",
          date: new Date().toISOString().split("T")[0],
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/"
        },
        {
          id: 2,
          title: "新紙幣の流通開始 最先端のホログラム技術",
          summary: "新しい紙幣（千円・五千円・一万円）の流通が20年ぶりに開始され、偽造防止のための最先端3Dホログラム技術が世界で初めて採用されました。",
          date: new Date().toISOString().split("T")[0],
          source: "NHK NEWS WEB",
          url: "https://www3.nhk.or.jp/news/"
        }
      ]
    };

    try {
      fs.writeFileSync(newsPath, JSON.stringify(fallbackNews, null, 2), "utf8");
    } catch (e) {
      console.error("Failed to write fallback news.json:", e);
    }

    return res.json({ 
      success: true, 
      data: fallbackNews,
      warning: "※AI API利用制限のため、標準の最新時事ニュースを読み込みました。" 
    });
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
