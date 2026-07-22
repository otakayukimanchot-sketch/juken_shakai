import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "世界の国々",
  questions: [
    {
      id: 1,
      問題: "世界で最も面積が広く、アジアとヨーロッパにまたがっている国はどこですか。",
      正解: "ロシア連邦",
      不正解: [
        "カナダ",
        "アメリカ合衆国",
        "中華人民共和国"
],
      explanation: "ロシアは世界最大の面積を持つ国で、日本の約45倍の広さがあります。",
      source: "慶應義塾普通部・2023"
    }
  ]
};

export default unitData;
