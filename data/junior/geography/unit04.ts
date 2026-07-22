import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "中部地方",
  questions: [
    {
      id: 1,
      問題: "愛知県や三重県を中心に広がる、自動車工業などが非常に盛んで日本最大の製品出荷額を誇る工業地帯はどれですか。",
      正解: "中京工業地帯",
      不正解: [
        "京浜工業地帯",
        "阪神工業地帯",
        "北九州工業地帯"
],
      explanation: "豊田市などの自動車産業を中心とする中京工業地帯は、日本の工業地帯の中で出荷額1位を保ち続けています。",
      source: "麻布中・2023"
    }
  ]
};

export default unitData;
