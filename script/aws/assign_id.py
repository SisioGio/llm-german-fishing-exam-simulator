import json

with open("C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\src\\questions.json",'r',encoding='utf-8') as file:
    content = json.load(file)

unique_id = 1

for category,items in content.items():
    for item in items:
        item['ID'] = unique_id
        item['Failed'] = 0
        item['Correct'] = 0
        del item['Sortierung']
        unique_id+=1

# Save the updated JSON back to the file
with open("C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\aws\\questions.json", 'w', encoding='utf-8') as file:
    json.dump(content, file, ensure_ascii=False, indent=4)
print(content)