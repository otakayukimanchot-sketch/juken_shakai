import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "戦後復興と民主化",
  questions: [
    {
      id: 1,
      問題: "1951年、日本が連合国48カ国との間に調印し、主権を回復して国際社会に復帰した条約は何ですか。",
      正解: "サンフランシスコ平和条約",
      不正解: [
        "日米安全保障条約",
        "日ソ共同宣言",
        "国連憲章"
],
      explanation: "サンフランシスコ平和条約により、日本のGHQ占領期が終わり、独立国家としての主権を回復しました。",
      source: "西高・2022"
    }
  ]
};

export default unitData;
