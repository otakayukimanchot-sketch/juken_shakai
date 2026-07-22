import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "ヨーロッパ・北アメリカ・南アメリカ",
  questions: [
    {
      id: 1,
      問題: "ヨーロッパ連合（EU）の加盟国において、共通通貨として導入されている通貨の単位は何ですか。",
      正解: "ユーロ",
      不正解: [
        "ポンド",
        "フラン",
        "マルク"
],
      explanation: "ユーロ（Euro）は、EU加盟国の多く（ユーロ圏）で公式に導入されている単一通貨です。",
      source: "千葉高・2024"
    }
  ]
};

export default unitData;
