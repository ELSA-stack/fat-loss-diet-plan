document.addEventListener('DOMContentLoaded', () => {
    // Inject a quick animation style for meal cards
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUpMeal {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    const form = document.getElementById('diet-form');
    const inputSection = document.getElementById('input-section');
    const loader = document.getElementById('loader');
    const resultSection = document.getElementById('result-section');
    const recalculateBtn = document.getElementById('recalculate-btn');
    
    // Exercise Elements
    const exerciseForm = document.getElementById('exercise-form');
    const exResult = document.getElementById('ex-result');
    const exResultText = document.getElementById('ex-result-text');
    const exDailyText = document.getElementById('ex-daily-text');
    
    // Result Elements
    const calorieResult = document.getElementById('calorie-result');
    const waterResult = document.getElementById('water-result');
    const bmiResult = document.getElementById('bmi-result');
    const bmiCategory = document.getElementById('bmi-category');
    const planTypeBadge = document.getElementById('plan-type-badge');
    
    const daysTabs = document.getElementById('days-tabs');
    const mealsContainer = document.getElementById('meals-container');

    const groceryBtn = document.getElementById('grocery-btn');
    const grocerySection = document.getElementById('grocery-section');
    const closeGroceryBtn = document.getElementById('close-grocery-btn');
    const groceryListItems = document.getElementById('grocery-list-items');

    // Kerala Meal Plans Data Structure
    const mealPlans = {
        'veg': [
            { day: 1, meals: [ { name: "Breakfast", item: "Puttu (200), Kadala Curry (220), Black Tea (30)", calories: 450 }, { name: "Lunch", item: "Matta Rice (250), Sambar (150), Cabbage Thoran (100), Cucumber Salad (50)", calories: 550 }, { name: "Snack", item: "Green Gram Sundal (150)", calories: 150 }, { name: "Dinner", item: "2 Wheat Dosa (250), Tomato Chutney (100)", calories: 350 } ] },
            { day: 2, meals: [ { name: "Breakfast", item: "Idiyappam (250), Veg Stew (150)", calories: 400 }, { name: "Lunch", item: "Matta Rice (200), Moru Curry (150), Beans Mezhukkupuratti (150)", calories: 500 }, { name: "Snack", item: "Roasted Peanuts (180), Green Tea (20)", calories: 200 }, { name: "Dinner", item: "Veg Upma (280), Carrots & Beans (70)", calories: 350 } ] },
            { day: 3, meals: [ { name: "Breakfast", item: "Appam (180), Coconut Milk/Kurma (270)", calories: 450 }, { name: "Lunch", item: "Matta Rice (250), Parippu Dal (200), Beetroot Pachadi (100)", calories: 550 }, { name: "Snack", item: "Cut Papaya & Apple (120)", calories: 120 }, { name: "Dinner", item: "Oats Kanji (200), Sautéed Veggies (100)", calories: 300 } ] },
            { day: 4, meals: [ { name: "Breakfast", item: "3 Idlis (200), Sambar (100), Coconut Chutney (80)", calories: 380 }, { name: "Lunch", item: "Matta Rice (250), Aviyal (180), Rasam (70)", calories: 500 }, { name: "Snack", item: "Sprouted Moong Salad (150)", calories: 150 }, { name: "Dinner", item: "2 Chapathis (220), Mixed Veg Curry (160)", calories: 380 } ] },
            { day: 5, meals: [ { name: "Breakfast", item: "Oats Puttu (250), Banana (120), Black Tea (50)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Pulissery (150), Kovakka Fry (130)", calories: 480 }, { name: "Snack", item: "Boiled Sweet Potato (160)", calories: 160 }, { name: "Dinner", item: "Broken Wheat Upma (340)", calories: 340 } ] },
            { day: 6, meals: [ { name: "Breakfast", item: "Ragi Dosa (250), Onion Chutney (100)", calories: 350 }, { name: "Lunch", item: "Matta Rice (250), Kalan (150), Vendakka Mezhukkupuratti (120)", calories: 520 }, { name: "Snack", item: "Roasted Makhana (140)", calories: 140 }, { name: "Dinner", item: "Veg Soup (100), 1 Moong Dal Chilla (200)", calories: 300 } ] },
            { day: 7, meals: [ { name: "Breakfast", item: "Rice Pathiri (250), Veg Stew (150)", calories: 400 }, { name: "Lunch", item: "Matta Rice (250), Sambar (140), Spinach Thoran (100), Roasted Pappadam (60)", calories: 550 }, { name: "Snack", item: "Apple (90), 5 Almonds (60)", calories: 150 }, { name: "Dinner", item: "2 Phulkas (160), Dal Tadka (200)", calories: 360 } ] }
        ],
        'non-veg': [
            { day: 1, meals: [ { name: "Breakfast", item: "Puttu (200), Mutta Roast (250), Black Tea (30)", calories: 480 }, { name: "Lunch", item: "Matta Rice (200), Fish Curry (200), Cabbage Thoran (120)", calories: 520 }, { name: "Snack", item: "Green Gram Sundal (150)", calories: 150 }, { name: "Dinner", item: "2 Wheat Dosa (200), Chicken Stew (200)", calories: 400 } ] },
            { day: 2, meals: [ { name: "Breakfast", item: "Appam (180), Chicken Curry (270)", calories: 450 }, { name: "Lunch", item: "Matta Rice (250), Moru Curry (100), Beef Ularthiyathu (230)", calories: 580 }, { name: "Snack", item: "Roasted Peanuts (180), Green Tea (20)", calories: 200 }, { name: "Dinner", item: "2 Chapathis (200), Veg Salad (40), Grilled Chicken (180)", calories: 420 } ] },
            { day: 3, meals: [ { name: "Breakfast", item: "Idiyappam (200), Egg Curry (220)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Parippu (150), Kerala Chicken Roast (200)", calories: 550 }, { name: "Snack", item: "Cut Papaya & Apple (120)", calories: 120 }, { name: "Dinner", item: "Oats Porridge (180), 2 Boiled Eggs (140)", calories: 320 } ] },
            { day: 4, meals: [ { name: "Breakfast", item: "3 Idlis (220), Sambar (130)", calories: 350 }, { name: "Lunch", item: "Matta Rice (200), Fish Fry (200), Sambar (100), Cucumber Salad (50)", calories: 550 }, { name: "Snack", item: "Sprouted Moong Salad (150)", calories: 150 }, { name: "Dinner", item: "2 Chapathis (200), Chicken Kurma (200)", calories: 400 } ] },
            { day: 5, meals: [ { name: "Breakfast", item: "Oats Puttu (280), Banana (120)", calories: 400 }, { name: "Lunch", item: "Matta Rice (200), Pulissery (120), Prawns Roast (180)", calories: 500 }, { name: "Snack", item: "Boiled Sweet Potato (160)", calories: 160 }, { name: "Dinner", item: "Grilled Fish (220), Steamed Veggies (130)", calories: 350 } ] },
            { day: 6, meals: [ { name: "Breakfast", item: "2 Dosa (250), Egg Omelette (170)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Kalan (120), Kozhi Thoran (180)", calories: 500 }, { name: "Snack", item: "Roasted Makhana (140)", calories: 140 }, { name: "Dinner", item: "Clear Chicken Soup (120), 2 Pathiri (240)", calories: 360 } ] },
            { day: 7, meals: [ { name: "Breakfast", item: "Rice Pathiri (250), Chicken Stew (200)", calories: 450 }, { name: "Lunch", item: "Chicken Biryani (450), Raita & Salad (150)", calories: 600 }, { name: "Snack", item: "Apple (80), Green Tea (20)", calories: 100 }, { name: "Dinner", item: "2 Phulkas (180), Chicken Tikka (200)", calories: 380 } ] }
        ],
        'eggetarian': [
            { day: 1, meals: [ { name: "Breakfast", item: "Puttu (200), Mutta Roast (250), Black Tea (30)", calories: 480 }, { name: "Lunch", item: "Matta Rice (250), Sambar (150), Cabbage Thoran (100), Cucumber Salad (50)", calories: 550 }, { name: "Snack", item: "1 Boiled Egg (70)", calories: 70 }, { name: "Dinner", item: "2 Wheat Dosa (250), Tomato Chutney (100)", calories: 350 } ] },
            { day: 2, meals: [ { name: "Breakfast", item: "Idiyappam (200), Egg Curry (220)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Moru Curry (150), Beans Mezhukkupuratti (150)", calories: 500 }, { name: "Snack", item: "Roasted Peanuts (180), Green Tea (20)", calories: 200 }, { name: "Dinner", item: "Veg Upma (350)", calories: 350 } ] },
            { day: 3, meals: [ { name: "Breakfast", item: "Appam (180), Egg Stew (270)", calories: 450 }, { name: "Lunch", item: "Matta Rice (200), Parippu (200), Beetroot Pachadi (100)", calories: 500 }, { name: "Snack", item: "Cut Fruits (120)", calories: 120 }, { name: "Dinner", item: "2 Scrambled Eggs (160), 2 Whole Wheat Bread (160)", calories: 320 } ] },
            { day: 4, meals: [ { name: "Breakfast", item: "3 Idlis (230), Sambar (150)", calories: 380 }, { name: "Lunch", item: "Matta Rice (200), Aviyal (150), Rasam (70), 1 Boiled Egg (150)", calories: 570 }, { name: "Snack", item: "Sprouted Moong Salad (150)", calories: 150 }, { name: "Dinner", item: "2 Chapathis (220), Mixed Veg Curry (160)", calories: 380 } ] },
            { day: 5, meals: [ { name: "Breakfast", item: "Oats Puttu (250), Banana (120), Black Tea (50)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Pulissery (150), Omelette (200)", calories: 550 }, { name: "Snack", item: "Boiled Sweet Potato (160)", calories: 160 }, { name: "Dinner", item: "Broken Wheat Upma (340)", calories: 340 } ] },
            { day: 6, meals: [ { name: "Breakfast", item: "2 Dosa (250), Mutta Chutney (150)", calories: 400 }, { name: "Lunch", item: "Matta Rice (250), Kalan (150), Vendakka Mezhukkupuratti (120)", calories: 520 }, { name: "Snack", item: "Roasted Makhana (140)", calories: 140 }, { name: "Dinner", item: "Egg Drop Soup (150), 1 Moong Dal Chilla (200)", calories: 350 } ] },
            { day: 7, meals: [ { name: "Breakfast", item: "Rice Pathiri (250), Veg Stew (150)", calories: 400 }, { name: "Lunch", item: "Matta Rice (200), Sambar (140), Egg Roast (200), Roasted Pappadam (60)", calories: 600 }, { name: "Snack", item: "Apple (90), 5 Almonds (60)", calories: 150 }, { name: "Dinner", item: "2 Phulkas (160), Dal Tadka (200)", calories: 360 } ] }
        ],
        'pescatarian': [
            { day: 1, meals: [ { name: "Breakfast", item: "Puttu (200), Kadala Curry (220), Black Tea (30)", calories: 450 }, { name: "Lunch", item: "Matta Rice (200), Kerala Fish Curry (200), Cabbage Thoran (100)", calories: 500 }, { name: "Snack", item: "Green Gram Sundal (150)", calories: 150 }, { name: "Dinner", item: "2 Wheat Dosa (250), Tomato Chutney (100)", calories: 350 } ] },
            { day: 2, meals: [ { name: "Breakfast", item: "Idiyappam (250), Veg Stew (150)", calories: 400 }, { name: "Lunch", item: "Matta Rice (200), Moru Curry (150), Fish Fry (200)", calories: 550 }, { name: "Snack", item: "Roasted Peanuts (200)", calories: 200 }, { name: "Dinner", item: "Veg Upma (350)", calories: 350 } ] },
            { day: 3, meals: [ { name: "Breakfast", item: "Appam (180), Fish Moly (300)", calories: 480 }, { name: "Lunch", item: "Matta Rice (200), Parippu (200), Beetroot Pachadi (100)", calories: 500 }, { name: "Snack", item: "Cut Fruits (120)", calories: 120 }, { name: "Dinner", item: "Oats Kanji (200), Salad (100)", calories: 300 } ] },
            { day: 4, meals: [ { name: "Breakfast", item: "3 Idlis (200), Sambar (100), Coconut Chutney (80)", calories: 380 }, { name: "Lunch", item: "Matta Rice (200), Aviyal (150), Prawns Roast (200)", calories: 550 }, { name: "Snack", item: "Sprouted Moong Salad (150)", calories: 150 }, { name: "Dinner", item: "2 Chapathis (200), Fish Curry (220)", calories: 420 } ] },
            { day: 5, meals: [ { name: "Breakfast", item: "Oats Puttu (250), Banana (170)", calories: 420 }, { name: "Lunch", item: "Matta Rice (200), Pulissery (150), Meen Peera (150)", calories: 500 }, { name: "Snack", item: "Boiled Sweet Potato (160)", calories: 160 }, { name: "Dinner", item: "Broken Wheat Upma (340)", calories: 340 } ] },
            { day: 6, meals: [ { name: "Breakfast", item: "Ragi Dosa (250), Onion Chutney (100)", calories: 350 }, { name: "Lunch", item: "Matta Rice (200), Kalan (120), Ayala Curry (200)", calories: 520 }, { name: "Snack", item: "Roasted Makhana (140)", calories: 140 }, { name: "Dinner", item: "Grilled Fish (220), Steamed Veggies (130)", calories: 350 } ] },
            { day: 7, meals: [ { name: "Breakfast", item: "Rice Pathiri (250), Veg Stew (150)", calories: 400 }, { name: "Lunch", item: "Fish Biryani (450), Raita & Salad (150)", calories: 600 }, { name: "Snack", item: "Apple (90), 5 Almonds (60)", calories: 150 }, { name: "Dinner", item: "2 Phulkas (160), Dal Tadka (200)", calories: 360 } ] }
        ]
    };

    // Grocery Lists
    const groceryLists = {
        'veg': [
            "Matta Rice (1.5 kg)", "Rolled Oats (500g)", "Puttu Podi (500g)", "Wheat/Atta (1 kg)",
            "Moong Dal / Green Gram (500g)", "Toor Dal (500g)", "Black Chickpeas / Kadala (250g)",
            "Coconut (3-4 whole)", "Tomatoes (1 kg)", "Onions (1.5 kg)", "Green Chillies (100g)",
            "Carrots (500g)", "Beans (250g)", "Cabbage (1 small)", "Beetroot (250g)", "Cucumber (500g)",
            "Vendakka/Okra (250g)", "Kovakka/Ivy Gourd (250g)", 
            "Apples (4-5)", "Bananas (6-8)", "Papaya (1 medium)",
            "Curd/Yogurt (500g)", "Makhana & Peanuts (200g each)"
        ],
        'non-veg': [
            "Matta Rice (1.5 kg)", "Rolled Oats (500g)", "Puttu Podi / Pathiri Podi (500g)", "Wheat/Atta (1 kg)",
            "Chicken (1.5 kg - Skinless/Lean)", "Fish (Sardines, Mackerel - 1 kg)", "Beef (Lean - 250g)",
            "Prawns (250g)", "Eggs (1 Dozen)",
            "Coconut (3-4 whole)", "Tomatoes (1.5 kg)", "Onions (2 kg)", "Ginger & Garlic (150g each)",
            "Carrots (500g)", "Cabbage (1 small)", "Cucumber (500g)", "Spinach/Cheera (1 bunch)",
            "Apples (4-5)", "Bananas (4-5)", "Papaya (1 medium)",
            "Curd/Yogurt (500g)", "Makhana & Peanuts (200g each)"
        ],
        'eggetarian': [
            "Matta Rice (1.5 kg)", "Rolled Oats (500g)", "Wheat/Atta (1 kg)", "Puttu Podi (500g)",
            "Eggs (1.5 Dozen)", "Toor Dal (500g)", "Green Gram (250g)",
            "Coconut (3-4 whole)", "Tomatoes (1.5 kg)", "Onions (1.5 kg)",
            "Carrots (500g)", "Beans (250g)", "Cabbage (1 small)", "Beetroot (250g)", "Cucumber (500g)",
            "Vendakka/Okra (250g)", 
            "Apples (4-5)", "Bananas (6-8)", "Papaya (1 medium)",
            "Curd/Yogurt (500g)", "Makhana & Peanuts (200g each)"
        ],
        'pescatarian': [
            "Matta Rice (1.5 kg)", "Rolled Oats (500g)", "Wheat/Atta (1 kg)", "Puttu Podi (500g)",
            "Fish (Sardines, Mackerel, Kingfish - 1.5 kg)", "Prawns (250g)",
            "Toor Dal (500g)", "Green Gram & Black Chickpeas (250g each)",
            "Coconut (3-4 whole)", "Tomatoes (1.5 kg)", "Onions (1.5 kg)", "Ginger & Garlic (100g each)",
            "Carrots (500g)", "Cabbage (1 small)", "Beetroot (250g)", "Cucumber (500g)",
            "Apples (4-5)", "Bananas (6-8)", "Papaya (1 medium)",
            "Curd/Yogurt (500g)", "Makhana & Peanuts (200g each)"
        ]
    };

    let currentSelectedDay = 1;
    let computedPlan = [];

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get Form Values
            const age = parseInt(document.getElementById('age').value);
            const gender = document.getElementById('gender').value;
            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value);
            const activity = document.getElementById('activity').value;
            const preference = document.getElementById('preference').value;
            const goalSpeed = document.getElementById('goal-speed').value;

            // Transitions
            inputSection.classList.add('hidden');
            loader.classList.remove('hidden');

            // Simulate API/calculation delay
            setTimeout(() => {
                calculateDiet(age, gender, weight, height, activity, preference, goalSpeed);
                loader.classList.add('hidden');
                resultSection.classList.remove('hidden');
                resultSection.scrollIntoView({ behavior: 'smooth' });
            }, 1200);
        });
    }

    if(recalculateBtn) {
        recalculateBtn.addEventListener('click', () => {
            resultSection.classList.add('hidden');
            if (grocerySection) grocerySection.classList.add('hidden');
            inputSection.classList.remove('hidden');
            inputSection.classList.add('fade-in');
            form.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if(groceryBtn) {
        groceryBtn.addEventListener('click', () => {
            if (grocerySection.classList.contains('hidden')) {
                grocerySection.classList.remove('hidden');
                grocerySection.scrollIntoView({ behavior: 'smooth' });
            } else {
                grocerySection.classList.add('hidden');
            }
        });
    }

    if(closeGroceryBtn) {
        closeGroceryBtn.addEventListener('click', () => {
            grocerySection.classList.add('hidden');
        });
    }

    if(exerciseForm) {
        exerciseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentWeight = parseFloat(document.getElementById('ex-weight').value);
            const targetLoss = parseFloat(document.getElementById('ex-loss').value);
            const exerciseType = document.getElementById('ex-type').value;

            // Math: approx 7700 kcal per kg of fat
            const totalCaloriesToBurn = targetLoss * 7700;
            
            const metValues = {
                'walking': 4.0,
                'running': 8.5,
                'cycling': 8.0,
                'swimming': 7.0
            };
            const met = metValues[exerciseType];
            const caloriesPerHour = currentWeight * met;
            const totalHours = totalCaloriesToBurn / caloriesPerHour;

            exResult.classList.remove('hidden');
            exResultText.innerHTML = `You need a total of <span style="color:var(--accent-color); font-size:1.8rem;">${Math.round(totalHours)} hours</span> of ${exerciseType}.`;
            exDailyText.innerHTML = `That's about ${(totalHours / 30).toFixed(1)} hours every day for a whole month!`;
        });
    }

    function calculateDiet(age, gender, weight, height, activity, preference, goalSpeed) {
        // 1. BMI Calculation
        const heightMeters = height / 100;
        const bmi = weight / (heightMeters * heightMeters);
        
        let category = "";
        if (bmi < 18.5) category = "Underweight";
        else if (bmi < 24.9) category = "Normal";
        else if (bmi < 29.9) category = "Overweight";
        else category = "Obese";

        bmiResult.textContent = bmi.toFixed(1);
        bmiCategory.textContent = category;

        // 2. TDEE Calculation (Mifflin-St Jeor)
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        bmr = gender === 'male' ? bmr + 5 : bmr - 161;

        const activityMultipliers = {
            'sedentary': 1.2,
            'light': 1.375,
            'moderate': 1.55,
            'active': 1.725
        };

        const tdee = bmr * activityMultipliers[activity];

        // 3. Goal Deficit
        const deficits = {
            'slow': 250,
            'moderate': 500,
            'fast': 750
        };

        let targetCalories = tdee - deficits[goalSpeed];

        // Limits to prevent dangerously low calorie goals
        const minCalories = gender === 'male' ? 1500 : 1200;
        if (targetCalories < minCalories) {
            targetCalories = minCalories;
        }

        calorieResult.textContent = `${Math.round(targetCalories)} kcal`;

        // 4. Water Intake
        const waterLimit = (weight * 0.035).toFixed(1);
        waterResult.textContent = `${waterLimit} Liters`;

        // 5. Update Badge
        const badges = {
            'veg': 'Vegetarian Plan',
            'non-veg': 'Non-Veg Plan',
            'eggetarian': 'Eggetarian Plan',
            'pescatarian': 'Pescatarian Plan'
        };
        planTypeBadge.textContent = badges[preference];

        // 6. Setup Plan
        computedPlan = mealPlans[preference];
        currentSelectedDay = 1;
        renderTabs();
        renderMealsForDay(currentSelectedDay);
        renderGroceryList(preference);
    }

    function renderGroceryList(preference) {
        if(!groceryListItems) return;
        groceryListItems.innerHTML = '';
        const items = groceryLists[preference] || [];
        items.forEach((item, idx) => {
            const li = document.createElement('li');
            li.className = 'grocery-item';
            
            const label = document.createElement('label');
            label.style.display = 'flex';
            label.style.alignItems = 'center';
            label.style.gap = '0.8rem';
            label.style.cursor = 'pointer';
            label.style.width = '100%';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = `g-item-${idx}`;
            
            const span = document.createElement('span');
            span.textContent = item;
            
            label.appendChild(checkbox);
            label.appendChild(span);
            li.appendChild(label);
            
            groceryListItems.appendChild(li);
        });
    }

    function renderTabs() {
        daysTabs.innerHTML = '';
        computedPlan.forEach((dayPlan) => {
            const btn = document.createElement('button');
            btn.className = `tab-btn ${dayPlan.day === currentSelectedDay ? 'active' : ''}`;
            btn.textContent = `Day ${dayPlan.day}`;
            btn.onclick = () => {
                currentSelectedDay = dayPlan.day;
                updateActiveTab();
                renderMealsForDay(dayPlan.day);
            };
            daysTabs.appendChild(btn);
        });
    }

    function updateActiveTab() {
        const tabs = daysTabs.querySelectorAll('.tab-btn');
        tabs.forEach((tab, index) => {
            if (index + 1 === currentSelectedDay) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    function renderMealsForDay(dayNumber) {
        mealsContainer.innerHTML = '';
        const dayPlan = computedPlan.find(d => d.day === dayNumber);
        
        if (!dayPlan) return;

        const iconMap = {
            'Breakfast': 'fa-mug-saucer',
            'Lunch': 'fa-bowl-rice',
            'Snack': 'fa-apple-whole',
            'Dinner': 'fa-plate-wheat'
        };

        dayPlan.meals.forEach((meal, index) => {
            const delay = index * 80;
            
            const mealCard = document.createElement('div');
            mealCard.className = 'meal-card';
            mealCard.style.animation = `fadeInUpMeal 0.4s ease forwards ${delay}ms`;
            mealCard.style.opacity = '0';

            mealCard.innerHTML = `
                <div class="meal-icon"><i class="fa-solid ${iconMap[meal.name] || 'fa-utensils'}"></i></div>
                <div class="meal-details">
                    <h4>${meal.name}</h4>
                    <p>${meal.item}</p>
                    <div class="meal-calories">
                        <i class="fa-solid fa-fire"></i> ${meal.calories} kcal
                    </div>
                </div>
            `;
            mealsContainer.appendChild(mealCard);
        });
    }
});
