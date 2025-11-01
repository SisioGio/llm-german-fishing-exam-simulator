import json
import boto3
from botocore.exceptions import ClientError
client = boto3.client('bedrock-runtime', region_name='eu-central-1')


# Function to read JSON content from a file
def read_json_file(file_path):
    try:
        with open(file_path, 'r',encoding='utf-8') as file:
            data = json.load(file)
        return data
    except FileNotFoundError:
        print(f"Error: The file {file_path} was not found.")
    except json.JSONDecodeError:
        print(f"Error: The file {file_path} is not a valid JSON file.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
INPUT_TOKENS = 0
OUTPUT_TOKENS = 0


def send_request(question,answer):
    # model_id = "anthropic.claude-3-5-sonnet-20240620-v1:0"
    model_id = 'anthropic.claude-3-haiku-20240307-v1:0'

    prompt = f'Provide a brief explanation of why the answer {answer} is correct for the question {question}.The explanation must be in italian.'
    native_request = {
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": 2000,
        "temperature": 0.5,
        "system":"You are an expert in fishing and need to explain the answer.",
        "messages": [
            {
                "role": "user",
                "content": prompt
            },
             {
                "role": "assistant",
                "content": "La risposta e' correct per la seguente ragione:"
            }
        ]
    }
    request = json.dumps(native_request)
    try:
        response = client.invoke_model(modelId=model_id, body=request)
    except (ClientError, Exception) as e:
        print(f"ERROR: Can't invoke '{model_id}'. Reason: {e}")
        exit(1)
    model_response = json.loads(response["body"].read())
    response_text = model_response["content"][0]["text"]

    in_tokens= model_response['usage']['input_tokens']
    out_tokens = model_response['usage']['output_tokens']
    
    return response_text,in_tokens,out_tokens



file_path = '.\\fishing-quiz\\script\\questions.json'

questions = read_json_file(file_path)

if questions:
    for question in questions:
        anser_key = 'Antwort '+question['Richtige Antwort']
        correct_answer = question[anser_key]
        additional_info,in_tokens,out_tokens = send_request(question['Frage'],correct_answer)
        INPUT_TOKENS=INPUT_TOKENS+in_tokens
        OUTPUT_TOKENS= OUTPUT_TOKENS+out_tokens
        print("Input tokens:" +str(INPUT_TOKENS))
        print("Output tokens:" +str(OUTPUT_TOKENS))
        question['Info'] =additional_info
    # Save the modified content back to the file
    with open('.\\fishing-quiz\\script\\questions_modified.json', 'w', encoding='utf-8') as file:
        json.dump(questions, file, ensure_ascii=False, indent=4)  # Pretty print with indentation

    print(f"File has been updated successfully.")


print("Total input tokens "+str(INPUT_TOKENS))
print("Total output tokens "+str(OUTPUT_TOKENS))