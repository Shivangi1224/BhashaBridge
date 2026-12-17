import * as TabsPrimitive from "@radix-ui/react-tabs";
import type { ComponentPropsWithoutRef } from "react";

export const Tabs = TabsPrimitive.Root;

export function TabsList({
  className = "",
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={`inline-flex flex-wrap gap-1 rounded-xl border border-border-subtle bg-surface-secondary p-1 ${className}`}
      {...props}
    />
  );
}

export function TabsTrigger({
  className = "",
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={`rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-navy-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary data-[state=active]:bg-surface data-[state=active]:text-navy-primary data-[state=active]:shadow-xs ${className}`}
      {...props}
    />
  );
}

export function TabsContent({
  className = "",
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={`mt-4 focus-visible:outline-none ${className}`}
      {...props}
    />
  );
}
