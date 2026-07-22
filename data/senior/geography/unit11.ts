import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の資源・エネルギーと産業",
  questions: [
    {
      id: 1,
      問題: "東日本大震災（2011年）以降、日本の発電電力量割合において最も大きな割合を占めている発電方式はどれですか。",
      正解: "火力発電",
      不正解: [
        "原子力発電",
        "水力発電",
        "再生可能エネルギー"
],
      explanation: "原子力発電の停止に伴い、液化天然ガス（LNG）や石炭を用いた火力発電への依存度が8割近くに高まりました。",
      source: "天王寺高・2023"
    }
  ]
};

export default unitData;
