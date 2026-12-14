// Reference page: shows every component in the intended page order.
import type { Metadata } from "next";
import { Button, Faq, Footer, GhostLink, Headline, Nav, Notes, Stats, Status, Window } from "@/components/ds";
import { BoardsArt, DraftScene, EveningScene, ReviewArt, WorkspaceArt } from "@/components/ds/illustrations";
import { CopyBlock, Tabs, Toc } from "@/components/ds/interactive";

export const metadata: Metadata = { title: "Design system — Gyanvistara", robots: { index: false } };

const toc: [string, string][] = [["plan", "Plan a lesson"], ["paper", "Build a paper"], ["faq", "Questions"]];

function Drafts({ rows }: { rows: [string, string, "ok" | "info" | "warn" | undefined, string][] }) {
  return (
    <Window title="Today's drafts">
      <ul className="ds-rows">
        {rows.map(([name, cls, tone, state]) => <li key={name}><span>{name}</span><span className="ds-mute">{cls}</span><Status tone={tone}>{state}</Status></li>)}
      </ul>
    </Window>
  );
}

const drafts = (
  <Drafts rows={[
    ["Photosynthesis lesson", "Class 7 · Science", "ok", "ready"],
    ["Fractions worksheet", "Class 5 · Maths", "info", "drafting"],
    ["Unit test 2", "Class 9 · History", "warn", "needs review"],
    ["Parent circular", "All classes", undefined, "saved"],
  ]} />
);

export default function DesignSystemPage() {
  return (
    <div className="ds-wrap">
        <Nav
          brand="Gyanvistara"
          links={[["Product", "#product"], ["Workflow", "#plan"], ["Questions", "#faq"]]}
          end={<Button href="#start" size="sm">Join waitlist</Button>}
        />

        <header className="ds-hero">
          <div>
            <Headline as="h1" first="Teach more." second="Prepare less." />
            <p className="ds-lead">Gyanvistara drafts your lessons, worksheets and papers. <b>You review every one.</b> Your evenings stay yours.</p>
            <div className="ds-actions">
              <Button href="#start">Join the waitlist</Button>
              <GhostLink href="#plan">See how it works</GhostLink>
            </div>
            <p className="ds-note">CBSE, ICSE and state boards.</p>
            <Stats items={[["6", "content tools"], ["3", "worksheet levels"], ["1", "workspace"]]} />
          </div>
          <DraftScene />
        </header>

        <section className="ds-section" id="product">
          <div className="ds-sectionhead">
            <Headline first="One sentence in." second="A full draft out." />
            <p className="ds-lead">Say what you want to teach. Pick a format and edit what comes back.</p>
          </div>
          <Tabs label="Draft type" tabs={[
            { name: "Lesson plan", content: drafts },
            { name: "Worksheet", content: <Drafts rows={[["Support level", "8 questions", "ok", "ready"], ["Core level", "10 questions", "ok", "ready"], ["Stretch level", "6 questions", "info", "drafting"]]} /> },
            { name: "Question paper", content: <Drafts rows={[["Section A", "2 marks", "ok", "ready"], ["Section B", "3 marks", "warn", "needs review"]]} /> },
          ]} />
          <Notes items={[
            ["Every board", "Drafts follow the board, class and chapter you pick.", <BoardsArt key="a" />],
            ["Always editable", "Nothing reaches a student until you approve it.", <ReviewArt key="a" />],
            ["One place", "Calendar, tasks and roster sit beside your content.", <WorkspaceArt key="a" />],
          ]} />
        </section>

        <main className="ds-doc">
          <Toc items={toc} />
          <div>
            <section className="ds-block" id="plan">
              <h2 className="ds-heading">Plan a lesson</h2>
              <p className="ds-text">Name the <b>class and topic</b>. You get objectives, activities and an assessment.</p>
              <CopyBlock text="Plan a 40 minute Class 7 lesson on photosynthesis" />
            </section>
            <section className="ds-block" id="paper">
              <h2 className="ds-heading">Build a paper</h2>
              <p className="ds-text">Set sections and weightage, and get the <b>answer key</b> with it.</p>
              <CopyBlock text="Class 9 History, 40 marks, chapters 1 to 3, with answer key" />
            </section>
            <section className="ds-block" id="faq">
              <h2 className="ds-heading">Questions</h2>
              <Faq items={[
                ["Can I edit a draft?", "Yes. Every draft opens in an editor."],
                ["Does it work in Hindi?", "You can draft in English or Hindi."],
                ["Do I need to write prompts?", "No. Pick a class, a chapter and a format."],
              ]} />
            </section>
          </div>
        </main>

        <section className="ds-end" id="start">
          <div>
            <Headline first="Your evenings," second="given back." />
            <div className="ds-actions"><Button href="/#join">Join the waitlist</Button></div>
          </div>
          <EveningScene />
        </section>

        <Footer
          about={<>Gyanvistara<br />Made for teachers in India.</>}
          columns={[
            ["Product", [["Features", "#product"], ["Workflow", "#plan"]]],
            ["Company", [["About", "/about"], ["Contact", "/contact"]]],
            ["Legal", [["Privacy", "/privacy"], ["Terms", "/terms"]]],
          ]}
        />
    </div>
  );
}
