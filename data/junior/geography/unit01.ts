import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "北海道地方",
  questions: [
    {
      id: 1,
      問題: "北海道の中心都市で、政令指定都市でもある都市はどこですか。",
      正解: "札幌市",
      不正解: [
        "函館市",
        "旭川市",
        "釧路市"
],
      explanation: "札幌市は北海道の道庁所在地で、人口約190万人の政令指定都市です。",
      source: "開成中・2024"
    }
  ]
};

export default unitData;
