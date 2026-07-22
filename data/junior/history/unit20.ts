import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "歴史総合",
  questions: [
    {
      id: 1,
      問題: "聖徳太子、織田信長、源頼朝、板垣退助の4人を、活躍した時代の古い順に正しく並べたものはどれですか。",
      正解: "聖徳太子 → 源頼朝 → 織田信長 → 板垣退助",
      不正解: [
        "聖徳太子 → 織田信長 → 源頼朝 → 板垣退助",
        "源頼朝 → 聖徳太子 → 織田信長 → 板垣退助",
        "聖徳太子 → 源頼朝 → 板垣退助 → 織田信長"
],
      explanation: "聖徳太子（飛鳥時代）→ 源頼朝（鎌倉時代）→ 織田信長（安土桃山時代）→ 板垣退助（明治時代）の順です。",
      source: "聖光学院中・2024"
    }
  ]
};

export default unitData;
