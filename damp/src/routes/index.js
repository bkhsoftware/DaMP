// src/routes/index.js
import React, { lazy } from 'react';
import RecipeSearchLoading from '../pages/RecipeSearchLoading';
import MealPlannerSkeleton from '../components/MealPlannerSkeleton';
import ProfileSkeleton from '../components/ProfileSkeleton';
import ProtectedRoute from '../components/ProtectedRoute';

const Home = lazy(() => import('../pages/Home'));
const MealPlanner = lazy(() => import('../pages/MealPlanner'));
const RecipeSearch = lazy(() => import('../pages/RecipeSearch'));
const ShoppingList = lazy(() => import('../pages/ShoppingList'));
const UserProfile = lazy(() => import('../pages/UserProfile'));
const ViewRecipe = lazy(() => import('../pages/ViewRecipe'));
const CreateRecipe = lazy(() => import('../pages/CreateRecipe'));
const EditRecipe = lazy(() => import('../pages/EditRecipe'));
const Settings = lazy(() => import('../pages/Settings'));
const Nutrition = lazy(() => import('../pages/Nutrition'));
const AboutFeedback = lazy(() => import('../pages/AboutFeedback'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('../pages/TermsOfService'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));

// Define which routes are public
const publicRoutes = ['/login', '/register', '/about-feedback', '/privacy-policy', '/terms-of-service'];

export const routes = [
  // Public Routes
  {
    path: '/login',
    element: <Login />,
    public: true
  },
  {
    path: '/register',
    element: <Register />,
    public: true
  },
  
  // Protected Routes
  {
    path: '/',
    element: <ProtectedRoute><Home /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/meal-planner',
    element: <ProtectedRoute><MealPlanner /></ProtectedRoute>,
    protected: true,
    skeleton: <MealPlannerSkeleton />
  },
  {
    path: '/recipes',
    element: <ProtectedRoute><RecipeSearch /></ProtectedRoute>,
    protected: true,
    skeleton: <RecipeSearchLoading />
  },
  {
    path: '/recipe/:id',
    element: <ProtectedRoute><ViewRecipe /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/recipes/new',
    element: <ProtectedRoute><CreateRecipe /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/recipes/edit/:id',
    element: <ProtectedRoute><EditRecipe /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/shopping',
    element: <ProtectedRoute><ShoppingList /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/nutrition',
    element: <ProtectedRoute><Nutrition /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/profile',
    element: <ProtectedRoute><UserProfile /></ProtectedRoute>,
    protected: true,
    skeleton: <ProfileSkeleton />
  },
  {
    path: '/settings',
    element: <ProtectedRoute><Settings /></ProtectedRoute>,
    protected: true
  },
  {
    path: '/about-feedback',
    element: <AboutFeedback />,
    public: true
  },
  {
    path: '/privacy-policy',
    element: <PrivacyPolicy />,
    public: true,
    section: 'about'
  },
  {
    path: '/terms-of-service',
    element: <TermsOfService />,
    public: true,
    section: 'about'
  }
];

export default routes;
