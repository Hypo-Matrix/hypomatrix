import img1 from "@/assets/talented-team/team_01.jpg";
import img2 from "@/assets/talented-team/team_02.jpg";
import img3 from "@/assets/talented-team/team_03.jpg";
import { Eyebrow, Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import paths from "@/router/paths";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const JoinTeam = () => (
  <Section className="bg-secondary/50">
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <Eyebrow>Careers</Eyebrow>
        <h2 className="mt-5 font-heading text-display">
          Join our <em>talented team</em>
        </h2>
        <p className="mt-6 max-w-md text-lead text-muted-foreground">
          We are always glad to meet people who care about their craft. See the
          open roles, or just say hello.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={paths.careers.root}>
              See open roles <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={paths.contact}>Contact us</Link>
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Image
          src={img1}
          alt="The HypoMatrix team"
          sizes="(min-width: 1024px) 290px, 50vw"
          className="row-span-2 h-full rounded-2xl border object-cover"
        />
        <Image
          src={img2}
          alt=""
          sizes="(min-width: 1024px) 290px, 50vw"
          className="aspect-square rounded-2xl border object-cover"
        />
        <Image
          src={img3}
          alt=""
          sizes="(min-width: 1024px) 290px, 50vw"
          className="aspect-square rounded-2xl border object-cover"
        />
      </div>
    </div>
  </Section>
);

export default JoinTeam;
