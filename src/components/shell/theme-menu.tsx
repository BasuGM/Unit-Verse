"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";

const options = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "system", label: "System", icon: Monitor },
] as const;

export function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  const active = options.find((option) => option.id === theme);
  const Icon = active?.icon;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label="Appearance">
          {Icon ? <Icon className="size-4" strokeWidth={1.75} /> : <span className="size-4" />}
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-36 rounded-md border border-border-strong bg-surface-3 p-1 shadow-popover"
        >
          {options.map((option) => (
            <DropdownMenu.Item
              key={option.id}
              onSelect={() => setTheme(option.id)}
              className="flex h-8 cursor-pointer items-center gap-2 rounded-xs px-2 text-[13px] text-text-secondary outline-none data-[highlighted]:bg-surface-secondary data-[highlighted]:text-text-primary"
            >
              <option.icon className="size-3.5" strokeWidth={1.75} />
              {option.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
