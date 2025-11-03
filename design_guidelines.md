# DigitalVault Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern digital marketplaces (Gumroad, Stripe, Shopify) combined with contemporary SaaS aesthetics (Linear, Notion) to create a trustworthy yet approachable e-commerce experience. The design emphasizes product visibility, seamless transactions, and professional credibility.

**Core Design Principles**:
1. **Trust First**: Clean, professional aesthetic that builds confidence in digital purchases
2. **Product Hero**: Every design decision elevates product visibility and appeal
3. **Friction-Free Flow**: Minimal steps from discovery to download
4. **Premium Accessibility**: High-end feel without complexity

---

## Typography System

**Font Families** (Google Fonts via CDN):
- **Primary**: Inter (headings, UI elements, navigation)
- **Secondary**: Inter (body text, descriptions)
- **Accent**: Space Grotesk (hero headlines, pricing, special callouts)

**Type Scale**:
- Hero Headline: text-6xl md:text-7xl, font-bold, Space Grotesk
- Page Titles: text-4xl md:text-5xl, font-bold, Inter
- Section Headers: text-3xl md:text-4xl, font-semibold, Inter
- Card Titles: text-xl md:text-2xl, font-semibold, Inter
- Body Large: text-lg, font-normal, Inter
- Body Regular: text-base, font-normal, Inter
- Small/Meta: text-sm, font-medium, Inter
- Micro/Labels: text-xs, font-medium, uppercase, tracking-wide

---

## Layout System

**Spacing Primitives** (Tailwind units):
- **Core spacing set**: 2, 4, 6, 8, 12, 16, 24
- **Section padding**: py-16 md:py-24 (generous breathing room)
- **Component gaps**: gap-6 md:gap-8 (grid/flex layouts)
- **Card padding**: p-6 md:p-8
- **Form spacing**: space-y-6
- **Container max-widths**: max-w-7xl for most content, max-w-6xl for focused sections

**Grid Systems**:
- Product grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Featured categories: grid-cols-2 lg:grid-cols-4
- Dashboard: grid-cols-1 lg:grid-cols-3 (sidebar + content)

---

## Component Library

### Navigation
- **Header**: Full-width sticky header with logo left, nav center, user/cart actions right
- **Main Nav**: Horizontal links with subtle hover states, shopping cart icon with badge counter
- **Mobile**: Slide-out drawer with full navigation, backdrop overlay

### Hero Section (Home)
- **Layout**: Full viewport height (min-h-screen) with centered content overlay
- **Structure**: Large headline, compelling subheadline (text-xl), dual CTA buttons (primary + secondary)
- **Background**: Large hero image showing digital products in use (laptop with ebook, headphones for podcast, etc.)
- **CTAs**: Primary button with blurred background (backdrop-blur-sm), prominent positioning

### Product Cards
- **Structure**: Vertical card with image top, content bottom
- **Image area**: aspect-square, object-cover, subtle rounded corners (rounded-lg)
- **Content**: Product title (font-semibold), category badge, short description (2 lines max, text-ellipsis), price (text-2xl font-bold)
- **Actions**: Full-width "Add to Cart" button, quick view icon
- **Hover**: Subtle lift effect (transform scale), shadow increase

### Category Showcase (Home)
- **Layout**: 4-column grid on desktop, 2-column mobile
- **Cards**: Large icons (from Heroicons), category name, product count, arrow link
- **Treatment**: Outlined cards with hover fill effect

### Featured Products Carousel
- **Display**: Horizontal scrollable container, snap-scroll behavior
- **Cards**: Larger product cards (enhanced version of standard card)
- **Navigation**: Prev/next arrows, scroll position indicators

### Forms (Checkout, Auth, Admin)
- **Input Fields**: Full-width, consistent height, clear labels above, helper text below
- **Structure**: Single column, max-w-md centered for auth, two-column for checkout (billing + payment)
- **Buttons**: Full-width primary action, secondary actions inline
- **Validation**: Inline error messages, clear success states

### Shopping Cart
- **Layout**: Sidebar drawer (right side), slides in over content
- **Item rows**: Product thumbnail left, details center, remove action right
- **Summary**: Sticky footer with subtotal, checkout button
- **Empty state**: Friendly illustration, "Continue Shopping" link

### Dashboard Layouts
**User Dashboard**:
- **Sidebar**: Navigation links, user profile summary
- **Main area**: Grid of purchased products (similar to product cards but with "Download" CTA)
- **Purchase history**: Table view with date, product, amount, download link

**Admin Dashboard**:
- **Sidebar**: Admin navigation (Products, Orders, Analytics)
- **Product upload**: Large dropzone for files, comprehensive form fields
- **Product management**: Table with inline edit/delete actions, thumbnail previews

### Product Detail Page
- **Layout**: Two-column split (image gallery left, details right on lg+)
- **Gallery**: Large primary image, thumbnail strip below
- **Details section**: Title, category badge, pricing (large and prominent), description, features list, file type indicators, purchase CTA
- **Below fold**: Related products grid, reviews/ratings section

### Checkout Flow
- **Progress indicator**: Multi-step visualization at top (Cart → Information → Payment → Complete)
- **Layout**: Single column, max-w-2xl, left-aligned
- **Adumo integration**: Embedded iframe or redirect messaging with clear branding
- **Order summary**: Sticky sidebar on desktop with itemized cart

### Badges & Labels
- **Category badges**: Small, rounded-full, subtle contrasting treatment
- **Price tags**: Bold, prominent sizing
- **Status indicators**: Colored dots + text (purchased, available, processing)
- **File type icons**: Small icons with extension labels (PDF, MP3, ZIP)

---

## Images

**Required Images**:

1. **Hero Image (Home)**: Wide landscape shot (16:9 ratio) showing diverse people using digital products - someone reading on tablet, listening to podcast, working with templates on laptop. Authentic, modern, aspirational feel. Optimized for full-width display.

2. **Category Icons**: Use Heroicons for category representations - book icon for Ebooks, academic cap for Courses, microphone for Podcasts, document template for Templates.

3. **Product Thumbnails**: Square aspect ratio (1:1), consistent style across all products. Show product covers, course preview screens, template layouts. Placeholder: Colorful gradient backgrounds with centered product type icon.

4. **Empty States**: Friendly illustrations for empty cart, no purchases yet, no search results. Simple, minimalist line art style.

5. **Success/Confirmation**: Checkmark icon with celebratory subtle animation for successful purchase/download.

---

## Page-Specific Design Notes

**Home Page**: Full hero with image background, 4-6 sections total (Hero → Categories → Featured Products → How It Works → Social Proof/Stats → CTA Section). Multi-column layouts for categories and featured products, single-column for hero and final CTA.

**Products Page**: Full-width grid of products with sticky filter sidebar on desktop. Search bar prominent at top. Pagination at bottom.

**Product Details**: Focus single-column mobile, two-column desktop. Image gallery takes priority with generous spacing.

**Dashboards**: Left sidebar navigation, main content area with cards/tables. Admin upload uses large, welcoming dropzone with clear file requirements.

**Authentication Pages**: Centered, minimal, max-w-md. Logo at top, form in middle, alternative actions at bottom. Clean, trustworthy aesthetic.

---

## Animation Strategy

**Minimal, Purposeful Motion**:
- Card hover: Subtle lift (translateY(-4px)), shadow increase
- Button hover: Slight scale (1.02)
- Modal/drawer entry: Slide-in with backdrop fade
- Success states: Single checkmark scale-in animation
- No scroll-triggered animations, no carousel auto-play, no distracting movements

---

## Accessibility & Consistency

- All interactive elements minimum 44px touch target
- Form inputs with clear focus states (ring-2 treatment)
- Sufficient contrast ratios throughout
- Icon-only buttons include aria-labels
- Consistent spacing patterns across all pages using defined primitives