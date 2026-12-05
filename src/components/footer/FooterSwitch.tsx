"use client";

import type { ReactNode } from "react";
import { useIntlSite } from "@/lib/sites/useIntlSite";
import { useTeacherSite } from "@/lib/sites/useTeacherSite";

/** Shows the teacher footer on the teacher site, the intl one on intl.pyqvault.com, PYQ Vault's elsewhere (see Footer). */
export default function FooterSwitch({ www, intl, teacher }: { www: ReactNode; intl: ReactNode; teacher: ReactNode }) {
  const onIntl = useIntlSite();
  const onTeacher = useTeacherSite();
  return <>{onTeacher ? teacher : onIntl ? intl : www}</>;
}
