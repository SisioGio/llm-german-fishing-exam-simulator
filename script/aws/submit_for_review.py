import json
import boto3
import os

# Initialize S3 client
s3_client = boto3.client('s3')

def lambda_handler(event, context):
    # Environment variables for S3 bucket and file key
    bucket_name = os.environ.get('BUCKET_NAME', 'fishing-exam-files')
    file_key = os.environ.get('FILE_KEY', 'review.json')

    try:
        # Retrieve the current JSON file from S3
        response = s3_client.get_object(Bucket=bucket_name, Key=file_key)
        file_content = response['Body'].read().decode('utf-8')
        existing_data = json.loads(file_content)

        # Ensure the file contains a JSON array
        if not isinstance(existing_data, list):
            return {
                'statusCode': 400,
                'body': json.dumps({'message': 'Existing file does not contain a JSON array.'}),
                'headers': {'Content-Type': 'application/json'}
            }

        # Parse the new data from the event body
        if 'body' not in event:
            return {
                'statusCode': 400,
                'body': json.dumps({'message': 'No body provided in the request.'}),
                'headers': {'Content-Type': 'application/json'}
            }
        
        new_data = json.loads(event['body'])

        # Append the new data to the existing data
        existing_data.append(new_data)

        # Write the updated data back to the file in S3
        updated_file_content = json.dumps(existing_data, indent=4)
        s3_client.put_object(Bucket=bucket_name, Key=file_key, Body=updated_file_content)

        return {
            'statusCode': 200,
            'body': json.dumps({'message': 'Data successfully added to the file.'}),
            'headers': {'Content-Type': 'application/json'}
        }

    except Exception as e:
        # Handle errors
        return {
            'statusCode': 500,
            'body': json.dumps({'message': 'Error processing request', 'error': str(e)}),
            'headers': {'Content-Type': 'application/json'}
        }
# Run the test
if __name__ == "__main__":

    print(lambda_handler({
  "body": "{\"id\": 1, \"german\": \"Haus\", \"italian\": \"Casa\"}"
},{}))