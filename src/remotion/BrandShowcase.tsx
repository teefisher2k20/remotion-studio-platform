/* eslint-disable react/forbid-dom-props, react/forbid-component-props */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Img, Sequence } from "remotion";

const springConfig = {
    damping: 12,
    stiffness: 200,
};

const containerStyle: React.CSSProperties = {
    backgroundColor: "#09090b",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
};

const titleStyle: React.CSSProperties = {
    fontFamily: "Inter, sans-serif",
    fontSize: "80px",
    fontWeight: 800,
    color: "#ffffff",
    textAlign: "center",
};

export const BrandShowcase: React.FC<{
    titleText: string;
    titleColor: string;
    logoUrl: string;
    durationInFrames?: number;
}> = ({ titleText, titleColor, logoUrl }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Entrance animation for logo
    const logoScale = spring({
        frame,
        fps,
        config: springConfig,
    });

    // Fade-up animation for text
    const titleOpacity = interpolate(frame, [15, 30], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    
    const titleY = interpolate(frame, [15, 30], [50, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Background glow animation
    const glowOpacity = interpolate(frame, [0, 60], [0.3, 0.8], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill style={containerStyle}>
            {/* Background Ambience */}
            <div
                style={{
                    position: "absolute",
                    width: "800px",
                    height: "800px",
                    background: `radial-gradient(circle, ${titleColor}40 0%, transparent 70%)`,
                    opacity: glowOpacity,
                    filter: "blur(100px)",
                }}
            />

            {/* Composition */}
            <Sequence from={0}>
                <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
                    <div style={{ transform: `scale(${logoScale})`, marginBottom: "40px" }}>
                        {logoUrl ? (
                            <Img
                                src={logoUrl}
                                style={{ width: "200px", height: "200px", borderRadius: "20%" }}
                            />
                        ) : (
                            <div
                                style={{
                                    width: "200px",
                                    height: "200px",
                                    backgroundColor: titleColor,
                                    borderRadius: "20%",
                                    boxShadow: `0 0 40px ${titleColor}80`,
                                }}
                            />
                        )}
                    </div>

                    <h1
                        style={{
                            ...titleStyle,
                            opacity: titleOpacity,
                            transform: `translateY(${titleY}px)`,
                        }}
                    >
                        {titleText}
                    </h1>
                </AbsoluteFill>
            </Sequence>
        </AbsoluteFill>
    );
};
