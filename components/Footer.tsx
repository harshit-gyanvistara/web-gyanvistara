import Logo from "@/components/Logo";
import { Footer as DsFooter } from "@/components/ds";
import { ThemeControls } from "@/components/ds/interactive";

export default function Footer() {
  return (
    <div className="ds-wrap">
      <DsFooter
        about={
          <div className="ds-about">
            <span className="ds-brand"><Logo />Gyanvistara</span>
            <p>The AI teaching assistant for Indian schools. Teach more. Prepare less.</p>
            <div className="ds-social">
              <a href="https://www.instagram.com/gyanvistara.ai" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.facebook.com/share/19Kyf7PJpz/" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
        }
        columns={[
          ["Product", [["Features", "/#features"], ["Workflow", "/#workflow"], ["Samples", "/#samples"], ["FAQ", "/#faq"]]],
          ["Company", [["About", "/about"], ["Contact", "/contact"], ["Waitlist", "/#join"]]],
          ["Legal", [["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]]],
        ]}
      />
      <div className="ds-legalbar">
        <span>© {new Date().getFullYear()} Gyanvistara. Made for teachers in India.</span>
        <ThemeControls />
      </div>
    </div>
  );
}
