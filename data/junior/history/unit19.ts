import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "産業・文化史のまとめ",
  questions: [
    {
      id: 1,
      問題: "江戸時代中期の元禄期、上方（京都・大阪）を中心に栄え、松尾芭蕉の俳諧や近松門左衛門の浄瑠璃、井原西鶴の浮世草子などが活躍した文化を何と言いますか。",
      正解: "元禄文化",
      不正解: [
        "天平文化",
        "化政文化",
        "桃山文化"
],
      explanation: "元禄文化は、町人の成長を背景にした、活気ある庶民・町人の上方文化です（化政文化は江戸中心の後期文化）。",
      source: "女子学院中・2024"
    }
  ]
};

export default unitData;
