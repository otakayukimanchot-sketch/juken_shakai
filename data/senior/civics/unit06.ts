import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "市場経済と消費者の権利",
  questions: [
    {
      id: 1,
      問題: "商品購入から一定期間内であれば、消費者が契約を一方的に無条件で解除（解約）できるクーリング・オフ制度。一般的な訪問販売での解約期間は何日間ですか。",
      正解: "8日間",
      不正解: [
        "5日間",
        "14日間",
        "20日間"
],
      explanation: "特定商取引法に基づき、一般的な訪問販売や電話勧誘販売でのクーリング・オフ期間は「8日間」と定められています。",
      source: "開成高・2023"
    }
  ]
};

export default unitData;
