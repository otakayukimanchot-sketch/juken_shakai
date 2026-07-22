import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "世界の姿（緯度・経度・時差）",
  questions: [
    {
      id: 1,
      問題: "イギリスのロンドンを通る、経度の基準となる経線（経度0度）の名前を何と言いますか。",
      正解: "本初子午線",
      不正解: [
        "赤道",
        "日付変更線",
        "北回帰線"
],
      explanation: "本初子午線（ほんしょしごせん）は世界の標準時の基準（経度0度）となる線です。",
      source: "日比谷高・2023"
    }
  ]
};

export default unitData;
