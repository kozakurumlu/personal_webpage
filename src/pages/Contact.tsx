import { Archive } from "@/components/Archive";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <Archive type="contact" title="Say hello">
      <a href="mailto:kozakurumlu@gmail.com">
        kozakurumlu@gmail.com <ArrowUpRight />
      </a>
      <a href="https://github.com/kozakurumlu">
        GitHub <ArrowUpRight />
      </a>
      <a href="https://www.linkedin.com/in/koza-kurumlu-15428b246/">
        LinkedIn <ArrowUpRight />
      </a>
    </Archive>
  );
}
