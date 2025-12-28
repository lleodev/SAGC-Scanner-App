import ThemedView from "components/ThemedView";
import React from "react";
import { ViewProps } from "react-native";

const ShadowView: React.FC<ViewProps> = ({ className, children, ...rest }) => {
    return ( 
        <ThemedView 
        {...rest}
        className={" shadow-md " + className}>
            {children}
        </ThemedView>
     )
}

export default ShadowView