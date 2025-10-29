{
  "meta": {
    "app_name": "TransitOps TMS",
    "problem_type": "Transport Management System web app",
    "audience": ["Dispatchers", "Operations managers", "Customer support", "Executives"],
    "brand_attributes": ["trustworthy", "precise", "calm", "efficient", "no-nonsense"],
    "success_actions": [
      "create-order",
      "optimize-route",
      "assign-carrier",
      "track-shipment",
      "resolve-exception",
      "share-tracking-link",
      "export-report"
    ]
  },
  "design_personality": {
    "style_fusion": "Swiss grid + Functional minimalism with light glass accents on panels. Map-first for planning, data-first for analytics.",
    "mood": "calm enterprise with confident accents"
  },
  "typography": {
    "fonts": {
      "heading": "Space Grotesk",
      "body": "Karla",
      "mono": "Roboto Mono"
    },
    "import_in_index.html": "<link href=\"https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Karla:wght@400;500;600;700&family=Roboto+Mono:wght@400;500;700&display=swap\" rel=\"stylesheet\">",
    "tailwind_usage": {
      "heading_class": "font-['Space Grotesk'] tracking-tight text-slate-900 dark:text-slate-50",
      "body_class": "font-['Karla'] text-slate-700 dark:text-slate-200",
      "mono_class": "font-['Roboto Mono']"
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl leading-tight",
      "h2": "text-base md:text-lg font-semibold",
      "h3": "text-lg md:text-xl font-semibold",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    },
    "usage_notes": [
      "Use H1 once per page (page title)",
      "H2 for section headers (Orders, Map, Activity)",
      "Constrain line-length of text blocks to max-w-prose"
    ]
  },
  "color_system": {
    "palette": {
      "primary": "#0A6EBD",
      "primary_muted": "#D9ECFB",
      "accent": "#FF8A3D",
      "success": "#16A34A",
      "warning": "#D97706",
      "danger": "#DC2626",
      "info": "#0891B2",
      "bg": "#F7FAFC",
      "bg_card": "#FFFFFF",
      "fg": "#0F172A",
      "muted_fg": "#475569"
    },
    "dark_palette": {
      "primary": "#7CC4FF",
      "accent": "#FFB37A",
      "bg": "#0B1220",
      "bg_card": "#0F1829",
      "fg": "#E2E8F0",
      "muted_fg": "#94A3B8"
    },
    "css_tokens": {
      "root": ":root{--brand:210 92% 37%;--brand-50:210 92% 95%;--accent:24 100% 62%;--bg:210 40% 98%;--bg-card:0 0% 100%;--fg:222 47% 11%;--muted-fg:215 20% 47%;--success:142 71% 45%;--warning:32 95% 35%;--danger:0 72% 50%;--ring:210 92% 37%;--radius:10px}",
      "dark": ".dark{--brand:210 92% 72%;--accent:30 100% 73%;--bg:222 47% 7%;--bg-card:222 47% 9%;--fg:210 40% 96%;--muted-fg:215 20% 70%;--ring:210 92% 72%}"
    },
    "gradients": {
      "light_ok": "bg-[linear-gradient(135deg,theme(colors.teal.50),theme(colors.sky.50),theme(colors.slate.50))]",
      "dark_ok": "bg-[radial-gradient(1200px_500px_at_80%_-10%,rgba(124,196,255,0.12),transparent),radial-gradient(800px_400px_at_10%_-10%,rgba(255,179,122,0.08),transparent)]",
      "notes": [
        "Apply only to section backgrounds (hero, empty states, top dashboard belt)",
        "Never on tables or dense text areas",
        "Keep gradient area <= 20% of viewport; otherwise fallback to solid"
      ]
    }
  },
  "tokens": {
    "spacing": {
      "section_y": "py-8 sm:py-10 lg:py-14",
      "gap_page": "gap-6 lg:gap-8",
      "container": "max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8"
    },
    "radius": {
      "sm": "rounded-md",
      "md": "rounded-lg",
      "lg": "rounded-xl"
    },
    "shadow": {
      "sm": "shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
      "md": "shadow-[0_8px_30px_rgba(2,6,23,0.08)]",
      "focus": "ring-2 ring-[hsl(var(--ring))] ring-offset-2 ring-offset-white dark:ring-offset-[hsl(var(--bg))]"
    },
    "borders": {
      "subtle": "border border-slate-200/70 dark:border-slate-700/60"
    },n    "noise_css": ".noise-overlay:before{content:'';position:absolute;inset:0;background-image:url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"256\" height=\"256\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"4\" stitchTiles=\"stitch\"/></filter><rect width=\"100%\" height=\"100%\" filter=\"url(%23n)\" opacity=\"0.04\"/></svg>');pointer-events:none}"
  },
  "layout": {
    "nav": {
      "type": "left-sidebar",
      "width": "w-64",
      "collapsed_width": "w-16",
      "header_height": "h-14",
      "patterns": [
        "Primary nav: icons + labels (NavigationMenu / Sheet on mobile)",
        "Breadcrumbs below top bar",
        "Global search using Command palette"
      ]
    },
    "dashboard_grid": {
      "mobile": "grid grid-cols-1 gap-4",
      "desktop": "grid grid-cols-12 gap-6",
      "zones": [
        {"area": "KPI belt", "class": "col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4"},
        {"area": "Charts", "class": "col-span-12 lg:col-span-8"},
        {"area": "Table", "class": "col-span-12 lg:col-span-4"}
      ]
    },
    "route_planner": {
      "split": "lg:grid lg:grid-cols-[minmax(320px,420px)_1fr]",
      "left_panel": "sticky top-14 h-[calc(100dvh-56px)] overflow-y-auto p-4 space-y-4",
      "map_panel": "relative h-[60vh] lg:h-[calc(100dvh-56px)]"
    }
  },
  "components": {
    "button": {
      "style": "Professional/Corporate",
      "variants": {
        "primary": "bg-[hsl(var(--brand))] text-white hover:bg-[hsl(var(--brand))]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--brand))]",
        "secondary": "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
        "ghost": "bg-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/70",
        "destructive": "bg-red-600 text-white hover:bg-red-500"
      },
      "radius": "rounded-lg",
      "sizes": {
        "sm": "h-8 px-3 text-sm",
        "md": "h-10 px-4 text-sm",
        "lg": "h-11 px-5 text-base"
      },
      "testid_rule": "All buttons must set data-testid, e.g., data-testid=\"create-order-button\""
    },
    "cards": {
      "base": "bg-[hsl(var(--bg-card))] backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 rounded-xl",
      "kpi_card": "p-4 flex items-center justify-between",
      "interactive": "transition-colors hover:border-slate-300/80 dark:hover:border-slate-600/80"
    },
    "inputs": {
      "base": "h-10 rounded-md border-slate-200 focus:ring-2 focus:ring-[hsl(var(--ring))] focus:border-slate-300 dark:border-slate-700",
      "with_icon": "pl-9"
    },
    "tables": {
      "density": "even:divide-y divide-slate-100 dark:divide-slate-800",
      "row_hover": "hover:bg-slate-50 dark:hover:bg-slate-800/60",
      "sticky_headers": "sticky top-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur"
    },
    "badges": {
      "status": {
        "planned": "bg-slate-100 text-slate-700",
        "in_transit": "bg-sky-100 text-sky-800",
        "delayed": "bg-amber-100 text-amber-800",
        "delivered": "bg-emerald-100 text-emerald-800",
        "exception": "bg-rose-100 text-rose-800"
      }
    },
    "micro_interactions": [
      "Hover: slight background tint for list rows and cards",
      "Press: scale-95 on actionable icons",
      "Reveal: slide-in panels using Sheet or Drawer",
      "Map: subtle marker bounce on select"
    ]
  },
  "shadcn_component_paths": {
    "button": "/app/frontend/src/components/ui/button.jsx",
    "card": "/app/frontend/src/components/ui/card.jsx",
    "tabs": "/app/frontend/src/components/ui/tabs.jsx",
    "table": "/app/frontend/src/components/ui/table.jsx",
    "badge": "/app/frontend/src/components/ui/badge.jsx",
    "dropdown_menu": "/app/frontend/src/components/ui/dropdown-menu.jsx",
    "dialog": "/app/frontend/src/components/ui/dialog.jsx",
    "sheet": "/app/frontend/src/components/ui/sheet.jsx",
    "select": "/app/frontend/src/components/ui/select.jsx",
    "input": "/app/frontend/src/components/ui/input.jsx",
    "label": "/app/frontend/src/components/ui/label.jsx",
    "calendar": "/app/frontend/src/components/ui/calendar.jsx",
    "toast": "/app/frontend/src/components/ui/sonner.jsx",
    "progress": "/app/frontend/src/components/ui/progress.jsx",
    "tooltip": "/app/frontend/src/components/ui/tooltip.jsx",
    "pagination": "/app/frontend/src/components/ui/pagination.jsx",
    "navigation_menu": "/app/frontend/src/components/ui/navigation-menu.jsx",
    "breadcrumb": "/app/frontend/src/components/ui/breadcrumb.jsx",
    "command": "/app/frontend/src/components/ui/command.jsx",
    "accordion": "/app/frontend/src/components/ui/accordion.jsx",
    "switch": "/app/frontend/src/components/ui/switch.jsx",
    "checkbox": "/app/frontend/src/components/ui/checkbox.jsx"
  },
  "feature_patterns": {
    "auth_jwt": {
      "screens": ["Login", "Forgot Password"],
      "components": ["card", "input", "button", "toast"],
      "notes": [
        "Do not center the entire app container; center only the auth card within a grid",
        "Show error via sonner with data-testid=\"login-error-toast\""
      ],
      "testids": [
        "data-testid=\"login-username-input\"",
        "data-testid=\"login-password-input\"",
        "data-testid=\"login-form-submit-button\""
      ]
    },
    "dashboard": {
      "kpis": ["Total Orders", "On-time %", "Active Vehicles", "Exceptions"],
      "layout": "KPI belt on top, charts middle, recent orders table right",
      "components": ["card", "badge", "tabs", "table"],
      "testids": [
        "data-testid=\"kpi-on-time\"",
        "data-testid=\"chart-orders-trend\"",
        "data-testid=\"recent-orders-table\""
      ]
    },
    "order_management": {
      "actions": ["create", "edit", "assign", "cancel"],
      "components": ["dialog", "form", "calendar", "select", "table", "badge"],
      "list_columns": ["Order #", "Customer", "Pickup → Dropoff", "ETA", "Status", "Carrier"],
      "testids": [
        "data-testid=\"create-order-button\"",
        "data-testid=\"order-table\"",
        "data-testid=\"order-status-badge\""
      ]
    },
    "route_planning": {
      "layout": "Split: left list + parameters, right map",
      "components": ["sheet", "accordion", "select", "checkbox", "button", "command"],
      "map": "OpenStreetMap via React-Leaflet",
      "left_panel": ["Unassigned stops list (draggable)", "Vehicle selector", "Optimization params"],
      "testids": [
        "data-testid=\"optimize-route-button\"",
        "data-testid=\"vehicle-select\"",
        "data-testid=\"stops-list\""
      ]
    },
    "carrier_management": {
      "views": ["Carriers table", "Driver detail drawer"],
      "components": ["table", "sheet", "badge", "tabs", "toast"],
      "testids": [
        "data-testid=\"carrier-table\"",
        "data-testid=\"driver-detail-drawer\""
      ]
    },
    "tracking_visibility": {
      "map": "vehicle markers + route polyline; live status chips",
      "components": ["badge", "tooltip", "dropdown_menu"],
      "testids": [
        "data-testid=\"map-vehicle-marker\"",
        "data-testid=\"route-polyline\""
      ]
    },
    "analytics_reporting": {
      "charts": ["Orders over time", "On-time %", "Top lanes", "Exceptions per reason"],
      "components": ["tabs", "card", "table"],
      "testids": [
        "data-testid=\"chart-orders\"",
        "data-testid=\"chart-on-time\"",
        "data-testid=\"report-export-button\""
      ]
    },
    "customer_portal": {
      "features": ["track link", "notifications", "documents"],
      "components": ["card", "progress", "badge", "accordion"],
      "testids": ["data-testid=\"public-tracking-progress\""]
    }
  },
  "libraries_and_install": {
    "maps": {
      "package": "react-leaflet + leaflet",
      "install": "npm i react-leaflet leaflet",
      "css": "import 'leaflet/dist/leaflet.css' // in App.js or entry",
      "sample_component_jsx": "import {MapContainer, TileLayer, Marker, Polyline, useMap} from 'react-leaflet'\nexport default function FleetMap({center=[37.7749,-122.4194], zoom=10, route=[], markers=[]}){\n  return (<div className='relative h-full' data-testid='fleet-map'><MapContainer center={center} zoom={zoom} className='h-full w-full rounded-lg' scrollWheelZoom><TileLayer attribution='&copy; OpenStreetMap contributors' url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'/> {route.length>0 && <Polyline positions={route} pathOptions={{color:'#0A6EBD', weight:4}}/>} {markers.map((m,i)=>(<Marker key={i} position={m}/>))}</MapContainer></div>) }"
    },
    "charts": {
      "package": "recharts",
      "install": "npm i recharts",
      "sample_component_jsx": "import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts'\nexport function OrdersTrend({data}){ return (<div className='h-64' data-testid='chart-orders'><ResponsiveContainer width='100%' height='100%'><LineChart data={data}><CartesianGrid strokeDasharray='3 3' stroke='rgba(148,163,184,0.3)'/><XAxis dataKey='date'/><YAxis/><Tooltip/><Line type='monotone' dataKey='orders' stroke='#0A6EBD' strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div>) }"
    },
    "animation": {
      "package": "framer-motion",
      "install": "npm i framer-motion",
      "usage": "Use motion.div for entrance (opacity/translateY) and icon micro-interactions. Apply only to interactive elements; do not set transition: all."
    },
    "toasts": {
      "package": "sonner",
      "path": "/app/frontend/src/components/ui/sonner.jsx",
      "usage": "Import Toaster and use toast.success/error for feedback"
    }
  },
  "page_skeletons": {
    "AppShell": "<div class='min-h-dvh bg-[hsl(var(--bg))] text-[hsl(var(--fg))]'><header class='h-14 border-b flex items-center px-4 gap-2 sticky top-0 z-40 bg-white/80 backdrop-blur'>/* top bar */</header><div class='flex'><aside class='hidden lg:block w-64 border-r h-[calc(100dvh-56px)] sticky top-14 overflow-y-auto p-3'>/* nav */</aside><main class='flex-1 p-4 lg:p-6'>/* routed pages */</main></div></div>",
    "Dashboard": "KPI grid (4 cards) + two-column charts + recent orders table",
    "RoutePlanner": "Left: Stops/vehicles/params in accordions; Right: Map with controls overlay"
  },
  "accessibility": {
    "contrast": "Maintain WCAG AA for text and UI elements",
    "focus": "Use ring tokens; ensure outline visible on keyboard navigation",
    "motion_reduction": "Respect prefers-reduced-motion: reduce animation duration and disable non-essential motion",
    "map_a11y": "Markers require accessible names and aria-label; provide tab-navigation to map controls"
  },
  "testing_conventions": {
    "rule": "Every interactive and key informational element MUST include data-testid using kebab-case describing role",
    "examples": [
      "data-testid=\"sidebar-toggle-button\"",
      "data-testid=\"order-row-<id>\"",
      "data-testid=\"optimize-route-button\"",
      "data-testid=\"vehicle-select\"",
      "data-testid=\"export-report-button\""
    ]
  },
  "motion_and_interactions": {
    "hover": {
      "button": "transition-colors",
      "row": "hover:bg-slate-50 dark:hover:bg-slate-800/60"
    },
    "entrance": "Use framer-motion: initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.3, ease:'easeOut'}}",
    "map": "On marker select, briefly scale/bounce marker icon; pan to selection and open detail Sheet",
    "scroll": "Sticky headers; do not animate scroll-linked heavies on low-end devices"
  },
  "images_urls": [
    {
      "url": "https://images.unsplash.com/photo-1721561091026-1439cc7147c7?crop=entropy&cs=srgb&fm=jpg&q=85",
      "category": "hero/empty",
      "description": "minimal highway lights, calm enterprise backdrop"
    },
    {
      "url": "https://images.unsplash.com/photo-1625153979079-659514a98de5?crop=entropy&cs=srgb&fm=jpg&q=85",
      "category": "analytics cover",
      "description": "aerial city at night for reports cover (use dark overlay)"
    },
    {
      "url": "https://images.unsplash.com/photo-1511107157989-045365f9ce90?crop=entropy&cs=srgb&fm=jpg&q=85",
      "category": "route planning",
      "description": "aerial road network for marketing/empty map state"
    }
  ],
  "new_components_to_create": {
    "KPIStat.jsx": "export const KPIStat = ({label, value, delta, icon:Icon}) => (<div className=\"p-4 rounded-xl border bg-white dark:bg-slate-900\" data-testid=\"kpi-stat\"><div className=\"flex items-center justify-between\"><div><div className=\"text-sm text-slate-500\">{label}</div><div className=\"text-2xl font-semibold\">{value}</div>{delta && <div className=\"text-xs text-emerald-600\">{delta}</div>}</div>{Icon && <Icon className=\"size-6 text-slate-400\" aria-hidden=\"true\"/>}</div></div>)",
    "MapPanel.jsx": "export const MapPanel = ({children}) => (<div className=\"relative h-[60vh] lg:h-[calc(100dvh-56px)] rounded-xl overflow-hidden border\" data-testid=\"map-panel\">{children}</div>)",
    "RouteList.jsx": "export const RouteList = ({stops=[], onSelect}) => (<ul className=\"divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border\" data-testid=\"stops-list\">{stops.map((s,i)=>(<li key={i} className=\"p-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer\" onClick={()=>onSelect?.(s)}><div className=\"text-sm font-medium\">{s.name}</div><div className=\"text-xs text-slate-500\">{s.address}</div></li>))}</ul>)"
  },
  "icons": {
    "library": "lucide-react or FontAwesome CDN",
    "note": "Do not use emoji for icons"
  },
  "gradients_policy": {
    "restrictions": [
      "No dark/saturated gradient combos (e.g., purple/pink, green/blue, red/pink)",
      "Gradients never exceed 20% viewport",
      "Never on text-heavy content or small UI (<100px)",
      "No stacked gradient layers in same viewport"
    ],
    "allowed": [
      "Section backgrounds (hero/top belt)",
      "Decorative overlays",
      "Light, 2–3 color soft gradients only"
    ]
  },
  "navigation": {
    "primary_items": [
      {"icon": "Package", "label": "Orders", "to": "/orders", "testid": "nav-orders"},
      {"icon": "Route", "label": "Route Plan", "to": "/routes", "testid": "nav-routes"},
      {"icon": "Truck", "label": "Carriers", "to": "/carriers", "testid": "nav-carriers"},
      {"icon": "Map", "label": "Tracking", "to": "/tracking", "testid": "nav-tracking"},
      {"icon": "BarChart3", "label": "Analytics", "to": "/analytics", "testid": "nav-analytics"},
      {"icon": "Users", "label": "Customers", "to": "/customers", "testid": "nav-customers"}
    ]
  },
  "access_patterns_per_screen": {
    "orders_table": ["Sortable headers with aria-sort", "Focusable row actions", "Visible focus rings"],
    "map_screen": ["Keyboard shortcuts for zoom (+/-)", "Aria labels on markers", "High-contrast route lines"]
  },
  "component_path": "/app/frontend/src/components/ui/",
  "instructions_to_main_agent": [
    "1) Add Google Fonts link in index.html and apply body/heading classes globally",
    "2) Add CSS tokens to :root and .dark in src/index.css (align with provided tokens)",
    "3) Build AppShell with left sidebar, sticky topbar, and content area",
    "4) Implement Dashboard using KPIStat, Recharts OrdersTrend, and Recent Orders table",
    "5) Implement Route Planner split layout using MapPanel + React-Leaflet; ensure controls have data-testid",
    "6) Use shadcn components exclusively for inputs, dropdowns, calendar, dialogs, sheets, toasts",
    "7) Apply micro-interactions via framer-motion on modals/panels and hover/press states via Tailwind transitions (no transition: all)",
    "8) Ensure every interactive element has data-testid per conventions",
    "9) Validate all color contrast in light and dark; fall back to solids if gradient area >20% viewport",
    "10) Use sonner to display success/error notices for create/assign/export actions"
  ]
}

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>