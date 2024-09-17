Use Case 1: New User Registration and Profile Setup

Actor: New User
Goal: To create an account and set up a personalized profile
Steps:
1. User navigates to the DaMP website/PWA
2. User selects "Create Account" option
3. User enters email, password, and basic information (name, age, gender)
4. System prompts user to enter additional details:
   - Height and weight
   - Activity level
   - Dietary preferences (vegetarian, vegan, omnivore, etc.)
   - Any allergies or food intolerances
   - Health goals (weight loss, muscle gain, maintenance, etc.)
5. User submits the information
6. System creates the account and saves the profile
7. System redirects user to the dashboard

Use Case 2: Generating a Weekly Meal Plan

Actor: Registered User
Goal: To generate a personalized weekly meal plan
Steps:
1. User logs into their account
2. User navigates to "Generate Meal Plan" section
3. User selects plan duration (e.g., 1 week)
4. User adjusts any temporary preferences (e.g., exclude certain ingredients)
5. User initiates plan generation
6. System uses MINLP solver to create an optimized meal plan
7. System displays the generated meal plan to the user
8. User reviews the meal plan
9. (Optional) User requests modifications to specific meals
10. System adjusts the plan based on user's modifications
11. User approves and saves the final meal plan

Use Case 3: Viewing Nutritional Information

Actor: Registered User
Goal: To understand the nutritional breakdown of their meal plan
Steps:
1. User logs into their account
2. User navigates to their current meal plan
3. User selects "View Nutritional Information" option
4. System displays a breakdown of:
   - Daily calorie intake
   - Macronutrient distribution (proteins, carbs, fats)
   - Micronutrient levels compared to RDI
   - Any nutritional warnings or recommendations
5. User can toggle between daily, weekly, or meal-specific views

Use Case 4: Generating a Shopping List

Actor: Registered User
Goal: To create a shopping list based on the meal plan
Steps:
1. User logs into their account
2. User navigates to their current meal plan
3. User selects "Generate Shopping List" option
4. System compiles all ingredients needed for the meal plan
5. System consolidates and organizes ingredients by category (produce, dairy, etc.)
6. System displays the shopping list to the user
7. User can modify quantities or remove items if needed
8. User can mark items they already have
9. User saves or prints the final shopping list

Use Case 5: Adjusting Language Preferences

Actor: Any User
Goal: To use the app in their preferred language
Steps:
1. User accesses the DaMP PWA
2. User navigates to settings or language selection option
3. System presents a list of available languages
4. User selects their preferred language
5. System updates the interface language in real-time
6. System saves the language preference for future sessions

Use Case 6: Offline Access to Meal Plan

Actor: Registered User
Goal: To view meal plan without internet connection
Steps:
1. User opens the DaMP PWA on their device
2. System detects no internet connection
3. System loads previously cached meal plan data
4. User can view their current meal plan and nutritional information
5. User can view previously generated shopping lists
6. System informs user that some features are limited in offline mode

Use Case 7: Updating Health Goals

Actor: Registered User
Goal: To modify health goals and see updated meal plans
Steps:
1. User logs into their account
2. User navigates to profile settings
3. User selects "Update Health Goals" option
4. System displays current goals and options for modification
5. User adjusts goals (e.g., changing from weight loss to muscle gain)
6. User saves new goals
7. System prompts user to generate a new meal plan based on updated goals
8. User confirms, and system generates a new optimized meal plan

Use Case 8: Offline Meal Plan Generation

Actor: Registered User
Goal: To generate a new meal plan without internet connection
Steps:
1. User opens the DaMP PWA on their device
2. System detects no internet connection
3. User navigates to "Generate Meal Plan" section
4. User selects plan duration and adjusts preferences
5. User initiates plan generation
6. System uses locally stored data and algorithms to create an optimized meal plan
7. System displays the generated meal plan to the user
8. User reviews and can make modifications
9. System saves the new meal plan locally
10. System flags the new plan for sync when internet connection is restored

Use Case 9: Offline Shopping List Creation

Actor: Registered User
Goal: To create a shopping list based on meal plan without internet connection
Steps:
1. User opens the DaMP PWA on their device
2. System detects no internet connection
3. User navigates to their current meal plan (either previously synced or generated offline)
4. User selects "Generate Shopping List" option
5. System compiles ingredients needed for the meal plan using locally stored data
6. System displays the shopping list to the user
7. User can modify quantities or remove items
8. User saves the final shopping list locally
9. System flags the new shopping list for sync when internet connection is restored

Use Case 10: Setting Up Local Profile

Actor: New User
Goal: To set up a profile locally without creating a cloud account
Steps:
1. User opens the DaMP PWA
2. User selects "Create Local Profile" option
3. User enters personal details and preferences
4. System stores encrypted profile data locally
5. System generates initial meal plan based on local profile

Use Case 11: Opting-in for Cloud Account

Actor: Existing Local User
Goal: To create a cloud account and sync local data
Steps:
1. User navigates to account settings in the PWA
2. User selects "Create Cloud Account" option
3. User provides email and password for cloud account
4. System creates cloud account and initiates first sync
5. System confirms successful sync and provides sync settings options

Use Case 12: Exporting User Data

Actor: Any User
Goal: To create a backup of all user data
Steps:
1. User navigates to data management section
2. User selects "Export Data" option
3. System generates a comprehensive data file
4. User chooses save location for the exported file
5. System confirms successful export

