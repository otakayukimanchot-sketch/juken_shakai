import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "政府の役割と財政・金融",
  questions: [
    {
      id: 1,
      問題: "物価の安定と経済の健全な発展を目的として、政府から独立して「通貨の発行」や「金融政策」を決定・実施する、日本で唯一の中央銀行はどこですか。",
      正解: "日本銀行",
      不正解: [
        "日本政策投資銀行",
        "財務省金融局",
        "全国銀行協会"
],
      explanation: "日本銀行（日銀）は「発券銀行」「銀行の銀行」「政府の銀行」という3つの役割を持ち、金融政策を担います。",
      source: "渋谷教育学園幕張高・2024"
    }
  ]
};

export default unitData;
