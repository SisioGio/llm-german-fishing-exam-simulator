import json
import boto3

s3 = boto3.client('s3')
headers={
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
def lambda_handler(event, context):
    # Get the input JSON object
    if type(event['body']) == dict:
        body = event['body']
    else:
        body = json.loads(event['body'])
    
    # S3 bucket and file details
    bucket_name = 'fishing-exam-files'  # Replace with your bucket name
    file_key = 'questions2.json'  # Replace with your JSON file's key in the bucket
    
    # Retrieve the file from the S3 bucket
    try:
        response = s3.get_object(Bucket=bucket_name, Key=file_key)
        file_data = json.loads(response['Body'].read().decode('utf-8'))
    except Exception as e:
        print(f"Error retrieving file: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps('Error retrieving the JSON file.'),
            'headers':headers
        }
    for id,correct in body.items():
        for category,items in file_data.items():
            item_found = False
            for item in items:
                if item['ID'] == int(id):
                    if correct:
                        item['Correct'] =item['Correct']+ 1
                        item_found=True
                    else:
                        item['Failed'] =item['Failed']+1
                        item_found=True
                    break
            if item_found:
                break

   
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
            'body': json.dumps('File updated successfully.'),
            'headers':headers
        }
    except Exception as e:
        print(f"Error saving updated file: {str(e)}")
        return {
            'statusCode': 500,
            'body': json.dumps('Error saving the updated JSON file.'),
            'headers':headers
        }

# Run the test
if __name__ == "__main__":
    body = {
        'body':{
        274:False
        }
        
    }
    print(lambda_handler(body,{}))