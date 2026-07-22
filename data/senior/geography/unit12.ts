import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の人口と交通・通信",
  questions: [
    {
      id: 1,
      問題: "人口が急激に減少したため、医療、防災、交通などの生活維持が困難になりつつある山間部や島などの地域を何と言いますか。",
      正解: "限界集落（過疎地域）",
      不正解: [
        "過密地域",
        "ニュータウン",
        "シャッター街"
],
      explanation: "若者の流出と少子高齢化によってコミュニティの維持が限界に達した過疎地域の集落を指します。",
      source: "小倉高・2024"
    }
  ]
};

export default unitData;
