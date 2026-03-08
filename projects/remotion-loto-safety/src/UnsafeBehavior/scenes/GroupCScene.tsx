// ============================================================
// GroupCScene — C. 위험 작업 (Items 7-9)
// ============================================================
import React from "react";
import { BehaviorGroupScene } from "./BehaviorGroupScene";
import { GROUPS } from "../data";

export const GroupCScene: React.FC = () => (
  <BehaviorGroupScene group={GROUPS.C} />
);
