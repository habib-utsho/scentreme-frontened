"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Client/server hydration flag without calling setState inside an effect
// (see https://react.dev/reference/react/useSyncExternalStore) - mounted
// state never changes after the initial client render, so `subscribe` is
// intentionally a no-op.
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
