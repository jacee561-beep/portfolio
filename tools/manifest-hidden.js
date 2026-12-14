// Pieces Jacob chose NOT to show (review Dec 14, 2026). NOT deployed (outside public/). Move a block back into public/assets/manifest.js (and drop hide: true) to show it again.
const HIDDEN_REELS = [
  {
    id: "cwk-intro", hide: true,
    category: "podcast",
    client: "Coffee with Kelly",
    title: "Show Open",
    blurb: "Title sequence and intro package for the show.",
    orientation: "landscape", accent: "#f4ac5d", w: 1920, h: 1080, dur: "0:13"
  },
  {
    id: "cwk-reel", hide: true,
    category: "podcast",
    client: "Coffee with Kelly",
    title: "Episode Highlight",
    blurb: "Landscape highlight cut for cross-platform posting.",
    orientation: "landscape", accent: "#5606e5", w: 1920, h: 1080, dur: "0:32"
  },
  {
    id: "patricia-heaton", hide: true,
    category: "interviews",
    client: "ITE Gala",
    title: "Patricia Heaton — Interview",
    blurb: "Red-carpet-style interview coverage from a gala event.",
    orientation: "landscape", accent: "#0672e5", w: 1920, h: 1080, dur: "0:25"
  },
  {
    id: "ite-gala-interview1", hide: true,
    category: "interviews",
    client: "ITE Gala",
    title: "Guest Interview",
    blurb: "4K multi-cam interview coverage from a nonprofit gala.",
    orientation: "landscape", accent: "#e53406", w: 1920, h: 1080, dur: "1:12"
  },
  {
    id: "khs-logo-intro", hide: true,
    category: "motion",
    client: "Khanna House Studios",
    title: "Studio Logo Bumper",
    blurb: "Motion logo bumper used to open his own studio's work.",
    orientation: "landscape", accent: "#b63535", w: 1920, h: 1080, dur: "0:01"
  },
  {
    id: "wellness-lower-third",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — Consulting",
    blurb: "Animated lower-third graphic package for a medical explainer series.",
    orientation: "landscape", accent: "#1af928", w: 1920, h: 1080, dur: "0:12"
  },
  {
    id: "depot-reel-t1", hide: true,
    category: "social",
    client: "The Unordinary Depot",
    title: "T1 Train Horn — Product Reel",
    blurb: "My own product line. Launch reel for a 3D-printed train horn: real blast in sync, product photos, price card.",
    role: "Edit, motion graphics, product photos",
    year: "2026",
    orientation: "portrait", accent: "#c2301f", w: 720, h: 1280, dur: "0:19"
  },
  {
    id: "depot-reel-bells", hide: true,
    category: "social",
    client: "The Unordinary Depot",
    title: "Bells 1, 2, 3 — Product Reel",
    blurb: "My own product line. Three horn bells side by side: 3D renders from the CAD files, each over its own recording.",
    role: "Edit, motion graphics, 3D renders",
    year: "2026",
    orientation: "portrait", accent: "#c2301f", w: 720, h: 1280, dur: "0:19"
  },
  {
    id: "depot-reel-brand", hide: true,
    category: "social",
    client: "The Unordinary Depot",
    title: "Printed in Lake Worth — Brand Reel",
    blurb: "My own product line. Brand reel: product photos and a 3D render cut to real blasts.",
    role: "Edit, motion graphics, product photos",
    year: "2026",
    orientation: "portrait", accent: "#c2301f", w: 720, h: 1280, dur: "0:20"
  },
  {
    id: "mm-29-1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 29 — Clip 1",
    blurb: "Podcast episode highlight cut for social.",
    orientation: "portrait", accent: "#e50675", w: 1080, h: 1920, dur: "0:41"
  },
  {
    id: "mm-29-2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 29 — Clip 2",
    blurb: "Podcast episode highlight cut for social.",
    orientation: "portrait", accent: "#b66335", w: 1080, h: 1920, dur: "0:20"
  },
  {
    id: "mm-28-1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 28 — Clip 1",
    blurb: "Podcast episode highlight cut for social.",
    orientation: "portrait", accent: "#b66435", w: 1080, h: 1920, dur: "0:47"
  },
  {
    id: "mm-28-2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 28 — Clip 2",
    blurb: "Podcast episode highlight cut for social.",
    orientation: "portrait", accent: "#b65f35", w: 1080, h: 1920, dur: "0:45"
  },
  {
    id: "mark-shoot-reel", hide: true,
    category: "podcast",
    client: "Mark",
    title: "Interview Reel",
    blurb: "Interview-format highlight reel cut for social.",
    orientation: "portrait", accent: "#e5062a", w: 1080, h: 1920, dur: "0:26"
  },
  {
    id: "tithing-tree-reel1", hide: true,
    category: "nonprofit",
    client: "Tithing Tree",
    title: "Reel — Future In Our Hands",
    blurb: "Nonprofit fundraising campaign reel.",
    orientation: "portrait", accent: "#d68473", w: 1080, h: 1920, dur: "0:22"
  },
  {
    id: "tithing-tree-reel2", hide: true,
    category: "nonprofit",
    client: "Tithing Tree",
    title: "Reel — Rediscovering Our Power",
    blurb: "Nonprofit fundraising campaign reel.",
    orientation: "portrait", accent: "#ebcc1e", w: 1080, h: 1920, dur: "0:33"
  },
  {
    id: "people-of-purpose-recap", hide: true,
    category: "nonprofit",
    client: "People of Purpose",
    title: "Walk In My Shoes — Event Recap",
    blurb: "Nonprofit fundraising-event recap video.",
    orientation: "landscape", accent: "#e1220a", w: 1920, h: 1080, dur: "1:46"
  },
  {
    id: "ite-gala-interview2", hide: true,
    category: "interviews",
    client: "ITE Gala",
    title: "Guest Interview II",
    blurb: "4K multi-cam interview coverage from a nonprofit gala.",
    orientation: "landscape", accent: "#e5ce06", w: 1920, h: 1080, dur: "0:28"
  },
  {
    id: "ite-gala-interview3", hide: true,
    category: "interviews",
    client: "ITE Gala",
    title: "Guest Interview III",
    blurb: "4K multi-cam interview coverage from a nonprofit gala.",
    orientation: "landscape", accent: "#d0e506", w: 1920, h: 1080, dur: "0:45"
  },
  {
    id: "elite-interview", hide: true,
    category: "social",
    client: "Elite Oral Surgery",
    title: "Patient Interview",
    blurb: "Branded interview clip for a dental/medical practice.",
    orientation: "landscape", accent: "#799bd8", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "elite-c0155", hide: true,
    category: "social",
    client: "Elite Oral Surgery",
    title: "Practice Feature",
    blurb: "Branded feature clip for a dental/medical practice.",
    orientation: "landscape", accent: "#cb894d", w: 1920, h: 1080, dur: "0:07"
  },
  {
    id: "elite-broll-1", hide: true,
    category: "social",
    client: "Elite Oral Surgery",
    title: "Office B-Roll",
    blurb: "Color-corrected office b-roll for a dental/medical practice.",
    orientation: "landscape", accent: "#b68435", w: 1920, h: 1080, dur: "0:01"
  },
  {
    id: "elite-room-broll", hide: true,
    category: "social",
    client: "Elite Oral Surgery",
    title: "Room B-Roll",
    blurb: "Color-corrected office b-roll for a dental/medical practice.",
    orientation: "landscape", accent: "#cc8b50", w: 1920, h: 1080, dur: "0:07"
  },
  {
    id: "jenilee-reel1", hide: true,
    category: "social",
    client: "Jenilee Lash",
    title: "Branded Reel",
    blurb: "Vertical branded social reel for a beauty business.",
    orientation: "portrait", accent: "#dc9274", w: 1080, h: 1920, dur: "0:51"
  },
  {
    id: "jenilee-reel2", hide: true,
    category: "social",
    client: "Jenilee Lash",
    title: "Branded Reel II",
    blurb: "Vertical branded social reel for a beauty business.",
    orientation: "portrait", accent: "#d0795e", w: 1080, h: 1920, dur: "0:51"
  },
  {
    id: "ceod-logo",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "CEO Discovery",
    title: "Logo Animation",
    blurb: "Custom brand logo animation.",
    orientation: "portrait", accent: "#56fbfb", w: 1080, h: 1920, dur: "0:04"
  },
  {
    id: "dk-intro", hide: true,
    category: "motion",
    client: "Dwayne Kerrigan",
    title: "Podcast Intro Animation",
    blurb: "Animated title sequence for a podcast.",
    orientation: "landscape", accent: "#b63575", w: 1184, h: 688, dur: "0:36"
  },
  {
    id: "dk-outro", hide: true,
    category: "motion",
    client: "Dwayne Kerrigan",
    title: "Podcast Outro Animation",
    blurb: "Animated outro graphic for a podcast.",
    orientation: "landscape", accent: "#e50675", w: 1184, h: 688, dur: "1:08"
  },
  {
    id: "khs-intro-loop", hide: true,
    category: "motion",
    client: "Khanna House Studios",
    title: "Studio Intro Loop",
    blurb: "Motion intro loop for his own studio brand.",
    orientation: "landscape", accent: "#c74f3f", w: 1920, h: 1080, dur: "1:02"
  },
  {
    id: "sparked-notification",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "Sparked",
    title: "Notification Animation",
    blurb: "Short UI-notification motion graphic.",
    orientation: "landscape", accent: "#e606ac", w: 1920, h: 1080, dur: "0:02"
  },
  {
    id: "sparked-spark-mark",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "Sparked",
    title: "Spark Mark Animation",
    blurb: "Short animated brand mark.",
    orientation: "landscape", accent: "#0859e3", w: 1920, h: 1080, dur: "0:02"
  },
  {
    id: "sparked-logo-sting", hide: true,
    category: "motion",
    client: "Sparked",
    title: "Logo Sting",
    blurb: "Short animated logo sting.",
    orientation: "landscape", accent: "#b63535", w: 1280, h: 720, dur: "0:04"
  },
  {
    id: "wellness-lt-vitals",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — Vitals",
    blurb: "Animated lower-third graphic from a medical explainer series.",
    orientation: "landscape", accent: "#3535b6", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "wellness-lt-xray",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — X-Ray",
    blurb: "Animated lower-third graphic from a medical explainer series.",
    orientation: "landscape", accent: "#0606e5", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "wellness-lt-ecg",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — ECG",
    blurb: "Animated lower-third graphic from a medical explainer series.",
    orientation: "landscape", accent: "#0606e5", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "wellness-lt-bloodwork",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — Bloodwork",
    blurb: "Animated lower-third graphic from a medical explainer series.",
    orientation: "landscape", accent: "#0606e5", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "wellness-lt-physical",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — Physical Exam",
    blurb: "Animated lower-third graphic from a medical explainer series.",
    orientation: "landscape", accent: "#0606e5", w: 1920, h: 1080, dur: "0:06"
  },
  {
    id: "wellness-lt-text", hide: true,
    category: "motion",
    client: "365 Wellness",
    title: "Lower Third — Title Card",
    blurb: "Animated lower-third title card graphic.",
    orientation: "landscape", accent: "#bc3636", w: 1164, h: 476, dur: "0:02"
  },
  {
    id: "hona-open", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Awards Show Open",
    blurb: "Title sequence opening a nonprofit awards ceremony.",
    orientation: "landscape", accent: "#087fe2", w: 1280, h: 720, dur: "4:47"
  },
  {
    id: "hona-generic", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Ceremony Package",
    blurb: "Generic award segment built for the live ceremony.",
    orientation: "landscape", accent: "#087fe2", w: 1280, h: 720, dur: "4:47"
  },
  {
    id: "hona-sponsors", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Sponsor Reel",
    blurb: "Sponsor recognition reel played during the ceremony.",
    orientation: "landscape", accent: "#2ca6fa", w: 1280, h: 720, dur: "2:44"
  },
  {
    id: "hona-lifetime", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Lifetime Achievement — Nominees",
    blurb: "Nominee package for the Lifetime Achievement award.",
    orientation: "landscape", accent: "#2ca6fa", w: 1280, h: 720, dur: "1:48"
  },
  {
    id: "hona-community-hero", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Community Hero — Nominees",
    blurb: "Nominee package for the Community Hero award.",
    orientation: "landscape", accent: "#2ba2fa", w: 1280, h: 720, dur: "1:49"
  },
  {
    id: "hona-executive", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Executive of the Year — Nominees",
    blurb: "Nominee package for the Executive of the Year award.",
    orientation: "landscape", accent: "#2ba0fa", w: 1280, h: 720, dur: "2:05"
  },
  {
    id: "hona-mvp", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "MVP of the Year — Nominees",
    blurb: "Nominee package for the MVP of the Year award.",
    orientation: "landscape", accent: "#2da7fa", w: 1280, h: 720, dur: "2:04"
  },
  {
    id: "hona-professional", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Professional of the Year — Nominees",
    blurb: "Nominee package for the Professional of the Year award.",
    orientation: "landscape", accent: "#2ba0fa", w: 1280, h: 720, dur: "1:54"
  },
  {
    id: "hona-volunteer", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Volunteer of the Year — Nominees",
    blurb: "Nominee package for the Volunteer of the Year award.",
    orientation: "landscape", accent: "#2ba0fa", w: 1280, h: 720, dur: "2:04"
  },
  {
    id: "hona-education", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Education Impact — Nominees",
    blurb: "Nominee package for the Education Impact award.",
    orientation: "landscape", accent: "#2da7fa", w: 1280, h: 720, dur: "2:21"
  },
  {
    id: "hona-innovation", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Innovation — Nominees",
    blurb: "Nominee package for the Innovation award.",
    orientation: "landscape", accent: "#2ba0fa", w: 1280, h: 720, dur: "2:11"
  },
  {
    id: "hona-health", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Health & Wellness Impact — Nominees",
    blurb: "Nominee package for the Health and Wellness Impact award.",
    orientation: "landscape", accent: "#2da7fa", w: 1280, h: 720, dur: "2:02"
  },
  {
    id: "hona-arts", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Arts & Culture Impact — Nominees",
    blurb: "Nominee package for the Arts and Culture Impact award.",
    orientation: "landscape", accent: "#2da7fa", w: 1280, h: 720, dur: "2:03"
  },
  {
    id: "hona-environment", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Environment & Animal Welfare — Nominees",
    blurb: "Nominee package for the Environment and Animal Welfare Impact award.",
    orientation: "landscape", accent: "#2ba2fa", w: 1280, h: 720, dur: "2:02"
  },
  {
    id: "hona-family", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Family Services Impact — Nominees",
    blurb: "Nominee package for the Family Services Impact award.",
    orientation: "landscape", accent: "#2aa1fa", w: 1280, h: 720, dur: "2:04"
  },
  {
    id: "hona-collaborators", hide: true,
    category: "nonprofit",
    client: "HONA Awards",
    title: "Community Collaborators — Nominees",
    blurb: "Nominee package for the Community Collaborators award.",
    orientation: "landscape", accent: "#2da7fa", w: 1280, h: 720, dur: "4:28"
  },
  {
    id: "wb-artie", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Artie Lynnworth",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#ca5649", w: 1280, h: 720, dur: "2:46"
  },
  {
    id: "wb-carol", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Carol Phillips",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#9635b6", w: 1280, h: 720, dur: "2:16"
  },
  {
    id: "wb-jan", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Jan Newlands",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#d7b573", w: 1280, h: 720, dur: "1:52"
  },
  {
    id: "wb-jeff", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Jeff Sigman",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#d78e75", w: 1280, h: 720, dur: "1:48"
  },
  {
    id: "wb-judie", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Judie Eieibold",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#b6354a", w: 1280, h: 720, dur: "1:57"
  },
  {
    id: "wb-myra-david", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Myra & David",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#b65d35", w: 1280, h: 720, dur: "2:34"
  },
  {
    id: "wb-rita", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Rita",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#b66935", w: 1280, h: 720, dur: "2:15"
  },
  {
    id: "wb-tony", hide: true,
    category: "corporate",
    client: "Wellington Bay",
    title: "Testimonial — Tony",
    blurb: "Resident testimonial film for a senior living community.",
    orientation: "landscape", accent: "#d16c62", w: 1280, h: 720, dur: "1:44"
  },
  {
    id: "khs-virtual-card", hide: true,
    category: "corporate",
    client: "Khanna House Studios",
    title: "Virtual Business Card",
    blurb: "Digital business card format produced for his own studio.",
    orientation: "landscape", accent: "#e50606", w: 1280, h: 720, dur: "0:34"
  },
  {
    id: "virtual-card-demo",
    hide: true,  // weak on its own — kept on disk, hidden from the site
    category: "corporate",
    client: "Khanna House Studios",
    title: "Virtual Business Card — Demo",
    blurb: "Full-length demo of the digital business card product.",
    orientation: "landscape", accent: "#e53706", w: 1280, h: 720, dur: "0:34"
  },
  {
    id: "uncoordinated-name-pronunciation-struggles", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Name Pronunciation Struggles",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#32b93b", w: 720, h: 1280, dur: "0:25"
  },
  {
    id: "uncoordinated-roller-coaster-experience", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Roller Coaster Experience",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#35b639", w: 720, h: 1280, dur: "0:24"
  },
  {
    id: "uncoordinated-first-skydive", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "First Skydive",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#27c431", w: 720, h: 1280, dur: "0:22"
  },
  {
    id: "uncoordinated-almost-made-the-team", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Almost Made the Team",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#d37517", w: 720, h: 1280, dur: "0:21"
  },
  {
    id: "uncoordinated-healing-after-heartbreak", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Healing After Heartbreak",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#d51624", w: 720, h: 1280, dur: "0:37"
  },
  {
    id: "uncoordinated-the-gym-routine-that-works", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "The Gym Routine That Works",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#ec9264", w: 720, h: 1280, dur: "0:25"
  },
  {
    id: "uncoordinated-live-freestyle-session", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Live Freestyle Session",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#da6b11", w: 720, h: 1280, dur: "0:26"
  },
  {
    id: "uncoordinated-ten-years-of-friendship", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Ten Years of Friendship",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#1bd027", w: 720, h: 1280, dur: "0:15"
  },
  {
    id: "uncoordinated-inside-the-hustle", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Inside the Hustle",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#ea9a67", w: 720, h: 1280, dur: "0:25"
  },
  {
    id: "uncoordinated-influencing-vs-a-full-time-job", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Influencing vs. a Full-Time Job",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#1dce2a", w: 720, h: 1280, dur: "0:18"
  },
  {
    id: "uncoordinated-warm-showers-changed-my-life", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Warm Showers Changed My Life",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#eb9b66", w: 720, h: 1280, dur: "0:14"
  },
  {
    id: "uncoordinated-would-you-rather", hide: true,
    category: "podcast",
    client: "Uncoordinated",
    title: "Would You Rather",
    blurb: "Episode reel cut for social from a comedy/lifestyle podcast.",
    orientation: "portrait", accent: "#b66a35", w: 720, h: 1280, dur: "0:15"
  },
  {
    id: "super-fit-champs-be-a-fitness-star", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Be a Fitness Star",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#e50621", w: 1148, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-every-step-counts", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Every Step Counts",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#e5061d", w: 1140, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-stay-fit-stay-happy", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Stay Fit, Stay Happy",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#e5061d", w: 1140, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-move-to-the-beat", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Move to the Beat",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#e5061d", w: 1140, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-let-s-get-active", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Let's Get Active",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#e5061b", w: 1138, h: 644, dur: "0:07"
  },
  {
    id: "super-fit-champs-fitness-is-fun", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Fitness Is Fun",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#fb566f", w: 1140, h: 642, dur: "0:07"
  },
  {
    id: "super-fit-champs-strong-bodies-strong-minds", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Strong Bodies, Strong Minds",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#ef6275", w: 1138, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-smile-and-jump", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Smile and Jump",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#d54f16", w: 1140, h: 626, dur: "0:07"
  },
  {
    id: "super-fit-champs-exercise-is-fun", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Exercise Is Fun",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#da1130", w: 1140, h: 656, dur: "0:07"
  },
  {
    id: "super-fit-champs-stretch-and-move", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Stretch and Move",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#db0f2c", w: 1140, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-energy-up-fun-up", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Energy Up, Fun Up",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#fb566b", w: 1140, h: 662, dur: "0:07"
  },
  {
    id: "super-fit-champs-feel-the-power", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Feel the Power",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#d81315", w: 1140, h: 618, dur: "0:07"
  },
  {
    id: "super-fit-champs-run-jump-play", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Run, Jump, Play",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "landscape", accent: "#fb565a", w: 1140, h: 650, dur: "0:07"
  },
  {
    id: "super-fit-champs-coach-b", hide: true,
    category: "motion",
    client: "Super Fit Champs",
    title: "Coach B",
    blurb: "Animated segment for a children's fitness brand.",
    orientation: "portrait", accent: "#56c1fb", w: 720, h: 720, dur: "0:12"
  },
  {
    id: "tennis-with-ema-episode-reel-1", hide: true,
    category: "podcast",
    client: "Tennis with Ema",
    title: "Episode Reel 1",
    blurb: "Highlight reel cut from a tennis podcast episode.",
    orientation: "portrait", accent: "#e50606", w: 720, h: 1280, dur: "0:32"
  },
  {
    id: "tennis-with-ema-episode-reel-2", hide: true,
    category: "podcast",
    client: "Tennis with Ema",
    title: "Episode Reel 2",
    blurb: "Highlight reel cut from a tennis podcast episode.",
    orientation: "portrait", accent: "#be652c", w: 720, h: 1280, dur: "0:32"
  },
  {
    id: "tennis-with-ema-episode-2-reel-1", hide: true,
    category: "podcast",
    client: "Tennis with Ema",
    title: "Episode 2 — Reel 1",
    blurb: "Highlight reel cut from a tennis podcast episode.",
    orientation: "portrait", accent: "#56d1fb", w: 720, h: 1280, dur: "0:45"
  },
  {
    id: "tennis-with-ema-episode-2-reel-2", hide: true,
    category: "podcast",
    client: "Tennis with Ema",
    title: "Episode 2 — Reel 2",
    blurb: "Highlight reel cut from a tennis podcast episode.",
    orientation: "portrait", accent: "#b64535", w: 720, h: 1280, dur: "0:26"
  },
  {
    id: "tennis-with-ema-podcast-intro", hide: true,
    category: "motion",
    client: "Tennis with Ema",
    title: "Podcast Intro",
    blurb: "Animated title sequence for the show.",
    orientation: "landscape", accent: "#d0fb56", w: 1280, h: 720, dur: "0:35"
  },
  {
    id: "tennis-with-ema-podcast-outro", hide: true,
    category: "motion",
    client: "Tennis with Ema",
    title: "Podcast Outro",
    blurb: "Animated outro graphic for the show.",
    orientation: "landscape", accent: "#56dcfb", w: 1280, h: 720, dur: "0:10"
  },
  {
    id: "tennis-with-ema-lucky-in-love-sponsor-spot", hide: true,
    category: "motion",
    client: "Tennis with Ema",
    title: "Lucky in Love — Sponsor Spot",
    blurb: "Animated sponsor advert cut for the show.",
    orientation: "landscape", accent: "#f1cb48", w: 1280, h: 720, dur: "0:29"
  },
  {
    id: "tennis-with-ema-match-set-sponsor-spot", hide: true,
    category: "motion",
    client: "Tennis with Ema",
    title: "Match Set — Sponsor Spot",
    blurb: "Animated sponsor advert cut for the show.",
    orientation: "landscape", accent: "#79bdd8", w: 1280, h: 720, dur: "0:20"
  },
  {
    id: "khanna-house-studios-studio-welcome", hide: true,
    category: "corporate",
    client: "Khanna House Studios",
    title: "Studio Welcome",
    blurb: "Brand introduction film for his own studio.",
    orientation: "landscape", accent: "#06e582", w: 1280, h: 720, dur: "1:10"
  },
  {
    id: "khanna-house-studios-faq-reel", hide: true,
    category: "corporate",
    client: "Khanna House Studios",
    title: "FAQ Reel",
    blurb: "Short-form FAQ explainer for his own studio.",
    orientation: "landscape", accent: "#b65535", w: 1280, h: 720, dur: "1:03"
  },
  {
    id: "intro-to-podcasting-episode-1", hide: true,
    category: "corporate",
    client: "Intro to Podcasting",
    title: "Episode 1",
    blurb: "Educational episode from a podcasting how-to series.",
    orientation: "landscape", accent: "#e50617", w: 1280, h: 720, dur: "3:32"
  },
  {
    id: "intro-to-podcasting-episode-3", hide: true,
    category: "corporate",
    client: "Intro to Podcasting",
    title: "Episode 3",
    blurb: "Educational episode from a podcasting how-to series.",
    orientation: "landscape", accent: "#e50615", w: 1280, h: 720, dur: "2:34"
  },
  {
    id: "intro-to-podcasting-episode-4", hide: true,
    category: "corporate",
    client: "Intro to Podcasting",
    title: "Episode 4",
    blurb: "Educational episode from a podcasting how-to series.",
    orientation: "landscape", accent: "#e50619", w: 1280, h: 720, dur: "3:49"
  },
  {
    id: "valentyna-g-polo-sundays", hide: true,
    category: "nonprofit",
    client: "Valentyna G",
    title: "Polo Sundays",
    blurb: "Event film covering a polo Sunday.",
    orientation: "landscape", accent: "#9fb635", w: 1280, h: 720, dur: "0:59"
  },
  {
    id: "devi-kodak-jeep-reel", hide: true,
    category: "social",
    client: "Devi",
    title: "Kodak Jeep Reel",
    blurb: "Branded social reel.",
    orientation: "portrait", accent: "#56a3fa", w: 352, h: 672, dur: "0:20"
  },
  {
    id: "mm-ep13-reel1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 13 — Reel 1",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#e50606", w: 720, h: 1280, dur: "0:54"
  },
  {
    id: "mm-ep13-reel2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 13 — Reel 2",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#de500c", w: 720, h: 1280, dur: "1:26"
  },
  {
    id: "mm-ep14-reel1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 14 — Reel 1",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#b66235", w: 720, h: 1280, dur: "0:36"
  },
  {
    id: "mm-ep14-reel2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 14 — Reel 2",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#c327a4", w: 720, h: 1280, dur: "0:51"
  },
  {
    id: "mm-ep16-reel1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 16 — Reel 1",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#e0320a", w: 720, h: 1280, dur: "0:37"
  },
  {
    id: "mm-ep16-reel2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 16 — Reel 2",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#e52c06", w: 720, h: 1280, dur: "0:42"
  },
  {
    id: "mm-ep17-reel1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 17 — Reel 1",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#e54a06", w: 720, h: 1280, dur: "0:37"
  },
  {
    id: "mm-ep17-reel2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 17 — Reel 2",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#f1a060", w: 720, h: 1280, dur: "0:32"
  },
  {
    id: "mm-ep18-reel1", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 18 — Reel 1",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#f09061", w: 720, h: 1280, dur: "0:37"
  },
  {
    id: "mm-ep18-reel2", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 18 — Reel 2",
    blurb: "Episode highlight reel cut for social.",
    orientation: "portrait", accent: "#e53906", w: 720, h: 1280, dur: "0:34"
  },
  {
    id: "insight-nnn-clip-3", hide: true,
    category: "nonprofit",
    client: "inSIGHT Education",
    title: "Names Not Numbers — Clip 3",
    blurb: "Segment from a Holocaust-education nonprofit campaign.",
    orientation: "landscape", accent: "#ee7e62", w: 1280, h: 720, dur: "0:19"
  },
  {
    id: "khs-story-board", hide: true,
    category: "corporate",
    client: "Khanna House Studios",
    title: "Story Board",
    blurb: "Vertical brand piece for his own studio.",
    orientation: "portrait", accent: "#672ac0", w: 720, h: 1280, dur: "0:59"
  },
  {
    id: "julie-khanna-reel-1", hide: true,
    category: "social",
    client: "Julie Khanna",
    title: "Event Reel 1",
    blurb: "Vertical event reel cut for social.",
    orientation: "portrait", accent: "#56fbfb", w: 720, h: 1280, dur: "2:25"
  },
  {
    id: "julie-khanna-reel-2", hide: true,
    category: "social",
    client: "Julie Khanna",
    title: "Event Reel 2",
    blurb: "Vertical event reel cut for social.",
    orientation: "portrait", accent: "#de460c", w: 720, h: 1280, dur: "1:02"
  },
  {
    id: "julie-khanna-reel-red", hide: true,
    category: "social",
    client: "Julie Khanna",
    title: "Reel of the Red",
    blurb: "Vertical event reel cut for social.",
    orientation: "portrait", accent: "#efbf2e", w: 720, h: 1280, dur: "0:53"
  },
  {
    id: "piper-laine-episode", hide: true,
    category: "podcast",
    client: "Piper Laine",
    title: "Podcast — Full Episode (excerpt)",
    blurb: "Excerpt from the full 30-minute episode.",
    orientation: "landscape", accent: "#e5a706", w: 1280, h: 720, dur: "1:15"
  },
  {
    id: "tennis-ema-full-episode", hide: true,
    category: "podcast",
    client: "Tennis with Ema",
    title: "The Emazing Podcast — Full Show (excerpt)",
    blurb: "Excerpt from the full 41-minute episode.",
    orientation: "landscape", accent: "#d26619", w: 1280, h: 720, dur: "1:15"
  },
  {
    id: "super-fit-champs-film", hide: true,
    category: "corporate",
    client: "Super Fit Champs",
    title: "Brand Film (excerpt)",
    blurb: "Excerpt from the finished 21-minute brand film.",
    orientation: "landscape", accent: "#cdcb1e", w: 1280, h: 720, dur: "1:15"
  },
  {
    id: "mm-full-episode", hide: true,
    category: "podcast",
    client: "Mental Millennials",
    title: "Episode 29 — Full Show (excerpt)",
    blurb: "Excerpt from a full-length episode.",
    orientation: "landscape", accent: "#7506e5", w: 1280, h: 720, dur: "1:15"
  },
  {
    id: "m-308-tithing-tree-tithing-tree-pt-2-final", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Tithing Tree reel 1",
    blurb: "",
    role: "Edit", year: "2025",
    orientation: "landscape", accent: "#4c4c26", w: 1280, h: 720, dur: "1:50"
  },
  {
    id: "m-309-tithing-tree-business-partner-focused-v01", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Business & Partner Focused",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#797230", w: 1280, h: 720, dur: "1:21"
  },
  {
    id: "m-311-tithing-tree-reel-1-collaborate-for-planetary-change2", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Reel 1 Collaborate for Planetary Change2",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#687c1b", w: 720, h: 1280, dur: "0:25"
  },
  {
    id: "m-312-tithing-tree-reel-2-harness-the-power", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Reel 2 Harness The Power",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#bd9778", w: 720, h: 1280, dur: "0:31"
  },
  {
    id: "m-313-tithing-tree-vertical-video-seller-assists-customer-in-groce", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Video Seller Assists Customer in Grocery 12 17 04 39 25 Utc",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#9b7152", w: 720, h: 1280, dur: "0:20"
  },
  {
    id: "m-314-tithing-tree-reel-2-unity-in-action", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Reel 2 Unity in Action",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#836f44", w: 720, h: 1280, dur: "0:45"
  },
  {
    id: "m-315-tithing-tree-reel-1-be-the-change", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Reel 1 Be The Change",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#4f4f2c", w: 720, h: 1280, dur: "0:43"
  },
  {
    id: "m-316-tithing-tree-tithing-tree-pt-2-reel", hide: true,
    category: "corporate",
    client: "Tithing Tree",
    title: "Tithing Tree reel 2",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#8b735f", w: 720, h: 1280, dur: "0:45"
  },
  {
    id: "m-341-khs-showcase-nonprofit-and-pr-khs-showcase-v6-with-sound", hide: true,
    category: "nonprofit",
    client: "Khanna House Studios",
    title: "KHS Showcase With Sound (2)",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#b78a7b", w: 1280, h: 720, dur: "1:00"
  },
  {
    id: "m-445-people-of-purpose-wims-2026-recap-v3-9x16", hide: true,
    category: "nonprofit",
    client: "People of Purpose",
    title: "People of Purpose reel 1",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#675b4a", w: 720, h: 1280, dur: "0:49"
  },
  {
    id: "m-446-people-of-purpose-wims-2026-recap-v3-16x9", hide: true,
    category: "nonprofit",
    client: "People of Purpose",
    title: "People of Purpose reel 2",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#5d4a3a", w: 1280, h: 720, dur: "0:49"
  },
  {
    id: "m-473-mark-final-comp-1", hide: true,
    category: "social",
    client: "Mark",
    title: "Mark reel 1",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#050606", w: 1280, h: 720, dur: "1:00"
  },
  {
    id: "m-474-mark-02-gym-floor-talking-neon-lights", hide: true,
    category: "social",
    client: "Mark",
    title: "02 Gym Floor Talking Neon Lights (excerpt)",
    blurb: "Excerpt from a longer piece.",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#bc4247", w: 1280, h: 720, dur: "1:30"
  },
  {
    id: "m-478-masterclass-unprecedented-masterclass-with-music", hide: true,
    category: "corporate",
    client: "Unprecedented Masterclass",
    title: "With Music (excerpt)",
    blurb: "Excerpt from a longer piece.",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#735d51", w: 1280, h: 720, dur: "1:30"
  },
  {
    id: "m-480-masterclass-masterclass-be-unprecedented-v2-1080p", hide: true,
    category: "corporate",
    client: "Unprecedented Masterclass",
    title: "Unprecedented Masterclass reel 2 (excerpt)",
    blurb: "Excerpt from a longer piece.",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#68554b", w: 1280, h: 720, dur: "1:30"
  },
  {
    id: "m-481-masterclass-masterclass-be-unprecedented-1080p-auphonic-audi", hide: true,
    category: "corporate",
    client: "Unprecedented Masterclass",
    title: "Unprecedented Masterclass reel 3 (excerpt)",
    blurb: "Excerpt from a longer piece.",
    role: "Edit", year: "2026",
    orientation: "landscape", accent: "#645147", w: 1280, h: 720, dur: "1:30"
  },
  {
    id: "m-489-jenilee-lash-1", hide: true,
    category: "social",
    client: "Jenilee Lash",
    title: "Jenilee Lash reel 1",
    blurb: "",
    role: "Edit", year: "2026",
    orientation: "portrait", accent: "#8a5943", w: 720, h: 1280, dur: "0:54"
  },
  {
    id: "m-493-julie-digital-bus-card-example-virtual-business-card-example", hide: true,
    category: "motion",
    client: "Khanna House Studios",
    title: "Virtual Business Card Example Full",
    blurb: "",
    role: "Edit", year: "2025",
    orientation: "landscape", accent: "#4a3f3f", w: 1280, h: 720, dur: "0:35"
  },
  {
    id: "m-496-elite-c01555", hide: true,
    category: "social",
    client: "Elite Oral Surgery",
    title: "Elite Oral Surgery reel 1",
    blurb: "",
    role: "Edit", year: "2025",
    orientation: "landscape", accent: "#a3845b", w: 1280, h: 720, dur: "0:39"
  },
];
