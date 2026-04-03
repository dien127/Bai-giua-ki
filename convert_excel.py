import openpyxl
import json

wb = openpyxl.load_workbook('Danh_sach_quan_an_mo_rong_theo_danh_muc_Bien_Hoa.xlsx', data_only=True)
ws = wb.active

places_list = []
row_num = 0

for row in ws.iter_rows(min_row=2, values_only=True):
    row_num += 1
    if not row[0]:
        continue
    
    name_val = row[1] if row[1] else ""
    cat_val = row[2] if row[2] else "An vat"
    price_val = row[3] if row[3] else "100k - 200k"
    
    place = {
        'id': 75 + row_num,
        'name': str(name_val),
        'category': str(cat_val),
        'rating': 4.5,
        'reviews': 500,
        'priceRange': str(price_val),
        'priceLevel': 2,
        'address': 'Bien Hoa, Dong Nai',
        'description': str(name_val),
        'imageUrl': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'features': ['An ngon', 'Gia hop ly'],
        'isOpen': True
    }
    
    places_list.append(place)

with open('places_data.json', 'w', encoding='utf-8') as f:
    json.dump(places_list, f, ensure_ascii=False, indent=2)

print(str(len(places_list)))
