import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "近畿地方",
  questions: [
    {
      id: 1,
      問題: "滋賀県に位置する、日本で最も面積が広く、周囲の住民の水資源として重要な役割を果たしている湖は何ですか。",
      正解: "琵琶湖",
      不正解: [
        "霞ヶ浦",
        "宍道湖",
        "浜名湖"
],
      explanation: "琵琶湖は日本最大の湖で、近畿地方の大切な水資源（近畿の水がめ）となっています。",
      source: "灘中・2023"
    }
  ]
};

export default unitData;
