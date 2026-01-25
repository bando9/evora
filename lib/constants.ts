export interface EventType {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}
type EventsType = EventType[];

export const events: EventsType = [
  {
    image: "/images/event1.png",
    title: "Google I/O",
    slug: "google-io",
    location: "Mountain View, USA",
    date: "May 2025",
    time: "09:00 – 17:00",
  },
  {
    image: "/images/event2.png",
    title: "Apple WWDC",
    slug: "apple-wwdc",
    location: "Cupertino, USA",
    date: "June 2025",
    time: "10:00 – 18:00",
  },
  {
    image: "/images/event3.png",
    title: "Microsoft Build",
    slug: "microsoft-build",
    location: "Seattle, USA",
    date: "May 2025",
    time: "09:00 – 17:00",
  },
  {
    image: "/images/event4.png",
    title: "AWS re:Invent",
    slug: "aws-reinvent",
    location: "Las Vegas, USA",
    date: "December 2025",
    time: "08:00 – 18:00",
  },
  {
    image: "/images/event5.png",
    title: "JSConf",
    slug: "jsconf",
    location: "Berlin, Germany",
    date: "July 2025",
    time: "09:00 – 17:00",
  },
];
