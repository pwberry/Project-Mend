import { Calendar, ExternalLink, Music, Podcast, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

import mendFencesArtImage from "@/assets/news/mend_fences_art.png";
import projectMendLaunchImage from "@/assets/news/project_mend_launch.png";
import johnnyMoiraImage from "@/assets/news/johnny_moira.jpg";
import launchPartyImage from "@/assets/news/launch_party_2025.png";
import alexAndersonImage from "@/assets/news/alex_anderson.png";
import mendTeamImage from "@/assets/news/mend_team_2024.jpg";
import unitedWeEndRacismImage from "@/assets/news/united_we_end_racism.jpg";
import writingNewFuturesImage from "@/assets/news/writing_new_futures.jpg";
import whenIThinkOfFreedomImage from "@/assets/news/when_i_think_of_freedom.jpg";
import centralCurrentImage from "@/assets/news/central_current.jpg";
import prisonAndTimeImage from "@/assets/news/prison_and_time.png";
import marionTroyLaunchImage from "@/assets/news/marion_troy_launch.jpg";
import berryImage from "@/assets/news/berry_headshot2.png";
import groupImage from "@/assets/news/group_edited.png";
import folcsImage from "@/assets/news/folcs.png";
import nytImage from "@/assets/news/wade_bode_nyt.png";
import berryTroyWaerImage from "@/assets/news/berry_troy_waer.png";
import waerInterviewAudio from "@/assets/news/PROJECT MEND AUG 31 2026 WAER NEWS.wav";

import bigRhetoricalPodcast from "@/assets/news/instagram-big-rhetorical-podcast.png";
import aggrievedPodcast from "@/assets/news/instagram-nov26-cropped.jpg";
import jackSourceExpo from "@/assets/news/instagram-nov17-1.jpg";
import roryDavis from "@/assets/news/instagram-sep28-1.jpg";
import roryDavis2 from "@/assets/news/instagram-sep28-2.jpg";
import editorialYear from "@/assets/news/instagram-sep21-1.jpg";
import editorialYear2 from "@/assets/news/instagram-sep21-2.jpg";
import lenderFellowship from "@/assets/news/instagram-sep14-1.jpg";
import freedomPodcast from "@/assets/news/instagram-sep11-1.jpg";
import artisticNoise from "@/assets/news/instagram-aug31-1.jpg";
import artisticNoise2 from "@/assets/news/instagram-aug31-2.jpg";
import nytCelebration from "@/assets/news/instagram-aug29-1.jpg";
import suPrize from "@/assets/news/instagram-syracuse-prize-2.jpg";
import wsyrPrize from "@/assets/news/instagram-syracuse-prize.jpg";

import berryLeadershipImage from "@/assets/news/berry-leadership.webp";

interface Article {
  id: string;
  title: string;
  date: string;
  category:
    | "Featured"
    | "Client Stories"
    | "In The Media"
    | "Our News"
    | "Awards and Recognitions";
  excerpt: string;
  content: string;
  image?: string;
  imageAlt?: string;
  extraImages?: { src: string; alt: string }[];
  imageCredit?: string;
  titleHtml?: string;
  externalLinkLabel?: string;
  slug: string;
  featured: boolean;
  externalLink?: string;
  audioLink?: string;
  zoomRegistrationLink?: string;
  spotifyLink?: string;
  amazonLink?: string;
  appleLink?: string;
}

const articles: Article[] = [
  {
    id: "21",
    title: "Patrick W. Berry on The Big Rhetorical Podcast",
    titleHtml: "Patrick W. Berry on <em>The Big Rhetorical Podcast</em>",
    date: "December 15, 2026",
    category: "In The Media",
    excerpt: "Patrick W. Berry joins host Charles Woods for episode 213 of <em>The Big Rhetorical Podcast</em>.",
    content: "Patrick W. Berry joins host Charles Woods for episode 213 of <em>The Big Rhetorical Podcast</em>.\n\nCreated and hosted by Dr. Woods, the academic podcast features conversations with established and emerging scholars in rhetoric, composition, technical communication, and related fields.",
    slug: "patrick-berry-big-rhetorical-podcast",
    featured: true,
    image: bigRhetoricalPodcast,
    imageAlt: "The Big Rhetorical Podcast logo with a microphone.",
    externalLink: "https://pod.link/1476496174",
    externalLinkLabel: "Listen to The Big Rhetorical Podcast",
  },
  {
    id: "22",
    title: "Mend Fences: Aggrieved—How Prisons Suppress Reading and Writing",
    titleHtml: "<em>Mend Fences</em>: Aggrieved—How Prisons Suppress Reading and Writing",
    date: "November 26, 2026",
    category: "Our News",
    excerpt: "A new episode of <em>Mend Fences</em>, the Project Mend podcast, features formerly incarcerated author and organizer Stevie Wilson and Dr. Moira Marquis, a scholar of carceral censorship.",
    content: "A new episode of <em>Mend Fences</em>, the Project Mend podcast, features formerly incarcerated author and organizer Stevie Wilson and Dr. Moira Marquis, a scholar of carceral censorship.\n\nIn “Aggrieved: How Prisons Suppress Reading and Writing,” Wilson and Marquis explore how prisons restrict freedom of expression and how the appeals process can reinforce censorship rather than protect First Amendment rights. Their conversation invites us to think critically about censorship, literacy, freedom, and justice.\n\n<em>Mend Fences</em> is available on major podcast platforms.\n\nThank you to the students in WRT 302: Emerging Media and Public Impact, an Engaged Course at Syracuse University, who helped edit this podcast.",
    slug: "mend-fences-aggrieved",
    featured: true,
    image: aggrievedPodcast,
    imageAlt: "Announcement graphic for the Aggrieved episode of Mend Fences",
    imageCredit: "Art: Evan Bode",
    externalLink: "https://pod.link/1884876834",
    externalLinkLabel: "Listen to Mend Fences",
  },
  {
    id: "23",
    title: "Project Mend Intern Presents Art Against Incarceration",
    titleHtml: "Project Mend Intern Presents <em>Art Against Incarceration</em>",
    date: "November 17, 2026",
    category: "Our News",
    excerpt: "Congratulations to Project Mend intern Jack VanBeveren on presenting his research project, <em>Art Against Incarceration</em>, at Syracuse University’s SOURCE Fall Expo.",
    content: "Congratulations to Project Mend intern Jack VanBeveren on presenting his research project, <em>Art Against Incarceration</em>, at Syracuse University’s SOURCE Fall Expo.\n\nAt the intersection of visual art, activism, and the criminal legal system, Jack’s research examines how artists use creative expression to challenge mass incarceration and advocate for change. We are proud to celebrate his work.",
    slug: "jack-vanbeveren-art-against-incarceration",
    featured: true,
    image: jackSourceExpo,
    imageAlt: "Jack VanBeveren’s SOURCE Fall Expo research presentation",
  },
  {
    id: "24",
    title: "Rory Davis Shares Original Poetry with Project Mend",
    date: "September 28, 2026",
    category: "Our News",
    excerpt: "This week, Project Mend had the opportunity to hear from voices within our community, including Rory Davis, who shared her original poetry with our team.",
    content: "This week, Project Mend had the opportunity to hear from voices within our community, including Rory Davis, who shared her original poetry with our team.\n\nWe are grateful to everyone who continues to contribute their experiences and perspectives to Project Mend, and we look forward to continuing these conversations throughout the year.",
    slug: "rory-davis-poetry",
    featured: true,
    image: roryDavis,
    imageAlt: "Rory Davis during a visit to Project Mend",
    extraImages: [{src: roryDavis2, alt: "A second photograph from Rory Davis’s visit to Project Mend"}],
  },
  {
    id: "25",
    title: "Project Mend Begins a New Editorial Year",
    date: "September 21, 2026",
    category: "Our News",
    excerpt: "Project Mend’s editorial team came together for its first meeting of the new editorial year to review submissions, share ideas, and look ahead to the next issue of <em>Mend</em>.",
    content: "Project Mend’s editorial team came together for its first meeting of the new editorial year to review submissions, share ideas, and look ahead to the next issue of <em>Mend</em>.\n\nWe are excited for another year of storytelling and collaboration.",
    slug: "new-editorial-year-2026",
    featured: true,
    image: editorialYear,
    imageAlt: "Materials at the first Project Mend editorial meeting",
    extraImages: [{src: editorialYear2, alt: "A photograph from the Project Mend editorial meeting"}],
  },
  {
    id: "26",
    title: "Project Mend and the Lender Center for Social Justice",
    date: "September 14, 2026",
    category: "Our News",
    excerpt: "The 2026–28 Lender Student Fellowship invites Syracuse University students from any discipline to explore how storytelling, publishing, multimedia, and the humanities can contribute to social justice.",
    content: "The 2026–28 Lender Student Fellowship invites Syracuse University students from any discipline to explore how storytelling, publishing, multimedia, and the humanities can contribute to social justice.\n\nIn partnership with Project Mend, fellows will collaborate with community editors on writing, podcasting, multimedia production, community publishing, and public dialogue around incarceration.\n\nAn information session was announced for September 16 in Bowne Hall.",
    slug: "project-mend-lender-center-fellowship",
    featured: true,
    image: lenderFellowship,
    imageAlt: "Announcement of the 2026–28 Lender Student Fellowship information session",
    externalLink: "https://lendercenter.syr.edu/",
    externalLinkLabel: "Lender Center for Social Justice",
  },
  {
    id: "27",
    title: "Mend Fences: When I Think of Freedom…",
    titleHtml: "<em>Mend Fences</em>: When I Think of Freedom…",
    date: "September 11, 2026",
    category: "Our News",
    excerpt: "The second episode of <em>Mend Fences</em>, “When I Think of Freedom…,” is inspired by Marvin Wade’s essay “Getting Over the Mountain,” published in the 2023 issue of <em>Mend</em>.",
    content: "The second episode of <em>Mend Fences</em>, “When I Think of Freedom…,” is inspired by Marvin Wade’s essay “Getting Over the Mountain,” published in the 2023 issue of <em>Mend</em>.\n\nAfter spending 25 years in prison, Wade reflects on his journey toward freedom and what it means to rebuild a life after incarceration. His story invites us to think differently about justice, freedom, and the mountains people face.",
    slug: "mend-fences-when-i-think-of-freedom",
    featured: true,
    image: freedomPodcast,
    imageAlt: "Announcement graphic for When I Think of Freedom, the second episode of Mend Fences",
    externalLink: "https://pod.link/1884876834",
    externalLinkLabel: "Listen to Mend Fences",
  },
  {
    id: "20",
    title: "Project Mend speaks with WAER",
    date: "August 31, 2026",
    category: "In The Media",
    excerpt:
      "Troy White and Patrick W. Berry sat down with WAER on August 31 to discuss the project and the new year. Listen to the interview here.",
    content:
      "Troy White and Patrick W. Berry sat down with WAER on August 31 to discuss the project and the new year.",
    slug: "project-mend-speaks-with-waer",
    featured: true,
    image: berryTroyWaerImage,
    audioLink: waerInterviewAudio,
  },
  {
    id: "28",
    title: "Project Mend Visits Artistic Noise",
    date: "August 31, 2026",
    category: "Our News",
    excerpt: "Project Mend had the opportunity to visit a pop-up workshop hosted by Artistic Noise and Youth First Justice Co, celebrating the creativity and leadership of young people impacted by incarceration.",
    content: "Project Mend had the opportunity to visit a pop-up workshop hosted by Artistic Noise and Youth First Justice Co, celebrating the creativity and leadership of young people impacted by incarceration.\n\nWe saw the work of the authors of <em>No Kids In Prison</em> magazine and witnessed how art and storytelling can shape conversations around incarceration and justice. Thank you to the artists, organizers, and writers whose work makes this possible.",
    slug: "project-mend-artistic-noise",
    featured: true,
    image: artisticNoise,
    imageAlt: "Photograph from the Artistic Noise and Youth First Justice Co pop-up workshop",
    extraImages: [{src: artisticNoise2, alt: "A second photograph from the Artistic Noise and Youth First Justice Co workshop"}],
  },
  {
    id: "29",
    title: "Celebrating Prison and Time at The New York Times",
    titleHtml: "Celebrating <em>Prison and Time</em> at The New York Times",
    date: "August 29, 2026",
    category: "Our News",
    excerpt: "Marvin Wade and Evan Bode visited The New York Times to celebrate their film <em>Prison and Time</em>, created in collaboration with Project Mend.",
    content: "Marvin Wade and Evan Bode visited The New York Times to celebrate their film <em>Prison and Time</em>, created in collaboration with Project Mend.\n\nThe animated film, selected as a New York Times Op-Doc in May 2026, draws on Wade’s reflections on incarceration and time. Congratulations to Marvin and Evan on their remarkable collaboration.",
    slug: "celebrating-prison-and-time-nyt",
    featured: true,
    image: nytCelebration,
    imageAlt: "Marvin Wade and Evan Bode at The New York Times",
    externalLink: "https://www.nytimes.com/2026/05/27/opinion/america-incarceration-prison-time-film.html",
    externalLinkLabel: "Watch the film",
  },
  {
    id: "30",
    title: "Patrick W. Berry on Leadership: Try to See the Good in People",
    date: "June 17, 2026",
    category: "In The Media",
    excerpt: "Project Mend founder Patrick W. Berry is featured in a Syracuse.com leadership interview by M. Morelli. Berry reflects on creating spaces where people impacted by incarceration can share their experiences and creative work, following his recognition as the inaugural recipient of the Syracuse Prize.",
    content: "Project Mend founder Patrick W. Berry is featured in a Syracuse.com leadership interview by M. Morelli. Berry reflects on creating spaces where people impacted by incarceration can share their experiences and creative work, following his recognition as the inaugural recipient of the Syracuse Prize.",
    slug: "berry-on-leadership",
    featured: true,
    image: berryLeadershipImage,
    imageAlt: "Patrick W. Berry holding a Difference Maker T-shirt",
    externalLink: "https://www.syracuse.com/business/2026/06/project-mends-patrick-w-berry-on-leadership-try-to-see-the-good-in-people.html",
  },
  {
    id: "31",
    title: "Syracuse University Recognizes Project Mend’s Community-Engaged Writing Initiative",
    date: "May 28, 2026",
    category: "Awards and Recognitions",
    excerpt: "In Syracuse University Today, Dan Bernardi highlights Patrick W. Berry’s receipt of the inaugural $10,000 Syracuse Prize from CNY Arts in recognition of Project Mend.",
    content: "In Syracuse University Today, Dan Bernardi highlights Patrick W. Berry’s receipt of the inaugural $10,000 Syracuse Prize from CNY Arts in recognition of Project Mend.\n\nThe article explores the initiative’s paid publishing apprenticeships, the fourth issue of <em>Mend</em>, its experiential learning opportunities for Syracuse University students, and its expanding multimedia work.",
    slug: "syracuse-university-recognizes-project-mend",
    featured: true,
    image: suPrize,
    imageAlt: "CNY Arts graphic featuring members of Project Mend and a description of the initiative.",
    imageCredit: "Graphic: CNY Arts",
    externalLink: "https://news.syr.edu/2026/05/28/as-professor-recognized-for-community-engaged-writing-initiative/",
  },
  {
    id: "19",
    title: "Befriending Time Changed My Life",
    date: "May 27, 2026",
    category: "In The Media",
    excerpt:
      "In conversations about prison, people often mistake punishment for justice. Instead of investing in prevention, repair and healing, the carceral system often doubles down on violence. But it doesn’t have to be that way.",
    content:
      "In conversations about prison, people often mistake punishment for justice. Instead of investing in prevention, repair and healing, the carceral system often doubles down on violence. But it doesn’t have to be that way.",
    slug: "prison-and-time-in_ny_times",
    featured: true,
    image: nytImage,
    externalLink:
      "https://www.nytimes.com/2026/05/27/opinion/america-incarceration-prison-time-film.html?smid=fb-nytopinion&smtyp=cur&fbclid=IwY2xjawSKqGBleHRuA2FlbQIxMQBicmlkETE1ZVVnWHdmZkdvVUhYbk5pc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHnDyK-2oIm5zGimhx0E4h1_v5vA3M6XVejLhVeWg7MVt2t1oKzK6onKCmSdw_aem_n-OxChXRliwTpTJjGEwf0g",
  },
  {
    id: "32",
    title: "NewsChannel 9 Features Project Mend and the Inaugural Syracuse Prize",
    date: "May 16, 2026",
    category: "In The Media",
    excerpt: "Thank you to Quinn Youngs and Tim Fox of NewsChannel 9 for highlighting Patrick W. Berry’s receipt of the inaugural Syracuse Prize from CNY Arts.",
    content: "Thank you to Quinn Youngs and Tim Fox of NewsChannel 9 for highlighting Patrick W. Berry’s receipt of the inaugural Syracuse Prize from CNY Arts.\n\nThe story celebrates Project Mend’s work with incarcerated and formerly incarcerated writers and artists, including its literary journal, podcast, and film collaboration.",
    slug: "newschannel-9-syracuse-prize",
    featured: true,
    image: wsyrPrize,
    imageAlt: "CNY Arts graphic announcing Patrick W. Berry as the first Syracuse Prize winner.",
    imageCredit: "Graphic: CNY Arts",
    externalLink: "https://www.localsyr.com/community/tell-me-something-good/syracuse-professor-patick-berry-syracuse-prize/",
  },
  {
    id: "18",
    title: "More Recognition for Prison and Time",
    date: "May 5, 2026",
    category: "Awards and Recognitions",
    excerpt:
      "The Forum on Life, Culture, & Society (FOLCS) hosted the 13th Annual Awards Night for our International Short Film Competition on May 5, 2026. Held at the iconic Peter Norton Symphony Space, a landmark for arts and culture in New York City, the FOLCS Annual Awards Night is a celebration of storytelling that challenges, enlightens, and inspires. <em>Prison and Time</em> won third place in the competition.",
    content:
      "The Forum on Life, Culture, & Society (FOLCS) hosted the 13th Annual Awards Night for our International Short Film Competition on May 5, 2026. Held at the iconic Peter Norton Symphony Space, a landmark for arts and culture in New York City, the FOLCS Annual Awards Night is a celebration of storytelling that challenges, enlightens, and inspires. <em>Prison and Time</em> won third place in the competition.",
    slug: "prison-and-time-award",
    featured: true,
    image: folcsImage,
    externalLink:
      "https://folcs.org/past-event/folcs-international-short-film-competition-2026-13th-annual-awards-night/",
  },
  {
    id: "17",
    title: "Mend: Amplifying Voices, Honoring Stories and Creating Purpose",
    date: "April 29, 2026",
    category: "In The Media",
    excerpt:
      "Through student-involved publications, A&S writers and editors build career-ready skills and create work that reaches well beyond campus.",
    content:
      "Through student-involved publications, A&S writers and editors build career-ready skills and create work that reaches well beyond campus.",
    slug: "finding-purpose-in-writing",
    featured: true,
    image: groupImage,
    externalLink:
      "https://artsandsciences.syracuse.edu/news-all/news-2026/finding-purpose-in-writing",
  },
  {
    id: "16",
    title: "Patrick W. Berry Named Finalist for the Syracuse Prize",
    date: "April 22, 2026",
    category: "In The Media",
    excerpt:
      "Patrick W. Berry is named a finalist for the inaugural Syracuse Prize from CNY Arts. Read story by Ella Chan.",
    content:
      "Patrick W. Berry is named a finalist for the inaugural Syracuse Prize from CNY Arts. Read story by Ella Chan.",
    slug: "patrick-berry-syracuse-prize-finalist",
    featured: true,
    image: berryImage,
    externalLink:
      "https://www.syracuse.com/entertainment/2026/04/10000-syracuse-prize-on-the-line-cny-arts-announces-5-finalists.html",
  },
  {
    id: "15",
    title: "Latest Edition of Project Mend Explores Themes of Grieving, Surviving",
    date: "March 22, 2026",
    category: "In The Media",
    excerpt:
      "Thank you to Lily Zuckerman and the Daily Orange for writing this story on the Project Mend launch.",
    content: `Thank you to Lily Zuckerman and the Daily Orange for writing this story on the Project Mend launch.

While working as a receptionist at the Center for Community Alternatives, Sheela Grant was introduced to a platform that would finally allow her to share the story of her late sister, Cheryl, who was incarcerated for some of her life.`,
    slug: "latest-edition-project-mend-grieving-surviving",
    featured: true,
    image: marionTroyLaunchImage,
    externalLink:
      "https://dailyorange.com/2026/03/project-mend-incarcerated-voices/#google_vignette",
  },
  {
    id: "12",
    title: "Celebrating the 2026 Issue of Mend",
    date: "March 21, 2026",
    category: "Featured",
    excerpt:
      "Join us as we celebrate the fourth issue of <em>Mend</em> and showcase art and films that are now part of the Project Mend archive.",
    content: `We are thrilled to celebrate the fourth issue of <em>Mend</em>, showcasing the writing and art of people impacted by the criminal legal system.

At the event, we will celebrate the journal while also showcasing art and films that are now part of the Project Mend archive.`,
    slug: "celebrating-2026-issue-mend",
    featured: true,
    image: projectMendLaunchImage,
    zoomRegistrationLink:
      "https://syracuseuniversity.zoom.us/meeting/register/G9tomhACShySYQpOEELq9w",
  },
  {
    id: "13",
    title: "Project Mend Launches New Podcast Series: Mend Fences",
    date: "March 13, 2026",
    category: "Featured",
    excerpt:
      "Project Mend announces Mend Fences, a new podcast series extending the conversations emerging from the pages of Mend.",
    content: `Project Mend is pleased to announce the launch of <em>Mend Fences</em>, a new podcast series that extends the conversations emerging from the pages of <em>Mend</em> and the Project Mend digital archive.

In <em>Mend Fences</em>, editors and collaborators reflect on themes that appear in the journal and in the growing Project Mend archive. Through conversation and storytelling, the podcast explores the creative work of writers and artists who have been impacted by incarceration.

The first episode of <em>Mend Fences</em> was inspired by Rebekah Nilsen’s “Permission to Grieve,” which appears in the 2026 issue of <em>Mend</em>.

<em>Mend Fences</em> is available on major podcast platforms.`,
    slug: "mend-fences-podcast-launch",
    featured: true,
    image: mendFencesArtImage,
    spotifyLink:
      "https://open.spotify.com/show/78G3PLCIz4Hhhr9r6pnqmU",
    amazonLink:
      "https://music.amazon.com/podcasts/a91b8d75-168c-4d90-9bd5-0cbe5e264661/mend-fences",
    appleLink:
      "https://podcasts.apple.com/us/podcast/mend-fences/id1884876834",
  },
  {
    id: "14",
    title: "Is Writing Enough?",
    date: "February 23, 2026",
    category: "In The Media",
    excerpt:
      "Drew Murphy and Camren Wyche reflect on creativity and justice-impacted storytelling.",
    content:
      "Congratulations to Drew Murphy and Camren Wyche on their article “Is Writing Enough?” reflecting on a Humanities Center Syracuse Symposium event.",
    slug: "is-writing-enough",
    featured: true,
    image: johnnyMoiraImage,
    externalLink:
      "https://artsandsciences.syracuse.edu/writing-studies-rhetoric-and-composition/news/is-writing-enough/",
  },
  {
    id: "11",
    title: "Prison and Time",
    date: "November 23, 2025",
    category: "Awards and Recognitions",
    excerpt:
      "Congratulations to Marvin Wade and Evan Bode on their film Prison and Time.",
    content:
      "Prison and Time premiered in Auburn at the Seymour Library and later screened in London.",
    slug: "prison-and-time-2025",
    featured: true,
    image: prisonAndTimeImage,
    externalLink:
      "https://www.evanbode.net/project-mend/",
  },
  {
    id: "9",
    title: "Formerly incarcerated writers talk freedom at Auburn library",
    date: "November 13, 2025",
    category: "In The Media",
    excerpt:
      "The Seymour Library in Auburn hosted a reading featuring justice-impacted writers.",
    content:
      "The event highlighted writing and storytelling from people impacted by incarceration.",
    slug: "project-mend-at-auburn",
    featured: true,
    externalLink:
      "https://auburnpub.com/news/local/article_c919b805-e55b-476b-8519-ccbc0c065053.html",
  },
  {
    id: "6",
    title: "Writing New Futures",
    date: "November 11, 2025",
    category: "In The Media",
    excerpt:
      "Project Mend receives the 2025 Outstanding College-Community Partnership Award.",
    content:
      "The Coalition for Community Writing honored Project Mend for its collaborative work with justice-impacted communities.",
    slug: "writing-new-futures",
    featured: true,
    image: writingNewFuturesImage,
    externalLink:
      "https://artsandsciences.syracuse.edu/writing-studies-rhetoric-and-composition/news/writing-new-futures/",
  },
  {
    id: "7",
    title: "When I Think of Freedom...",
    date: "July 30, 2025",
    category: "In The Media",
    excerpt:
      "Alexis Kirkpatrick reflects on a public reading and creative workshop.",
    content:
      "The event showcased creative writing from individuals impacted by incarceration.",
    slug: "when-i-think-of-freedom",
    featured: true,
    image: whenIThinkOfFreedomImage,
    externalLink:
      "https://artsandsciences.syracuse.edu/writing-studies-rhetoric-and-composition/news/when-i-think-of-freedom/",
  },
  {
    id: "8",
    title:
      "How Project Mend is helping formerly incarcerated people tell their stories",
    date: "March 27, 2025",
    category: "In The Media",
    excerpt:
      "Central Current features Project Mend's work with formerly incarcerated individuals.",
    content:
      "Central Current highlights storytelling initiatives from Project Mend.",
    slug: "central-current-project-mend",
    featured: true,
    image: centralCurrentImage,
    externalLink:
      "https://centralcurrent.org/how-project-mend-is-helping-formerly-incarcerated-people-and-their-families-tell-their-stories/",
  },
  {
    id: "1",
    title: "Celebrating the 2025 Issue of Mend",
    date: "February 15, 2025",
    category: "Featured",
    excerpt:
      "Celebrating the third issue of Mend.",
    content:
      "The third issue of Mend highlights writing and art.",
    slug: "celebrating-2025-issue-mend",
    featured: true,
    image: launchPartyImage,
  },
  {
    id: "3",
    title: "Alex Anderson visits Project Mend",
    date: "September 19, 2024",
    category: "Our News",
    excerpt:
      "Alex Anderson from Reentry Theater of Harlem joined us to share insights.",
    content:
      "Alex Anderson spoke about theater, storytelling, and reentry programs.",
    slug: "alex-anderson-visit",
    featured: true,
    image: alexAndersonImage,
  },
  {
    id: "4",
    title: "Congratulations to Mend editor Ilhy Gomez Del Campo Rojas",
    date: "May 2024",
    category: "Client Stories",
    excerpt:
      "Celebrating the achievements of a Mend editor.",
    content:
      "Ilhy Gomez Del Campo Rojas continues to make meaningful contributions to the publication.",
    slug: "congratulations-ilhy-gomez",
    featured: true,
    image: mendTeamImage,
  },
  {
    id: "5",
    title: "United We End Racism Festival",
    date: "June 8, 2024",
    category: "Our News",
    excerpt:
      "Project Mend participated in the United We End Racism community festival.",
    content:
      "The festival highlighted community collaboration and storytelling.",
    slug: "united-we-end-racism-festival",
    featured: true,
    image: unitedWeEndRacismImage,
  },
];

const News = () => {
  const featuredArticles = articles.filter(
    (article) => article.featured
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="max-w-7xl mx-auto space-y-10">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-b pb-10"
            >
              <div className="flex flex-col items-center gap-2">
                <div className={article.extraImages?.length ? "grid grid-cols-2 gap-3 items-start w-full max-w-xl" : "flex justify-center w-full"}>
                  {article.image && (
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      className="max-w-xl w-full object-contain"
                    />
                  )}
                  {article.extraImages?.map((image) => (
                    <img key={image.src} src={image.src} alt={image.alt} className="w-full object-contain" />
                  ))}
                </div>
                {article.imageCredit && (
                  <p className="w-full max-w-xl text-xs text-muted-foreground">{article.imageCredit}</p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar size={14} />
                  <time>{article.date}</time>
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {article.titleHtml ? <span dangerouslySetInnerHTML={{ __html: article.titleHtml }} /> : article.title}
                </h3>

                {article.id === "12" ? (
                  <div className="text-muted-foreground leading-relaxed space-y-5">
                    <p>
                      We are thrilled to celebrate the fourth issue of{" "}
                      <em>Mend</em>, marking the fourth year of this
                      collaborative project showcasing the writing and art
                      of people impacted by the criminal legal system.
                    </p>

                    <p>
                      At the event, we will celebrate the journal while also
                      showcasing art and films that are now part of the
                      Project Mend archive.
                    </p>

                    <div className="rounded-lg border bg-muted/40 p-4 space-y-2 text-sm md:text-base">
                      <p>
                        <span className="font-semibold">Date:</span>{" "}
                        Saturday, March 21, 2026
                      </p>

                      <p>
                        <span className="font-semibold">Time:</span>{" "}
                        12:00 p.m. – 1:30 p.m.
                      </p>

                      <p>
                        <span className="font-semibold">
                          Location:
                        </span>{" "}
                        Art in the Atrium, 201 E Washington Street,
                        Syracuse, NY 13202
                      </p>

                      <p>
                        <span className="font-semibold">
                          Remote option:
                        </span>{" "}
                        Attend on Zoom
                      </p>
                    </div>

                    <p>
                      This gathering highlights the continued growth of
                      Project Mend and the powerful creative work of our
                      contributors and collaborators.
                    </p>

                    <p>This event will include a light lunch.</p>
                  </div>
                ) : article.audioLink ? (
                  <div className="text-muted-foreground leading-relaxed">
                    <p>
                      {article.content} Listen to the interview here.
                    </p>

                    <audio
                      controls
                      preload="metadata"
                      className="mt-5 w-full"
                    >
                      <source
                        src={article.audioLink}
                        type="audio/wav"
                      />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                ) : (
                  <div
                    className="text-muted-foreground leading-relaxed whitespace-pre-line"
                    dangerouslySetInnerHTML={{
                      __html: article.content,
                    }}
                  />
                )}

                {(article.spotifyLink ||
                  article.amazonLink ||
                  article.appleLink) && (
                  <div className="mt-6 flex gap-3 flex-wrap">
                    {article.spotifyLink && (
                      <Button
                        variant="outline"
                        onClick={() =>
                          window.open(
                            article.spotifyLink,
                            "_blank"
                          )
                        }
                      >
                        <Music size={16} className="mr-2" />
                        Spotify
                      </Button>
                    )}

                    {article.amazonLink && (
                      <Button
                        variant="outline"
                        onClick={() =>
                          window.open(
                            article.amazonLink,
                            "_blank"
                          )
                        }
                      >
                        <Headphones
                          size={16}
                          className="mr-2"
                        />
                        Amazon Music
                      </Button>
                    )}

                    {article.appleLink && (
                      <Button
                        variant="outline"
                        onClick={() =>
                          window.open(
                            article.appleLink,
                            "_blank"
                          )
                        }
                      >
                        <Podcast
                          size={16}
                          className="mr-2"
                        />
                        Apple Podcasts
                      </Button>
                    )}
                  </div>
                )}

                {article.externalLink && (
                  <div className="mt-6">
                    <Button
                      variant="outline"
                      onClick={() =>
                        window.open(
                          article.externalLink,
                          "_blank"
                        )
                      }
                    >
                      {article.externalLinkLabel || "Read More"}
                      <ExternalLink
                        size={16}
                        className="ml-2"
                      />
                    </Button>
                  </div>
                )}

                {article.zoomRegistrationLink && (
                  <div className="mt-6">
                    <Button
                      onClick={() =>
                        window.open(
                          article.zoomRegistrationLink,
                          "_blank"
                        )
                      }
                    >
                      Register for Zoom
                    </Button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
