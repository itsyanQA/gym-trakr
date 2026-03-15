import type { PropsWithChildren } from "react";
import { Api } from "~/lib/api";

Api.initialize();

export function Providers({ children }: PropsWithChildren) {
  return <>{children}</>;
}
