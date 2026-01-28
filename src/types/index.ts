import type { LucideProps } from "lucide-react";

type LucideIcon = React.ForwardRefExoticComponent<
	Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
>;

export type { LucideIcon };
