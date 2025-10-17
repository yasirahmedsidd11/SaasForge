/**
 * Ant Design Theme Configuration
 * Custom theme tokens for light and dark modes
 */

export const lightTheme = {
    token: {
        // Brand Colors
        colorPrimary: '#3b82f6',
        colorSuccess: '#10b981',
        colorWarning: '#f59e0b',
        colorError: '#ef4444',
        colorInfo: '#06b6d4',

        // Background Colors
        colorBgBase: '#ffffff',
        colorBgContainer: '#ffffff',
        colorBgElevated: '#ffffff',
        colorBgLayout: '#f9fafb',
        colorBgSpotlight: '#ffffff',

        // Border Colors
        colorBorder: '#e5e7eb',
        colorBorderSecondary: '#f3f4f6',

        // Text Colors
        colorText: '#111827',
        colorTextSecondary: '#6b7280',
        colorTextTertiary: '#9ca3af',
        colorTextQuaternary: '#d1d5db',

        // Font
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: 14,
        fontSizeHeading1: 38,
        fontSizeHeading2: 30,
        fontSizeHeading3: 24,
        fontSizeHeading4: 20,
        fontSizeHeading5: 16,

        // Border Radius
        borderRadius: 6,
        borderRadiusLG: 8,
        borderRadiusSM: 4,
        borderRadiusXS: 2,

        // Spacing
        padding: 16,
        paddingLG: 24,
        paddingSM: 12,
        paddingXS: 8,
        paddingXXS: 4,

        // Shadow
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        boxShadowSecondary: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',

        // Motion
        motionUnit: 0.1,
        motionBase: 0,
        motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        motionEaseOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
        motionEaseIn: 'cubic-bezier(0.4, 0, 1, 1)',
    },

    components: {
        Button: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
            paddingContentHorizontal: 16,
        },
        Input: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
            paddingBlock: 8,
            paddingInline: 12,
        },
        Select: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
        },
        Card: {
            borderRadiusLG: 8,
            boxShadowTertiary: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        },
        Table: {
            borderRadius: 8,
        },
        Modal: {
            borderRadiusLG: 8,
        },
    },
};

export const darkTheme = {
    token: {
        // Brand Colors (same as light)
        colorPrimary: '#3b82f6',
        colorSuccess: '#10b981',
        colorWarning: '#f59e0b',
        colorError: '#ef4444',
        colorInfo: '#06b6d4',

        // Background Colors
        colorBgBase: '#111827',
        colorBgContainer: '#1f2937',
        colorBgElevated: '#374151',
        colorBgLayout: '#0f172a',
        colorBgSpotlight: '#1f2937',

        // Border Colors
        colorBorder: '#374151',
        colorBorderSecondary: '#1f2937',

        // Text Colors
        colorText: '#f9fafb',
        colorTextSecondary: '#d1d5db',
        colorTextTertiary: '#9ca3af',
        colorTextQuaternary: '#6b7280',

        // Font (same as light)
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: 14,
        fontSizeHeading1: 38,
        fontSizeHeading2: 30,
        fontSizeHeading3: 24,
        fontSizeHeading4: 20,
        fontSizeHeading5: 16,

        // Border Radius (same as light)
        borderRadius: 6,
        borderRadiusLG: 8,
        borderRadiusSM: 4,
        borderRadiusXS: 2,

        // Spacing (same as light)
        padding: 16,
        paddingLG: 24,
        paddingSM: 12,
        paddingXS: 8,
        paddingXXS: 4,

        // Shadow (darker)
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        boxShadowSecondary: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',

        // Motion (same as light)
        motionUnit: 0.1,
        motionBase: 0,
        motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        motionEaseOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
        motionEaseIn: 'cubic-bezier(0.4, 0, 1, 1)',
    },

    components: {
        Button: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
            paddingContentHorizontal: 16,
        },
        Input: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
            paddingBlock: 8,
            paddingInline: 12,
        },
        Select: {
            controlHeight: 40,
            controlHeightSM: 32,
            controlHeightLG: 48,
        },
        Card: {
            borderRadiusLG: 8,
            boxShadowTertiary: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.4)',
        },
        Table: {
            borderRadius: 8,
        },
        Modal: {
            borderRadiusLG: 8,
        },
    },
};

export const getThemeConfig = (mode) => {
    return mode === 'dark' ? darkTheme : lightTheme;
};

export default {
    light: lightTheme,
    dark: darkTheme,
    getThemeConfig,
};

