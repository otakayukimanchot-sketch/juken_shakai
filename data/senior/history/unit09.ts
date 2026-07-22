import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "大正デモクラシーと世界情勢",
  questions: [
    {
      id: 1,
      問題: "大正時代に民主主義や民本主義を提唱し、護憲運動や普通選挙運動の理論的指導者となった学者は誰ですか。",
      正解: "吉野作造",
      不正解: [
        "美濃部達吉",
        "大隈重信",
        "尾崎行雄"
],
      explanation: "吉野作造は「民本主義」を提唱し、主権の所在を問わずに、人民の利益を政治の目的とする考えを示し、大衆運動を後押ししました。",
      source: "日比谷高・2022"
    }
  ]
};

export default unitData;
