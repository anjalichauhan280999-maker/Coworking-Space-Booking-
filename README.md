# Hive — Coworking Space Booking Dashboard

A production-ready recreation of the **Coworking Space Booking System** dashboard from
the finalized Figma design, built screen-by-screen with the Figma file as the single
source of truth for layout, spacing, typography, color, components and interactions.

## Tech stack

- **React 18 + TypeScript**
- **Vite** (dev/build)
- **Tailwind CSS** (design tokens mirrored from Figma variables)
- **lucide-react** icons
- **Urbanist** (Google Font)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # type-check + production build
npm run preview
```

## Screens & interactions

| Screen | What's implemented |
| --- | --- |
| **Bookings list** | Sortable-width table, status badges, live **search**, **date / space / status filters**, **Clear filters**, **pagination**, per-row actions menu |
| **Booking detail** | Member / booking / payment / activity panels, **Check-in** and **Cancel** flows |
| **Create booking** | Full form with member combobox, space/time selects, date picker, attendees, notes, live **availability** check + **success modal** |
| **Edit booking** | Same form pre-filled, "Save Changes", availability banner |
| **Validation states** | Inline required/format/capacity/booking-conflict errors with red field styling |
| **Space availability** | Availability filter bar + Meeting Rooms / Private Cabins / Desks cards with status |
| **Modals** | Check-in confirm + success, cancel confirm + result, booking-created success |

All booking mutations (check-in, cancel, create, edit) flow through a single in-memory
store, so changes are reflected consistently across the list and detail screens.

## Design tokens

Figma variables are mapped into `tailwind.config.js`:

- Brand primary `#5202fd`, sidebar `#000`, canvas `#f9f9f9`
- Status: Confirmed `#6c3be2`, Checked-in `#00a31b`, Pending `#fb6c00`,
  Cancelled `#e40000`, Completed slate
- Radii `8 / 12 / 16 / 20`, the Figma spacing scale, and the card/soft/modal shadows

> The Figma file specifies Open Sans, but the assignment brief requires **Urbanist**,
> so Urbanist is used throughout (per the brief, which overrides the mock's font).

## Project structure

```
src/
  app/            navigation + bookings store (context)
  components/
    layout/       AppShell, Sidebar, PageHeader, Logo
    ui/           Button, Select, Input, Textarea, Field, DateField,
                  Dropdown, Modal, Avatar, StatusBadge, SectionCard
    bookings/     Toolbar, Table, Pagination, RowActionsMenu,
                  MemberCombobox, Check-in / Cancel / Result modals
  data/           realistic mock bookings, members, spaces, availability
  lib/            types, formatting, status styles, helpers
  pages/          BookingsList, BookingDetail, BookingForm, SpaceAvailability
```
