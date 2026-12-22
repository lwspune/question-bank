/**
 * Reshape plan: RRB NTPC Undergraduate Computer Knowledge "Operating System and Software" (74 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 74 stems and solutions (2026-12-22) and checked every key: 73 stand, and one row is
 * flawed as printed and already carries a Note (6b090342: Alt + F10, RRB's tentative key gave the
 * Ribbon option; the stored key is the old-Word maximise). The ingest filed the rows under six
 * subtopics, two of them with one or two rows. The cut is five pages in teaching order: what each
 * kind of software does, then what the operating system does (kernel, processes, Task Manager, the
 * Windows screen), then the power modes, then files (extensions and finding files), then the
 * keyboard shortcuts. The one Programming Languages row (high-level languages) sits with the kinds of
 * software; the two Windows-screen rows (taskbar, full-screen) sit with the operating system page.
 * No PRIVATE row of this chapter was visible offline; the main session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  software: "Types of Software",
  functions: "Operating System Functions",
  power: "Sleep, Hibernate and Power Plans",
  files: "Windows Explorer and File Management",
  shortcuts: "Keyboard Shortcuts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Computer Knowledge",
  chapter: "Operating System and Software",
  order: [T.software, T.functions, T.power, T.files, T.shortcuts],
  byPrefix: {
    [T.software]: [
      "04d939d8", "1ae5b7a1", "28a083bb", "31774dbb", "397e7d14", "3d6815d7", "5bcdff06", "72d2baf6",
      "ac522ae0", "c1773779", "503b26ff", "5c3c75d0", "bba3567c", "bebd528c", "ce68d0aa", "fc12150c",
      "8eed097c", "94ee86d0", "b1a73ed2", "eb8985e5", "ff71121a", "9329a2ba",
    ],
    [T.functions]: [
      "375e812f", "a7d46135", "d5745d91", "478b7133", "25dcd867", "c31e354d", "0ea9edf1", "3db26794",
      "6ebf9436", "705028fa", "af1c05ab", "c172af4f", "f1b12906", "cab5adc8", "7e682060", "c4f9253a",
    ],
    [T.power]: [
      "3b7e3fb7", "79b6ebc4", "eabc7818", "50d86da2", "a37f7b7e", "ac92c021", "e6bbe3d2", "ecd23420",
      "7d955a7c", "d17b7661", "edad251f",
    ],
    [T.files]: [
      "116a7912", "13e00ee7", "48d50ad6", "50054a0e", "56ad3172", "35ca8874", "596934de", "751eac26",
      "85513db8", "ca650050", "606f5d12",
    ],
    [T.shortcuts]: [
      "293f21c8", "354e4d85", "8cecb910", "c4ad8f22", "d19dff19", "f9581799", "67b1b709", "932fd807",
      "a3cea475", "cb3cebd0", "d4f9e576", "d626b9a1", "f9218d3f", "6b090342",
    ],
  },
  expected: {
    [T.software]: 22,
    [T.functions]: 16,
    [T.power]: 11,
    [T.files]: 11,
    [T.shortcuts]: 14,
  },
  total: 74,
};

export default plan;
