import React from "react";
import { Composition, CalculateMetadataFunction } from "remotion";
import { BrandShowcase } from "./BrandShowcase";

type Props = {
    titleText: string;
    titleColor: string;
    logoUrl: string;
    durationInFrames?: number;
};

const calculateMetadata: CalculateMetadataFunction<Props> = ({ props }) => {
    return {
        durationInFrames: props.durationInFrames || 150,
    };
};

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="BrandShowcase"
                component={BrandShowcase}
                calculateMetadata={calculateMetadata}
                defaultProps={{
                    titleText: "Next-Gen AI Video Studio",
                    titleColor: "#3b82f6",
                    logoUrl: "",
                    durationInFrames: 150,
                }}
            />
        </>
    );
};
