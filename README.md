# Trainwise - AI Fitness Coach

> Your personal AI-powered fitness trainer that creates customized workout and diet plans in seconds.

## 🎯 What is Trainwise?

Trainwise is an intelligent fitness application that uses artificial intelligence to generate personalized workout routines and nutrition plans tailored specifically to your body type, fitness goals, and lifestyle. No more generic workout plans - get a program designed just for you!

## ✨ What Can You Do With Trainwise?

### 1. **Get Personalized Fitness Plans**
Simply enter your details (age, weight, height, fitness goals) and receive a complete 7-day workout and diet plan customized for you.

### 2. **Listen to Your Plans**
Don't want to read? Click the "Listen" button and have your workout or diet plan read aloud to you while you exercise or cook.

### 3. **Visualize Exercises & Meals**
Not sure what an exercise looks like? Click on any exercise name to generate an AI-powered image showing you how to perform it. Same for meals!

### 4. **Download Your Plan**
Export your complete fitness plan as a professional PDF document that you can print or save on your phone.

### 5. **Access Anytime**
Your plan is automatically saved. Close the browser, come back tomorrow - your plan will still be there waiting for you.

### 6. **Dark Mode Support**
Prefer reading in dark mode? Toggle between light and dark themes with one click.

## 🚀 Getting Started

### Step 1: Install Requirements

Before you can run Trainwise, you need:

1. **Node.js** (version 18 or newer)
   - Download from: https://nodejs.org/
   - Install it on your computer
   - Verify installation: Open terminal and type `node --version`

2. **A Google AI API Key**
   - Go to: https://aistudio.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key (you'll need this later)

### Step 2: Download the Project

**Option A: Download ZIP**
1. Go to the GitHub repository
2. Click the green "Code" button
3. Click "Download ZIP"
4. Extract the ZIP file to a folder on your computer

**Option B: Using Git**
```
Open terminal/command prompt and run:
git clone https://github.com/Pratham1008/ai-fitness-app.git
```

### Step 3: Install Project Dependencies

1. Open terminal/command prompt
2. Navigate to the project folder:
   ```
   cd trainwise-fitness
   ```
3. Install dependencies:
   ```
   npm install
   ```
   *(This will take 2-3 minutes)*

### Step 4: Add Your API Key

1. In the project folder, find the file `.env.example`
2. Create a copy and rename it to `.env.local`
3. Open `.env.local` in any text editor
4. Replace `your_api_key_here` with the API key you got from Google
5. Save the file

### Step 5: Start the Application

In terminal/command prompt, run:
```
npm run dev
```

Wait a few seconds, then you'll see:
```
✓ Ready in 2.5s
○ Local: http://localhost:3000
```

### Step 6: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

**Congratulations! 🎉 Trainwise is now running!**

## 📖 How to Use Trainwise

### Creating Your First Fitness Plan

#### Step 1: Fill Personal Information
- **Name:** Enter your full name
- **Age:** Your age in years
- **Gender:** Male, Female, or Other
- **Height:** Your height in centimeters
- **Weight:** Your current weight in kilograms

#### Step 2: Set Your Fitness Goals
- **Primary Goal:** Choose what you want to achieve
  - Weight Loss - Burn fat and lose weight
  - Muscle Gain - Build muscle mass
  - Body Recomposition - Lose fat and gain muscle
  - Endurance - Improve stamina and cardiovascular health

- **Experience Level:** How experienced are you?
  - Beginner - Just starting out
  - Intermediate - Been working out for a few months
  - Advanced - Experienced with training

#### Step 3: Choose Your Preferences
- **Workout Location:** Where will you exercise?
  - Home - Using minimal equipment
  - Gym - Full gym access
  - Outdoor - Parks, running tracks

- **Diet Preference:** What do you eat?
  - Vegetarian - No meat or fish
  - Non-Vegetarian - Includes meat and fish
  - Vegan - No animal products
  - Keto - Low-carb, high-fat diet

#### Step 4: Generate Your Plan
Click the **"Generate My Fitness Plan"** button and wait 10-20 seconds while AI creates your personalized plan.

### Understanding Your Plan

Your plan has three main sections:

#### 🏋️ Workout Tab
- **7-Day Program:** Detailed exercises for each day
- **Exercise Details:** Sets, reps, rest periods
- **Progressive Overload:** Gradually increasing difficulty
- **Rest Days:** Scheduled recovery time

**Features:**
- Click **"Listen"** to hear your workout plan
- Click exercise names to see demonstration images
- Each day is clearly separated in its own card

#### 🥗 Diet Tab
- **Daily Meal Plans:** Breakfast, lunch, dinner, snacks
- **Calorie Information:** Estimated calories per meal
- **Macro Breakdown:** Protein, carbs, fats
- **Easy Recipes:** Simple meal preparation

**Features:**
- Click **"Listen"** to hear your diet plan
- Click meal names to see food images
- Portion sizes and timing included

#### 💡 Tips Tab
- **Professional Advice:** Expert fitness tips
- **Dos and Don'ts:** Important guidelines
- **Safety Tips:** Injury prevention
- **Motivation:** Daily inspiration quote

### Using Key Features

#### 🎧 Audio Playback
1. Go to Workout or Diet tab
2. Click the **"Listen"** button at the top
3. Your plan will be read aloud
4. Click **"Stop"** to pause

*Perfect for: Listening while working out or cooking*

#### 🖼️ Image Generation
1. Scroll to bottom of Workout or Diet tab
2. See buttons with exercise/meal names
3. Click any button (e.g., "Push-ups" or "Grilled Chicken")
4. Wait 10-15 seconds
5. AI-generated image appears below
6. Click zoom icon to view fullscreen
7. Click X to close

*Perfect for: Visual learners who need demonstrations*

#### 📄 PDF Export
1. Click **"Export"** button at the top
2. PDF file downloads automatically
3. Open to see professionally formatted plan
4. Includes cover page with your details
5. All sections organized and styled

*Perfect for: Printing or saving on your phone*

#### 🔄 Create New Plan
1. Click **"New Plan"** button
2. Confirmation dialog appears
3. Click **"Yes, Create New Plan"**
4. Your old plan is deleted
5. Form appears to create new plan

*Warning: This deletes your current plan!*

## 💾 Plan Storage

**Your plan is automatically saved!**

- Close the browser → Plan stays saved
- Refresh the page → Plan reappears
- Restart your computer → Plan still there
- Only deleted when you click "New Plan"

The plan is stored in your browser's local storage, not on any server.

## 🌓 Dark Mode

**Switch between light and dark themes:**

1. Look for the moon/sun icon in bottom-right corner
2. Click it to toggle
3. Preference is saved automatically

## 🔍 Troubleshooting

### Problem: "Generation Failed" Error

**Possible Causes:**
- Invalid or expired API key
- No internet connection
- API rate limit exceeded

**Solutions:**
1. Check your `.env.local` file has correct API key
2. Verify internet connection
3. Wait a few minutes if rate limited
4. Restart the development server

### Problem: Page Won't Load

**Solutions:**
1. Make sure development server is running
2. Check terminal for error messages
3. Try `npm install` again
4. Restart: Stop server (Ctrl+C), then `npm run dev`

### Problem: Images Won't Generate

**Solutions:**
1. Wait 15-20 seconds (image generation is slow)
2. Check internet connection
3. Try a different image
4. Check API key is valid

### Problem: Audio Won't Play

**Solutions:**
1. Click anywhere on page first (browser security)
2. Check device volume
3. Try different browser
4. Check browser audio permissions

### Problem: PDF Won't Download

**Solutions:**
1. Check browser download settings
2. Allow downloads from localhost
3. Try different browser
4. Check disk space

## 📱 Browser Compatibility

**Recommended Browsers:**
- ✅ Google Chrome (latest)
- ✅ Microsoft Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

**Mobile Browsers:**
- ✅ Chrome Mobile
- ✅ Safari iOS
- ⚠️ Some features may be limited on mobile

## 🔒 Privacy & Data

**Your data is safe:**
- All data stays on your computer
- No data sent to external servers (except to Google AI for plan generation)
- Your fitness plan is stored locally in browser
- No account registration required
- No personal data collection
