import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "昭和時代（戦後・復興）",
  questions: [
    {
      id: 1,
      問題: "第二次世界大戦後、GHQの指導により行われた、地主の土地を政府が強制的に買い上げ、小作農に安く売り渡して自作農を増やした改革は何ですか。",
      正解: "農地改革",
      不正解: [
        "財閥解体",
        "労働組合運動",
        "地方自治法改革"
],
      explanation: "農地改革により、日本の農村の寄生地主制が解体され、民主化が進みました。",
      source: "筑波大附属駒場中・2023"
    }
  ]
};

export default unitData;
