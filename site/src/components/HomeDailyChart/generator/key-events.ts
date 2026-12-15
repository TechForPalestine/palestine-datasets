/**
 * Key dated events plotted as markers on the homepage chart.
 *
 * Each entry must line up with a `report_date` in the daily casualties series
 * (any date missing from the series is dropped at generate time). Keep the
 * list chronological, the `title` short enough to headline a tooltip, and the
 * `detail` to a single factual sentence — the point is to put the day's
 * numbers in context, not to narrate the war.
 *
 * Markers that would collide are thinned out per-viewport by the generator,
 * so adding a closely-spaced entry degrades gracefully: the marker may be
 * dropped on the narrow chart, but scrubbing onto the date still surfaces it.
 */
export type KeyEvent = {
  /** YYYY-MM-DD, matching a report_date in casualties_daily */
  date: string;
  title: string;
  detail: string;
};

export const keyEvents: KeyEvent[] = [
  {
    date: "2023-10-07",
    title: "Attack on southern Israel",
    detail:
      "Hamas leads an attack from Gaza killing about 1,200 people and taking over 240 hostages. Israel begins attacks and cuts off water, food, fuel and electricity to Gaza.",
  },
  {
    date: "2023-10-27",
    title: "Ground invasion begins",
    detail: "Israeli forces launch a ground invasion of the Gaza Strip.",
  },
  {
    date: "2023-11-24",
    title: "First truce",
    detail:
      "A week-long truce and captive-prisoner exchange begins. Fighting resumes on December 1.",
  },
  {
    date: "2023-12-29",
    title: "Genocide case filed at the ICJ",
    detail:
      "South Africa files a case against Israel at the International Court of Justice alleging acts of genocide.",
  },
  {
    date: "2024-01-26",
    title: "ICJ orders provisional measures",
    detail:
      "The court finds it plausible that Israel's actions amount to genocide and orders measures to prevent them.",
  },
  {
    date: "2024-02-15",
    title: "Nasser hospital raid",
    detail:
      "After a weeks-long siege, Israeli forces storm Nasser Medical Complex in Khan Younis, the largest hospital in southern Gaza, forcing it out of service.",
  },
  {
    date: "2024-02-29",
    title: "The flour massacre",
    detail: "Over 100 Palestinians are killed near Gaza City while waiting for food aid.",
  },
  {
    date: "2024-03-18",
    title: "Al-Shifa hospital raid",
    detail: "Israeli forces begin a two-week raid on Gaza's largest hospital complex.",
  },
  {
    date: "2024-05-06",
    title: "Rafah offensive",
    detail:
      "Israel orders eastern Rafah to evacuate and takes the crossing into Egypt, closing a main aid route.",
  },
  {
    date: "2024-09-17",
    title: "Pager attacks in Lebanon",
    detail:
      "Pagers used by Hezbollah members explode across Lebanon in homes, shops and streets, wounding over 3,000 and killing dozens over two days, including at least two children; the attacks are widely attributed to Israel.",
  },
  {
    date: "2024-10-01",
    title: "Ground invasion of Lebanon",
    detail:
      "Israeli forces begin what the military calls limited, targeted ground raids in southern Lebanon, after weeks of airstrikes.",
  },
  {
    date: "2024-10-06",
    title: "Siege of northern Gaza",
    detail:
      "A renewed offensive seals off Jabalia and the northern towns, cutting them off for months.",
  },
  {
    date: "2024-11-21",
    title: "ICC arrest warrants",
    detail:
      "The International Criminal Court issues arrest warrants for Israel's prime minister and former defence minister.",
  },
  {
    date: "2024-11-27",
    title: "Lebanon ceasefire",
    detail:
      "A ceasefire between Israel and Hezbollah takes effect, though Israeli strikes on Lebanon continue.",
  },
  {
    date: "2024-12-27",
    title: "Kamal Adwan hospital raid",
    detail:
      "Israeli forces storm and burn Kamal Adwan Hospital in Beit Lahia, detaining its director and putting northern Gaza's last major hospital out of service.",
  },
  {
    date: "2025-01-19",
    title: "Ceasefire takes effect",
    detail: "A ceasefire and captive-prisoner exchange deal pauses the fighting.",
  },
  {
    date: "2025-03-02",
    title: "All aid blocked",
    detail: "Israel halts every shipment of aid into Gaza, beginning a total blockade.",
  },
  {
    date: "2025-03-18",
    title: "Ceasefire collapses",
    detail: "Israel resumes large-scale strikes across Gaza, ending the January ceasefire.",
  },
  {
    date: "2025-05-27",
    title: "Aid moves to militarised sites",
    detail:
      "Distribution shifts to a handful of Gaza Humanitarian Foundation sites; killings of people seeking aid climb steeply from here.",
  },
  {
    date: "2025-08-22",
    title: "Famine confirmed",
    detail: "The IPC declares famine in Gaza governorate, the first ever confirmed in the region.",
  },
  {
    date: "2025-10-10",
    title: "Ceasefire takes effect",
    detail:
      "A US-brokered ceasefire begins and the remaining living hostages are released days later.",
  },
  {
    date: "2026-03-02",
    title: "Renewed war in Lebanon",
    detail:
      "After Hezbollah fires on Israel during the US-Israel war on Iran, Israel strikes across Lebanon, including Beirut.",
  },
  {
    date: "2026-11-12",
    title: "Nasser Hospital struck",
    detail:
      "A strike on the surgical wing of Khan Younis's Nasser Hospital kills six people, including a surgeon and a child.",
  },
  {
    date: "2026-11-27",
    title: "MSF staff killed",
    detail:
      "A drone strike at a Doctors Without Borders (MSF) clinic in Gaza City kills two of its staff.",
  },
  {
    date: "2026-12-02",
    title: "Winter floods",
    detail:
      "Heavy rains in November and December damage over 40,000 shelters and kill civilians, including a child who drowned near Khan Younis.",
  },
];
