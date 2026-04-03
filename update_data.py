import re

# Read the old data.js
with open('src/data.js', 'r', encoding='utf-8') as f:
    old_content = f.read()

# Read the new places
with open('places_new.js', 'r', encoding='utf-8') as f:
    new_places_content = f.read()

# Extract initialCategories part
categories_match = re.search(r'(export const initialCategories = \[.*?\];)', old_content, re.DOTALL)
categories_part = categories_match.group(1) if categories_match else ""

# Extract initialReviews part
reviews_match = re.search(r'(export const initialReviews = \[.*?\];)', old_content, re.DOTALL)
reviews_part = reviews_match.group(1) if reviews_match else ""

# Build new data.js
new_content = categories_part + '\n\n' + new_places_content + '\n\n' + reviews_part

# Write back to src/data.js
with open('src/data.js', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated src/data.js with enriched place data!")
