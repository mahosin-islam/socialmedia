"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { useConvexAuth } from "convex/react"
import { authClient } from "@/lib/auth-client" // আপনার Better Auth ক্লায়েন্ট ইম্পোর্ট করুন
import { useRouter } from "next/navigation"
import { toast } from "sonner"

function Navbar() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { isAuthenticated, isLoading } = useConvexAuth()

  // NAV LINKS ARRAY
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Create", href: "/create" },
  ]

  // Loguot
  const handleLogout = async () => {
    await authClient.signOut()
     toast.success("Log-out successful! Redirecting...");
    setOpen(false)
    router.refresh() 
  }

  return (
    <>
      {/* TOP NAVBAR */}
      <nav className="w-full border-b border-border bg-background px-4 py-3 flex items-center justify-between text-foreground">

        {/* LOGO */}
        <div className="font-bold text-4xl tracking-tight">
          <Link href={"/"}>
            Next<span className="text-primary">Pro</span>
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP BUTTONS */}
        <div className="hidden md:flex gap-2 items-center">
          {/* লোড হওয়ার সময় বাটন হাইড থাকবে যেন লাফ না দেয় */}
          {!isLoading && (
            <>
              {!isAuthenticated ? (
                <div className="flex gap-2">
                  <Button variant="outline" asChild>
                    <Link href="/auth/login">Sign In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/auth/singup">Sign Up</Link>
                  </Button>
                </div>
              ) : (
                <Button variant="destructive" onClick={handleLogout}>
                  Log Out
                </Button>
              )}
            </>
          )}
          <ThemeToggle />
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden p-2 text-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {/* BACKDROP */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 dark:bg-black/60 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MOBILE DRAWER */}
      <div
        className={`fixed pl-2 top-0 right-0 h-full w-64 bg-card text-card-foreground border-l border-border z-50 shadow-lg transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* CLOSE BUTTON */}
        <div className="flex justify-end p-4">
          <button 
            className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
            onClick={() => setOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* MOBILE LINKS */}
        <div className="flex flex-col gap-6 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-lg text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}

          <hr className="border-border my-2" />

          {/* MOBILE BUTTONS (কন্ডিশনাল লজিক ফিক্সড) */}
          {!isLoading && (
            <div className="flex flex-col gap-3 py-2">
              {!isAuthenticated ? (
                <>
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/auth/login" onClick={() => setOpen(false)}>
                      Sign In
                    </Link>
                  </Button>

                  <Button asChild className="w-full">
                    <Link href="/auth/singup" onClick={() => setOpen(false)}>
                      Sign Up
                    </Link>
                  </Button>
                </>
              ) : (
                <Button variant="destructive" className="w-full" onClick={handleLogout}>
                  Log Out
                </Button>
              )}
            </div>
          )}
          
          <div className="flex justify-between items-center pt-2">
            <span className="text-sm text-muted-foreground">Switch Theme</span>
            <ThemeToggle />
          </div>

        </div>
      </div>
    </>
  )
}

export default Navbar