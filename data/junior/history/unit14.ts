import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "昭和時代（戦中）",
  questions: [
    {
      id: 1,
      問題: "1938年、日中戦争の長期化に伴い、議会の承認なしに物資や人員を戦争に動員できるように定めた法律は何ですか。",
      正解: "国家総動員法",
      不正解: [
        "治安維持法",
        "軍機保護法",
        "防空法"
],
      explanation: "国家総動員法により、国民生活や経済のすべてが戦争優先に再編成されました。",
      source: "開成中・2022"
    }
  ]
};

export default unitData;
