"use client";

import { useState } from "react";
import styles from "./copyAddressButton.module.css";

export default function CopyAddressButton({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 복사가 막힌 환경에서는 주소를 직접 선택해 복사하면 된다.
    }
  }

  return (
    <button className={styles.button} type="button" onClick={copy}>
      <span aria-live="polite">{copied ? "복사했습니다" : "주소 복사"}</span>
    </button>
  );
}
