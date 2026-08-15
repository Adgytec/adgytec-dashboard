import { createContext, useContext } from "react";

export type BlogCreateContextType = {
    goToEditor: () => void;
    goToMetadata: () => void;
};

export const BlogCreateContext = createContext<BlogCreateContextType | null>(
    null
);

export function useBlogCreateActions() {
    const ctx = useContext(BlogCreateContext);
    if (!ctx) {
        throw new Error(
            "useBlogCreateActions should be used inside Blog Create Context"
        );
    }

    return ctx;
}
