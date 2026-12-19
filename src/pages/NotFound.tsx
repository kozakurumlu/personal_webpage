import { Archive } from "@/components/Archive";

export default function NotFound() {
  return (
    <Archive type="contact" title="Off the trail">
      <p>That page couldn’t be found.</p>
      <a href="/">Return to the starting line</a>
    </Archive>
  );
}
