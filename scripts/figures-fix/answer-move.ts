/** The option rows to write so that `letter` becomes the one correct answer. */
export type AnswerOption = { id: string; question_id: string; label: string; text: string; is_correct: boolean };

export function answerMove<T extends AnswerOption>(options: T[], letter: string): T[] {
  const correct = options.filter((o) => o.is_correct);
  if (correct.length !== 1) throw new Error(`question has ${correct.length} correct options, expected 1`);
  const target = options.find((o) => o.label === letter);
  if (!target) throw new Error(`no option ${letter}`);
  if (target.is_correct) return [];
  return [{ ...correct[0], is_correct: false }, { ...target, is_correct: true }];
}
