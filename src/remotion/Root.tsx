import { Composition } from "remotion";
import { BrandShowcase } from "./BrandShowcase";

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="BrandShowcase"
                component={BrandShowcase}
                durationInFrames={150}
                fps={30}
                width={1920}
                height={1080}
                defaultProps={{
                    titleText: "Next-Gen AI Video Studio",
                    titleColor: "#3b82f6",
                    logoUrl: "",
                }}
            />
        </>
    );
};
