# Design Guidelines: Precision Engineering Financial Benchmarking App

## Design Approach
**System-Based Approach**: Using Material Design principles for this data-heavy, analytics-focused application. The utility-focused nature with information-dense content (financial charts, forms, data tables) makes Material Design ideal for clear hierarchy, excellent data visualization patterns, and professional credibility.

## Core Design Elements

### Color Palette
- **Primary**: 63 81% 45% (Professional blue for trust and reliability)
- **Surface**: 210 40% 8% (Dark charcoal backgrounds)
- **Surface Variant**: 210 30% 12% (Elevated surfaces)
- **On Surface**: 0 0% 95% (Primary text)
- **Success**: 142 76% 36% (Chart highlights for user company)
- **Warning**: 38 92% 50% (Attention states)
- **Error**: 0 84% 60% (Validation errors)

### Typography
- **Primary Font**: Inter (Google Fonts) for exceptional readability in data contexts
- **Headings**: 600 weight, ranging from text-3xl to text-lg
- **Body**: 400 weight, text-base and text-sm
- **Data/Numbers**: 500 weight for financial figures to enhance readability

### Layout System
**Tailwind Spacing Units**: Consistent use of 4, 6, 8, 12, and 16 units
- Container padding: p-6
- Component spacing: gap-8, space-y-6
- Internal component padding: p-4
- Form field spacing: space-y-4

### Component Library

#### Navigation
- Clean header with company logo and simple navigation
- Breadcrumb navigation for admin sections
- Minimal, professional styling

#### Forms
- Material Design-inspired input fields with floating labels
- Clear validation states with error messages
- Grouped sections with subtle borders
- Primary CTA buttons with proper hierarchy

#### Data Visualization
- **Dual Bar Charts**: Horizontal layout for easy value comparison
- **Color Coding**: User company in success green, competitors in muted blue tones
- **Average Lines**: Subtle dashed lines with clear labels
- **Responsive Charts**: Scale appropriately on mobile devices

#### Comment Panel
- **Right Sidebar**: Fixed position on desktop, collapsible on mobile
- **Comment Cards**: Clean white cards with subtle shadows
- **Status Indicators**: Clear pending/approved states
- **Admin Controls**: Distinct approve/reject buttons

#### Data Displays
- **Financial Tables**: Clear typography hierarchy with proper number formatting
- **Status Badges**: Rounded pills for approval states
- **Loading States**: Skeleton loaders for chart data
- **Error States**: Clear messaging with retry options

### Layout Structure
- **Main Dashboard**: 70% chart area, 30% comment panel on desktop
- **Mobile**: Stacked layout with collapsible comment section
- **Form Layout**: Single column with logical grouping
- **Admin Interface**: Clean table layout with action buttons

### No Animations
Following the utility-focused approach, minimal animations are used - only subtle transitions for loading states and hover effects on interactive elements.

## Images
**No Hero Image**: This is a utility-focused application prioritizing functionality over visual marketing. The main visual focus should be on the data visualization charts and clean interface design.

**Icons**: Use Material Icons for consistency with the design system - data visualization icons, form field icons, and navigation elements.