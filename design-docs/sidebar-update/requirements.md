## Feature: Sidebar Visual Update

## Components Required:

- Sidebar (Layout)
- SidebarHeader (Logo area)
- SidebarMenu / SidebarMenuItem / SidebarMenuButton (Nav items)
- DropdownMenu (User profile)
- Avatar (User image)
- Badge (NEW label)

## Component Hierarchy:

Sidebar ├── SidebarHeader │ └── Logo Image + Text ("KanJi JAPANESE") ├── SidebarContent │ └── SidebarGroup │ └── SidebarMenu │ ├── NavItem (Home - Active style) │ ├── NavItem (Cards) │ ├── NavItem (Translation) │ ├── NavItem (Bookmarks) │ ├── NavItem (Lexicon) │ ├── NavItem (Shadowing + "NEW" Badge) │ └── NavItem (AI Tutor) └── SidebarFooter └── User Profile Card ├── Avatar ├── Username + Status └── Settings Icon
