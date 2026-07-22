import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の姿（領域・時差・地域区分）",
  questions: [
    {
      id: 1,
      問題: "領海の基線から外側200海里（約370km）までの水域で、沿岸国が天然資源の開発や漁業に関する排他的な権利を持つ水域を何と言いますか。",
      正解: "排他的経済水域（EEZ）",
      不正解: [
        "領海",
        "接続水域",
        "公海"
],
      explanation: "排他的経済水域（EEZ）内では、沿岸国が水産資源や鉱物資源の優先的な権利を持ちます。",
      source: "旭丘高・2023"
    }
  ]
};

export default unitData;
