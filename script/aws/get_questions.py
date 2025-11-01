import json
import boto3
import os

# Initialize S3 client
s3_client = boto3.client('s3')

def lambda_handler(event, context):
    # Define bucket name and file key
    bucket_name = os.environ.get('BUCKET_NAME', 'fishing-exam-files')
    file_key = os.environ.get('FILE_KEY', 'questions.json')

    try:
        # Retrieve the file from S3
        response = s3_client.get_object(Bucket=bucket_name, Key=file_key)
        
        # Read the file content and decode
        file_content = response['Body'].read().decode('utf-8')
        json_data = json.loads(file_content)

        # Return JSON content
        return {
            'statusCode': 200,
            'body': json.dumps({
                'message': 'File successfully retrieved',
                'data': json_data
            }),
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        }

    except Exception as e:
        # Handle errors
        return {
            'statusCode': 500,
            'body': json.dumps({
                'message': 'Error retrieving file',
                'error': str(e)
            }),
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        }
    

# Run the test
if __name__ == "__main__":
    print(lambda_handler({},{}))