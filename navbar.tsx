import React from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { navitems } from "./navitems";
import { Link } from "react-router";

const NavigationBar = () => {
  return (
    <>
      <section className="absolute h-10 w-[90%] bg-white/96 rounded-full px-4 text-[#6A6A6A] ">
        <div className="flex justify-between items-center">
          <div className="logo">
            <div className="flex  items-center ">
              <span className="text-accent font-bold text-xl ">Rea|</span>
              <span className=" flex align-text-bottom ">estate</span>
            </div>
          </div>
          <div className="flex">
            <NavigationMenu className="w-full  ">
              <NavigationMenuList>
                {navitems.map((navitem) => (
                  <div key={navitem.item}>
                    {navitem.children ? (
                      <NavigationMenuItem>
                        <NavigationMenuTrigger className="bg-transparent  ">
                          {navitem.item}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                            {/* <li className="row-span-3">

                        </li> */}
                            {navitem.children.map((subitem) => (
                              <ListItem
                                href={subitem.href}
                                title={subitem.subItem}
                              />
                            ))}
                            {/* <ListItem
                          href="/docs/installation"
                          title="Installation"
                        >
                          How to install dependencies and structure your app.
                        </ListItem>
                         */}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ) : (
                      <NavigationMenuItem className="bg-transparent">
                        <NavigationMenuLink
                          asChild
                          className={` ${navigationMenuTriggerStyle()} bg-transparent `}
                        >
                          <Link to={navitem.href}>{navitem.item}</Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )}
                  </div>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* contact info */}
            <div className=""></div>
          </div>
        </div>
      </section>
    </>
  );
};

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link to={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

export default NavigationBar;
