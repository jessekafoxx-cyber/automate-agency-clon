import { Scribble } from "./Scribble";

const QUOTES_ROW_1 = [
  { text: '"It all has to pass through me."', tone: "light" },
  { text: '"There\'s kind of stuff everywhere."', tone: "dark" },
];
const QUOTES_ROW_2 = [{ text: '"I just got dragged back in."', tone: "light" }];
const QUOTES_ROW_3 = [
  { text: '"I\'ve paid three or four different people for video editing."', tone: "light" },
];
const QUOTES_ROW_4 = [{ text: '"I don\'t have time off."', tone: "dark" }];
const QUOTES_ROW_5 = [
  { text: '"All things web and automation makes my head hurt."', tone: "light" },
];

const ALL_ROWS = [QUOTES_ROW_1, QUOTES_ROW_2, QUOTES_ROW_3, QUOTES_ROW_4, QUOTES_ROW_5];

const MONDAY_NOTES = [
  { text: "Edit that video from last week", tone: "bg-brand/30", rot: "-rotate-2" },
  { text: "Post something on socials", tone: "bg-brand/20", rot: "rotate-[1.5deg]" },
  { text: "Check the ads", tone: "bg-sky/25", rot: "-rotate-1" },
  { text: "Send the newsletter", tone: "bg-brand/25", rot: "rotate-2" },
  { text: "Fix the website on mobile", tone: "bg-muted", rot: "-rotate-[1.5deg]" },
  { text: "Follow up last week's leads", tone: "bg-sky/20", rot: "rotate-1" },
];

const MONDAY_DONE = [
  "Your video edited, captioned and posted",
  "Ads checked and adjusted",
  "Newsletter written in your voice",
  "Leads followed up",
];

export function ObjectionsSection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Sound like you?
        </h2>
        <div className="mt-10 flex flex-col items-start gap-3">
          {ALL_ROWS.map((row, i) => (
            <div key={i} className="flex flex-wrap gap-3">
              {row.map((q) => (
                <span
                  key={q.text}
                  className={
                    q.tone === "dark"
                      ? "rounded-full bg-ink px-6 py-3 text-lg font-semibold text-primary-foreground"
                      : "rounded-full bg-cream px-6 py-3 text-lg font-semibold text-foreground"
                  }
                >
                  {q.text}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-xl text-muted-foreground">
          Owners say these to us every week. AI can take a lot of it off you now. Setting it up so
          you can trust it is our job.
        </p>
      </section>

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground">
            Picture Monday morning with most of the list{" "}
            <span className="relative inline-block">
              already done.
              <Scribble />
            </span>
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-background p-8">
              <h3 className="text-2xl font-bold text-foreground">Monday now</h3>
              <p className="mt-2 text-muted-foreground">
                You open the laptop and it all lands at once.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {MONDAY_NOTES.map((n) => (
                  <span
                    key={n.text}
                    className={`rounded-md px-3 py-2 text-sm font-medium text-foreground shadow-sm ${n.tone} ${n.rot}`}
                  >
                    {n.text}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-background p-8">
              <h3 className="text-2xl font-bold text-foreground">Monday with AI doing the work</h3>
              <p className="mt-2 text-muted-foreground">
                A short briefing is waiting. A few things need your eye.
              </p>
              <ul className="mt-8 space-y-4">
                {MONDAY_DONE.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full bg-success"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
                <li className="flex items-center gap-3 text-foreground">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-foreground"
                    aria-hidden="true"
                  />
                  Two things for you to decide
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
