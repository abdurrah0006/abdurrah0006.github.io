const projectsData = [
  {
    "id": "civil-card",
    "repo": "civil-card",
    "title": "CivilCard",
    "category": "Full-Stack E-commerce",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": true,
    "image": "/images/cases/civil-card/cover.webp",
    "preview": {
      "description": "CivilCard is a trading card storefront with a 17-card catalogue, an interactive viewer and a checkout demo."
    },
    "overview": {
      "title": "Overview",
      "description": "CivilCard is a trading card storefront with a 17-card catalogue, an interactive viewer and a checkout demo. I developed the original storefront during my CodeAlpha internship. Demo orders do not charge a payment method."
    },
    "problem": {
      "title": "The problem",
      "description": "A collector needs to compare cards and finishes without losing track of shared stock."
    },
    "solution": {
      "title": "The solution",
      "description": "The catalogue filters the collection and opens each card in a 3D display. The cart shows quantities and a server-calculated quote before an order is placed."
    },
    "development": {
      "title": "How it works",
      "description": "The browser reads the catalogue through JavaScript modules. Express handles sessions and order validation. SQLite supports offline development and MongoDB supports hosted order transactions."
    },
    "features": [
      "Interactive card viewer",
      "Search and filtering",
      "Finish selection",
      "Cart quantities",
      "Order history"
    ],
    "technologies": [
      "JavaScript",
      "Three.js",
      "GSAP",
      "Node.js",
      "Express",
      "SQLite",
      "MongoDB",
      "JWT"
    ],
    "challenges": [
      {
        "title": "Keeping two finishes in sync",
        "description": "Archive and Prism draw on the same inventory. Counting them separately would allow a shopper to reserve more copies than exist."
      }
    ],
    "learnings": [
      "I learned to compute totals and check stock together on the server, including when a shopper retries checkout."
    ],
    "screenshots": [
      "/images/cases/civil-card/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/civil-card/",
      "github": "https://github.com/abdurrah0006/civil-card",
      "api": "https://civil-card-api.onrender.com/api/health"
    }
  },
  {
    "id": "tee-lab",
    "repo": "tee-lab",
    "title": "TeeLab",
    "category": "3D Web Application",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": true,
    "image": "/images/cases/tee-lab/cover.webp",
    "preview": {
      "description": "TeeLab is a 3D garment customiser for changing fabric colours, positioning artwork and exporting a design."
    },
    "overview": {
      "title": "Overview",
      "description": "TeeLab is a 3D garment customiser for changing fabric colours, positioning artwork and exporting a design."
    },
    "problem": {
      "title": "The problem",
      "description": "A flat design file gives little indication of how artwork will sit on a sleeve or wrap around a shirt."
    },
    "solution": {
      "title": "The solution",
      "description": "The editor lets visitors rotate a garment, choose a placement zone and preview decals on its surface before exporting an image."
    },
    "development": {
      "title": "How it works",
      "description": "React Three Fiber loads the garment into a lit scene. Shared design state connects the editor controls, placement zones and export camera."
    },
    "features": [
      "3D preview",
      "Fabric and colour selection",
      "Artwork placement",
      "PNG export"
    ],
    "technologies": [
      "React",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Valtio"
    ],
    "challenges": [
      {
        "title": "Working on curved surfaces",
        "description": "A sleeve needs a different orientation from a flat chest panel. Placement zones give each design an appropriate starting position."
      }
    ],
    "learnings": [
      "I learned to keep garment geometry, artwork coordinates and export framing separate so a camera move does not move the design."
    ],
    "screenshots": [
      "/images/cases/tee-lab/view-1.webp",
      "/images/cases/tee-lab/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/tee-lab/",
      "github": "https://github.com/abdurrah0006/tee-lab"
    }
  },
  {
    "id": "mini-crm",
    "repo": "mini-crm",
    "title": "Mini CRM",
    "category": "MERN Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": true,
    "image": "/images/cases/mini-crm/cover.webp",
    "preview": {
      "description": "Mini CRM tracks leads, notes and follow-ups with a dashboard for reviewing the sales pipeline."
    },
    "overview": {
      "title": "Overview",
      "description": "Mini CRM tracks leads, notes and follow-ups with a dashboard for reviewing the sales pipeline. The public demo uses temporary data that resets when the server restarts."
    },
    "problem": {
      "title": "The problem",
      "description": "A contact list alone makes it hard to see which leads need a response today."
    },
    "solution": {
      "title": "The solution",
      "description": "The dashboard summarises the pipeline. A searchable lead list opens individual records with notes, status and the next follow-up."
    },
    "development": {
      "title": "How it works",
      "description": "I connected a React dashboard and Recharts visualisations to protected Express routes for lead records and aggregate statistics."
    },
    "features": [
      "Lead records",
      "Search and filters",
      "Status tracking",
      "Notes",
      "Follow-up scheduling",
      "Analytics"
    ],
    "technologies": [
      "React",
      "Recharts",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    "challenges": [
      {
        "title": "Keeping the dashboard credible",
        "description": "Totals and detail views can disagree after edits. Using the same status vocabulary for both makes discrepancies easier to spot."
      }
    ],
    "learnings": [
      "I learned to design the record view and summary charts around the same questions a user asks during follow-up."
    ],
    "screenshots": [
      "/images/cases/mini-crm/view-1.webp",
      "/images/cases/mini-crm/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/mini-crm/",
      "github": "https://github.com/abdurrah0006/mini-crm",
      "api": "https://mini-crm-api-57j0.onrender.com/api/health"
    }
  },
  {
    "id": "messenger-chat",
    "repo": "messenger-chat",
    "title": "Messenger Chat",
    "category": "Real-Time MERN Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": true,
    "image": "/images/cases/messenger-chat/cover.webp",
    "preview": {
      "description": "Messenger Chat brings private conversations, group messages and notifications into one real-time inbox."
    },
    "overview": {
      "title": "Overview",
      "description": "Messenger Chat brings private conversations, group messages and notifications into one real-time inbox. The public demo uses temporary data that resets when the server restarts."
    },
    "problem": {
      "title": "The problem",
      "description": "People need to tell which chat a new message belongs to while moving between conversations."
    },
    "solution": {
      "title": "The solution",
      "description": "The conversation list and the active thread have distinct responsibilities. The thread shows messages and typing feedback while the inbox surfaces activity elsewhere."
    },
    "development": {
      "title": "How it works",
      "description": "The React client shares one authenticated Socket.IO connection. Express handles account and conversation requests and MongoDB stores chat history."
    },
    "features": [
      "Private messaging",
      "Group chats",
      "Typing indicators",
      "Notifications",
      "Message history"
    ],
    "technologies": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT"
    ],
    "challenges": [
      {
        "title": "Avoiding duplicate events",
        "description": "Mounting a new conversation can leave previous event handlers active. A shared connection makes subscription cleanup easier to follow."
      }
    ],
    "learnings": [
      "I learned to test real-time behaviour with two sessions, especially when one session switches chats."
    ],
    "screenshots": [
      "/images/cases/messenger-chat/view-1.webp",
      "/images/cases/messenger-chat/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/messenger-chat/",
      "github": "https://github.com/abdurrah0006/messenger-chat",
      "api": "https://messenger-chat-api-ojcn.onrender.com/api/health"
    }
  },
  {
    "id": "pet-connect",
    "repo": "pet-connect",
    "title": "PetConnect",
    "category": "Social Web Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": true,
    "image": "/images/cases/pet-connect/cover.webp",
    "preview": {
      "description": "PetConnect gives pet owners a place to share photos, discuss posts and follow other owners."
    },
    "overview": {
      "title": "Overview",
      "description": "PetConnect gives pet owners a place to share photos, discuss posts and follow other owners. The project began as a social web application for CodeAlpha."
    },
    "problem": {
      "title": "The problem",
      "description": "A feed needs to connect an image with the person who shared it, even after they change their profile."
    },
    "solution": {
      "title": "The solution",
      "description": "Each post links to its author. Profile pages bring together an owner’s posts, avatar and follower relationships."
    },
    "development": {
      "title": "How it works",
      "description": "I used browser modules for the feed and profile screens and Express routes for posts, comments, uploads and account access."
    },
    "features": [
      "Owner profiles",
      "Photo posts",
      "Comments",
      "Followers",
      "Avatar uploads"
    ],
    "technologies": [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Multer"
    ],
    "challenges": [
      {
        "title": "Keeping profile images visible",
        "description": "Moving the API to another host changes where uploaded images live. I resolved media paths against the API origin."
      }
    ],
    "learnings": [
      "I learned to treat the identity of a post, its author and the location of its media as separate concerns."
    ],
    "screenshots": [
      "/images/cases/pet-connect/view-1.webp",
      "/images/cases/pet-connect/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/pet-connect/",
      "github": "https://github.com/abdurrah0006/pet-connect",
      "api": "https://pet-connect-api.onrender.com/api/health"
    }
  },
  {
    "id": "portfolio",
    "repo": "abdurrah0006.github.io",
    "title": "Abdur Rahman Portfolio",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": true,
    "image": "/images/cases/portfolio/cover.webp",
    "preview": {
      "description": "My portfolio brings live projects, case studies and earlier site versions together in a React and Three.js website."
    },
    "overview": {
      "title": "Overview",
      "description": "My portfolio brings live projects, case studies and earlier site versions together in a React and Three.js website."
    },
    "problem": {
      "title": "The problem",
      "description": "Visitors need a fast way to explore projects and enough context to evaluate the implementation behind each one."
    },
    "solution": {
      "title": "The solution",
      "description": "A searchable project catalogue links each demo to its source and a case study. The homepage highlights a smaller selection across full-stack and creative work."
    },
    "development": {
      "title": "How it works",
      "description": "The site uses a local project catalogue, fetches public repository details and falls back to saved content if GitHub is unavailable. Versioned archives share the same domain."
    },
    "features": [
      "Interactive point cloud",
      "Project search",
      "Case studies",
      "Reduced motion",
      "Version archive"
    ],
    "technologies": [
      "React",
      "Vite",
      "Three.js",
      "React Router",
      "GitHub API"
    ],
    "challenges": [
      {
        "title": "Keeping a changing catalogue accurate",
        "description": "A repository rename can affect a project card, a screenshot URL and several case-study links. Using stable project IDs and a consistent source list reduces drift."
      }
    ],
    "learnings": [
      "I learned to test a portfolio as a set of connected paths, from the first thumbnail to the running application."
    ],
    "screenshots": [
      "/images/cases/portfolio/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/",
      "github": "https://github.com/abdurrah0006/abdurrah0006.github.io"
    }
  },
  {
    "id": "task-manager",
    "repo": "task-manager",
    "title": "Task Manager",
    "category": "Real-Time MERN Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": false,
    "image": "/images/cases/task-manager/cover.webp",
    "preview": {
      "description": "Task Manager is a shared project board with drag-and-drop tasks, comments and live notifications."
    },
    "overview": {
      "title": "Overview",
      "description": "Task Manager is a shared project board with drag-and-drop tasks, comments and live notifications. The public demo uses temporary data that resets when the server restarts."
    },
    "problem": {
      "title": "The problem",
      "description": "Two teammates working on the same board can make decisions from different versions of a task."
    },
    "solution": {
      "title": "The solution",
      "description": "A board groups tasks by status. A teammate can move a task, discuss it and see other team members’ changes arrive."
    },
    "development": {
      "title": "How it works",
      "description": "React handles the board and task controls. Express persists changes in MongoDB and Socket.IO delivers updates to connected teammates."
    },
    "features": [
      "Project boards",
      "Drag-and-drop tasks",
      "Comments",
      "Notifications",
      "Live updates"
    ],
    "technologies": [
      "React",
      "Vite",
      "Express",
      "Node.js",
      "MongoDB",
      "Socket.IO"
    ],
    "challenges": [
      {
        "title": "Reconciling live edits",
        "description": "An incoming event and a local drag can affect the same card. Persistent task IDs keep the board tied to the correct record."
      }
    ],
    "learnings": [
      "I learned to separate the visual response to a drag from the saved state other people will see."
    ],
    "screenshots": [
      "/images/cases/task-manager/view-1.webp",
      "/images/cases/task-manager/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/task-manager/",
      "github": "https://github.com/abdurrah0006/task-manager",
      "api": "https://task-manager-api-as3r.onrender.com/api/health"
    }
  },
  {
    "id": "blogify",
    "repo": "blogify",
    "title": "Blogify",
    "category": "MERN Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": false,
    "image": "/images/cases/blogify/cover.webp",
    "preview": {
      "description": "Blogify lets writers publish illustrated posts and readers find articles, profiles and discussions."
    },
    "overview": {
      "title": "Overview",
      "description": "Blogify lets writers publish illustrated posts and readers find articles, profiles and discussions. The public demo uses temporary data that resets when the server restarts."
    },
    "problem": {
      "title": "The problem",
      "description": "Authors need a manageable editing flow while readers need a quick route from the feed to a particular article."
    },
    "solution": {
      "title": "The solution",
      "description": "Search and pagination narrow the feed. Article pages connect the post to its author and comments, and writers can revisit their own posts."
    },
    "development": {
      "title": "How it works",
      "description": "React uses an Axios client for the Express API. MongoDB holds post metadata and Multer accepts uploaded media."
    },
    "features": [
      "Post editor",
      "Search",
      "Pagination",
      "Comments",
      "Author profiles",
      "Image uploads"
    ],
    "technologies": [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Multer"
    ],
    "challenges": [
      {
        "title": "Serving images across domains",
        "description": "An upload path returned by the API is relative to that server. The browser needs the API origin to display it on a separate Pages site."
      }
    ],
    "learnings": [
      "I learned to test the whole publishing cycle with a new session so cached content cannot hide a broken image path."
    ],
    "screenshots": [
      "/images/cases/blogify/view-1.webp",
      "/images/cases/blogify/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/blogify/",
      "github": "https://github.com/abdurrah0006/blogify",
      "api": "https://blogify-api-bxmx.onrender.com/api/health"
    }
  },
  {
    "id": "mern-authentication",
    "repo": "mern-authentication",
    "title": "MERN Authentication",
    "category": "MERN Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": false,
    "image": "/images/cases/mern-authentication/cover.webp",
    "preview": {
      "description": "A small MERN application demonstrating registration, login, protected navigation and sign-out."
    },
    "overview": {
      "title": "Overview",
      "description": "A small MERN application demonstrating registration, login, protected navigation and sign-out. The public demo uses temporary data that resets when the server restarts."
    },
    "problem": {
      "title": "The problem",
      "description": "A visitor needs a clear distinction between public screens and content that requires an active session."
    },
    "solution": {
      "title": "The solution",
      "description": "The sign-in and registration forms use one authentication API. A successful login gives the client access to a personalised home view."
    },
    "development": {
      "title": "How it works",
      "description": "The server verifies credentials and signs a time-limited token. The frontend uses a project-specific storage key and clears its session on logout."
    },
    "features": [
      "Registration",
      "Login",
      "Protected home view",
      "Logout"
    ],
    "technologies": [
      "React",
      "Express",
      "Node.js",
      "MongoDB",
      "JWT",
      "bcrypt"
    ],
    "challenges": [
      {
        "title": "Separating browser sessions",
        "description": "Multiple demos share the same GitHub Pages origin. A generic token name could accidentally carry one demo’s session into another."
      }
    ],
    "learnings": [
      "I learned to isolate each app’s browser storage and enforce access checks on the server."
    ],
    "screenshots": [
      "/images/cases/mern-authentication/view-1.webp",
      "/images/cases/mern-authentication/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/mern-authentication/",
      "github": "https://github.com/abdurrah0006/mern-authentication",
      "api": "https://mern-authentication-api-6smv.onrender.com/api/health"
    }
  },
  {
    "id": "mr-bean-cafe",
    "repo": "mr-bean-cafe",
    "title": "Mr Bean Cafe",
    "category": "React Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/mr-bean-cafe/cover.webp",
    "preview": {
      "description": "A responsive café website with a menu, gallery, reviews and reservation screens."
    },
    "overview": {
      "title": "Overview",
      "description": "A responsive café website with a menu, gallery, reviews and reservation screens. The customer site uses local menu content. Its server includes additional administration endpoints."
    },
    "problem": {
      "title": "The problem",
      "description": "Someone deciding where to meet wants to check the menu, understand the atmosphere and find booking information quickly."
    },
    "solution": {
      "title": "The solution",
      "description": "The homepage leads into food and drink details, workspace photography and a reservation form. A shared layout keeps these pages easy to reach."
    },
    "development": {
      "title": "How it works",
      "description": "The React site uses local content and route transitions. An Express server provides separate menu, contact, review and reservation endpoints."
    },
    "features": [
      "Menu and item pages",
      "Photo gallery",
      "Reviews",
      "Contact and reservation screens",
      "Café API"
    ],
    "technologies": [
      "React",
      "Vite",
      "Framer Motion",
      "React Router",
      "Express",
      "MongoDB"
    ],
    "challenges": [
      {
        "title": "Balancing photography with navigation",
        "description": "Large images can push prices and actions out of view on small screens. I grouped related details around the menu and booking controls."
      }
    ],
    "learnings": [
      "I learned to plan the customer journey before connecting individual content sections to an API."
    ],
    "screenshots": [
      "/images/cases/mr-bean-cafe/view-1.webp",
      "/images/cases/mr-bean-cafe/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/mr-bean-cafe/",
      "github": "https://github.com/abdurrah0006/mr-bean-cafe",
      "api": "https://mr-bean-cafe-api.onrender.com/api/health"
    }
  },
  {
    "id": "nivora-watt",
    "repo": "NivoraWatt",
    "title": "NivoraWatt",
    "category": "Energy Monitoring Application",
    "year": "2026",
    "role": "Full-Stack Developer",
    "featured": false,
    "image": "/images/cases/nivora-watt/cover.webp",
    "preview": {
      "description": "NivoraWatt identifies unusual electricity use across buildings and estimates potential monthly savings in AED."
    },
    "overview": {
      "title": "Overview",
      "description": "NivoraWatt identifies unusual electricity use across buildings and estimates potential monthly savings in AED."
    },
    "problem": {
      "title": "The problem",
      "description": "A facilities team can see total electricity use without knowing which rooms are consuming energy after hours."
    },
    "solution": {
      "title": "The solution",
      "description": "The dashboard leads from overall usage to individual buildings and rooms. The waste finder compares activity with schedules and presents potential savings."
    },
    "development": {
      "title": "How it works",
      "description": "React and Recharts visualise time-series data. The Express API calculates usage and estimates from stored readings, tariffs and schedules."
    },
    "features": [
      "Building comparisons",
      "After-hours waste detection",
      "Consumption charts",
      "AED savings estimates",
      "Recommendations"
    ],
    "technologies": [
      "React",
      "Recharts",
      "Express",
      "Node.js",
      "MongoDB"
    ],
    "challenges": [
      {
        "title": "Interpreting a spike in context",
        "description": "An occupied room and an empty room can have identical readings. The occupancy schedule and campus time zone affect how that reading should be interpreted."
      }
    ],
    "learnings": [
      "I learned to show the assumptions behind savings estimates so a facilities team can check the numbers before acting."
    ],
    "screenshots": [
      "/images/cases/nivora-watt/view-1.webp",
      "/images/cases/nivora-watt/view-2.webp",
      "/images/cases/nivora-watt/view-3.webp"
    ],
    "links": {
      "live": "https://nivorawatt-app.vercel.app/",
      "github": "https://github.com/abdurrah0006/NivoraWatt"
    },
    "portfolioOnly": true
  },
  {
    "id": "nivora-watt-site",
    "repo": "NivoraWattSite",
    "title": "NivoraWatt Website",
    "category": "Product Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/nivora-watt-site/cover.webp",
    "preview": {
      "description": "The NivoraWatt website introduces facility energy monitoring through a live-looking sample dashboard and an interactive savings calculator."
    },
    "overview": {
      "title": "Overview",
      "description": "The NivoraWatt website introduces facility energy monitoring through a live-looking sample dashboard and an interactive savings calculator."
    },
    "problem": {
      "title": "The problem",
      "description": "A facilities manager evaluating the product needs to understand a waste alert before signing into a dashboard."
    },
    "solution": {
      "title": "The solution",
      "description": "The site explains a typical case of after-hours usage and lets visitors change the assumptions to see an estimated cost in AED."
    },
    "development": {
      "title": "How it works",
      "description": "I separated the promotional site from the monitoring application. React components present example readings and calculate the impact of changing them."
    },
    "features": [
      "Sample telemetry",
      "Interactive waste simulator",
      "AED estimates",
      "Dashboard link"
    ],
    "technologies": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Lucide"
    ],
    "challenges": [
      {
        "title": "Explaining the source of a number",
        "description": "A simulated saving can look like a measured result. Keeping the example inputs near the output makes the calculation easier to interpret."
      }
    ],
    "learnings": [
      "I learned to explain an analytics product through one concrete decision and then offer a link into the complete application."
    ],
    "screenshots": [],
    "links": {
      "live": "https://nivorawatt.vercel.app/",
      "github": "https://github.com/abdurrah0006/NivoraWattSite"
    },
    "portfolioOnly": true
  },
  {
    "id": "asia-tour",
    "repo": "asia-tour",
    "title": "Asia Tour",
    "category": "Interactive Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/asia-tour/cover.webp",
    "preview": {
      "description": "Asia Tour is a visual travel guide with animated destination changes and country detail panels."
    },
    "overview": {
      "title": "Overview",
      "description": "Asia Tour is a visual travel guide with animated destination changes and country detail panels."
    },
    "problem": {
      "title": "The problem",
      "description": "Visitors need to browse image-led destinations without losing the country information attached to each photograph."
    },
    "solution": {
      "title": "The solution",
      "description": "Each destination combines a large scene with a short introduction and an overlay for a more detailed read."
    },
    "development": {
      "title": "How it works",
      "description": "HTML and CSS establish the layout. JavaScript changes the active country and coordinates the image and text transitions."
    },
    "features": [
      "Country details",
      "Destination navigation",
      "Animated transitions",
      "Travel imagery"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "challenges": [
      {
        "title": "Keeping the right content visible",
        "description": "During quick navigation the title and background need to change together. The active destination drives both parts of the view."
      }
    ],
    "learnings": [
      "I learned to check animation timing against reading speed and the behaviour of repeated clicks."
    ],
    "screenshots": [
      "/images/cases/asia-tour/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/asia-tour/",
      "github": "https://github.com/abdurrah0006/asia-tour"
    }
  },
  {
    "id": "portfolio-classic",
    "repo": "portfolio-classic",
    "title": "Classic Portfolio",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Web Developer",
    "featured": false,
    "image": "/images/cases/portfolio-classic/cover.webp",
    "preview": {
      "description": "An early personal portfolio combining services, projects, development tools and contact details on a single page."
    },
    "overview": {
      "title": "Overview",
      "description": "An early personal portfolio combining services, projects, development tools and contact details on a single page."
    },
    "problem": {
      "title": "The problem",
      "description": "Different kinds of work competed for attention in one long page."
    },
    "solution": {
      "title": "The solution",
      "description": "The site groups work into sections with distinct typography, project previews and links to the developer’s profile."
    },
    "development": {
      "title": "How it works",
      "description": "I built the layout with HTML, separate stylesheets and JavaScript files for individual sections."
    },
    "features": [
      "Profile introduction",
      "Services",
      "Tool list",
      "Project previews",
      "Contact links"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "challenges": [
      {
        "title": "Maintaining a multi-section page",
        "description": "Nested assets and missing icons made the original deployment fragile. Resolving them from the published page keeps the layout portable."
      }
    ],
    "learnings": [
      "I learned to test a static website from the address a visitor will use, including its subdirectory."
    ],
    "screenshots": [
      "/images/cases/portfolio-classic/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/portfolio-classic/",
      "github": "https://github.com/abdurrah0006/portfolio-classic"
    }
  },
  {
    "id": "portfolio-simple",
    "repo": "portfolio-simple",
    "title": "Simple Portfolio",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/portfolio-simple/cover.webp",
    "preview": {
      "description": "A single-page portfolio template exploring a compact introduction, experience timeline and project grid."
    },
    "overview": {
      "title": "Overview",
      "description": "A single-page portfolio template exploring a compact introduction, experience timeline and project grid. The sample identity and projects belong to the template."
    },
    "problem": {
      "title": "The problem",
      "description": "A long résumé can make the most relevant work difficult to find on a small screen."
    },
    "solution": {
      "title": "The solution",
      "description": "The template puts an introduction and section navigation above a short project list and a sample contact form."
    },
    "development": {
      "title": "How it works",
      "description": "HTML supplies the content and CSS controls the responsive sections. Small JavaScript interactions handle navigation."
    },
    "features": [
      "Sample profile",
      "Experience timeline",
      "Project gallery",
      "Contact form layout"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "challenges": [
      {
        "title": "Moving a local layout online",
        "description": "The initial page expected images and styles in different directories. Matching the actual asset hierarchy brought back the intended layout."
      }
    ],
    "learnings": [
      "I learned how a predictable folder structure reduces the number of links that need repair when publishing."
    ],
    "screenshots": [
      "/images/cases/portfolio-simple/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/portfolio-simple/",
      "github": "https://github.com/abdurrah0006/portfolio-simple"
    }
  },
  {
    "id": "portfolio-3d",
    "repo": "portfolio-3d",
    "title": "3D Portfolio",
    "category": "3D Portfolio Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/portfolio-3d/cover.webp",
    "preview": {
      "description": "A React portfolio experiment that combines a three-dimensional introduction with dedicated project and experience pages."
    },
    "overview": {
      "title": "Overview",
      "description": "A React portfolio experiment that combines a three-dimensional introduction with dedicated project and experience pages."
    },
    "problem": {
      "title": "The problem",
      "description": "A visual introduction can make a site memorable while also slowing down the route to the work."
    },
    "solution": {
      "title": "The solution",
      "description": "Project cards and navigation stay available alongside the visual experience, with separate routes for details and contact."
    },
    "development": {
      "title": "How it works",
      "description": "React routes connect the pages. Local preview images and a separate scene keep project content independent of 3D loading."
    },
    "features": [
      "Interactive introduction",
      "Project detail routes",
      "Skills",
      "Experience",
      "Contact"
    ],
    "technologies": [
      "React",
      "Vite",
      "Three.js",
      "React Router"
    ],
    "challenges": [
      {
        "title": "Keeping routes portable",
        "description": "The site needs to handle refreshes at a nested Pages URL. Hash navigation and base-relative images keep links usable."
      }
    ],
    "learnings": [
      "I learned to give visitors a direct path to the projects whether or not the 3D scene has loaded."
    ],
    "screenshots": [
      "/images/cases/portfolio-3d/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/portfolio-3d/",
      "github": "https://github.com/abdurrah0006/portfolio-3d"
    }
  },
  {
    "id": "resume-site",
    "repo": "resume-site",
    "title": "Résumé Site",
    "category": "Resume Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/resume-site/cover.webp",
    "preview": {
      "description": "A browser résumé with light and dark themes and a downloadable A4 PDF."
    },
    "overview": {
      "title": "Overview",
      "description": "A browser résumé with light and dark themes and a downloadable A4 PDF."
    },
    "problem": {
      "title": "The problem",
      "description": "Screen layouts reflow freely, while a printable résumé needs predictable page dimensions."
    },
    "solution": {
      "title": "The solution",
      "description": "The web view is responsive and the export action produces a document suited to sharing and printing."
    },
    "development": {
      "title": "How it works",
      "description": "I used HTML sections for the résumé, CSS for screen and print styles and html2pdf.js for export."
    },
    "features": [
      "Light and dark themes",
      "A4 PDF export",
      "Responsive layout"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript",
      "html2pdf.js"
    ],
    "challenges": [
      {
        "title": "Preventing awkward page breaks",
        "description": "A heading can become separated from its supporting content during conversion. The export layout needs its own spacing checks."
      }
    ],
    "learnings": [
      "I learned to inspect the exported document independently of the browser view."
    ],
    "screenshots": [
      "/images/cases/resume-site/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/resume-site/",
      "github": "https://github.com/abdurrah0006/resume-site"
    }
  },
  {
    "id": "foodie-go-ui",
    "repo": "foodie-go-ui",
    "title": "FoodieGo UI",
    "category": "Mobile UI/UX Design",
    "year": "2026",
    "role": "UI/UX Designer",
    "featured": false,
    "image": "/images/cases/foodie-go-ui/cover.webp",
    "preview": {
      "description": "FoodieGo is a mobile ordering design covering meal selection, customisation, checkout and delivery."
    },
    "overview": {
      "title": "Overview",
      "description": "FoodieGo is a mobile ordering design covering meal selection, customisation, checkout and delivery. The showcase presents the Figma design and exported screens from my Syntecxhub project."
    },
    "problem": {
      "title": "The problem",
      "description": "A customer wants to change a meal without losing track of what is in the basket."
    },
    "solution": {
      "title": "The solution",
      "description": "Product screens put options near the item. The cart and payment views repeat the order details before confirmation."
    },
    "development": {
      "title": "How it works",
      "description": "I used Figma components for product cards, controls and confirmation sheets, then grouped the exported screens into a browsable flow."
    },
    "features": [
      "Menu browsing",
      "Meal customisation",
      "Cart",
      "Payment screens",
      "Order confirmation"
    ],
    "technologies": [
      "Figma",
      "Auto Layout",
      "Components"
    ],
    "challenges": [
      {
        "title": "Showing choices on a small display",
        "description": "Variations and add-ons can crowd the main action. Repeating the same arrangement on each food screen makes comparison easier."
      }
    ],
    "learnings": [
      "I learned to check the order as a sequence, from the first item tap through the confirmation state."
    ],
    "screenshots": [
      "/images/cases/foodie-go-ui/view-1.webp",
      "/images/cases/foodie-go-ui/view-2.webp",
      "/images/cases/foodie-go-ui/view-3.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/foodie-go-ui/",
      "github": "https://github.com/abdurrah0006/foodie-go-ui"
    }
  },
  {
    "id": "foodie-go-case-study",
    "repo": "foodie-go-case-study",
    "title": "FoodieGo Case Study",
    "category": "UI/UX Case Study",
    "year": "2026",
    "role": "UI/UX Designer",
    "featured": false,
    "image": "/images/cases/foodie-go-case-study/cover.webp",
    "preview": {
      "description": "A visual case study tracing FoodieGo from the ordering problem to the final mobile screens."
    },
    "overview": {
      "title": "Overview",
      "description": "A visual case study tracing FoodieGo from the ordering problem to the final mobile screens. The showcase presents the Figma design and exported screens from my Syntecxhub project."
    },
    "problem": {
      "title": "The problem",
      "description": "A gallery can show the finished interface while leaving the design decisions unclear."
    },
    "solution": {
      "title": "The solution",
      "description": "The presentation pairs the user journey with information architecture and the final ordering flow."
    },
    "development": {
      "title": "How it works",
      "description": "I organised the project around individual design questions and exported the chapters for both web reading and PDF review."
    },
    "features": [
      "Problem definition",
      "User journey",
      "Information architecture",
      "Design process",
      "Final screens"
    ],
    "technologies": [
      "Figma",
      "UX documentation",
      "PDF"
    ],
    "challenges": [
      {
        "title": "Connecting research to screens",
        "description": "A reader needs to see how an ordering obstacle affected a particular control or screen. Following the journey gives each design decision context."
      }
    ],
    "learnings": [
      "I learned to explain why a change matters before showing the finished screen."
    ],
    "screenshots": [
      "/images/cases/foodie-go-case-study/view-1.webp",
      "/images/cases/foodie-go-case-study/view-2.webp",
      "/images/cases/foodie-go-case-study/view-3.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/foodie-go-case-study/",
      "github": "https://github.com/abdurrah0006/foodie-go-case-study"
    }
  },
  {
    "id": "project-pulse-ui",
    "repo": "project-pulse-ui",
    "title": "ProjectPulse UI",
    "category": "Dashboard UI/UX Design",
    "year": "2026",
    "role": "UI/UX Designer",
    "featured": false,
    "image": "/images/cases/project-pulse-ui/cover.webp",
    "preview": {
      "description": "ProjectPulse is a dashboard design for reviewing project progress, team capacity and task priorities."
    },
    "overview": {
      "title": "Overview",
      "description": "ProjectPulse is a dashboard design for reviewing project progress, team capacity and task priorities. The showcase presents the Figma design and exported screens from my Syntecxhub project."
    },
    "problem": {
      "title": "The problem",
      "description": "A project manager needs to notice urgent work without reading every task in sequence."
    },
    "solution": {
      "title": "The solution",
      "description": "The dashboard groups headline metrics above project status, workload charts and a team view."
    },
    "development": {
      "title": "How it works",
      "description": "I built reusable Figma panels and chart styles that let a reader scan from team-level patterns to individual tasks."
    },
    "features": [
      "Project status",
      "Priority charts",
      "Team workload",
      "Notifications",
      "Productivity widgets"
    ],
    "technologies": [
      "Figma",
      "Auto Layout",
      "Components"
    ],
    "challenges": [
      {
        "title": "Giving numbers a reading order",
        "description": "Equally prominent charts compete for attention. Grouping related measures and reserving space for priorities creates a clear starting point."
      }
    ],
    "learnings": [
      "I learned to pair each chart with a specific decision the project manager needs to make."
    ],
    "screenshots": [
      "/images/cases/project-pulse-ui/view-1.webp",
      "/images/cases/project-pulse-ui/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/project-pulse-ui/",
      "github": "https://github.com/abdurrah0006/project-pulse-ui"
    }
  },
  {
    "id": "visionary-labs-ui",
    "repo": "visionary-labs-ui",
    "title": "Visionary Labs UI",
    "category": "Website UI/UX Design",
    "year": "2026",
    "role": "UI/UX Designer",
    "featured": false,
    "image": "/images/cases/visionary-labs-ui/cover.webp",
    "preview": {
      "description": "Visionary Labs is a responsive creative agency concept with separate desktop and mobile layouts."
    },
    "overview": {
      "title": "Overview",
      "description": "Visionary Labs is a responsive creative agency concept with separate desktop and mobile layouts. The showcase presents the Figma design and exported screens from my Syntecxhub project."
    },
    "problem": {
      "title": "The problem",
      "description": "Potential clients need to understand what the agency does and see its work on screens of different sizes."
    },
    "solution": {
      "title": "The solution",
      "description": "The layout gives each service and project room to stand on its own, then leads visitors toward an enquiry."
    },
    "development": {
      "title": "How it works",
      "description": "I used Auto Layout and shared Figma components to keep spacing, type and controls aligned across both versions."
    },
    "features": [
      "Desktop and mobile layouts",
      "Agency services",
      "Project work",
      "Reusable components"
    ],
    "technologies": [
      "Figma",
      "Auto Layout",
      "Components"
    ],
    "challenges": [
      {
        "title": "Adapting the composition to mobile",
        "description": "A wide composition can make the sequence of content ambiguous when it collapses. I checked which heading and action should appear first on a phone."
      }
    ],
    "learnings": [
      "I learned to treat mobile reading order as its own design decision."
    ],
    "screenshots": [
      "/images/cases/visionary-labs-ui/view-1.webp",
      "/images/cases/visionary-labs-ui/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/visionary-labs-ui/",
      "github": "https://github.com/abdurrah0006/visionary-labs-ui"
    }
  },
  {
    "id": "python-school-projects",
    "repo": "python-school-projects",
    "title": "Python School Projects",
    "category": "Python Learning Projects",
    "year": "2023 - 2024",
    "role": "Student Developer",
    "featured": false,
    "image": "/images/cases/python-school-projects/cover.webp",
    "preview": {
      "description": "A school team project covering student records, railway data and a stack in Python."
    },
    "overview": {
      "title": "Overview",
      "description": "A school team project covering student records, railway data and a stack in Python. The live page demonstrates the stack. The student management program runs on a desktop."
    },
    "problem": {
      "title": "The problem",
      "description": "We needed a way to practise record editing, charting and data structures on examples we could inspect."
    },
    "solution": {
      "title": "The solution",
      "description": "A Tkinter interface manages student records. A separate exercise writes railway records to CSV, and a stack exercise demonstrates last-in-first-out behaviour."
    },
    "development": {
      "title": "How it works",
      "description": "The desktop scripts use MySQL, Pandas and Matplotlib. The web companion illustrates the stack with an interactive example."
    },
    "features": [
      "Student management",
      "Railway CSV records",
      "Marks charts",
      "Push and pop exercises"
    ],
    "technologies": [
      "Python",
      "Tkinter",
      "MySQL",
      "Pandas",
      "Matplotlib"
    ],
    "challenges": [
      {
        "title": "Separating data from the interface",
        "description": "A desktop form depends on the local database schema. Moving connection details into environment variables lets each teammate configure their own database."
      }
    ],
    "learnings": [
      "I learned how persistent records differ from the in-memory state of a stack and how to make those differences visible."
    ],
    "screenshots": [
      "/images/cases/python-school-projects/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/python-school-projects/",
      "github": "https://github.com/abdurrah0006/python-school-projects"
    }
  },
  {
    "id": "portfolio-v1",
    "repo": "portfolio-v1",
    "title": "Portfolio V1",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/portfolio-v1/cover.webp",
    "preview": {
      "description": "The first archived version of my personal portfolio, including its original 3D hero and résumé."
    },
    "overview": {
      "title": "Overview",
      "description": "The first archived version of my personal portfolio, including its original 3D hero and résumé."
    },
    "problem": {
      "title": "The problem",
      "description": "My first portfolio needed to bring personal details, project work and technical skills together."
    },
    "solution": {
      "title": "The solution",
      "description": "The homepage introduces my work and provides direct routes to projects, experience and contact information."
    },
    "development": {
      "title": "How it works",
      "description": "I paired React with Three.js and preserved the published files so the original experience remains accessible at /V1/."
    },
    "features": [
      "Original homepage",
      "3D introduction",
      "Projects",
      "Experience",
      "Résumé"
    ],
    "technologies": [
      "React",
      "Vite",
      "Three.js",
      "React Three Fiber"
    ],
    "challenges": [
      {
        "title": "Keeping older links working",
        "description": "Absolute assets can resolve against the latest portfolio. The archived build uses its own base path for scripts and media."
      }
    ],
    "learnings": [
      "I learned to keep a tested release alongside its source when preserving a site for comparison."
    ],
    "screenshots": [
      "/images/cases/portfolio-v1/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/V1/",
      "github": "https://github.com/abdurrah0006/portfolio-v1"
    }
  },
  {
    "id": "portfolio-v2",
    "repo": "portfolio-v2",
    "title": "Portfolio V2",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/portfolio-v2/cover.webp",
    "preview": {
      "description": "The second portfolio release, preserved with its design switcher, project pages and GitHub integration."
    },
    "overview": {
      "title": "Overview",
      "description": "The second portfolio release, preserved with its design switcher, project pages and GitHub integration."
    },
    "problem": {
      "title": "The problem",
      "description": "As my projects grew, a single gallery did not leave much space for process or implementation details."
    },
    "solution": {
      "title": "The solution",
      "description": "Dedicated project pages give each build its own story. Shared data keeps the home selection and project list connected."
    },
    "development": {
      "title": "How it works",
      "description": "I kept the React source and a snapshot of the deployed bundle together and adjusted public paths for /V2/."
    },
    "features": [
      "Multiple visual themes",
      "Light and dark modes",
      "GitHub project cards",
      "Case studies"
    ],
    "technologies": [
      "React",
      "Vite",
      "React Router",
      "JavaScript"
    ],
    "challenges": [
      {
        "title": "Archiving a live site",
        "description": "The published build contained root-relative assets. Checking those paths against the archived page helped preserve fonts, styles and the résumé."
      }
    ],
    "learnings": [
      "I learned to compare the actual browser build with the repository before moving a release."
    ],
    "screenshots": [
      "/images/cases/portfolio-v2/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/V2/",
      "github": "https://github.com/abdurrah0006/portfolio-v2"
    }
  },
  {
    "id": "github-profile",
    "repo": "abdurrah0006",
    "title": "GitHub Profile",
    "category": "Portfolio Website",
    "year": "2026",
    "role": "Developer",
    "featured": false,
    "image": "/images/cases/github-profile/cover.webp",
    "preview": {
      "description": "My GitHub profile connects a short professional introduction with six featured projects and live demos."
    },
    "overview": {
      "title": "Overview",
      "description": "My GitHub profile connects a short professional introduction with six featured projects and live demos."
    },
    "problem": {
      "title": "The problem",
      "description": "A long repository list makes it difficult for a new visitor to choose what to open first."
    },
    "solution": {
      "title": "The solution",
      "description": "A short selection points to the deployed applications, repository sources and case studies."
    },
    "development": {
      "title": "How it works",
      "description": "I maintained the profile in Markdown and published a companion project directory using the same project names and links."
    },
    "features": [
      "Profile introduction",
      "Featured repositories",
      "Live links",
      "Case studies"
    ],
    "technologies": [
      "Markdown",
      "GitHub",
      "HTML",
      "CSS"
    ],
    "challenges": [
      {
        "title": "Choosing what to feature",
        "description": "A balanced selection needs to show both technical breadth and working examples. I grouped projects by the experience a visitor can try."
      }
    ],
    "learnings": [
      "I learned to pair each featured project with a concrete reason to open it."
    ],
    "screenshots": [
      "/images/cases/github-profile/view-1.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/abdurrah0006/",
      "github": "https://github.com/abdurrah0006/abdurrah0006"
    }
  },
  {
    "id": "mini-projects",
    "repo": "mini-projects",
    "title": "Mini Projects",
    "category": "Utility and Game Collection",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/mini-projects/cover.webp",
    "preview": {
      "description": "Eight browser projects exploring JavaScript, HTML and CSS, from a keyboard calculator to a two-player game."
    },
    "overview": {
      "title": "Overview",
      "description": "Eight browser projects exploring JavaScript, HTML and CSS, from a keyboard calculator to a two-player game."
    },
    "problem": {
      "title": "The problem",
      "description": "Small exercises were scattered across separate repositories, making them hard to browse and compare."
    },
    "solution": {
      "title": "The solution",
      "description": "A single gallery launches each demo at its own URL. Every project has a separate README, screenshot and source folder."
    },
    "development": {
      "title": "How it works",
      "description": "I normalised the entry pages and repaired relative file references while keeping each demo independent."
    },
    "features": [
      "Calculator",
      "To-do list",
      "Tic-tac-toe",
      "Theme toggle",
      "Profile card",
      "Space 404",
      "Startup landing page",
      "HTML exercises"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "GSAP"
    ],
    "challenges": [
      {
        "title": "Moving individual applications",
        "description": "Different file names and nested asset folders meant the same URL pattern did not work everywhere. I checked every folder from its deployed path."
      }
    ],
    "learnings": [
      "I learned to use predictable entry points and relative links when publishing several apps together."
    ],
    "screenshots": [
      "/images/cases/mini-projects/view-1.webp",
      "/images/cases/mini-projects/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/mini-projects/",
      "github": "https://github.com/abdurrah0006/mini-projects"
    },
    "demos": [
      {
        "title": "Calculator",
        "desc": "Calculate with the keypad or keyboard and switch between light and dark themes.",
        "href": "https://abdurrah0006.github.io/mini-projects/calculator/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/calculator"
      },
      {
        "title": "To-do list",
        "desc": "Add tasks, mark them complete and filter the list by status.",
        "href": "https://abdurrah0006.github.io/mini-projects/todo-list/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/todo-list"
      },
      {
        "title": "Tic-tac-toe",
        "desc": "Take turns on one screen until a player wins or the board fills up.",
        "href": "https://abdurrah0006.github.io/mini-projects/tic-tac-toe/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/tic-tac-toe"
      },
      {
        "title": "Theme toggle",
        "desc": "Switch between two colour schemes with a single control.",
        "href": "https://abdurrah0006.github.io/mini-projects/theme-toggle/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/theme-toggle"
      },
      {
        "title": "Profile card",
        "desc": "Explore a compact profile with animated details, social links and two themes.",
        "href": "https://abdurrah0006.github.io/mini-projects/profile-card/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/profile-card"
      },
      {
        "title": "Space 404",
        "desc": "Follow an animated space scene on a custom missing-page screen.",
        "href": "https://abdurrah0006.github.io/mini-projects/space-404-page/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/space-404-page"
      },
      {
        "title": "Startup landing page",
        "desc": "Browse a Bootstrap layout with services and a sample contact form.",
        "href": "https://abdurrah0006.github.io/mini-projects/startup-landing-page/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/startup-landing-page"
      },
      {
        "title": "HTML exercises",
        "desc": "Explore four early experiments with type, images, lists and page structure.",
        "href": "https://abdurrah0006.github.io/mini-projects/html-exercises/",
        "code": "https://github.com/abdurrah0006/mini-projects/tree/main/html-exercises"
      }
    ]
  },
  {
    "id": "clocks-collection",
    "repo": "clocks-collection",
    "title": "Clocks Collection",
    "category": "Utility Collection",
    "year": "2026",
    "role": "Frontend Developer",
    "featured": false,
    "image": "/images/cases/clocks-collection/cover.webp",
    "preview": {
      "description": "Five timekeeping tools with analogue displays, alarms, lap timing and countdowns."
    },
    "overview": {
      "title": "Overview",
      "description": "Five timekeeping tools with analogue displays, alarms, lap timing and countdowns."
    },
    "problem": {
      "title": "The problem",
      "description": "Reading the time, measuring elapsed time and scheduling an alarm require different interactions."
    },
    "solution": {
      "title": "The solution",
      "description": "A gallery groups two analogue designs with an alarm, a stopwatch and a countdown, each with independent controls and a direct link."
    },
    "development": {
      "title": "How it works",
      "description": "The projects read browser time and use JavaScript to update hands, digits or elapsed values. Each folder contains its own styles and instructions."
    },
    "features": [
      "Alarm clock",
      "Minimalist clock",
      "Retro clock",
      "Stopwatch",
      "Countdown timer"
    ],
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "challenges": [
      {
        "title": "Understanding browser timing",
        "description": "Background tabs can delay callbacks. I documented the limits of browser alarms and kept the timer controls visible in each demo."
      }
    ],
    "learnings": [
      "I learned to distinguish a wall-clock reading from elapsed time when testing pause, reset and lap controls."
    ],
    "screenshots": [
      "/images/cases/clocks-collection/view-1.webp",
      "/images/cases/clocks-collection/view-2.webp"
    ],
    "links": {
      "live": "https://abdurrah0006.github.io/clocks-collection/",
      "github": "https://github.com/abdurrah0006/clocks-collection"
    },
    "demos": [
      {
        "title": "Alarm clock",
        "desc": "Set alarms, sort them by time and turn individual alarms on or off.",
        "href": "https://abdurrah0006.github.io/clocks-collection/alarm-clock/",
        "code": "https://github.com/abdurrah0006/clocks-collection/tree/main/alarm-clock"
      },
      {
        "title": "Minimalist clock",
        "desc": "Read local time on a quiet analogue face in either theme.",
        "href": "https://abdurrah0006.github.io/clocks-collection/minimalist-clock/",
        "code": "https://github.com/abdurrah0006/clocks-collection/tree/main/minimalist-clock"
      },
      {
        "title": "Retro clock",
        "desc": "Watch the hands track local time on a retro dial.",
        "href": "https://abdurrah0006.github.io/clocks-collection/retro-clock/",
        "code": "https://github.com/abdurrah0006/clocks-collection/tree/main/retro-clock"
      },
      {
        "title": "Stopwatch",
        "desc": "Measure elapsed time, record laps and compare splits.",
        "href": "https://abdurrah0006.github.io/clocks-collection/stopwatch/",
        "code": "https://github.com/abdurrah0006/clocks-collection/tree/main/stopwatch"
      },
      {
        "title": "Countdown timer",
        "desc": "Set a duration, pause the countdown and hear an alert at zero.",
        "href": "https://abdurrah0006.github.io/clocks-collection/countdown-timer/",
        "code": "https://github.com/abdurrah0006/clocks-collection/tree/main/countdown-timer"
      }
    ]
  }
];

export default projectsData;
