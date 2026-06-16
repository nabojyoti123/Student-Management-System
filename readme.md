# Student Management System

A basic frontend mini-project built to practice and demonstrate foundational core concepts in web development. This project focuses on linking a simple user interface with practical mathematical and conditional JavaScript logic.

---

## 🎯 Purpose & Core Concepts Practiced

This repository serves as a practical milestone to showcase fundamental logic-building, code structure, and data evaluation basics.

### 1. JavaScript Logic & Problem Solving

- **Variables & Arithmetic Operations:** Declaring datasets and implementing formulas to calculate scores and cumulative averages.
- **Functional Programming:** Writing separate, modular, reusable functions (`calculateAverage`, `assignGrade`, `checkResult`) to keep logic clean and maintainable[cite: 2].
- **Conditional Structures:** Utilizing standard control flow (`if / else if / else`) to compute distinct academic grades dynamically[cite: 2].
- **Logical Operators:** Writing strict validation rules using logical OR (`||`) operators to handle specific edge-case scenarios (e.g., triggering an automatic failure if any single subject drops below a critical threshold)[cite: 2].

### 2. HTML5 UI Layout

- Structuring intuitive semantic interfaces using explicit `label`, `input`, and `button` mappings[cite: 1].
- Wiring internal document nodes to link dedicated external CSS and JavaScript files[cite: 1].

### 3. CSS Box Modeling

- Utilizing fundamental layout rules including dimensions, containment borders, padding adjustments, and manual block alignment (`margin: 20px auto`) to cleanly center application spaces[cite: 3].

---

## ⚙️ Features

- **Marks Input:** Numeric inputs designed for user entry across three core subjects (Math, Science, and English)[cite: 1].
- **Grade Evaluator:** Evaluates scores against standard thresholds to output performance tags from `A+` down to `Fail`[cite: 2].
- **Fail-Safe Conditional Check:** Implements an edge-case rule that checks individual scores, marking a student as "Fail" if any subject score drops below 50, even if their overall average calculation remains high[cite: 2].

---

## 📂 Project Directory Structure

```text
├── index.html   # Defines the layout framework and user interfaces
├── style.css    # Manages container styling, fields, and text layout
└── script.js    # Processes mathematical algorithms and validation logic
```
