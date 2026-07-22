import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "現代の課題（環境・福祉・労働）",
  questions: [
    {
      id: 1,
      問題: "労働者の生存を守るために制定された「労働三法」に含まれない、関係のない法律はどれですか。",
      正解: "男女雇用機会均等法",
      不正解: [
        "労働基準法",
        "労働組合法",
        "労働関係調整法"
],
      explanation: "労働三法は、労働基準法、労働組合法、労働関係調整法です。男女雇用機会均等法は労働者の権利平等のために後からできた重要な法律ですが労働三法には含みません。",
      source: "慶應義塾女子高・2024"
    }
  ]
};

export default unitData;
