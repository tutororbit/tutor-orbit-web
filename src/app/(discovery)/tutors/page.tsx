import { landingRoute } from "@/lib/landing-route";

const route = landingRoute("hub");

export const generateMetadata = route.generateMetadata;
export default route.Page;
