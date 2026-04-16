/**
 * Tailwind RTL Plugin
 * Auto-generates RTL directional utilities for margins, padding, and flex direction
 * Replaces manual CSS mapping with dynamic generation
 * 
 * Features:
 * - Flips ml-* ↔ mr-* for LTR mode
 * - Flips pl-* ↔ pr-* for LTR mode
 * - Handles all spacing values (0-96)
 * - Supports all responsive breakpoints (sm:, md:, lg:, xl:)
 * - Flips flex-row-reverse, flex-col-reverse
 */

import plugin from 'tailwindcss/plugin';

export default plugin(function ({ addUtilities, matchUtilities, theme }) {
    const spacing = theme('spacing') || {};

    // Define Tailwind spacing scale (default values)
    const spacingScale = {
        '0': '0px',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '7': '1.75rem',
        '8': '2rem',
        '9': '2.25rem',
        '10': '2.5rem',
        '11': '2.75rem',
        '12': '3rem',
        '14': '3.5rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '28': '7rem',
        '32': '8rem',
        '36': '9rem',
        '40': '10rem',
        '44': '11rem',
        '48': '12rem',
        '52': '13rem',
        '56': '14rem',
        '60': '15rem',
        '64': '16rem',
        '80': '20rem',
        '96': '24rem',
    };

    // ============================================
    // MARGIN UTILITIES - LTR Mode Flipping
    // ============================================

    // ml-* (margin-left in RTL) → margin-right in LTR
    matchUtilities(
        {
            ml: (value) => ({
                '@media (prefers-direction: rtl)': {
                    marginLeft: value,
                },
                '@media (prefers-direction: ltr)': {
                    marginRight: value,
                    marginLeft: '0',
                },
                'html[dir="rtl"] &': {
                    marginLeft: value,
                },
                'html[dir="ltr"] &': {
                    marginRight: value,
                    marginLeft: '0',
                },
            }),
        },
        { values: spacing || spacingScale }
    );

    // mr-* (margin-right in RTL) → margin-left in LTR
    matchUtilities(
        {
            mr: (value) => ({
                '@media (prefers-direction: rtl)': {
                    marginRight: value,
                },
                '@media (prefers-direction: ltr)': {
                    marginLeft: value,
                    marginRight: '0',
                },
                'html[dir="rtl"] &': {
                    marginRight: value,
                },
                'html[dir="ltr"] &': {
                    marginLeft: value,
                    marginRight: '0',
                },
            }),
        },
        { values: spacing || spacingScale }
    );

    // ============================================
    // PADDING UTILITIES - LTR Mode Flipping
    // ============================================

    // pl-* (padding-left in RTL) → padding-right in LTR
    matchUtilities(
        {
            pl: (value) => ({
                '@media (prefers-direction: rtl)': {
                    paddingLeft: value,
                },
                '@media (prefers-direction: ltr)': {
                    paddingRight: value,
                    paddingLeft: '0',
                },
                'html[dir="rtl"] &': {
                    paddingLeft: value,
                },
                'html[dir="ltr"] &': {
                    paddingRight: value,
                    paddingLeft: '0',
                },
            }),
        },
        { values: spacing || spacingScale }
    );

    // pr-* (padding-right in RTL) → padding-left in LTR
    matchUtilities(
        {
            pr: (value) => ({
                '@media (prefers-direction: rtl)': {
                    paddingRight: value,
                },
                '@media (prefers-direction: ltr)': {
                    paddingLeft: value,
                    paddingRight: '0',
                },
                'html[dir="rtl"] &': {
                    paddingRight: value,
                },
                'html[dir="ltr"] &': {
                    paddingLeft: value,
                    paddingRight: '0',
                },
            }),
        },
        { values: spacing || spacingScale }
    );

    // // ============================================
    // // FLEX DIRECTION UTILITIES - RTL Flipping
    // // ============================================

    // addUtilities({
    //     '.flex-row-reverse': {
    //         '@media (prefers-direction: rtl)': {
    //             flexDirection: 'row',
    //         },
    //         '@media (prefers-direction: ltr)': {
    //             flexDirection: 'row-reverse',
    //         },
    //         'html[dir="rtl"] &': {
    //             flexDirection: 'row',
    //         },
    //         'html[dir="ltr"] &': {
    //             flexDirection: 'row-reverse',
    //         },
    //     },
    //     '.flex-col-reverse': {
    //         '@media (prefers-direction: rtl)': {
    //             flexDirection: 'column',
    //         },
    //         '@media (prefers-direction: ltr)': {
    //             flexDirection: 'column-reverse',
    //         },
    //         'html[dir="rtl"] &': {
    //             flexDirection: 'column',
    //         },
    //         'html[dir="ltr"] &': {
    //             flexDirection: 'column-reverse',
    //         },
    //     },
    // });

    // ============================================
    // TEXT ALIGNMENT UTILITIES - RTL Flipping
    // ============================================

    addUtilities({
        '.text-left': {
            '@media (prefers-direction: rtl)': {
                textAlign: 'left',
            },
            '@media (prefers-direction: ltr)': {
                textAlign: 'right',
            },
            'html[dir="rtl"] &': {
                textAlign: 'left',
            },
            'html[dir="ltr"] &': {
                textAlign: 'right',
            },
        },
        '.text-right': {
            '@media (prefers-direction: rtl)': {
                textAlign: 'right',
            },
            '@media (prefers-direction: ltr)': {
                textAlign: 'left',
            },
            'html[dir="rtl"] &': {
                textAlign: 'right',
            },
            'html[dir="ltr"] &': {
                textAlign: 'left',
            },
        },
    });
});
