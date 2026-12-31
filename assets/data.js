/**
 * =========================================================================
 * SITE_DATA: EASY UPDATE HUB
 * =========================================================================
 * Every page reads from this one file. To permanently add a new LinkedIn
 * Post, Webinar, Professor Interview, Event, or Announcement, paste a new object into the
 * matching array below. The "Manage / Add Content" button in the footer
 * generates the exact snippet for you.
 *
 * Optional for posts: `image` (path without size, e.g. "images/posts/name",
 * with name-480.webp and name-960.webp square files) and `imageAlt`.
 * A post with an image is shown as a wide featured card.
 * =========================================================================
 */
const SITE_DATA = {
  // -------------------------------------------------------------------------
  // 1. WRITTEN CONTENT ARCHIVE (All 18 Curated LinkedIn Posts)
  // Categories: "Career & Direction" | "Practical Application" |
  //             "Academic Strategy"  | "Projects & Tools"
  // -------------------------------------------------------------------------
  posts: [
    {
      title: "Bridging the Gap Between Classroom Theory and Workplace Practice",
      category: "Practical Application",
      excerpt: "Favour James in conversation with Temitope Waheeb, Esri Young Scholar'26 and Founder of GeoDev Lab Africa, on carrying classroom theory into workplace practice.",
      url: "https://lnkd.in/p/drxYm22X",
      image: "images/posts/bridging-the-gap",
      imageAlt: "Beyond The Classroom flyer: Favour James, President-Elect, Association of Statistics Students, UI, and Temitope Waheeb, Esri Young Scholar'26, Founder, GeoDev Lab Africa"
    },
    {
      title: "Industrial Training Is Not About Filling Your Logbook. It Is About Hijacking Knowledge",
      category: "Career & Direction",
      excerpt: "Reframing SIWES and industrial training from a routine paperwork requirement into an intentional strategy for acquiring real-world industry competence.",
      url: "https://lnkd.in/p/dTDQtf22"
    },
    {
      title: "How Do I Move From Knowing Statistics in Theory to Actually Applying It in the Real World?",
      category: "Practical Application",
      excerpt: "Addressing the most common question statistics students ask when trying to translate lecture-room concepts into practical problem-solving.",
      url: "https://lnkd.in/p/dM9uyz4M"
    },
    {
      title: "You Have a Statistics Degree. But What Career Are You Building With It?",
      category: "Career & Direction",
      excerpt: "Looking past graduation day to deliberately shape a career path backed by statistical thinking and domain skills.",
      url: "https://lnkd.in/p/dbVpgpGX"
    },
    {
      title: "Why Statistics Students Should Start Exploring Their Area of Specialization From Year One",
      category: "Career & Direction",
      excerpt: "Why waiting until final year is too late, and how early exploration unlocks clarity, better electives, and stronger portfolios.",
      url: "https://lnkd.in/p/dJw55Dry"
    },
    {
      title: "I'm Studying Statistics. What Can I Actually Do With It?",
      category: "Career & Direction",
      excerpt: "Your degree gives you a foundation, but you still have to decide what direction you want to build on that foundation.",
      url: "https://lnkd.in/p/dshjPkkK"
    },
    {
      title: "You Used Probability Today Without Realizing It",
      category: "Practical Application",
      excerpt: "Uncovering how statistical reasoning and probability quietly power everyday decisions far outside the textbook.",
      url: "https://lnkd.in/p/di5WtWry"
    },
    {
      title: "Stop Choosing Courses Because Everyone Else Is",
      category: "Academic Strategy",
      excerpt: "Answering the question: 'Why did you choose that elective course when there was an easier option?' And why strategic difficulty pays off.",
      url: "https://lnkd.in/p/d5jJhvUm"
    },
    {
      title: "Can You Explain Statistics Without Sounding Like a Statistics Textbook?",
      category: "Practical Application",
      excerpt: "True mastery isn't reciting definitions. It's communicating complex statistical ideas clearly to non-technical stakeholders.",
      url: "https://lnkd.in/p/dAKikC-4"
    },
    {
      title: "Dear Learners, We Need to Do Better",
      category: "Academic Strategy",
      excerpt: "Responding to 'I want to learn Data Analytics, can you teach me everything?' On taking ownership of your learning journey.",
      url: "https://lnkd.in/p/d-Nwk7JY"
    },
    {
      title: "Statistics Students: Your Holiday Can Shape Your Career",
      category: "Career & Direction",
      excerpt: "How to turn academic breaks into high-leverage seasons for building projects, skills, and industry readiness.",
      url: "https://lnkd.in/p/dC6mN3KU"
    },
    {
      title: "Early Internship 360-Degree Feedback Report: Data Visualization Trainee Internship",
      category: "Projects & Tools",
      excerpt: "Reflections and lessons from completing the Excelerate Data Visualization Trainee Internship in February 2026.",
      url: "https://lnkd.in/p/d9aq8jmS"
    },
    {
      title: "Solving the 'CGPA Anxiety' Problem for Nigerian Students",
      category: "Projects & Tools",
      excerpt: "Moving from a clunky Excel Grade Planner to building a cleaner, shareable solution tailored for Nigerian university students.",
      url: "https://lnkd.in/p/dhuRGejk"
    },
    {
      title: "From Classroom to Real-World: Numerical Methods in Action",
      category: "Practical Application",
      excerpt: "Seeing how numerical methods concepts that feel abstract in class power real-life computational problems.",
      url: "https://lnkd.in/p/dH28Hmcb"
    },
    {
      title: "Data Analysis in R: Statistical Computing Course Project",
      category: "Projects & Tools",
      excerpt: "Applying R programming and statistical computing workflows to solve a hands-on collaborative course project.",
      url: "https://lnkd.in/p/d33U4hQg"
    },
    {
      title: "Breaking Down Numerical Analysis in a Simple, Relatable Way",
      category: "Practical Application",
      excerpt: "A LinkedIn article demystifying the fascinating world of Numerical Analysis for students and curious learners.",
      url: "https://lnkd.in/p/dFFginQD"
    },
    {
      title: "Navigating Statistical Analysis Methods: A Quick Guide",
      category: "Projects & Tools",
      excerpt: "A practical decision flowchart for choosing the right statistical test by asking two key questions: research goal and variable types.",
      url: "https://lnkd.in/p/dPKYzfai"
    },
    {
      title: "How One Conversation Changed My Career Path",
      category: "Career & Direction",
      excerpt: "The pivotal advice from Mr. Hassan Ajulo: 'Don't just memorize formulas. Go and research where statistics can be applied!'",
      url: "https://lnkd.in/p/dsH9p699"
    }
  ],

  // -------------------------------------------------------------------------
  // 2. VIRTUAL WEBINARS & VIDEO SESSIONS
  // status: "Upcoming" (Coming Soon) OR "Replay" (Shows "Watch Replay" CTA)
  // videoUrl: Add a YouTube or Zoom link when the replay is ready
  // -------------------------------------------------------------------------
  webinars: [
    {
      series: "Series 01 · Episode 01",
      title: "Transitioning from Statistical Theory to Industry Data Roles",
      speaker: "ASSON UI Industry Alumni Panel",
      dateLabel: "Coming Soon · Q1 2027",
      duration: "75 mins · Virtual",
      summary: "A candid breakdown of how to translate probability, inference, and regression coursework into data analytics, biostatistics, and quantitative finance roles.",
      status: "Upcoming",
      videoUrl: ""
    },
    {
      series: "Series 01 · Episode 02",
      title: "Building a Portfolio with R, Python & Excel",
      speaker: "Hands-On Technical Workshop",
      dateLabel: "Coming Soon · Q1 2027",
      duration: "90 mins · Virtual",
      summary: "Step-by-step guidance on turning departmental assignments and open datasets into clean GitHub repositories, dashboards, and LinkedIn case studies.",
      status: "Upcoming",
      videoUrl: ""
    },
    {
      series: "Series 01 · Episode 03",
      title: "SIWES & Internship Readiness Bootcamp",
      speaker: "Career Mentors & Senior Fellows",
      dateLabel: "Coming Soon · Q2 2027",
      duration: "60 mins · Virtual",
      summary: "How to identify high-learning organizations, craft a standout statistics CV, prepare for technical interviews, and maximize your industrial training.",
      status: "Upcoming",
      videoUrl: ""
    }
  ],

  // -------------------------------------------------------------------------
  // 3. INTERVIEWS WITH PROFESSORS ("Faculty Unplugged")
  // status: "Coming Soon" OR "Published"
  // url: Add YouTube, Substack, or LinkedIn link once published
  // -------------------------------------------------------------------------
  interviews: [
    {
      episode: "Dialogue 01 · Upcoming Feature",
      professorName: "Featured Professor, Department of Statistics, UI",
      role: "Senior Faculty & Research Mentor",
      focusArea: "Applied Statistics, Research Pathways & Graduate Readiness",
      questions: [
        "What separates students who merely pass statistics exams from those who thrive in research and industry?",
        "How should undergraduates choose electives and final-year project topics with real-world relevance?",
        "Where is statistical research heading in the era of AI and large-scale computing?"
      ],
      status: "Coming Soon",
      url: ""
    },
    {
      episode: "Dialogue 02 · Upcoming Feature",
      professorName: "Guest Faculty & Industry Mentor, ASSON UI Network",
      role: "Applied Statistician & Academic Advisor",
      focusArea: "Bridging Town & Gown: From Lecture Hall to Policy & Industry",
      questions: [
        "How can statistics departments and student associations better collaborate with Nigerian and global industries?",
        "What soft skills and communication habits make a statistician indispensable to decision-makers?",
        "What is one piece of advice every 100-level and 200-level statistics student should act on immediately?"
      ],
      status: "Coming Soon",
      url: ""
    }
  ],

  // -------------------------------------------------------------------------
  // 4. UPCOMING EVENTS & INITIATIVE ROADMAP
  // registrationUrl: Leave empty for "Registration Opens Soon" or add a Google Form / Luma URL
  // -------------------------------------------------------------------------
  events: [
    {
      dateBadge: "TBA · Q1 2027",
      format: "Virtual (Zoom / YouTube Live)",
      title: "Beyond the Classroom: Inaugural Launch & Career Clarity Webinar",
      description: "Official kickoff of the ASSON UI Beyond the Classroom series, unveiling the semester roadmap, career tracks for statistics students, and live Q&A.",
      registrationUrl: ""
    },
    {
      dateBadge: "TBA · Q1 2027",
      format: "Hybrid · University of Ibadan",
      title: "Faculty Unplugged: Live Fireside Chat with Department of Statistics Lecturers",
      description: "An interactive afternoon bridging students and professors outside formal lectures to discuss specialization, research mentorship, and global opportunities.",
      registrationUrl: ""
    },
    {
      dateBadge: "TBA · Q2 2027",
      format: "Virtual Workshop",
      title: "Data Portfolio Sprint: R, Python & Storytelling Challenge",
      description: "A two-week guided challenge where participants analyze a real Nigerian dataset, present statistical insights without jargon, and publish their first portfolio piece.",
      registrationUrl: ""
    }
  ],

  // -------------------------------------------------------------------------
  // 5. ANNOUNCEMENTS
  // Order does not matter: pinned items come first, then the newest date.
  // The first one is shown large. Anything under 14 days old is marked "New".
  //
  // Copy this block between the square brackets and fill it in:
  //   {
  //     date: "2027-01-15",          // YYYY-MM-DD
  //     tag: "Webinar",              // optional short label
  //     title: "Headline",
  //     body: "The details.",
  //     url: "https://...",          // optional button link
  //     linkLabel: "Register",       // optional button text
  //     pinned: false,               // optional, true keeps it on top
  //     image: "images/posts/name",  // optional square flyer, as for posts
  //     imageAlt: "What the flyer says"
  //   },
  // -------------------------------------------------------------------------
  announcements: []
};
