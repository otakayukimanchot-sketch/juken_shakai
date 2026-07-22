import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の地形・気候・自然災害",
  questions: [
    {
      id: 1,
      問題: "川が山地から平地に流れる出口付近に、土砂が扇状に堆積してできた、水はけが良いため果樹園などに利用されやすい地形を何と言いますか。",
      正解: "扇状地",
      不正解: [
        "三角州",
        "台地",
        "河岸段丘"
],
      explanation: "扇状地は水はけが良いため稲作にはあまり向かず、梨や桃などの果樹園、または集落に利用されます。",
      source: "岡崎高・2024"
    }
  ]
};

export default unitData;
