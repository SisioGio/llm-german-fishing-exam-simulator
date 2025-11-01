import pandas as pd
import json

# Define the input and output file names
excel_file = '/home/ubuntu/Playground/quiz-app/script/Fishing Exam.xlsx'  # Input Excel file name
json_file = '/home/ubuntu/Playground/quiz-app/script/questions.json'   # Output JSON file name

def read_excel_and_create_json(excel_file, json_file):
    # Load the Excel file
    df = pd.read_excel(excel_file, sheet_name='Text Questions')

    # Extract relevant columns from the DataFrame
    questions = []

    for index, row in df.iterrows():
        question = {
            "Sortierung": row["Sortierung"],  # Assuming the 'Sortierung' column is numeric
            "Richtige Antwort": row["Richtige Antwort"],
            "Frage": row["Frage"],
            "Questions": row["Questions"],
            "Antwort A": row["Antwort A"],
            "Risposta A": row["Risposta A"],
            "Antwort B": row["Antwort B"],
            "Risposta B": row["Risposta B"],
            "Antwort C": row["Antwort C"],
            "Riposta C": row["Riposta C"]
        }
        questions.append(question)
    
    # Write the questions to a JSON file
    with open(json_file, mode='w', encoding='utf-8') as json_outfile:
        json.dump(questions, json_outfile, ensure_ascii=False, indent=4)
    
    print(f"JSON file '{json_file}' created successfully!")

# Call the function to create the JSON
read_excel_and_create_json(excel_file, json_file)
