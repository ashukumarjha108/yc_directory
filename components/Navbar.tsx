import Link from "next/link";
import Image from "next/image";
import { auth, signOut, signIn } from "@/auth";
import { LogOut } from "lucide-react";
import { BadgePlus } from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import "@/app/globals.css"; // Ensure you have a global CSS file for styles
const Navbar = async () => {
  const session = await auth();

  return (
    <header className="navbar">
      <nav className="navbar-content">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={144} height={30} />
        </Link>

        <div className="nav-links">
          {session && session?.user ? (
            <>
              <Link href="/startup/create" className="nav-link">
                <span className="hide-on-mobile">Create</span>
                <BadgePlus className="show-on-mobile icon-sm" />
              </Link>

              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button type="submit" className="nav-link">
                  <span className="hide-on-mobile">Logout</span>
                  <LogOut className="show-on-mobile icon-sm text-danger" />
                </button>
              </form>

              {/* <Link href={`/user/${session?.user?.id}`}>
                <Avatar className="avatar-lg">
                  <AvatarImage
                    src={session?.user?.image || ""}
                    alt={session?.user?.name || ""}
                  />
                  <AvatarFallback>AV</AvatarFallback>
                </Avatar>
              </Link> */}
            </>
          ) : (
            <form
              action={async () => {
                "use server";
                await signIn("github");
              }}
            >
              <button type="submit" className="nav-link">Login</button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
