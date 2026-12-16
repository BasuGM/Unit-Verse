"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { navItems } from "./nav";

export function MobileNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  function setOpen(next: boolean) {
    setOpenPath(next ? pathname : null);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="size-4" strokeWidth={1.75} />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,100%)] flex-col border-l border-border bg-surface-1 outline-none">
          <div className="flex h-13 items-center justify-between border-b border-border px-4">
            <Dialog.Title className="text-[13px] font-medium text-text-secondary">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="size-4" strokeWidth={1.75} />
              </Button>
            </Dialog.Close>
          </div>
          <nav className="flex flex-col gap-1 p-3">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active
                    ? "flex h-10 items-center rounded-sm bg-surface-2 px-3 text-[14px] font-medium text-text-primary"
                    : "flex h-10 items-center rounded-sm px-3 text-[14px] text-text-secondary"}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/settings" className="flex h-10 items-center rounded-sm px-3 text-[14px] text-text-secondary">
              Settings
            </Link>
            <Link href="/about" className="flex h-10 items-center rounded-sm px-3 text-[14px] text-text-secondary">
              About
            </Link>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
