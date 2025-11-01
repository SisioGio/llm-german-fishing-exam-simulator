import json
import boto3

s3 = boto3.client('s3')

def lambda_handler(event, context):
    # Get the input JSON object
    frage_input = event.get('Frage')
    
    # S3 bucket and file details
    bucket_name = 'fishing-exam-files'  # Replace with your bucket name
    file_key = 'questions.json'  # Replace with your JSON file's key in the bucket
    
    # Retrieve the file from the S3 bucket
    try:
        response = s3.get_object(Bucket=bucket_name, Key=file_key)
        file_data = json.loads(response['Body'].read().decode('utf-8'))
    except Exception as e:
        print(f"Error retrieving file: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps('Error retrieving the JSON file.')
        }
    
    # Find the item with matching 'Frage' and update it
    updated = False
    for item in file_data:
        if item.get('Frage') == frage_input:
            # Update the item as needed (add or modify key-value pairs)
            item['Updated'] = True  # Example update: you can modify this line
            updated = True
            break
    
    if not updated:
        return {
            'statusCode': 404,
            'body': json.dumps(f"No item found with Frage: {frage_input}")
        }
    
    # Save the updated JSON back to S3
    try:
        s3.put_object(
            Bucket=bucket_name,
            Key=file_key,
            Body=json.dumps(file_data),
            ContentType='application/json'
        )
        return {
            'statusCode': 200,
            'body': json.dumps('File updated successfully.')
        }
    except Exception as e:
        print(f"Error saving updated file: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps('Error saving the updated JSON file.')
        }
