"use client";

import { useState } from "react";
import type { ContentLocale } from "../../lib/locale";
import { useSegmentedDrag } from "./use-segmented-drag";
import styles from "./resume-downloads.module.css";

export function ResumeLanguage({ locale }: { locale: ContentLocale }) {
  const [selected, select] = useState<0 | 1>(locale === "zh" ? 0 : 1);
  const drag = useSegmentedDrag<HTMLDivElement>(selected, select);

  return (
    <div className={styles.switcher} role="radiogroup" aria-label={locale === "zh" ? "简历语言" : "Résumé language"}
      {...drag}
      onPointerDown={event => {
        // Capture only the thumb so clicks on the other radio keep native activation.
        if (event.target instanceof HTMLInputElement && event.target.checked) drag.onPointerDown(event);
      }}>
      <label lang="zh-CN">
        <input type="radio" name="resume-language" value="CN" checked={selected === 0} onChange={() => select(0)} />
        中文
      </label>
      <label lang="en">
        <input type="radio" name="resume-language" value="EN" checked={selected === 1} onChange={() => select(1)} />
        English
      </label>
    </div>
  );
}
