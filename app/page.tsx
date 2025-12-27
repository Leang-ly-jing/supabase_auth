import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <div>
    <Button><Link href="/login">sign up with Google</Link></Button>
   </div>
  );
}
