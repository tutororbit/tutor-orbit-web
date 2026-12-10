import { landingRoute } from "@/lib/landing-route";

const route = landingRoute("state");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
