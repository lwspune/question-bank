/** What joining a class means, shown before the button wherever a student can join one. */
export default function JoinTerms({ orgName }: { orgName: string }) {
  return (
    <>
      <p className="mt-4 text-sm">
        Your teacher sets homework here and you get your marks as soon as you hand it in. It&apos;s free.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Teachers at {orgName} will see your homework, mock test results and progress. You can leave at any time from your
        account page.
      </p>
    </>
  );
}
