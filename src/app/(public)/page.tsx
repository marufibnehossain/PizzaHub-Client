import { Suspense } from "react";
import HomeHero from "../../components/public/home/HomeHero";
import HomeCategories from "../../components/public/home/HomeCategories";
import HomeFeaturedProducts from "../../components/public/home/HomeFeaturedProducts";
import HomeFeaturedSkeleton from "../../components/public/home/HomeFeaturedSkeleton";
import HomeBenefits from "../../components/public/home/HomeBenefits";
import HomeHowItWorks from "../../components/public/home/HomeHowItWorks";
import HomeVendorCTA from "../../components/public/home/HomeVendorCTA";

export default function HomePage() {
    return (
        <>
            <HomeHero />
            <HomeCategories />
            <Suspense fallback={<HomeFeaturedSkeleton />}>
                <HomeFeaturedProducts />
            </Suspense>
            <HomeBenefits />
            <HomeHowItWorks />
            <HomeVendorCTA />
        </>
    );
}