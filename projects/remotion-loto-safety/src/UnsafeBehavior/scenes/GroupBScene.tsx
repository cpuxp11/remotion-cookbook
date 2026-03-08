// ============================================================
// GroupBScene — B. 보호 장비 (Items 4-6)
// ============================================================
import React from "react";
import { BehaviorGroupScene } from "./BehaviorGroupScene";
import { GROUPS } from "../data";

export const GroupBScene: React.FC = () => (
  <BehaviorGroupScene group={GROUPS.B} />
);
