import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EGR_VOICE_NOTE: SubtopicNote = {
  subtopicName: "Active and Passive Voice",
  title: "Active and Passive Voice",
  oneLineDefinition:
    "Switching a sentence from active to passive or back: whoever receives the action takes the subject's place, the verb turns into a form of be with the past participle while its tense holds, and the doer goes after by or is left out.",
  whyItMatters:
    "Forty-eight bank questions, every one from the 2025 shifts, and 37 of them EASY: the biggest page of the chapter. The questions run in both directions, so check every option for the right tense first, and most wrong options fall away at once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslegrvo-tense",
      name: "Same tense, new subject",
      intuition:
        "In the passive the old object takes the lead, the verb takes be (in the right form) with the past participle, and the tense stays where it was. So the fastest check is the helper: an active simple past (built) must give was or were built; an active future perfect (will have built) must give will have been built.",
      definition:
        "- **Simple:** cleans becomes is or are cleaned; cleaned becomes was or were cleaned; will clean becomes will be cleaned.\n" +
        "- **Continuous:** is cleaning becomes is or are being cleaned; was cleaning becomes was or were being cleaned.\n" +
        "- **Perfect:** has cleaned becomes has or have been cleaned; had cleaned becomes had been cleaned; will have cleaned becomes will have been cleaned.\n" +
        "- **Agreement:** the helper matches the NEW subject in number: \"The roof was being mended\", \"The roofs were being mended\".\n" +
        "- **Prepositional verbs hold on to their small word:** \"They looked after the dog\" becomes \"The dog was looked after by them\".\n" +
        "- **Spotting the voice:** be + past participle (often with by) is passive; a subject that does the action is active.\n" +
        "- **Speed move:** name the tense of the given verb, strike every option whose helper shows another tense, and let agreement settle the rest.",
      authoredExample: {
        prompt: "Change to the passive: The workers were painting the school gate.",
        steps: [
          "Were painting is the past continuous, so the passive uses was being or were being with the past participle.",
          "The school gate (singular) becomes the subject, so was being painted, and the workers move after by.",
        ],
        answer: "The school gate was being painted by the workers.",
      },
      selfCheckExample: {
        prompt: "Make active: The cheques have been signed by the manager.",
        steps: ["Have been signed is the present perfect passive.", "The manager becomes the subject and takes has + past participle."],
        answer: "The manager has signed the cheques.",
      },
      practiceSet: [
        { prompt: "Make passive: The chef cooks the rice.", answer: "The rice is cooked by the chef." },
        { prompt: "Make passive: She had painted the door.", answer: "The door had been painted by her." },
        { prompt: "Make active: The trees will have been cut by the council.", answer: "The council will have cut the trees." },
        { prompt: "Is this sentence active or passive: The match was watched by thousands.", answer: "Passive" },
      ],
      pyqExampleId: "5b22089f-adb7-4bcf-bb7c-5ce762cb6349",
      traps: [
        {
          title: "Moving the tense",
          body: "\"He wrote the song\" becomes \"The song was written by him\", never \"has been written\". Only the voice changes; the tense stays.",
        },
        {
          title: "Being and been mixed up",
          body: "Being belongs to the continuous (is being cleaned) and been to the perfect (has been cleaned). Forms like \"will have being cleaned\" are not English.",
        },
        {
          title: "Agreeing with the old subject",
          body: "The helper agrees with the new subject: \"The coach praised the players\" becomes \"The players were praised by the coach\", plural, so were.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrvo-modal",
      name: "Modals, infinitives and two objects",
      intuition:
        "A modal (can, should, must, could) never changes in the passive: it simply takes be + past participle. An infinitive works the same way: to sign becomes to be signed, and to have signed becomes to have been signed.",
      definition:
        "- **Modal + be + past participle:** can repair becomes can be repaired; should respect becomes should be respected; must finish becomes must be finished.\n" +
        "- **Has to, have to, is to:** has to sign becomes has to be signed; is to open becomes is to be opened.\n" +
        "- **Infinitives:** to sign becomes to be signed; to have signed becomes to have been signed.\n" +
        "- **Supposed to, expected to, claimed to** keep their place, and the infinitive after them turns passive: \"We are expected to paint the hall\" becomes \"The hall is expected to be painted by us\".\n" +
        "- **Two objects:** in \"Mother gave me a pen\" either object can lead: \"I was given a pen by Mother\" or \"A pen was given to me by Mother\".\n" +
        "- **Two actions:** when a sentence has two actions, each one turns passive: \"while the guests are welcomed\".",
      authoredExample: {
        prompt: "Change to the passive: The council must repair the road before the rains.",
        steps: [
          "The modal must stays and takes be + past participle: must be repaired.",
          "The road becomes the subject, and the council moves after by.",
        ],
        answer: "The road must be repaired by the council before the rains.",
      },
      selfCheckExample: {
        prompt: "Change to the passive: The team is to announce the results today.",
        steps: ["Is to announce becomes is to be announced.", "The results (plural) lead, so are to be announced."],
        answer: "The results are to be announced by the team today.",
      },
      practiceSet: [
        { prompt: "Make passive: You can park the car here.", answer: "The car can be parked here (by you)." },
        { prompt: "Make passive: He has to submit the form.", answer: "The form has to be submitted by him." },
        { prompt: "Make passive: We should plant more trees.", answer: "More trees should be planted by us." },
        { prompt: "Make passive, starting with I: Uncle sent me a parcel.", answer: "I was sent a parcel by Uncle." },
      ],
      pyqExampleId: "4171295b-bc8b-4374-b6a4-958d7b55ebb3",
      traps: [
        {
          title: "Dropping be after a modal",
          body: "\"The work must done\" is not passive. A modal needs be before the past participle: \"The work must be done.\"",
        },
        {
          title: "Changing the modal",
          body: "Should stays should and has to stays has to. \"Should respect\" becomes \"should be respected\", never \"must be respected\" or \"are respected\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrvo-agent",
      name: "When the doer is not named",
      intuition:
        "Many passive sentences hide the doer: \"The bill was paid.\" To turn them active you must supply a subject. SSC's keys use someone, they or people, and the tense still does not move.",
      definition:
        "- **Someone or they:** \"The window was broken\" becomes \"Someone broke the window\"; \"The prizes will be given\" becomes \"They will give the prizes\".\n" +
        "- **It is said that:** \"It is said that ...\" becomes \"People say that ...\"; \"It was being said\" becomes \"People were saying\".\n" +
        "- **Believed to have been:** \"The temple is believed to have been built by a king\" becomes \"People believe that a king built the temple\". The perfect infinitive points to an earlier time, so after a past verb it becomes had + past participle: \"was believed to have been built\" becomes \"believed that ... had built\".\n" +
        "- **Made to:** in the passive make takes to (was made to wait); in the active it drops to: \"They made him wait.\"\n" +
        "- **Has to be:** \"The box has to be opened\" becomes \"They have to open the box\". Keep have to; do not swap in must.\n" +
        "- **Speed move:** an option that still has be + past participle is still passive, so it is out at once.",
      authoredExample: {
        prompt: "Change to the active: It is said that the old well never runs dry.",
        steps: [
          "\"It is said that\" is a passive with no doer, in the simple present.",
          "Supply people as the subject and keep the simple present: people say.",
        ],
        answer: "People say that the old well never runs dry.",
      },
      selfCheckExample: {
        prompt: "Change to the active: The children were made to wait outside.",
        steps: ["No doer is named, so supply they; were made is the simple past.", "In the active, make drops the to: made the children wait."],
        answer: "They made the children wait outside.",
      },
      practiceSet: [
        { prompt: "Make active: The road has been closed.", answer: "Someone has closed the road." },
        { prompt: "Make active: The results will be announced tomorrow.", answer: "They will announce the results tomorrow." },
        { prompt: "Make active: It was reported that the bridge had collapsed.", answer: "People reported that the bridge had collapsed." },
        { prompt: "Make active: The form has to be signed in ink.", answer: "They have to sign the form in ink." },
      ],
      pyqExampleId: "bec8a6a6-64d9-43bd-ad50-84e35c2d2dd9",
      traps: [
        {
          title: "Leaving it still passive",
          body: "\"It was decided that ...\" is still passive. The active needs a doer: \"They decided that ...\"",
        },
        {
          title: "Keeping to after make",
          body: "\"They made him to wait\" is wrong. In the active, make takes the base verb: \"They made him wait.\"",
        },
        {
          title: "Swapping has to for must",
          body: "\"The tyres have to be checked\" becomes \"They have to check the tyres\", not \"They must check the tyres\". The two are close, but the change of voice keeps the printed verb.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrvo-command",
      name: "Questions and Let commands",
      intuition:
        "In the passive, questions keep their question form, and orders turn into Let sentences. Find the object, put it after the opening helper (or after Let), and add be + past participle.",
      definition:
        "- **Did questions:** \"Did she post the letter?\" becomes \"Was the letter posted by her?\"; was for a singular subject, were for a plural one.\n" +
        "- **Do and does questions:** \"Does he clean the room?\" becomes \"Is the room cleaned by him?\"\n" +
        "- **Will questions:** \"Will they open the shop?\" becomes \"Will the shop be opened by them?\"\n" +
        "- **Who and whom:** \"Who painted this wall?\" becomes \"By whom was this wall painted?\"; \"Whom did you invite?\" becomes \"Who was invited by you?\"\n" +
        "- **Commands:** \"Lock the cupboard\" becomes \"Let the cupboard be locked\". A command with a that clause takes it: \"Remember that ...\" becomes \"Let it be remembered that ...\".\n" +
        "- **Negative commands:** \"Do not waste food\" becomes \"Let food not be wasted\" (SSC also prints the older order \"Let food be not wasted\").\n" +
        "- **Let + person + verb:** \"Let her sing the song\" becomes \"Let the song be sung by her\".\n" +
        "- **Back to active:** \"Let the lights be switched off\" becomes \"Switch off the lights\".",
      authoredExample: {
        prompt: "Turn into the passive: Did the neighbours invite your parents?",
        steps: [
          "In the passive a did question opens with were (plural subject) or was (singular), followed by the new subject and the past participle.",
          "Your parents (plural) lead, so the question opens with were.",
        ],
        answer: "Were your parents invited by the neighbours?",
      },
      selfCheckExample: {
        prompt: "Change to the passive: Keep the medicine away from children.",
        steps: ["An order turns into Let, then the object, then be + past participle.", "The medicine is the object, and keep becomes be kept."],
        answer: "Let the medicine be kept away from children.",
      },
      practiceSet: [
        { prompt: "Make passive: Who wrote this report?", answer: "By whom was this report written?" },
        { prompt: "Make passive: Will you sign the card?", answer: "Will the card be signed by you?" },
        { prompt: "Make passive: Do not touch the wires.", answer: "Let the wires not be touched." },
        { prompt: "Make passive: Let him paint the fence.", answer: "Let the fence be painted by him." },
      ],
      pyqExampleId: "21bf4f05-8d9d-4707-bd33-afdbd6663411",
      traps: [
        {
          title: "Losing the question",
          body: "\"Did he fix it?\" becomes \"Was it fixed by him?\", not \"It was fixed by him?\". Keep the helper in front.",
        },
        {
          title: "Did with be",
          body: "\"Did the car be washed?\" is not English. In the passive, did turns into was or were: \"Was the car washed?\"",
        },
        {
          title: "Let without be",
          body: "\"Let the door closed\" has no be. A Let passive is always Let + object + be + past participle: \"Let the door be closed.\"",
        },
      ],
    },
  ],
};
