"use client";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";
import { BranchModal } from "./BranchModal";

/** Shows the branch picker on first visit (no branch chosen) or when reopened. */
export function BranchGate() {
  const mounted = useMounted();
  const { branch, pickerOpen } = useBranch();
  if (!mounted) return null;
  const mustPick = !branch;
  if (!mustPick && !pickerOpen) return null;
  return <BranchModal dismissable={!mustPick} />;
}
