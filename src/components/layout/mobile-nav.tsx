"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { ButtonLink } from "./button-link";

/** Mobile menu: a keyboard-usable Radix dialog sliding in from the right. Hidden from md up. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="grid size-11 place-items-center rounded-md text-foreground md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-6" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(320px,85vw)] flex-col gap-6 bg-background p-4 shadow-card data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-heading text-lg font-semibold text-heading">Menu</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-md" aria-label="Close menu">
              <X className="size-6" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
          <nav aria-label="Main">
            <ul className="flex flex-col">
              {siteConfig.mainNav.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    onClick={close}
                    className="flex min-h-11 items-center border-b text-base font-medium text-text-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-2.5">
            <ButtonLink href={siteConfig.loginPath} variant="outline" onClick={close}>
              Teacher login
            </ButtonLink>
            <ButtonLink href={siteConfig.registerPath} onClick={close}>
              Join as a teacher
            </ButtonLink>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
