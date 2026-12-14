import Logo from "@/components/Logo";
import { Button, Nav } from "@/components/ds";

export default function SiteNav() {
  return (
    <>
      <a href="#main" className="ds-skip">Skip to content</a>
      <div className="ds-wrap">
        <Nav
          brand={<><Logo />Gyanvistara</>}
          links={[["Features", "/#features"], ["Workflow", "/#workflow"], ["Samples", "/#samples"], ["Why us", "/#why"], ["FAQ", "/#faq"], ["About", "/about"]]}
          end={<Button href="/#join" size="sm">Join waitlist</Button>}
        />
      </div>
    </>
  );
}
