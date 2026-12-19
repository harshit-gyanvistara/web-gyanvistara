import { Button, Faq, GhostLink, Headline, Notes, Stats, Window } from "@/components/ds";
import { Toc } from "@/components/ds/interactive";
import { BoardsArt, DraftScene, EveningScene, ReviewArt, WorkspaceArt } from "@/components/ds/illustrations";
import Footer from "@/components/Footer";
import Samples from "@/components/Samples";
import SiteNav from "@/components/SiteNav";
import StickyCta from "@/components/StickyCta";
import WaitlistForm from "@/components/WaitlistForm";
import SectionScroll from "@/components/SectionScroll";
import { faq } from "@/lib/faq";

export const metadata = { alternates: { canonical: "/" } };

const I = ({ d }: { d: string }) => (
  <svg className="ds-icon" aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const P = {
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 21h15",
  file: "M6 3h9l3 3v15H6z M14 3v4h4 M9 12h6 M9 16h6",
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  note: "M5 4h14v12H8l-3 3z M9 9h6",
  pen: "M4 20l4-1L19 8l-3-3L5 16z",
  cal: "M8 2v4M16 2v4M3 8h18v13H3z M8 13l2 2 4-4",
  users: "M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M21 20v-2a4 4 0 0 0-3-3.9",
};

const tools: [keyof typeof P, string, string][] = [
  ["book", "Lesson plans", "Objectives, activities and assessment, structured by your teaching method."],
  ["file", "Question papers", "Set sections and weightage, get a paper with an answer key."],
  ["grid", "Worksheets", "Practice at the right level: support, core and stretch."],
  ["spark", "Activities", "Group or solo classroom activities in seconds."],
  ["note", "Summaries", "Turn long chapters into crisp notes."],
  ["cal", "Calendar & tasks", "Deadlines, events and to-dos in one place."],
  ["pen", "Writing assistant", "Circulars, remarks and parent messages, well phrased."],
  ["users", "Admin staff roster", "Principals see the roster and cover in one view."],
];

const why = [
  ["Get your evenings back", "Draft a lesson plan in about 2 minutes instead of an hour.", "bars"],
  ["Question papers, balanced", "Set papers by chapter, difficulty and marks, with answer keys.", ""],
  ["Made for India", "Aligned to your board, grade and syllabus, not a foreign template.", ""],
  ["Every child, every level", "Generate worksheet variants for support, core and stretch.", "dots"],
  ["One calm dashboard", "Calendar, tasks and deadlines together, no more lost messages.", ""],
  ["Run the school smoothly", "Admins manage the staff roster and cover in one view.", ""],
];

const evenings: [string, string, string][] = [
  ["6:30 pm", "Lesson plan for tomorrow", "60 min"],
  ["7:45 pm", "Three worksheet levels", "45 min"],
  ["8:30 pm", "Unit test paper and key", "90 min"],
  ["10:00 pm", "Chasing circulars and deadlines", "30 min"],
];

const audiences = [
  { who: "For teachers", h: "Your prep, done before the kettle boils.", pts: ["Lesson plans, worksheets and papers that follow your board and chapter", "Rewrite anything: simpler, harder, shorter, in Hindi", "Calendar and tasks beside your content, so nothing slips", "Parent messages and remarks in your own tone"] },
  { who: "For principals and admins", h: "A school that runs on one page.", pts: ["Staff roster and cover suggestions in a single view", "Consistent, well-structured material across classes", "See how the school is using the tool", "Onboard staff in minutes, no training day needed"] },
];

const rows: [string, string, string][] = [
  ["Follows your board, grade and chapter", "Yes", "Only if you write it into the prompt"],
  ["Structured lesson plans", "Built in", "You design the format each time"],
  ["Worksheets at three difficulty levels", "One click", "Repeated prompts"],
  ["Question papers with marks and answer key", "Built in", "Manual set-up and checking"],
  ["Calendar, tasks and staff roster", "Included", "Not included"],
  ["Prompt writing required", "None", "Every time"],
];

const trust = [
  ["You review everything", "Every draft opens in an editor. Nothing goes to a student until you say so. AI can make mistakes, and we design for that."],
  ["Your school's workspace", "Content stays within your school's workspace. We collect only what we need to run the product, and we never sell it."],
  ["Made for your syllabus", "Built around CBSE, ICSE and state boards, with English and Hindi, so drafts fit your classroom."],
  ["Teachers first", "It handles the paperwork, not the teaching. Your judgement and voice are the point."],
];

const next = [
  ["You join", "Tell us about your school. It takes about a minute."],
  ["We email you", "A short confirmation, then early-access details when your group opens."],
  ["We set you up", "We help set up your school's workspace and bring your staff on."],
];

const steps: { id: string; t: string; d: string; chips: string[] }[] = [
  { id: "pick", t: "Pick your class", d: "Choose board, grade, subject and chapter.", chips: ["CBSE", "Class 7", "Science", "Ch.6"] },
  { id: "goal", t: "Tell us the goal", d: "Lesson plan, worksheet, paper, activity or summary; add a note if you like.", chips: ["Lesson plan", "Worksheet", "Paper"] },
  { id: "draft", t: "AI drafts it", d: "A structured, curriculum-aware draft appears in seconds.", chips: ["Objectives", "Activities", "Assessment"] },
  { id: "refine", t: "Refine and personalise", d: "Edit, regenerate, adjust difficulty, use the writing assistant.", chips: ["Edit", "Regenerate", "Easier"] },
  { id: "teach", t: "Teach and track", d: "Export or print, schedule on the calendar, tick off tasks.", chips: ["Print", "Calendar", "Done"] },
];
const toc = steps.map((x): [string, string] => [x.id, x.t]);

function Evening({ title, rows, total }: { title: string; rows: [string, string, string][]; total: string }) {
  return (
    <Window title={title} note="Illustrative">
      <div className="ds-pad">
        <ul className="ds-log">
          {rows.map(([time, task, mins]) => <li key={time}><span>{time}</span><span>{task}</span><em>{mins}</em></li>)}
        </ul>
        <p className="ds-total">{total}</p>
      </div>
    </Window>
  );
}

export default function Home() {
  return (
    <>
      <SiteNav />
      <StickyCta />
      <SectionScroll />
      <main id="main">
        <div className="ds-wrap">
          <header className="ds-hero">
            <div>
              <p className="ds-kicker"><span className="ds-deva">ज्ञानविस्तारा</span> · AI teaching assistant for Indian schools</p>
              <Headline as="h1" first="Teach more." second="Prepare less." />
              <p className="ds-lead">Gyanvistara drafts lesson plans, worksheets and question papers for your board and chapter, and keeps calendars, tasks and the staff roster in one place, <b>so teachers get their evenings back and schools run smoother.</b></p>
              <div className="ds-actions">
                <Button href="/join">Join the waitlist</Button>
                <GhostLink href="/workflow">See how it works</GhostLink>
              </div>
              <p className="ds-note">Free to join · No credit card · CBSE, ICSE and state boards · English and Hindi · Classes 1–12</p>
              <Stats items={[["6", "content tools"], ["< 15s", "first draft (illustrative)"], ["3", "worksheet levels"], ["1", "school workspace"]]} />
            </div>
            <DraftScene />
          </header>

          <section className="ds-section" aria-label="The problem">
            <div className="ds-sectionhead">
              <Headline first="The school day ends at 3:30." second="The work doesn&apos;t." />
              <p className="ds-lead">Lesson plans, worksheets, papers, circulars. Teachers carry hours of unpaid prep home every night, and schools feel it in tired staff and uneven material.</p>
            </div>
            <div className="ds-pair">
              <Evening title="A typical evening" rows={evenings} total="About 3 hours 45 min of prep" />
              <Evening title="With Gyanvistara" total="About 35 min, and a calmer night" rows={[
                ["6:30 pm", "Pick class and topic, review the drafts", "15 min"],
                ["6:45 pm", "Edit, personalise, print or share", "20 min"],
                ["7:05 pm", "Done. The evening is yours.", ""],
              ]} />
            </div>
          </section>

          <section className="ds-section" id="features">
            <div className="ds-headblock">
              <Headline first="Everything a teacher prepares," second="done in minutes." />
              <p className="ds-lead">Every output is <b>fully editable</b> before it reaches a student.</p>
            </div>
            <ul className="ds-grid" style={{ ["--cols" as string]: 4 }}>
              {tools.map(([icon, t, d]) => <li key={t}><I d={P[icon]} /><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
            <Notes items={[
              ["Every board", "Drafts follow the board, class and chapter you pick.", <BoardsArt key="a" />],
              ["Always editable", "Nothing reaches a student until you approve it.", <ReviewArt key="a" />],
              ["One place", "Calendar, tasks and roster sit beside your content.", <WorkspaceArt key="a" />],
            ]} />
          </section>

          <section className="ds-section" id="workflow" aria-label="Workflow">
            <Headline first="From blank page to ready to teach" second="in five steps." />
            <div className="ds-doc">
              <Toc items={toc} />
              <div>
                {steps.map((x) => (
                  <section key={x.id} id={x.id} className="ds-block">
                    <h3 className="ds-heading">{x.t}</h3>
                    <p className="ds-text">{x.d}</p>
                    <ul className="ds-chips" aria-hidden>{x.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                  </section>
                ))}
              </div>
            </div>
          </section>

          <section className="ds-section" id="samples">
            <div className="ds-sectionhead">
              <Headline first="Real drafts," second="ready to refine." />
              <p className="ds-lead">Structured the way a teacher would write it. Here is what lands in your editor.</p>
            </div>
            <Samples />
          </section>

          <section className="ds-section" id="audience">
            <div className="ds-headblock"><Headline first="One product for the staff room" second="and the principal&apos;s office." /></div>
            <div className="ds-pair">
              {audiences.map((a) => (
                <Window key={a.who} title={a.who}>
                  <div className="ds-sample">
                    <h4>{a.h}</h4>
                    <ul className="ds-checks" style={{ paddingLeft: 0 }}>{a.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </Window>
              ))}
            </div>
          </section>

          <section className="ds-section" id="compare">
            <div className="ds-headblock"><Headline first="Built for teaching," second="not just chatting." /></div>
            <div className="ds-window ds-tablewrap">
              <table className="ds-table" aria-label="Gyanvistara compared with a generic AI chatbot">
                <thead><tr><th scope="col">What teachers need</th><th scope="col" className="us">Gyanvistara</th><th scope="col">Generic AI chatbot</th></tr></thead>
                <tbody>{rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td className="us">{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <section className="ds-section" id="why">
            <div className="ds-headblock"><Headline first="Six reasons" second="it fits your school." /></div>
            <ol className="ds-grid">
              {why.map(([t, d, v], k) => (
                <li key={t}>
                  <span className="ds-num">0{k + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  {v && <span className="ds-tag">Illustrative</span>}
                </li>
              ))}
            </ol>
            <p className="ds-caption">Illustrative figures, not measured results.</p>
          </section>

          <section className="ds-section" id="trust">
            <div className="ds-headblock"><Headline first="You stay" second="in control." /></div>
            <div className="ds-grid" style={{ ["--cols" as string]: 4 }}>
              {trust.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </section>

          <section className="ds-section ds-doc" id="faq" aria-label="Questions">
            <h2 className="ds-heading">Questions</h2>
            <div><Faq items={faq} /></div>
          </section>

          <section className="ds-join" id="join">
            <div>
              <Headline first="Bring Gyanvistara" second="to your school." />
              <p className="ds-lead" style={{ marginTop: 24 }}>Join the waitlist and be among the first to give your teachers their evenings back. <b>Free to join, no credit card.</b></p>
              <ol className="ds-steps">
                {next.map(([t, d]) => <li key={t}><div><h3>{t}</h3><p className="ds-text">{d}</p></div></li>)}
              </ol>
              <p className="ds-mute">Questions first? <a className="ds-link" href="mailto:harshit.gyanvistara@gmail.com">Email us</a>.</p>
              <EveningScene />
            </div>
            <WaitlistForm />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
