export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "pattern" | "quiz";
  description: string;
  videoUrl?: string;
  keyTakeaways: string[];
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "All Levels";
  duration: string;
  instructor: string;
  price: number;
  isFreePreview?: boolean;
  thumbnail: string;
  description: string;
  includesKit: boolean;
  lessons: Lesson[];
}

export const COURSES: Course[] = [
  {
    id: "course-1",
    slug: "crochet-from-scratch",
    title: "Crochet from Scratch: Complete Beginner's Mastery",
    level: "Beginner",
    duration: "4h 20m • 6 Lessons",
    instructor: "Sachecrafts Studio",
    price: 999,
    isFreePreview: true,
    thumbnail: "/images/crochet-workshop-poster.jpg",
    description:
      "Learn holding the hook, tension control, slip knots, chain stitch, single & double crochet, and finish your first coaster & pouch. Includes 1-month recorded class access.",
    includesKit: true,
    lessons: [
      {
        id: "l1",
        title: "1. Choosing Yarn, Hooks & Ergonomic Grip",
        duration: "18:40",
        type: "video",
        description:
          "Understand yarn weights, hook sizes (3.5mm vs 4.5mm), and how to hold your hook comfortably without wrist strain.",
        keyTakeaways: [
          "Match 4-ply cotton yarn with a 3.5mm–4.0mm hook",
          "Pencil grip vs. knife grip — find your natural posture",
          "How to read a yarn label for tension and care",
        ],
      },
      {
        id: "l2",
        title: "2. Slip Knot, Foundation Chain & Tension Control",
        duration: "24:15",
        type: "video",
        description:
          "Master the foundational slip knot and create even, rhythmic chain stitches without twisting.",
        keyTakeaways: [
          "Wrap yarn around your non-dominant index finger for steady tension",
          "Count V-shapes along the chain accurately",
          "Avoid overly tight starting chains",
        ],
      },
      {
        id: "l3",
        title: "3. Single Crochet (sc) & Turning Chains",
        duration: "32:00",
        type: "video",
        description:
          "Build your first flat swatch with clean, straight edges using single crochet and proper turning chains.",
        keyTakeaways: [
          "Insert hook under both top loops of the stitch",
          "Always count stitches at the end of every row",
          "Use stitch markers on the first and last stitch",
        ],
      },
      {
        id: "l4",
        title: "4. Double Crochet (dc) & Granny Square Basics",
        duration: "38:10",
        type: "video",
        description:
          "Learn taller stitches and work in the round to create your very first botanical granny square coaster.",
        keyTakeaways: [
          "Yarn over before inserting the hook",
          "Magic ring vs. chain-4 ring starting methods",
          "Corner chain-2 spaces for crisp square geometry",
        ],
      },
      {
        id: "l5",
        title: "5. Beginner's Stitch Knowledge Check",
        duration: "5 min",
        type: "quiz",
        description: "Quick interactive check to lock in US crochet terminology and tension basics.",
        keyTakeaways: ["Verify stitch abbreviations", "Troubleshoot common edge mistakes"],
        quizQuestion: {
          question: "Which stitch is typically used at the end of a single crochet row to bring the yarn up to height for the next row?",
          options: ["Chain 1 (ch 1)", "Chain 4 (ch 4)", "Slip stitch", "Magic ring"],
          correctIndex: 0,
        },
      },
    ],
  },
  {
    id: "course-2",
    slug: "amigurumi-bear-workshop",
    title: "Amigurumi Plushies: Stitch Barnabas the Bear",
    level: "Intermediate",
    duration: "5h 10m • 4 Lessons",
    instructor: "Sachecrafts Studio",
    price: 1499,
    thumbnail: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=80",
    description:
      "Step-by-step guided project to crochet, stuff, embroider, and assemble an heirloom amigurumi bear with a removable striped sweater.",
    includesKit: true,
    lessons: [
      {
        id: "a1",
        title: "1. Invisible Decreases & Magic Ring",
        duration: "28:00",
        type: "video",
        description: "Keep stuffing completely hidden with tight amigurumi tension and invisible decreases.",
        keyTakeaways: ["Front-loop-only invisible decrease", "Spiral rounds with a running stitch marker"],
      },
      {
        id: "a2",
        title: "2. Shaping Head, Ears & Limbs",
        duration: "45:20",
        type: "video",
        description: "Follow the round-by-round increase/decrease chart for proportional plushie shaping.",
        keyTakeaways: ["Even stuffing without lumps", "Symmetrical ear placement"],
      },
      {
        id: "a3",
        title: "3. Striped Sweater & Facial Embroidery",
        duration: "36:15",
        type: "pattern",
        description: "Seamless color changes for the striped sweater and classic embroidered nose.",
        keyTakeaways: ["Jogless stripe technique in the round", "Securing safety eyes"],
      },
    ],
  },
  {
    id: "course-3",
    slug: "cable-tote-masterclass",
    title: "Textured Bags: Cable-Stitch Tote & Floral Charm",
    level: "All Levels",
    duration: "3h 45m • 3 Lessons",
    instructor: "Sachecrafts Studio",
    price: 1299,
    thumbnail: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
    description:
      "Create a sturdy, lined cable-stitch tote bag using front-post stitches and add a 3D blossom keychain.",
    includesKit: false,
    lessons: [
      {
        id: "t1",
        title: "1. Front-Post & Back-Post Cable Stitches",
        duration: "34:00",
        type: "video",
        description: "Master raised braided cables that give structured bags their signature texture.",
        keyTakeaways: ["Crossing front-post treble stitches", "Maintaining bag wall stiffness"],
      },
      {
        id: "t2",
        title: "2. Reinforced Straps & Muslin Lining",
        duration: "40:00",
        type: "video",
        description: "Prevent strap stretch with thermal-stitch handles and hand-sew a clean cotton lining.",
        keyTakeaways: ["Zero-stretch strap technique", "Invisible whip-stitch lining"],
      },
    ],
  },
];
