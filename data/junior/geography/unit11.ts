import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の工業",
  questions: [
    {
      id: 1,
      問題: "日本において、茨城県から福岡県にかけて工業都市が帯状に連なっている地域を何と呼びますか。",
      正解: "太平洋ベルト",
      不正解: [
        "工業地帯ベルト",
        "シリコンロード",
        "産業ハイウェイ"
],
      explanation: "太平洋ベルトは、日本の工業出荷額の大部分を占める巨大な工業集中地域です。",
      source: "聖光学院中・2023"
    }
  ]
};

export default unitData;
