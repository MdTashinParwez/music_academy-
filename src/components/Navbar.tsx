// // // 'use client'
// // // import React, { useState } from "react";
// // // import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
// // // import { cn } from "@/lib/utils";
// // // import Link from "next/link";

// // // function Navbar() {
// // //   return (
// // //     <div>
// // //       this is navbar
// // //     </div>
// // //   )
// // // }

// // // export default Navbar

// // "use client";
// // import React, { useState } from "react";
// // import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
// // import { cn } from "@/lib/utils";


// // function Navbar({ className }: { className?: string }) {
// //   const [active, setActive] = useState<string | null>(null);
// //   return (
// //     <div
// //       className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
// //     >
// //       <Menu setActive={setActive}>
// //         <MenuItem setActive={setActive} active={active} item="Services">
// //           <div className="flex flex-col space-y-4 text-sm">
// //             <HoveredLink href="/web-dev">Web Development</HoveredLink>
// //             <HoveredLink href="/interface-design">Interface Design</HoveredLink>
// //             <HoveredLink href="/seo">Search Engine Optimization</HoveredLink>
// //             <HoveredLink href="/branding">Branding</HoveredLink>
// //           </div>
// //         </MenuItem>

// //       </Menu>
// //     </div>
// //   );
// // }
// // export default Navbar




"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <nav
      className={cn(
        "fixed top-6 inset-x-0 max-w-5xl mx-auto z-50 backdrop-blur-lg bg-black/20 border border-white/10 px-6 py-3 flex justify-center space-x-8 rounded-2xl transition-all duration-300",
        className
      )}
    >

      <Menu setActive={setActive}>

              <MenuItem setActive={setActive} active={active} item={<Link href="/"> Home</Link>} />



        <MenuItem setActive={setActive} active={active} item="Courses">
          <div className="flex flex-col space-y-3 text-sm bg-white/5 p-4 rounded-lg backdrop-blur-sm">
            <HoveredLink href="/courses">Vocal Training</HoveredLink>
            <HoveredLink href="/courses">Guitar Mastery</HoveredLink>
            <HoveredLink href="/courses">Piano Essentials</HoveredLink>
            <HoveredLink href="/courses">All Courses</HoveredLink>
          </div>
        </MenuItem>

     



        <MenuItem setActive={setActive} active={active} item="About">
          <div className="flex flex-col space-y-3 text-sm bg-white/5 p-4 rounded-lg backdrop-blur-sm">
            <HoveredLink href="/about">Our Story</HoveredLink>
            <HoveredLink href="/#instructors">Instructors</HoveredLink>
            <HoveredLink href="/#testimonials">Testimonials</HoveredLink>
          </div>
        </MenuItem>

        <MenuItem setActive={setActive} active={active} item={<Link href="/contact"> Contact</Link>}>
          {/* <div className="flex flex-col space-y-3 text-sm bg-white/5 p-4 rounded-lg backdrop-blur-sm"> */}
            {/* <HoveredLink href="/contact">Get in Touch</HoveredLink>
            <HoveredLink href="/support">Support</HoveredLink> */}
          {/* </div> */}
        </MenuItem>
      </Menu>
    </nav>
  );
}

export default Navbar;
