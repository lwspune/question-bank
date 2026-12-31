import type { Metadata } from "next";
import Link from "next/link";
import { LegalH2, LegalList, LegalP, LegalPage } from "@/components/legal/LegalPage";
import { CONTACT_EMAIL } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PYQ Vault collects, uses, and protects your information — for accounts, payments, emails, and public quizzes.",
  alternates: { canonical: "/privacy" },
};

const CONTACT = CONTACT_EMAIL;

function Mail() {
  return (
    <a href={`mailto:${CONTACT}`} className="text-brand-accent underline">
      {CONTACT}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="26 December 2026"
      intro={
        <>
          PYQ Vault is run by Vilas Shinde, in Pune. This policy explains what we collect and
          why. Browsing the question bank, guides and notes needs no account.
        </>
      }
    >
      <LegalH2>What we collect</LegalH2>
      <LegalList
        items={[
          <>
            <strong>Your account.</strong> When you sign up: your name and email (from Google,
            if you sign in with Google). If you choose to add them: your mobile number, target
            exam and exam date, class or stage, and study medium.
          </>,
          <>
            <strong>Your practice.</strong> Your mock-test answers and scores, questions you
            save, and what you practise, so we can show your progress and weak areas.
          </>,
          <>
            <strong>Answer sheets.</strong> If you send a board paper for checking: the photos or
            PDF of your answers, and the marks and feedback we give. We check them with the help
            of an AI tool. The photos are deleted 30 days after checking; the marks and feedback
            stay on your account.
          </>,
          <>
            <strong>Photos for V.</strong> If you send V, our site helper, a photo of a question
            or of your own working: the photo, and the text an AI tool reads from it. The photo is
            deleted 30 days after you send it; the text stays with your chat or lesson.
          </>,
          <>
            <strong>Payments.</strong> If you buy premium, we keep a record of the purchase:
            amount, date, plan, and the order and payment IDs from Razorpay or Paddle.
          </>,
          <>
            <strong>Public quizzes.</strong> When you take a public quiz and ask to see your
            score, we collect the <strong>name and mobile number</strong> you enter, your answers
            and your score. We also note which link brought you to the quiz.
          </>,
          <>
            <strong>Messages.</strong> What you send us through the contact form, a question
            report or a request for teacher access, and your chats with V, our help assistant:
            what you type, V&rsquo;s replies, the page you asked from and any thumbs up or down
            you give. We hide any phone number or email you type there, and keep the rest to
            improve V, including to train it to answer better. When you are signed in, V may read
            your last few chats with it from the past 30 days so it can pick up where you left
            off; tapping Clear chat in V&rsquo;s window stops it using anything said before that.
          </>,
        ]}
      />

      <LegalH2>Payments</LegalH2>
      <LegalP>
        Payments are processed by <strong>Razorpay</strong>. Your card, UPI or bank details go
        straight to Razorpay; we never see or store them. Razorpay handles them under its own
        privacy policy.
      </LegalP>
      <LegalP>
        A payment in US dollars on intl.pyqvault.com may instead be processed by{" "}
        <strong>Paddle.com</strong>, our online reseller and the Merchant of Record for that
        order. Paddle receives your name, email address, country and payment details to take the
        payment and work out any sales tax, and handles them under its own privacy notice. It tells
        us your email address, country and what you bought, so we can give you the pass.
      </LegalP>

      <LegalH2>Why we collect it</LegalH2>
      <LegalList
        items={[
          "To run your account, grade your mocks and answer sheets, and show your progress.",
          "To give you premium access after you pay, and to handle refunds.",
          "To email you about your account: mock reports and how-to guides. Every such email has an unsubscribe link.",
          <>
            To contact you about exam preparation, courses and offers, only if you agreed to it
            by ticking a consent box (at a quiz, or when adding your mobile number).
          </>,
          "To send a weekly WhatsApp report, only if you turned it on. You can turn it off on your account page.",
          "To improve our questions and practice material.",
        ]}
      />

      <LegalH2>Who can see it</LegalH2>
      <LegalP>
        Your information is stored securely and is accessible only to authorised PYQ Vault
        staff. We do <strong>not</strong> sell your data. We use a
        few trusted providers to run the site — hosting and database (Vercel, Supabase), email
        delivery (Resend), payments (Razorpay, and Paddle for dollar payments on intl.pyqvault.com) and AI for checking answer sheets and for answering questions and working you type or photograph for V, our site helper (Anthropic; email addresses and phone numbers are removed first from what you type, and a photo is read as it is) — and they process data only to provide that
        service. We keep your information only as long as it is needed for the purposes above.
      </LegalP>

      <LegalH2>Your choices</LegalH2>
      <LegalP>
        You can ask us to stop contacting you, to correct your information, or to delete your
        account and data, at any time. Email <Mail /> or use the{" "}
        <Link href="/contact" className="text-brand-accent underline">
          contact page
        </Link>{" "}
        and we will act on your request. We may keep payment records where the law requires it.
      </LegalP>

      <LegalH2>Cookies, local storage and analytics</LegalH2>
      <LegalP>
        Signed-in accounts use a session cookie. We remember your chosen exam in a cookie, and
        your quiz name and mobile in your browser&rsquo;s local storage so you don&rsquo;t have
        to retype them. If you are not signed in, local storage also keeps which answers you
        have opened, to count your free answer reveals. Once those are used up we may show
        Google&rsquo;s own sign-in prompt, which loads from Google; Google shares your name and
        email with us only if you choose to continue. We count page visits ourselves: your
        browser&rsquo;s local storage keeps a random number that stands for this browser, and with
        each page you open we save the page, the site that sent you, your country and whether
        you use a phone, tablet or computer. We do not save your IP address or anything you
        type, and we use no advertising cookies. On the public and student pages we also use Microsoft Clarity,
        which sets its own cookies and records how a page is used (clicks, scrolling, and a
        replay of the screen with typed text masked) so we can see where a page confuses
        people. Clarity is never loaded on staff pages, and we do not send it your name,
        email or mobile number. You can clear cookies and local storage from your browser at
        any time.
      </LegalP>

      <LegalH2>Contact</LegalH2>
      <LegalP>
        Questions about this policy? Email <Mail />.
      </LegalP>
    </LegalPage>
  );
}
