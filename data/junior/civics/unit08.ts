import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "国際連合と世界平和",
  questions: [
    {
      id: 1,
      問題: "国際連合の主要機関の一つで、世界の平和と安全に主要な責任を持ち、5つの常任理事国と10の非常任理事国で構成されるのはどこですか。",
      正解: "安全保障理事会",
      不正解: [
        "総会",
        "国際司法裁判所",
        "事務局"
],
      explanation: "安全保障理事会は、国連で唯一強制力のある決議を下せる重要機関で、常任理事国が拒否権を持ちます。",
      source: "開成中・2024"
    }
  ]
};

export default unitData;
