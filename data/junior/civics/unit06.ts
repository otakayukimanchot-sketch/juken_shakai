import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "現代社会と人権・福祉",
  questions: [
    {
      id: 1,
      問題: "すべての人が障壁（バリア）を取り除き、高齢者や障害者も快適に暮らせるようにする考え方や設計を何と言いますか。",
      正解: "バリアフリー",
      不正解: [
        "ノーマライゼーション",
        "ユニバーサルデザイン",
        "セーフティネット"
],
      explanation: "バリアフリーは段差や制度、意識の障害を取り除く設計思想です（最初からすべての人に使いやすくするのがユニバーサルデザイン）。",
      source: "武蔵中・2023"
    }
  ]
};

export default unitData;
