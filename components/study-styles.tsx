export function StudyStyles() {
  return <style>{`/* Calm study style (from the student-site Space): dark teal sidebar, soft study colors */
.study-scope {
  --background: #F6F4EE;
  --foreground: #17252B;
  --card: #ffffff;
  --card-foreground: #17252B;
  --primary: #0E4A4F;
  --primary-foreground: #ffffff;
  --muted: #e8efec;
  --muted-foreground: #5b6b66;
  --border: #E2DED2;
  --ring: #14707A;
  background: #F6F4EE;
  color: #17252B;
}
.reveal {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.is-visible {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}
`}</style>
}
