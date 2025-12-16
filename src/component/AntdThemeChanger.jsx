import { ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "../hook/useTheme";

export function AntdThemeChanger({ children }) {
    const { theme } = useTheme();

    return (
        <ConfigProvider
            theme={{
                algorithm:
                    theme === "dark"
                        ? antdTheme.darkAlgorithm
                        : antdTheme.defaultAlgorithm,
            }}
        >
            {children}
        </ConfigProvider>
    );
}
