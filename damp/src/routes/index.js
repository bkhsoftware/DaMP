// src/routes/index.js
import Home from '../pages/Home';
import MealPlanner from '../pages/MealPlanner';
import RecipeSearch from '../pages/RecipeSearch';
import ShoppingList from '../pages/ShoppingList';
import UserProfile from '../pages/UserProfile';
import ViewRecipe from '../pages/ViewRecipe';
import CreateRecipe from '../pages/CreateRecipe';
import EditRecipe from '../pages/EditRecipe';
import Settings from '../pages/Settings';
import Nutrition from '../pages/Nutrition';
import AboutFeedback from '../pages/AboutFeedback';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsOfService from '../pages/TermsOfService';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ProtectedRoute from '../components/ProtectedRoute';

// Define which routes are public
const publicRoutes = ['/login', '/register', '/about-feedback', '/privacy-policy', '/terms-of-service'];

export const routes = [
  // Public Routes
  {
    path: '/login',
    component: Login,
    public: true,
    section: 'auth'
  },
  {
    path: '/register',
    component: Register,
    public: true,
    section: 'auth'
  },
  {
    path: '/about-feedback',
    component: AboutFeedback,
    public: true,
    section: 'about'
  },
  {
    path: '/privacy-policy',
    component: PrivacyPolicy,
    public: true,
    section: 'about'
  },
  {
    path: '/terms-of-service',
    component: TermsOfService,
    public: true,
    section: 'about'
  },
  
  // Protected Routes
  {
    path: '/',
    component: Home,
    protected: true,
    exact: true,
    section: 'home'
  },
  {
    path: '/meal-planner',
    component: MealPlanner,
    protected: true,
    section: 'mealPlanner'
  },
  {
    path: '/recipes',
    component: RecipeSearch,
    protected: true,
    section: 'recipes'
  },
  {
    path: '/recipe/:id',
    component: ViewRecipe,
    protected: true,
    section: 'recipes'
  },
  {
    path: '/recipes/new',
    component: CreateRecipe,
    protected: true,
    section: 'recipes'
  },
  {
    path: '/recipes/edit/:id',
    component: EditRecipe,
    protected: true,
    section: 'recipes'
  },
  {
    path: '/shopping',
    component: ShoppingList,
    protected: true,
    section: 'shoppingList'
  },
  {
    path: '/nutrition',
    component: Nutrition,
    protected: true,
    section: 'nutrition'
  },
  {
    path: '/profile',
    component: UserProfile,
    protected: true,
    section: 'profile'
  },
  {
    path: '/settings',
    component: Settings,
    protected: true,
    section: 'settings'
  }
];

// Helper function to wrap component with ProtectedRoute if needed
export const getRouteElement = (route) => {
  if (route.protected) {
    return <ProtectedRoute>{<route.component />}</ProtectedRoute>;
  }
  return <route.component />;
};
