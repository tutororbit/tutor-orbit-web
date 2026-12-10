import { landingRoute } from "@/lib/landing-route";

const route = landingRoute("subject_level");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
