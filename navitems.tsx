import type { INavItems } from "@/types/component-types/navitems-interface";

export const navitems: INavItems[] = [
  {
    item: "home",
    href: "/home",
  },
  {
    item: "listings",
    href: "#",
    children: [
      {
        subItem: "vertical listing",
        href: "/vertical-listing",
      },
      {
        subItem: "horizontal listing",
        href: "/vertical-listing",
      },
    ],
  },
  {
    item: "aboutus",
    href: "/home",
  },
  {
    item: "Commercial",
    href:"#",
    children: [
      {
        subItem: "Offices",
        href: "/vertical-listing",
      },
      {
        subItem: "rental spaces",
        href: "/vertical-listing",
      },
        {
        subItem: "others ",
        href: "/vertical-listing",
      },
    ],
  },
  {
    item: "elementor",
    href:"#",
    children: [
      {
        subItem: "view grid",
        href: "/vertical-listing",
      },
      {
        subItem: "horizontal listing",
        href: "/vertical-listing",
      },
    ],
  },
  {
    item: "hello",
    href: "/home",
  },
];
