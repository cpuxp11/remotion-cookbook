// ============================================================
// GroupAScene — A. 작업 절차 (Items 1-3)
// ============================================================
import React from "react";
import { BehaviorGroupScene } from "./BehaviorGroupScene";
import { GROUPS } from "../data";

export const GroupAScene: React.FC = () => (
  <BehaviorGroupScene group={GROUPS.A} />
);
