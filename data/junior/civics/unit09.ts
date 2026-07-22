import { UnitData } from '../../../src/types';

/**
 * 単元データ: 地球環境と国際協力
 * 
 * 新しい問題を追加する場合は、questions 配列内に以下のようなオブジェクトを追加してください:
 * {
 *   id: 3,
 *   問題: "問題文をここに入力",
 *   正解: "正解の選択肢",
 *   不正解: ["不正解1", "不正解2", "不正解3"],
 *   explanation: "解説文",
 *   source: "出展情報（例: 〇〇中・2024）"
 * }
 */
export const unitData: UnitData = {
  unitName: "地球環境と国際協力",
  questions: [
    {
        "id": 1,
        "問題": "持続可能でより良い世界を目指すために、2015年の国連サミットで採択された、17のゴールからなる国際目標の略称は何ですか。",
        "正解": "SDGs",
        "不正解": [
            "UNICEF",
            "UNESCO",
            "COP21"
        ],
        "explanation": "SDGs（持続可能な開発目標）は、2030年までに地球上の誰一人取り残さないことを誓った目標です。",
        "source": "慶應義塾中等部・2024"
    },
    {
        "id": 2,
        "問題": "途上国の経済・社会の発展や福祉の向上のために、先進国などの政府機関が行う公的な資金・技術支援を何と言いますか。",
        "正解": "ODA（政府開発援助）",
        "不正解": [
            "NGO",
            "NPO",
            "PKO"
        ],
        "explanation": "ODA（Official Development Assistance）は、二国間贈与や国際機関を通じた途上国支援策です。",
        "source": "早稲田実業中・2023"
    }
]
};

export default unitData;
