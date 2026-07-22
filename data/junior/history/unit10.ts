import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "明治時代（初期・改革）",
  questions: [
    {
      id: 1,
      問題: "明治政府が、土地の所有者に地券を交付し、地価の3％を現金で納税させた、財政を安定させるための大きな税制改革は何ですか。",
      正解: "地租改正",
      不正解: [
        "地価決定法",
        "徴兵令",
        "廃藩置県"
],
      explanation: "地租改正により、天候に左右されずに安定した現金収入（税収）を政府が得られるようになりました。",
      source: "豊島岡女子中・2024"
    }
  ]
};

export default unitData;
