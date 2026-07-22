import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "九州地方",
  questions: [
    {
      id: 1,
      問題: "鹿児島県や宮崎県に広がる、火山灰が降り積もってできた、水持ちが悪いため主に畑作や畜産業に利用されている台地を何と言いますか。",
      正解: "シラス台地",
      不正解: [
        "牧ノ原台地",
        "武蔵野台地",
        "根釧台地"
],
      explanation: "シラス台地は水はけが良すぎるため稲作には不向きで、サツマイモ栽培や養豚・肉牛などの畜産業が盛んです。",
      source: "福岡第一中・2023"
    }
  ]
};

export default unitData;
