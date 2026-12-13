import { ProcessView, processMetadata } from "@/views/process";

export const metadata = processMetadata("he");

export default function Page() {
  return <ProcessView locale="he" />;
}
