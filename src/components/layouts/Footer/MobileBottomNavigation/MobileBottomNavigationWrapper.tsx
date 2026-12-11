import MobileBottomNavigation from "./MobileBottomNavigation";
import { getCurrentSession } from "@/lib/auth/auth-session";

const MobileBottomNavigationWrapper = async () => {
    const session = await getCurrentSession();

    return (
            <MobileBottomNavigation isLoggedIn={Boolean(session)} />
    );
};

export default MobileBottomNavigationWrapper;