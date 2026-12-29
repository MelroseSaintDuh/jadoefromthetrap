/**
 * Live shows and public appearances.
 *
 * Only dated events with a public source are listed. Each summary repeats what
 * the source post states. It does not add a venue address, a ticket link or any
 * agency or management relationship beyond "performing live for".
 */

export interface ShowEvent {
  slug: string;
  /** Performance date (ISO). */
  date: string;
  /** Date of the source post (ISO). */
  announcedDate: string;
  city: string;
  title: string;
  /** One-line billing as stated in the source post. */
  billing: string;
  /** Long date as written in the source post. */
  dateLabel: string;
  /** Announcement date in long form. */
  announcedLabel: string;
  summary: string;
  /** Credits stated in the source post. */
  credits: string[];
  sourceLabel: string;
  sourceUrl: string;
}

export const SHOWS: ShowEvent[] = [
  {
    slug: "brooklyn-2027-01-07",
    date: "2027-01-07",
    announcedDate: "2026-12-26",
    city: "Brooklyn, NY",
    title: "Live in Brooklyn, NY",
    billing: "Performing live for @mor.bookingsagency",
    dateLabel: "Thursday, 7 January 2027",
    announcedLabel: "26 December 2026",
    summary:
      "JadoeFromTheTrap will perform live in Brooklyn, NY for @mor.bookingsagency on Thursday, 7 January 2027 at @patsypavillion. The post credits @lifeofsmorris with the booking, alongside @mor.bookingsagency. It lists a special appearance by @lifeofsmorris, @__kitkatkait, @yunnostra and more, and is sponsored by @soundestatestudios. For performance interest, the post points to @mor.bookingsagency or @lifeofsmorris.",
    credits: [
      "Performing live for @mor.bookingsagency on Thursday, 7 January 2027",
      "Venue named in the post: @patsypavillion",
      "Booking credited to @lifeofsmorris, alongside @mor.bookingsagency",
      "Special appearance by @lifeofsmorris, @__kitkatkait, @yunnostra and more",
      "Sponsored by @soundestatestudios",
    ],
    sourceLabel: "Instagram (@smackerz_official)",
    sourceUrl: "https://www.instagram.com/smackerz_official/p/DhbS8Lrv3QK/",
  },
];

export const UPCOMING_SHOW: ShowEvent | undefined = SHOWS[0];
