// src/styles/theme.js
import { createTheme } from '@mui/material/styles';

// Define the brand colors from the logotype
const brand = {
  teal: '#40E0D0',      // Primary - From 'D' segment
  lightBlue: '#45B7D1',  // From 'D' segment
  purple: '#9B6B9E',     // From 'D' segment
  orange: '#FF9F4A',     // From 'a'
  green: '#4CAF50',      // From 'a' leaf
  coral: '#FF7F7F',      // From 'P'
  grey: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  }
};

// Section-specific color schemes
const sections = {
  home: {
    primary: brand.teal,
    secondary: brand.lightBlue,
    accent: brand.purple,
  },
  mealPlanner: {
    primary: brand.orange,
    secondary: brand.green,
    accent: brand.teal,
  },
  recipes: {
    primary: brand.green,
    secondary: brand.orange,
    accent: brand.lightBlue,
  },
  shoppingList: {
    primary: brand.lightBlue,
    secondary: brand.teal,
    accent: brand.purple,
  },
  profile: {
    primary: '#BC5FD3',    // Purple from the logo
    secondary: '#C87DDB',  // Lighter version for hover states
    accent: '#9B4AAC'      // Darker version for accents
  },
  nutrition: {
    primary: '#FF8080',    // Coral from the 'P'
    secondary: '#FF9999',  // Lighter version for hover states
    accent: '#FF6666'      // Darker version for accents
  },
};

const theme = createTheme({
  palette: {
    primary: {
      main: brand.teal,
      light: brand.lightBlue,
      dark: '#2B9B8F',
      contrastText: '#ffffff',
    },
    secondary: {
      main: brand.coral,
      light: '#FF9E9E',
      dark: '#D35F5F',
      contrastText: '#ffffff',
    },
    sections: sections,
    common: brand,
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 500,
      color: brand.grey[900],
    },
    h2: {
      fontWeight: 500,
      color: brand.grey[900],
    },
    h3: {
      fontWeight: 500,
      color: brand.grey[900],
    },
    h4: {
      fontWeight: 500,
      color: brand.grey[900],
    },
  },
  components: {
    // Navigation components
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            // Color will be set dynamically based on section
          },
        },
      },
    },
    // Cards for different sections
    MuiCard: {
      variants: [
        {
          props: { variant: 'home' },
          style: {
            borderLeft: `4px solid ${sections.home.primary}`,
          },
        },
        {
          props: { variant: 'meal-plan' },
          style: {
            borderLeft: `4px solid ${sections.mealPlanner.primary}`,
          },
        },
        {
          props: { variant: 'recipe' },
          style: {
            borderLeft: `4px solid ${sections.recipes.primary}`,
          },
        },
        {
          props: { variant: 'shopping' },
          style: {
            borderLeft: `4px solid ${sections.shoppingList.primary}`,
          },
        },
        {
          props: { variant: 'profile' },
          style: {
            borderLeft: `4px solid ${sections.profile.primary}`,
          },
        },
        {
          props: { variant: 'nutrition' },
          style: {
            borderLeft: `4px solid ${sections.nutrition.primary}`,
          },
        },
      ],
    },
    // Section headers
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: brand.grey[900],
          boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.05)',
        },
      },
      variants: [
        {
          props: { color: 'home' },
          style: {
            backgroundColor: sections.home.primary,
            color: '#ffffff',
          },
        },
        {
          props: { color: 'meal-planner' },
          style: {
            backgroundColor: sections.mealPlanner.primary,
            color: '#ffffff',
          },
        },
        {
          props: { color: 'recipes' },
          style: {
            backgroundColor: sections.recipes.primary,
            color: '#ffffff',
          },
        },
        {
          props: { color: 'shopping' },
          style: {
            backgroundColor: sections.shoppingList.primary,
            color: '#ffffff',
          },
        },
        {
          props: { color: 'profile' },
          style: {
            backgroundColor: sections.profile.primary,
            color: '#ffffff',
          },
        },
        {
          props: { color: 'nutrition' },
          style: {
            backgroundColor: sections.nutrition.primary,
            color: '#ffffff',
          },
        },
      ],
    },
    // Buttons
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
          // Disable default hover background
          '&:hover': {
            backgroundColor: 'transparent',
          }
        },
        containedPrimary: {
          '&.shopping-section': {
            backgroundColor: sections.shoppingList.primary + ' !important',
            '&:hover': {
              backgroundColor: sections.shoppingList.secondary + ' !important',
            }
          },
          '&.meal-planner-section': {
            backgroundColor: sections.mealPlanner.primary + ' !important',
            '&:hover': {
              backgroundColor: sections.mealPlanner.secondary + ' !important',
            }
          },
          '&.recipes-section': {
            backgroundColor: sections.recipes.primary + ' !important',
            '&:hover': {
              backgroundColor: sections.recipes.secondary + ' !important',
            }
          }
        },
        outlinedPrimary: {
          '&.shopping-section': {
            color: sections.shoppingList.primary + ' !important',
            borderColor: sections.shoppingList.primary + ' !important',
            '&:hover': {
              color: sections.shoppingList.secondary + ' !important',
              borderColor: sections.shoppingList.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          },
          '&.meal-planner-section': {
            color: sections.mealPlanner.primary + ' !important',
            borderColor: sections.mealPlanner.primary + ' !important',
            '&:hover': {
              color: sections.mealPlanner.secondary + ' !important',
              borderColor: sections.mealPlanner.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          },
          '&.recipes-section': {
            color: sections.recipes.primary + ' !important',
            borderColor: sections.recipes.primary + ' !important',
            '&:hover': {
              color: sections.recipes.secondary + ' !important',
              borderColor: sections.recipes.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          }
        },
        textPrimary: {
          '&.shopping-section': {
            color: sections.shoppingList.primary + ' !important',
            '&:hover': {
              color: sections.shoppingList.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          },
          '&.meal-planner-section': {
            color: sections.mealPlanner.primary + ' !important',
            '&:hover': {
              color: sections.mealPlanner.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          },
          '&.recipes-section': {
            color: sections.recipes.primary + ' !important',
            '&:hover': {
              color: sections.recipes.secondary + ' !important',
              backgroundColor: 'transparent !important',
            }
          }
        }
      },
      variants: [
        {
          props: { variant: 'home' },
          style: {
            backgroundColor: sections.home.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.home.secondary,
            },
          },
        },
        {
          props: { variant: 'meal-plan' },
          style: {
            backgroundColor: sections.mealPlanner.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.mealPlanner.secondary,
            },
          },
        },
        {
          props: { variant: 'recipe' },
          style: {
            backgroundColor: sections.recipes.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.recipes.secondary,
            },
          },
        },
        {
          props: { variant: 'shopping' },
          style: {
            backgroundColor: sections.shoppingList.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.shoppingList.secondary,
            },
          },
        },
        {
          props: { variant: 'profile' },
          style: {
            backgroundColor: sections.profile.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.profile.secondary,
            },
          },
        },
        {
          props: { variant: 'nutrition' },
          style: {
            backgroundColor: sections.nutrition.primary,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: sections.nutrition.secondary,
            },
          },
        },
      ],
    },
    MuiList: {
      styleOverrides: {
        root: {
          padding: 8,
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '&:hover': {
            backgroundColor: brand.grey[50],
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12,
        },
        elevation1: {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: brand.teal,
          '&.Mui-checked': {
            color: brand.teal,
          },
        },
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 2px 1px -1px rgba(0,0,0,0.05), 0px 1px 1px 0px rgba(0,0,0,0.05), 0px 1px 3px 0px rgba(0,0,0,0.05)',
    '0px 3px 1px -2px rgba(0,0,0,0.05), 0px 2px 2px 0px rgba(0,0,0,0.05), 0px 1px 5px 0px rgba(0,0,0,0.05)',
    '0px 3px 3px -2px rgba(0,0,0,0.05), 0px 3px 4px 0px rgba(0,0,0,0.05), 0px 1px 8px 0px rgba(0,0,0,0.05)',
    '0px 2px 4px -1px rgba(0,0,0,0.05), 0px 4px 5px 0px rgba(0,0,0,0.05), 0px 1px 10px 0px rgba(0,0,0,0.05)',
    '0px 3px 5px -1px rgba(0,0,0,0.05), 0px 5px 8px 0px rgba(0,0,0,0.05), 0px 1px 14px 0px rgba(0,0,0,0.05)',
    '0px 3px 5px -1px rgba(0,0,0,0.05), 0px 6px 10px 0px rgba(0,0,0,0.05), 0px 1px 18px 0px rgba(0,0,0,0.05)',
    '0px 4px 5px -2px rgba(0,0,0,0.05), 0px 7px 10px 1px rgba(0,0,0,0.05), 0px 2px 16px 1px rgba(0,0,0,0.05)',
    '0px 5px 5px -3px rgba(0,0,0,0.05), 0px 8px 10px 1px rgba(0,0,0,0.05), 0px 3px 14px 2px rgba(0,0,0,0.05)',
    '0px 5px 6px -3px rgba(0,0,0,0.05), 0px 9px 12px 1px rgba(0,0,0,0.05), 0px 3px 16px 2px rgba(0,0,0,0.05)',
    '0px 6px 6px -3px rgba(0,0,0,0.05), 0px 10px 14px 1px rgba(0,0,0,0.05), 0px 4px 18px 3px rgba(0,0,0,0.05)',
    '0px 6px 7px -4px rgba(0,0,0,0.05), 0px 11px 15px 1px rgba(0,0,0,0.05), 0px 4px 20px 3px rgba(0,0,0,0.05)',
    '0px 7px 8px -4px rgba(0,0,0,0.05), 0px 12px 17px 2px rgba(0,0,0,0.05), 0px 5px 22px 4px rgba(0,0,0,0.05)',
    '0px 7px 8px -4px rgba(0,0,0,0.05), 0px 13px 19px 2px rgba(0,0,0,0.05), 0px 5px 24px 4px rgba(0,0,0,0.05)',
    '0px 7px 9px -4px rgba(0,0,0,0.05), 0px 14px 21px 2px rgba(0,0,0,0.05), 0px 5px 26px 4px rgba(0,0,0,0.05)',
    '0px 8px 9px -5px rgba(0,0,0,0.05), 0px 15px 22px 2px rgba(0,0,0,0.05), 0px 6px 28px 5px rgba(0,0,0,0.05)',
    '0px 8px 10px -5px rgba(0,0,0,0.05), 0px 16px 24px 2px rgba(0,0,0,0.05), 0px 6px 30px 5px rgba(0,0,0,0.05)',
    '0px 8px 11px -5px rgba(0,0,0,0.05), 0px 17px 26px 2px rgba(0,0,0,0.05), 0px 6px 32px 5px rgba(0,0,0,0.05)',
    '0px 9px 11px -5px rgba(0,0,0,0.05), 0px 18px 28px 2px rgba(0,0,0,0.05), 0px 7px 34px 6px rgba(0,0,0,0.05)',
    '0px 9px 12px -6px rgba(0,0,0,0.05), 0px 19px 29px 2px rgba(0,0,0,0.05), 0px 7px 36px 6px rgba(0,0,0,0.05)',
    '0px 10px 13px -6px rgba(0,0,0,0.05), 0px 20px 31px 3px rgba(0,0,0,0.05), 0px 8px 38px 7px rgba(0,0,0,0.05)',
    '0px 10px 13px -6px rgba(0,0,0,0.05), 0px 21px 33px 3px rgba(0,0,0,0.05), 0px 8px 40px 7px rgba(0,0,0,0.05)',
    '0px 10px 14px -6px rgba(0,0,0,0.05), 0px 22px 35px 3px rgba(0,0,0,0.05), 0px 8px 42px 7px rgba(0,0,0,0.05)',
    '0px 11px 14px -7px rgba(0,0,0,0.05), 0px 23px 36px 3px rgba(0,0,0,0.05), 0px 9px 44px 8px rgba(0,0,0,0.05)',
    '0px 11px 15px -7px rgba(0,0,0,0.05), 0px 24px 38px 3px rgba(0,0,0,0.05), 0px 9px 46px 8px rgba(0,0,0,0.05)'
  ],
});

export default theme;

// Helper function to get section colors
export const getSectionColors = (sectionName) => sections[sectionName] || sections.home;
