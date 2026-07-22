import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の貿易・交通",
  questions: [
    {
      id: 1,
      問題: "日本の航空貿易において、ICチップや医薬品などの軽くて高価なハイテク製品の輸出入額が日本一である千葉県の国際空港はどこですか。",
      正解: "成田国際空港",
      不正解: [
        "関西国際空港",
        "羽田空港",
        "中部国際空港"
],
      explanation: "成田国際空港は、航空便を利用した貿易額において国内で圧倒的なトップです。",
      source: "早稲田中・2024"
    }
  ]
};

export default unitData;
