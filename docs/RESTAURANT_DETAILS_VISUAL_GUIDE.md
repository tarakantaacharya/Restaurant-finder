# RestaurantDetails Premium Redesign - Visual Structure

## Page Layout Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ 🍽️ RESTAURANT FINDER        📤 Share  ❤️ Like              │ TOPBAR (sticky)
├─────────────────────────────────────────────────────────────┤
│                                                               │
│                     [HERO IMAGE - 400px]                     │ SECTION 2
│                                            🖼️ View Gallery   │ Hero Image
│                                                               │ with Overlay
├─────────────────────────────────────────────────────────────┤
│  [📷 Thumb] [📷 Thumb] [📷 Thumb] [📷 Thumb]                │ Thumbnail
│   ↕️ Horizontal Scroll Filmstrip                             │ Filmstrip
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Restaurant Name (32px bold)                    🟢 OPEN      │ SECTION 3
│  🍖 North Indian  🍗 Continental  🌶️ Chinese                │ Headline
│  📍 123 Main St, Downtown, City                              │ Area
│                                                               │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐                     │
│  │ ⭐ 4.2  │  │ ⭐ 4.3  │  │ ₹500     │                     │
│  │ Dining  │  │ Delivery│  │for two   │  RATING CARDS GRID  │
│  │ 1.2K    │  │ 890     │  │(Average) │                     │
│  └─────────┘  └─────────┘  └──────────┘                     │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐   │ SECTION 4
│  │ 📞 CALL        │  │ 📍 DIRECTIONS  │  │ 🌐 WEBSITE   │   │ Action
│  │ RESTAURANT     │  │(Outline Pink)  │  │(Blue Grad)   │   │ Buttons
│  └────────────────┘  └────────────────┘  └──────────────┘   │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│     Overview    │    Menu    │    Reviews    │    Photos     │ SECTION 5
│  ─────────────────────────────────────────────────────────  │ Tab Nav
│         (Underline animation below active tab)              │ (Sticky)
├─────────────────────────────────────────────────────────────┤
│                                                               │
│ 📋 About Restaurant                    SECTION 6             │
│ Lorem ipsum dolor sit amet...           (Overview             │
│                                         Tab)                 │
│ 🍴 Cuisines                                                   │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐            │
│ │ North   │ │Contin.  │ │ Chinese │ │ Mughlai │            │
│ │ Indian  │ │ental    │ │         │ │         │            │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘            │
│                                                               │
│ ✨ Highlights                                                 │
│ ┌─────────────────────┐  ┌─────────────────────┐            │
│ │ ✓ Full Table Srvice │  │ ✓ Air Conditioned   │            │
│ └─────────────────────┘  └─────────────────────┘            │
│ ┌─────────────────────┐  ┌─────────────────────┐            │
│ │ ✓ Parking Available │  │ ✓ Card Payment      │            │
│ └─────────────────────┘  └─────────────────────┘            │
│                                                               │
│ 🕒 Hours of Operation                                         │
│ ┌──────────────────┬──────────────────┐                      │
│ │ Monday - Friday  │ 11:00 AM - 11 PM │                      │
│ │ Saturday         │ 10:00 AM - 12 AM │                      │
│ │ Sunday           │ 10:00 AM - 11 PM │                      │
│ └──────────────────┴──────────────────┘                      │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│ 🍽️ Menu Categories     SECTION 7                            │
│ ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │ (Menu Tab)
│ │    🍽️    │  │    🍲    │  │    🍛    │  │    🍰    │     │
│ │ Starters │  │Main Course│ │Rice&Brd.│  │ Desserts │     │
│ └──────────┘  └──────────┘  └──────────┘  └──────────┘     │
│                                                               │
│ 📌 Top Dishes                                                 │
│ ┌───────────────────────────────────────────────────────┐   │
│ │ Signature Biryani                      ₹380           │   │
│ │ Aromatic rice with tender meat...                     │   │
│ │ ⭐ 4.8 (324 orders)                                   │   │
│ └───────────────────────────────────────────────────────┘   │
│ ┌───────────────────────────────────────────────────────┐   │
│ │ Paneer Tikka Masala                    ₹320           │   │
│ │ Creamy tomato-based curry with...                     │   │
│ │ ⭐ 4.7 (412 orders)                                   │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│ 💬 Customer Reviews     SECTION 8                            │
│ ┌─ JD ─────────────────────────────────┬ ⭐⭐⭐⭐⭐ ┐     │ (Reviews Tab)
│ │ John Doe                   2 days ago │                │     │
│ │ "Amazing food quality and service!   │                │     │
│ │  Highly recommended for special      │                │     │
│ │  occasions."                         │                │     │
│ │                              👍 Helpful               │     │
│ └─────────────────────────────────────────────────────┘     │
│ ┌─ SM ────────────────────────────────┬ ⭐⭐⭐⭐ ┐       │
│ │ Sarah Martin                1 wk ago │                │     │
│ │ "Great experience overall. Food was │                │     │
│ │  delicious though wait was long..."  │                │     │
│ │                              👍 Helpful               │     │
│ └─────────────────────────────────────────────────────┘     │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│ 🖼️ Restaurant Photos    SECTION 9 (Masonry Gallery)        │
│                                                               │
│ ┌──────────┐  ┌──────────┐  ┌────────────────┐              │ (Photos Tab)
│ │ Photo 1  │  │ Photo 2  │  │                │              │
│ │ (200px)  │  │ (200px)  │  │  Photo 3       │              │
│ └──────────┘  └──────────┘  │  (spans 2x2)   │              │
│ ┌──────────┐  ┌──────────┐  │    400px       │              │
│ │ Photo 4  │  │ Photo 5  │  │                │              │
│ │ (200px)  │  │ (200px)  │  └────────────────┘              │
│ └──────────┘  └──────────┘  ┌──────────┐  ┌──────────┐     │
│ [... More photos in grid pattern ...]                        │
│                                                               │
│                                                               │
```

## Mobile Layout (480px)

```
┌──────────────────────────────────────┐
│ 🍽️ FINDER  📤 ❤️                    │  Topbar (compact)
├──────────────────────────────────────┤
│        [HERO - 220px height]         │
│                       🖼️ Gallery    │
├──────────────────────────────────────┤
│ [👉 Filmstrip horizontal scroll 👈] │
├──────────────────────────────────────┤
│ Restaurant Name                       │
│ 🍖 Cuisine  🟢 OPEN                  │
│ 📍 Address line                       │
│                                       │
│ ⭐ 4.2   ⭐ 4.3   ₹500               │  Single column
│ Dining   Delivery for two           │  rating cards
│                                       │
├──────────────────────────────────────┤
│ 📞 Call Restaurant                  │
│ 📍 Directions                        │  Full-width
│ 🌐 Visit Website                    │  buttons
├──────────────────────────────────────┤
│ Overview│Menu│Reviews│Photos        │  Tab nav
│ ──────────────────────────────────  │  (center)
├──────────────────────────────────────┤
│                                       │
│ 📋 About Restaurant                 │
│ Text flows across full width...      │
│                                       │
│ 🍴 Cuisines                         │
│ ┌──────────────────────────┐        │
│ │ North Indian             │        │  Pills
│ └──────────────────────────┘        │  stack
│ ┌──────────────────────────┐        │  on
│ │ Continental              │        │  mobile
│ └──────────────────────────┘        │
│                                       │
│ ✨ Highlights (Single column)       │
│ ┌──────────────────────────┐        │
│ │ ✓ Full Table Service     │        │
│ └──────────────────────────┘        │
│ ┌──────────────────────────┐        │
│ │ ✓ Air Conditioned        │        │
│ └──────────────────────────┘        │
│                                       │
│ 🕒 Hours                            │
│ ┌────────┬────────────────┐        │
│ │ Mon-Fri│ 11:00 - 23:00 │        │
│ │ Sat    │ 10:00 - 00:00 │        │
│ │ Sun    │ 10:00 - 23:00 │        │
│ └────────┴────────────────┘        │
│                                       │
├──────────────────────────────────────┤
│ 🍽️ Menu Categories (Single col)    │
│ ┌──────────────────────────┐        │
│ │ 🍽️  Starters             │        │
│ │ 🍲  Main Course           │        │
│ │ 🍛  Rice & Breads         │        │
│ │ 🍰  Desserts              │        │
│ └──────────────────────────┘        │
│                                       │
│ 📌 Top Dishes                       │
│ ┌──────────────────────────┐        │
│ │ Signature Biryani  ₹380  │        │
│ │ Aromatic rice...         │        │
│ │ ⭐ 4.8 (324)             │        │
│ └──────────────────────────┘        │
│                                       │
├──────────────────────────────────────┤
│ 💬 Reviews (Cards stack)           │
│ ┌──────────────────────────┐        │
│ │ JD | John Doe   ⭐⭐⭐⭐⭐│        │
│ │ 2 days ago              │        │
│ │ "Amazing food quality...│        │
│ │                         │        │
│ │              👍 Helpful│        │
│ └──────────────────────────┘        │
│                                       │
├──────────────────────────────────────┤
│ 🖼️ Photos (2-column grid)          │
│ ┌──────────┐  ┌──────────┐         │
│ │ Photo 1  │  │ Photo 2  │         │
│ │ (140px)  │  │ (140px)  │         │
│ └──────────┘  └──────────┘         │
│ ┌──────────┐  ┌──────────┐         │
│ │ Photo 3  │  │ Photo 4  │         │
│ │ (140px)  │  │ (140px)  │         │
│ └──────────┘  └──────────┘         │
│                                       │
```

## Tablet Layout (768px)

```
┌──────────────────────────────────────┐
│ 🍽️ RESTAURANT FINDER  📤 ❤️         │  Topbar
├──────────────────────────────────────┤
│         [HERO IMAGE - 280px]        │
│                        🖼️ Gallery   │
├──────────────────────────────────────┤
│ [👉 Filmstrip horizontal 👈]        │
├──────────────────────────────────────┤
│ Restaurant Name           🟢 OPEN    │
│ 🍖 Cuisine 1  🍗 Cuisine 2          │
│ 📍 Address, City                    │
│                                      │
│ ┌──────────┐  ┌──────────┐         │
│ │ ⭐ 4.2   │  │ ⭐ 4.3   │         │  2-column
│ │ Dining   │  │ Delivery │         │  rating cards
│ └──────────┘  └──────────┘         │
│ ┌──────────┐                        │
│ │ Cost     │                        │
│ │ ₹500     │                        │
│ └──────────┘                        │
├──────────────────────────────────────┤
│ 📞 Call      │  📍 Directions       │  2-column
│ 🌐 Website (spans 2)                │  buttons
├──────────────────────────────────────┤
│ Overview  Menu  Reviews  Photos      │  Tab nav
│ ──────────────────────────────────  │
├──────────────────────────────────────┤
│ 📋 About Restaurant                 │
│ Text with proper line-height...     │
│                                      │
│ 🍴 Cuisines  🕒 Hours              │  Side-by-side
│ ┌────────────┐ ┌──────────────────┐│  sections
│ │ Pills grid │ │ Hours card       ││
│ └────────────┘ └──────────────────┘│
│                                      │
│ ✨ Highlights (Single column)      │
│ [Cards stack for space]             │
│                                      │
├──────────────────────────────────────┤
│ 🍽️ Menu Categories (3 cols)       │
│ ┌──────────┐  ┌──────────┐        │
│ │ 🍽️      │  │ 🍲      │  ...   │
│ │ Starters │  │Main Course│       │
│ └──────────┘  └──────────┘        │
│                                      │
│ 📌 Top Dishes                       │
│ [Cards list]                        │
│                                      │
├──────────────────────────────────────┤
│ 💬 Reviews (Cards)                  │
│ [2-column layout]                   │
│ ┌──────────┐  ┌──────────┐        │
│ │ Review 1 │  │ Review 2 │        │
│ └──────────┘  └──────────┘        │
│                                      │
├──────────────────────────────────────┤
│ 🖼️ Photos (3-column masonry)       │
│ ┌────────┐  ┌────────┐  ┌────────┐│
│ │Photo 1 │  │Photo 2 │  │Photo 3 ││
│ │(180px) │  │(180px) │  │(180px) ││
│ └────────┘  └────────┘  └────────┘│
│ ┌────────┐  ┌────────┐  ┌────────┐│
│ │Photo 4 │  │Photo 5 │  │Photo 6 ││
│ │(180px) │  │(180px) │  │(180px) ││
│ └────────┘  └────────┘  └────────┘│
│                                      │
```

## Key Design Dimensions

### Hero Image & Gallery
- Desktop: 400px height
- Tablet: 350px height
- Mobile: 220px height
- Thumbnail: 80px × 80px (desktop), 70px × 70px (tablet), 65px × 65px (mobile)

### Rating Cards
- Desktop: 3-column grid
- Tablet: 2-column + 1 full-width
- Mobile: 1-column (stacked)

### Action Buttons
- Desktop: 3-column
- Tablet: 2-column
- Mobile: 1-column (full-width)

### Photos Masonry
- Desktop: 4-column grid, 200px rows (3rd item spans 2×2)
- Tablet: 3-column grid, 180px rows
- Mobile: 2-column grid, 140px rows

### Tab Navigation
- Desktop: Center-aligned, 20px padding per tab
- Tablet: Center-aligned, 16px padding per tab
- Mobile: Center-aligned, 12px padding per tab

## Color Usage Examples

- **Pink (#ff0050)**: Call button, highlights, accents, active tab
- **Blue (#4444ff)**: Website button gradient
- **Gold Gradient**: Cuisine badges, menu categories on hover
- **Green (#d1fae5)**: Highlight checkmarks, open status
- **Red (#fee2e2)**: Closed status badge
- **Light Backgrounds**: #f9f9f9, #fafafa (card containers)
- **Text**: #1a1a1a (primary), #666 (secondary), #999 (tertiary)

