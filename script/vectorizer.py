import json
import nltk
from sklearn.feature_extraction.text import TfidfVectorizer
from nltk.corpus import stopwords
from googletrans import Translator
import pandas as pd

# Ensure NLTK stopwords are downloaded
nltk.download('stopwords')

# Load the stopwords for German
german_stopwords = list(stopwords.words('german'))

# Function to load JSON file
def load_json(filename):
    with open(filename, 'r', encoding='utf-8') as file:
        data = json.load(file)
    return data

# Function to preprocess the text
def preprocess_text(text):
    # Convert text to lowercase and remove non-alphabetic characters
    
    text = str(text).lower()
    text = ''.join([char if char.isalnum() or char.isspace() else ' ' for char in text])
    return text

# Function to extract important words using TF-IDF
def extract_important_words(data):
    # Extract text fields from the data
    text_data = []
    for item in data:
        frage = item.get("Frage", "")
        antwort_a = item.get("Antwort A", "")
        antwort_b = item.get("Antwort B", "")
        antwort_c = item.get("Antwort C", "")
        # Combine the text fields into a single document for each object
        full_text = f"{frage} {antwort_a} {antwort_b} {antwort_c}"
        
        # Preprocess the combined text and add to the list
        text_data.append(preprocess_text(full_text))
        
       

    # Initialize the TF-IDF vectorizer with German stopwords
    vectorizer = TfidfVectorizer(stop_words=german_stopwords)

    # Fit the model on the entire dataset (all documents combined)
    tfidf_matrix = vectorizer.fit_transform(text_data)

    # Get the feature names (words)
    feature_names = vectorizer.get_feature_names_out()

    # Sum the TF-IDF scores across all documents to get the overall importance of each word
    summed_scores = tfidf_matrix.sum(axis=0).A1  # Sum the TF-IDF scores across all documents (rows)
    
    # Create a list of words with their corresponding summed TF-IDF scores
    words_with_scores = list(zip(feature_names, summed_scores))

    # Sort the words based on their importance (TF-IDF score)
    sorted_words = sorted(words_with_scores, key=lambda x: x[1], reverse=True)

    # Collect the top 10 important words (you can change this number)
    top_words = [word for word, score in sorted_words[:500]]
    
    return sorted_words

# Example usage
filename = 'C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\questions.json' 
data = load_json(filename)

# Extract the most important words
important_words = extract_important_words(data)

# Print the results
translator = Translator()
keywords = []
for idx, words in enumerate(important_words):
    position = idx
    word = words[0]
    score = round(words[1]*100,2)
    # italian_word = translator.translate(text=word,src='de',dest='it').text
    keywords.append({'german':word,'italian':'','score':score})
    print(f"Item {idx + 1}: {word} - {score} %")
df = pd.DataFrame(keywords)
df.to_excel('C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\keywords.xlsx',index=False,engine='openpyxl')
# Write the translated words to a JSON file
# with open('C:\\Users\\Alessio\\Documents\\Projects\\fishing-quiz\\script\\keywords.xlsx' , 'w', encoding='utf-8') as file:
#     json.dump(keywords, file, ensure_ascii=False, indent=4)
