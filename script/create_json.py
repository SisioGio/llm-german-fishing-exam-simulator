import pandas as pd

# Path to your Excel file
excel_file = 'C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\keywords.xlsx'

# Read the Excel file
df = pd.read_excel(excel_file, engine='openpyxl')

# Convert DataFrame to JSON
json_data = df.to_json(orient='records')

# Save the JSON output to a file
output_file = 'C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\keywords.json'
with open(output_file, 'w') as f:
    f.write(json_data)

print(f"Excel file has been successfully converted to JSON and saved as {output_file}")
