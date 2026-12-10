import Link from "next/link";
import NavigationDrawer from "./NavigationDrawer";
import { Heart, Search, ShoppingBag } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between text-white bg-primary px-5 py-2">
      <NavigationDrawer />
      <Link className="text-3xl font-bold" href={"/"}>
        LOGO
      </Link>
      <div className="flex items-center justify-center gap-3">
        <button>
          <Search />
        </button>
        <button>
          <Heart />
        </button>
        <button>
          <ShoppingBag />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
