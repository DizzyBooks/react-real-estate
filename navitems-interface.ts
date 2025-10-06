interface INavSubItems { subItem: string; href: string }

export interface INavItems {
  item: string;
  href: string;
  children?: INavSubItems[];
}
