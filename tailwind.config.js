/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
        './src/FrontHelpers/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        backgroundSize: {
            full: '100% 100%',
        },

        screens: {
            '2xl': '1535px',
            // => @media (max-width: 1535px) { ... }

            xl: '1279px',
            // => @media (max-width: 1279px) { ... }

            lg: '1023px',
            // => @media (max-width: 1023px) { ... }

            md: '767px', // => @media (max-width: 767px) { ... }

            sm: '639px', // => @media (max-width: 639px) { ... }
            s: '400px',
        },
        container: {
            center: true,
            padding: '2rem',
        },

        fontFamily: {
            iranSans: 'iranSans',
        },
        extend: {
            fontFamily: {
                iranSans: ['iranSans'],
            },
            colors: {
                primary: {
                    50: '#E7EFFA',
                    100: '#D0E0F5',
                    200: '#B1C9E9',
                    300: '#004096',
                    400: '#00347A',
                    500: '#002E6C',
                    600: '#002B66',
                    700: '#002A62',
                    800: '#001D43',
                    900: '#001633',
                },
                secondary: {
                    50: '#DBF5F1',
                    100: '#C0F1E8',
                    200: '#A8ECE0',
                    300: '#6AE9D3',
                    400: '#56BCAA',
                    500: '#4EA999',
                    600: '#348B7C',
                    700: '#2D786B',
                    800: '#26665B',
                    900: '#174C43',
                },
                tertiary: {
                    50: '#E3E0FF',
                    100: '#CAC5FF',
                    200: '#ACA5FF',
                    300: '#887DFD',
                    400: '#6F63EF',
                    500: '#6358D7',
                    600: '#4D41C9',
                    700: '#4137AB',
                    800: '#332B89',
                    900: '#272167',
                },
                gray: {
                    50: '#FBFBFB',
                    100: '#BAC7DB',
                },
                primary: '#004096',
                midPrimary: '#7759E2',
                primaryLess: '#D0E0F5',
                newPrimary: '#E7EFFA',
                lightPrimary: '#5D38DE80',
                lightIndigo: '#D0E0F5',
                lighterIndigo: '#5D38DE0D',
                secondary: '#FCFCFC',
                tertiary: '#2F2E41',
                lightWhite: '#FDF6F6',
                midGray: '#b5b5b5',
                mainSlate: '#C3CAD9',
                slateGray: '#EFF0F3',
                graySlate: '#2E2B2B',
                darkGray: '#222E44',
                darkGrayLess: '#222E4466',
                darkGrayLighter: '#222E4445',
                grayLightless: '#2E2B2B66',
                lighterGray: '#222E4433',
                lightSlate: '#ECECEB',
                darkSlate: '#606060',
                lightNessSlate: '#2F2E41',
                grayMid: '#717171',
                grayless: '#F9F8FC',
                darkNessSlate: '#868686',
                lightGray: '#8C8C8C',
                midSlate: '#CBCBCB',
                mainYellow: '#F9A828',
                darkNessGray: '#C8C9CB',
                darkNessGrayLight: '#C9DBE3',
                grayLight: '#B2B5BE',
                grayDark: '#D9D9D9',
                slateLight: '#CFC8EB',
                mainWhite: '#fff',
                mainBlack: '#000',
                red: '#C30000',
                redLight: ' #FF2055',
                green: '#AED6CA',
            },
            spacing: {
                22: '5.5rem', //(Standard Name: 88/4=22 - 88/16=5.5rem);
            },
            boxShadow: {
                neumorphism:
                    '-4px -4px 10px rgb(255, 255, 255) , 4px 4px 10px rgba(0, 0, 0, 0.219)',
            },
        },
        plugins: [require('tailwind-scrollbar-hide')],
    },
}
