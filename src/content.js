// Editable demonstration details. Set demo to false after confirming the schedule.
export const wedding = {
  first: "Sohan",
  second: "Esha",
  demo: true,
  date: "2027-01-12",
  localTime: "18:30",
  venue: "Royal Palace",
  address: "Samode, Jaipur, Rajasthan",
  mapQuery: " The Royal Palace Garden ,station rd , sehore, madhya pradesh, India",
};
export function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "T12:00:00Z"));
}
export const story = {
  title: "Our Story",
  introduction:
    "We met over two cups of chai and stayed long after the tea went cold. One Sunday walk turned into a hundred, and little by little our families began setting an extra place at the table. Now, as we take our wedding vows, we want the people who watched this story unfold to be there for its next chapter.",
  cards: [
    {
      title: "The first hello",
      image: "walk",
      alt: "A couple sharing a quiet moment among the trees",
      text: "One chance meeting, two cups of chai, and a conversation neither of us wanted to end.",
    },
    {
      title: "Side by side",
      image: "portrait",
      alt: "A couple walking along a tree-lined path",
      text: "Long walks became a Sunday ritual. Somewhere along the way, the person beside me started to feel like home.",
    },
    {
      title: "A new chapter",
      image: "promise",
      alt: "A bride and groom exchanging garlands beneath a palace arch",
      text: "Now we get to gather our favourite people and make the promise that begins our next chapter.",
    },
  ],
};
export const festivities = {
  title: "Wedding Festivities",
  introduction: "From the first aarti to the wedding vows, join us for five family celebrations.",
  cards: [
    {
      title: "Mata Pujan",
      date: "2027-01-08",
      time: "8:00 AM",
      image: "mata-pujan",
      alt: "A couple beside a flower-decorated shrine at Mata ki Chowki",
      text: "Join our families for aarti as we begin the celebrations with Maa’s blessings.",
    },
    {
      title: "Haldi",
      date: "2027-01-09",
      time: "10:00 AM",
      image: "turmeric",
      alt: "Bride wearing marigolds during her Haldi",
      text: "A morning of turmeric, marigolds and blessings. Wear a little yellow and come close.",
    },
    {
      title: "Mehendi",
      date: "2027-01-10",
      time: "3:00 PM",
      image: "henna",
      alt: "Intricate bridal mehendi and gold jewellery",
      text: "Join us for henna, afternoon chai and songs that everyone knows by heart.",
    },
    {
      title: "Sangeet",
      date: "2027-01-11",
      time: "7:00 PM",
      image: "dance",
      alt: "A couple dancing under the lights at their Sangeet",
      text: "An evening of music, family performances and one very full dance floor.",
    },
    {
      title: "Wedding",
      date: wedding.date,
      time: new Intl.DateTimeFormat("en-IN", {
        hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata",
      }).format(new Date(wedding.date + "T" + wedding.localTime + ":00+05:30")),
      image: "ceremony",
      alt: "Bride and groom beneath a floral mandap during their wedding ceremony",
      text: "Gather with us beneath the mandap as we take our pheras and begin our married life together.",
    },
  ],
};
