import MegaMenu from "./MegaMenu";
import NavigationItemClient from "./NavigationItemClient";
import { NavigationLinksType } from "./types";
import { Suspense } from "react";

const NavigationItem = ({ item }: { item: NavigationLinksType }) => {
    return (
        <NavigationItemClient item={item}>
            {item.type === "mega-menu" && (
                <Suspense fallback={null}>
                    <MegaMenu />

                </Suspense>
            )
            }
        </NavigationItemClient>
    );
};

export default NavigationItem;