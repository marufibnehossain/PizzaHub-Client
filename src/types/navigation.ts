export interface PublicNavItem {
    label: string;
    href: string;
}

export interface NavbarUser {
    id: string;
    name: string;
    email: string;
    image?: string | null;
}