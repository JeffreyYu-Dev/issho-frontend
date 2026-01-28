import { GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type React from "react";

const GoogleSVG = () => (
	<svg
		aria-hidden="true"
		role="graphics-symbol"
		viewBox="0.99 0.99 18.01 18.01"
	>
		<g clipPath="url(#clip0_16020_399)">
			<path
				fill="#4285F4"
				d="M18.64 10.205q-.002-.958-.164-1.841H10v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615"
			></path>
			<path
				fill="#34A853"
				d="M10 19c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H1.957v2.332A9 9 0 0 0 10 19"
			></path>
			<path
				fill="#FBBC04"
				d="M4.964 11.71A5.4 5.4 0 0 1 4.682 10c0-.593.102-1.17.282-1.71V5.958H1.957A9 9 0 0 0 1 10c0 1.452.348 2.827.957 4.042z"
			></path>
			<path
				fill="#E94235"
				d="M10 4.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C14.463 1.891 12.426.999 10 .999a9 9 0 0 0-8.043 4.958L4.964 8.29C5.672 6.163 7.656 4.58 10 4.58"
			></path>
		</g>
		<defs>
			<clipPath id="clip0_16020_399">
				<path fill="#fff" d="M1 1h18v18H1z"></path>
			</clipPath>
		</defs>
	</svg>
);

const GithubSVG = () => (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
		<path
			d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
			fill="currentColor"
		/>
	</svg>
);

const DiscordSVG = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		id="Discord-Logo"
		viewBox="0 0 126.644 96"
	>
		<path
			id="Discord-Symbol-Blurple"
			fill="#5865f2"
			d="M81.15 0a74 74 0 0 0-3.36 6.794 97.9 97.9 0 0 0-28.994 0A68 68 0 0 0 45.437 0a105.6 105.6 0 0 0-26.14 8.057C2.779 32.53-1.691 56.373.53 79.887a105 105 0 0 0 32.05 16.088 77 77 0 0 0 6.87-11.063c-3.738-1.389-7.35-3.131-10.81-5.152.91-.657 1.794-1.338 2.653-1.995a75.26 75.26 0 0 0 64.075 0c.86.707 1.743 1.389 2.652 1.995a69 69 0 0 1-10.835 5.178A77 77 0 0 0 94.056 96a105 105 0 0 0 32.051-16.063c2.626-27.277-4.496-50.917-18.817-71.855A104 104 0 0 0 81.175.05zM42.28 65.414c-6.238 0-11.416-5.657-11.416-12.653s4.976-12.679 11.391-12.679 11.517 5.708 11.416 12.679c-.101 6.97-5.026 12.653-11.39 12.653m42.078 0c-6.264 0-11.391-5.657-11.391-12.653s4.975-12.679 11.39-12.679S95.85 45.79 95.749 52.761c-.1 6.97-5.026 12.653-11.39 12.653"
		></path>
	</svg>
);

const thirdPartyProviders = [
	{
		name: "Google",
		svg: GoogleSVG,
	},
	{
		name: "Github",
		svg: GithubSVG,
	},
	{
		name: "Discord",
		svg: DiscordSVG,
	},
];

type LoginFormProps = {
	onSuccess: () => void;
};

export function LoginForm({
	onSuccess,
	className,
	...props
}: React.ComponentProps<"div"> & LoginFormProps) {
	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<form>
				<FieldGroup>
					{/* header part */}
					<div className="flex flex-col items-center gap-2 text-center">
						<a
							href="#"
							className="flex flex-col items-center gap-2 font-medium"
						>
							<div className="flex size-8 items-center justify-center rounded-md">
								<GalleryVerticalEnd className="size-6" />
							</div>
							{/* TODO:make this an icon */}
							<span className="sr-only">Acme Inc.</span>
						</a>
						<h1 className="text-xl font-bold">
							Collaborative workspace.
						</h1>
						<FieldDescription className="text-xl font-bold opacity-75">
							Log in to your xxxxxxxxx account
						</FieldDescription>
					</div>
					{/* third party auths */}
					<FieldSeparator>Continue with</FieldSeparator>
					<Field className="flex justify-center flex-row gap-3">
						{thirdPartyProviders.map((provider) => (
							<Button
								variant="outline"
								type="button"
								className="flex-col gap-1 basis-1/3 aspect-video h-fit cursor-pointer"
							>
								{provider.svg()}
								{provider.name}
							</Button>
						))}
					</Field>

					{/* own auth */}
					<FieldSeparator>or</FieldSeparator>
					<Field>
						<FieldLabel htmlFor="email">Email</FieldLabel>
						<Input
							id="email"
							type="email"
							placeholder="m@example.com"
							required
						/>
					</Field>

					<Field>
						<Button type="submit">Login</Button>
					</Field>
				</FieldGroup>
			</form>
			<FieldDescription className="px-6 text-center">
				By clicking continue, you agree to our{" "}
				<a href="#">Terms of Service</a> and{" "}
				<a href="#">Privacy Policy</a>.
			</FieldDescription>
		</div>
	);
}
