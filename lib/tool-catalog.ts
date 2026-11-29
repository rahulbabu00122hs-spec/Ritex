export type CatalogTool = { id: string; name: string; category: string; description: string; slug: string; status: "planned" };

const groups = [
  {
    "category": "Calculators",
    "subjects": [
      "Age",
      "BMI",
      "Body Fat",
      "Calorie",
      "Pregnancy Due Date",
      "Date Difference",
      "Grade",
      "GPA",
      "CGPA",
      "Fuel Cost"
    ],
    "actions": [
      "Basic",
      "Advanced",
      "Scientific",
      "Estimate",
      "Comparison"
    ]
  },
  {
    "category": "Finance",
    "subjects": [
      "SIP",
      "Lumpsum",
      "EMI",
      "Loan Eligibility",
      "Compound Interest",
      "Simple Interest",
      "FD",
      "RD",
      "PPF",
      "Gratuity"
    ],
    "actions": [
      "Calculator",
      "Planner",
      "Estimator",
      "Breakdown",
      "Comparison"
    ]
  },
  {
    "category": "Math",
    "subjects": [
      "Percentage",
      "Fraction",
      "Ratio",
      "Proportion",
      "Average",
      "Median",
      "Mode",
      "Standard Deviation",
      "Prime Number",
      "LCM HCF"
    ],
    "actions": [
      "Calculator",
      "Solver",
      "Converter",
      "Finder",
      "Generator"
    ]
  },
  {
    "category": "Health Fitness",
    "subjects": [
      "BMI",
      "BMR",
      "TDEE",
      "Ideal Weight",
      "Water Intake",
      "Heart Rate",
      "Pace",
      "One Rep Max",
      "Body Fat",
      "Macro Nutrient"
    ],
    "actions": [
      "Calculator",
      "Tracker",
      "Estimator",
      "Planner",
      "Analyzer"
    ]
  },
  {
    "category": "Unit Converters",
    "subjects": [
      "Length",
      "Area",
      "Volume",
      "Weight",
      "Speed",
      "Pressure",
      "Energy",
      "Power",
      "Angle",
      "Time"
    ],
    "actions": [
      "Converter",
      "Conversion Table",
      "Quick Converter",
      "Unit Calculator",
      "Batch Converter"
    ]
  },
  {
    "category": "Image Tools",
    "subjects": [
      "Image Resize",
      "Image Crop",
      "Image Compress",
      "Image Rotate",
      "Image Flip",
      "Image Format",
      "Image to Base64",
      "Image Color Picker",
      "Image Metadata",
      "Image Dimensions"
    ],
    "actions": [
      "Tool",
      "Editor",
      "Converter",
      "Optimizer",
      "Generator"
    ]
  },
  {
    "category": "PDF Tools",
    "subjects": [
      "PDF Merge",
      "PDF Split",
      "PDF Compress",
      "PDF Rotate",
      "PDF Unlock",
      "PDF Protect",
      "PDF to Image",
      "Image to PDF",
      "PDF Page Extract",
      "PDF Watermark"
    ],
    "actions": [
      "Tool",
      "Utility",
      "Processor",
      "Converter",
      "Organizer"
    ]
  },
  {
    "category": "Text Tools",
    "subjects": [
      "Word Count",
      "Character Count",
      "Line Count",
      "Text Diff",
      "Text Sort",
      "Text Remove Duplicate",
      "Text Extract",
      "Text Reverse",
      "Text Slug",
      "Text Cleanup"
    ],
    "actions": [
      "Tool",
      "Formatter",
      "Analyzer",
      "Converter",
      "Generator"
    ]
  },
  {
    "category": "Developer Tools",
    "subjects": [
      "JSON",
      "XML",
      "HTML",
      "CSS",
      "JavaScript",
      "SQL",
      "Regex",
      "URL",
      "Base64",
      "JWT"
    ],
    "actions": [
      "Formatter",
      "Validator",
      "Beautifier",
      "Minifier",
      "Encoder"
    ]
  },
  {
    "category": "SEO Tools",
    "subjects": [
      "Meta Tag",
      "SERP Snippet",
      "Keyword Density",
      "Robots.txt",
      "Sitemap",
      "Canonical URL",
      "Open Graph",
      "Twitter Card",
      "Schema Markup",
      "Slug"
    ],
    "actions": [
      "Generator",
      "Checker",
      "Analyzer",
      "Preview",
      "Validator"
    ]
  },
  {
    "category": "Color Tools",
    "subjects": [
      "HEX",
      "RGB",
      "HSL",
      "CMYK",
      "Gradient",
      "Contrast",
      "Palette",
      "Color Blindness",
      "Color Name",
      "Color Shade"
    ],
    "actions": [
      "Converter",
      "Picker",
      "Generator",
      "Checker",
      "Mixer"
    ]
  },
  {
    "category": "Date Time Tools",
    "subjects": [
      "Date",
      "Time",
      "Timezone",
      "Countdown",
      "Stopwatch",
      "Calendar",
      "Business Day",
      "Work Hour",
      "Unix Timestamp",
      "Week Number"
    ],
    "actions": [
      "Calculator",
      "Converter",
      "Planner",
      "Generator",
      "Counter"
    ]
  },
  {
    "category": "Data Tools",
    "subjects": [
      "CSV",
      "TSV",
      "JSON Array",
      "JSON Object",
      "XML Data",
      "YAML",
      "SQL Insert",
      "SQL Table",
      "Data Sample",
      "Duplicate Row"
    ],
    "actions": [
      "Converter",
      "Generator",
      "Viewer",
      "Validator",
      "Cleaner"
    ]
  },
  {
    "category": "File Tools",
    "subjects": [
      "File Size",
      "File Extension",
      "MIME Type",
      "Checksum",
      "SHA Hash",
      "MD5 Hash",
      "File Name",
      "Folder Size",
      "Archive",
      "Binary"
    ],
    "actions": [
      "Checker",
      "Calculator",
      "Generator",
      "Inspector",
      "Converter"
    ]
  },
  {
    "category": "Education Tools",
    "subjects": [
      "Exam Score",
      "Grade Point",
      "Study Time",
      "Reading Time",
      "Typing Speed",
      "WPM",
      "Word Difficulty",
      "Flashcard",
      "Citation",
      "Reference"
    ],
    "actions": [
      "Calculator",
      "Planner",
      "Generator",
      "Converter",
      "Tracker"
    ]
  },
  {
    "category": "Business Tools",
    "subjects": [
      "Profit Margin",
      "Markup",
      "Break Even",
      "Sales Tax",
      "VAT",
      "Invoice",
      "Commission",
      "Payroll",
      "Hourly Rate",
      "Inventory"
    ],
    "actions": [
      "Calculator",
      "Generator",
      "Planner",
      "Estimator",
      "Analyzer"
    ]
  },
  {
    "category": "Writing Tools",
    "subjects": [
      "Readability",
      "Sentence Length",
      "Paragraph",
      "Headline",
      "Title",
      "Summary",
      "Outline",
      "Meeting Notes",
      "Email Subject",
      "Bio"
    ],
    "actions": [
      "Analyzer",
      "Generator",
      "Counter",
      "Formatter",
      "Assistant"
    ]
  },
  {
    "category": "Social Media Tools",
    "subjects": [
      "Hashtag",
      "Caption",
      "Post Length",
      "Bio",
      "Username",
      "YouTube Tag",
      "Video Title",
      "Thumbnail Size",
      "Engagement Rate",
      "Posting Time"
    ],
    "actions": [
      "Generator",
      "Counter",
      "Analyzer",
      "Planner",
      "Formatter"
    ]
  },
  {
    "category": "Security Tools",
    "subjects": [
      "Password Strength",
      "Password",
      "Passphrase",
      "Random Token",
      "UUID",
      "Hash",
      "URL Encode",
      "URL Decode",
      "QR Payload",
      "Text Redaction"
    ],
    "actions": [
      "Checker",
      "Generator",
      "Encoder",
      "Decoder",
      "Validator"
    ]
  },
  {
    "category": "Shopping Tools",
    "subjects": [
      "Discount",
      "Sales Tax",
      "Tip",
      "Unit Price",
      "Price Per Weight",
      "Shipping Cost",
      "Coupon Savings",
      "Split Bill",
      "Cashback",
      "Currency Markup"
    ],
    "actions": [
      "Calculator",
      "Comparison",
      "Estimator",
      "Planner",
      "Breakdown"
    ]
  }
] as const;

const plannedTools: CatalogTool[] = groups.flatMap((group) =>
  group.subjects.flatMap((subject) =>
    group.actions.map((action) => {
      const name = `${subject} ${action}`;
      const slug = `${group.category}-${subject}-${action}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return { id: slug, name, category: group.category, description: `${name} for quick, accurate everyday tasks.`, slug, status: "planned" as const };
    })
  )
).slice(0, 988);

export const toolCatalog: CatalogTool[] = plannedTools;
export const toolCatalogCount = toolCatalog.length;
export const toolCatalogCategories = Array.from(new Set(toolCatalog.map((tool) => tool.category)));
