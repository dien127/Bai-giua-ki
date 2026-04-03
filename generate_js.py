import json

with open('places_enriched.json', 'r', encoding='utf-8') as f:
    places = json.load(f)

output = "export const initialPlaces = [\n"

for i, place in enumerate(places):
    name = place['name'].replace('"', '\\"')
    desc = place['description'].replace('"', '\\"')
    feats = json.dumps(place['features'], ensure_ascii=False)
    is_open = str(place['isOpen']).lower()
    
    output += "  {\n"
    output += f"    id: {place['id']},\n"
    output += f'    name: "{name}",\n'
    output += f'    category: "{place["category"]}",\n'
    output += f"    rating: {place['rating']},\n"
    output += f"    reviews: {place['reviews']},\n"
    output += f'    priceRange: "{place["priceRange"]}",\n'
    output += f"    priceLevel: {place['priceLevel']},\n"
    output += f'    address: "{place["address"]}",\n'
    output += f'    description: "{desc}",\n'
    output += f'    imageUrl: "{place["imageUrl"]}",\n'
    output += f"    features: {feats},\n"
    output += f"    isOpen: {is_open}\n"
    output += "  }"
    if i < len(places) - 1:
        output += ","
    output += "\n"

output += "];\n"

with open('places_new.js', 'w', encoding='utf-8') as f:
    f.write(output)

print(f"Generated places_new.js with {len(places)} places")
