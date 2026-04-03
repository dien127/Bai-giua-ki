import json
import random

# Sample descriptions for each category
descriptions = {
    "Ăn vặt": [
        "Quán ăn vặt nổi tiếng với các món thức ăn nhẹ nhàng, giòn rụm, thích hợp cho bữa xế chiều.",
        "Nơi tập trung các món ăn vặt truyền thống Biên Hòa, hương vị đậm đà, giá cả phải chăng.",
        "Quán ăn vặt phổ biến với đông khách, được yêu thích vì chất lượng và sự tươi ngon.",
        "Điểm đến lý tưởng để thử các món ăn vặt đặc trưng, không gian thoải mái.",
        "Quán ăn vặt uy tín lâu đời, phục vụ nhanh, hương vị chuẩn chỉnh."
    ],
    "Quán cơm": [
        "Quán cơm gia đình với các món canh, thịt, rau tươi mỗi ngày. Cơm nấu từ gạo chất lượng cao.",
        "Nơi cung cấp các bữa cơm niêu đặc sắc, thịt kho, canh chua ngon tuyệt vời.",
        "Quán cơm bình dân với menu đa dạng, phục vụ nhanh, giá ưu đãi.",
        "Cơm gia đình nguồn gốc địa phương, các món ăn kèm luôn tươi ngon và đủ dinh dưỡng.",
        "Quán cơm nổi tiếng với cơm niêu và các độc chiêu nấu từ bàn tay khéo léo của đầu bếp."
    ],
    "Lẩu": [
        "Lẩu nóng hổi với nước dùng đậm đà, tôm cua tươi sống, thích hợp ăn gia đình.",
        "Quán lẩu chuyên về nước lẩu đặc sắc, nguyên liệu tươi mới, phòng máy lạnh thoáng mát.",
        "Lẩu truyền thống Biên Hòa với hương vị lạ lẫn, thịt mỏng, rau tươi.",
        "Quán lẩu uy tín cung cấp lẩu chua cay chuẩn vị, đông khách mỗi dịp cuối tuần.",
        "Nơi thưởng thức lẩu ngon với nước dùng hầm lâu, độ ngọt vừa phải, không quá mặn."
    ],
    "Nướng / BBQ": [
        "Nướng than hoa nguyên con các loại thịt tươi, vị nước sốt đậm đà, không gian thoáng mát.",
        "Quán BBQ nổi tiếng với lò nướng không khói, thịt ngoài vàng trong mềm.",
        "Thịt nướng sa tế cay nóng, ăn kèm bánh mì nóng hổi, rau tươi ngon.",
        "Nướng kiểu Hàn Quốc chuẩn vị, thịt bò Mỹ chất lượng, sốt Galbi đậm đà.",
        "Quán nướng bình dân với các loại thịt tươi, nước sốt tự làm, phục vụ tận tình."
    ],
    "Hải sản": [
        "Hải sản tươi sống bắt hàng ngày, chế biến các cách nướng, xào, luộc ngon tuyệt.",
        "Quán hải sản cao cấp với tôm hùm, cua cà mau, các loại cá nhập khẩu.",
        "Hải sản giá rẻ chất lượng tốt, nước dùng ngon, không gian vỉa hè thoáng mát.",
        "Ốc tôm cua được nấu sớm, vị lạ lẫn, thích hợp dùng để gọi rượu.",
        "Quán hải sản chuyên về các món ốc hương, mực nướng, tôm rang muối."
    ],
    "Cafe / Trà sữa": [
        "Cà phê phin truyền thống với sữa đặc béo, trang trí xinh xắn, wifi mạnh.",
        "Trà sữa nóng lạnh đều tốt, trân châu dẻo ngọt, không quá ngọt dễ chán.",
        "Quán cà phê yên tĩnh, thích hợp làm việc, uống buổi sáng hay chiều tối.",
        "Trà sữa Thái cổ điển với sữa đặc béo, trà đen nguyên chất, quả cân đầy",
        "Café lâu đời với cà phê lắc nhanh, sữa đặc béo, vị đậm miền Nam."
    ],
    "Ăn sáng": [
        "Quán ăn sáng sớm nức tiếng với bánh mì, bánh canh, phở, bún riêu chuẩn vị.",
        "Nơi cung cấp bữa sáng đủ dinh dưỡng, rau sạch, sốt nước chuẩn chỉnh.",
        "Phở, bún, bánh canh nấu từ đêm hôm trước, nước dùng vàng ươm ngọt thanh.",
        "Ăn sáng bình dân với các món cơm tấm, bánh tráng, bánh hoai ngon lạ.",
        "Quán ăn sáng lâu đời được bao thế hệ học sinh, phục vụ mặt ngoài vỉa đường."
    ],
    "Đặc sản Biên Hòa": [
        "Đặc sản địa phương Biên Hòa nổi tiếng, hương vị chuẩn chỉnh, được yêu thích lâu đời.",
        "Quán cơm chuyên đặc sản Biên Hòa với gỏi bưởi, ba ba nước, giò heo.",
        "Nơi thưởng thức các món ăn tỉnh nhân, chế biến theo công thức truyền thống.",
        "Đặc sản Biên Hòa ngon lạ lẫn, vị chua cay chuẩn, thịt tươi sạch.",
        "Quán cơm ghi danh các món đặc sản Đồng Nai, hương vị đơm hoa kết trái."
    ]
}

# Read data from places_data.json
with open('places_data.json', 'r', encoding='utf-8') as f:
    places = json.load(f)

# Enrich data with better descriptions and ratings
for place in places:
    cat = place['category']
    
    # Add description
    if cat in descriptions:
        place['description'] = random.choice(descriptions[cat]) + f" {place['name']} là địa điểm được nhiều thực khách tin tưởng."
    else:
        place['description'] = f"Quán ăn {cat.lower()} nổi tiếng tại Biên Hòa. {place['name']} mang đến hương vị độc đáo và chất lượng tốt."
    
    # Add rating (4.2 to 4.9)
    place['rating'] = round(random.uniform(4.2, 4.9), 1)
    
    # Add reviews (300 to 2000)
    place['reviews'] = random.randint(300, 2000)
    
    # Improve price level logic
    price = place['priceRange'].lower()
    if any(x in price for x in ['40', '30', '25', '20']):
        place['priceLevel'] = 1
    elif any(x in price for x in ['100', '120', '150', '80', '70', '60']):
        place['priceLevel'] = 2
    else:
        place['priceLevel'] = 3
    
    # Add better features
    features_by_category = {
        "Ăn vặt": ["Ăn vặt", "Giá rẻ", "Mang về", "Đủ loại"],
        "Quán cơm": ["Cơm nóng", "Các món kèm", "Giao hàng", "Giá phải chăng"],
        "Lẩu": ["Nước lẩu ngon", "Tôm cua tươi", "Rau tươi", "Phòng máy lạnh"],
        "Nướng / BBQ": ["Nướng than hoa", "Thịt tươi", "Sốt đặc biệt", "Không khói"],
        "Hải sản": ["Tươi sống", "Chế biến tốt", "Nhiều loại", "Nước dùng ngon"],
        "Cafe / Trà sữa": ["Wifi free", "Trang trí đẹp", "Trà sữa ngon", "Không gian yên"],
        "Ăn sáng": ["Phục vụ sớm", "Nước dùng ngon", "Rau sạch", "Giá bình dân"],
        "Đặc sản Biên Hòa": ["Đặc sản địa phương", "Vị chuẩn chỉnh", "Lâu đời", "Đơm hoa kết trái"]
    }
    
    place['features'] = features_by_category.get(cat, ["Ăn ngon", "Giá hợp lý"])

# Write enriched data to file
with open('places_enriched.json', 'w', encoding='utf-8') as f:
    json.dump(places, f, ensure_ascii=False, indent=2)

print(f'Enriched {len(places)} places with ratings, descriptions, and features!')
