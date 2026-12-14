import { Button, Headline } from "@/components/ds";

export default function NotFound() {
  return (
    <main className="ds-nf">
      <Headline as="h1" first="404." second="This page went home early." />
      <p className="ds-mute">Let&apos;s get you back to class.</p>
      <Button href="/">Back to Gyanvistara</Button>
    </main>
  );
}
