import json
from googleapiclient.discovery import build
from google.oauth2 import service_account
import os

# Configuration
JSON_FILE_PATH = 'AllRestaurants.json'
UPDATED_JSON_PATH = 'restaurants_updated.json'
GOOGLE_DRIVE_FOLDER_ID = '1CrxkLuYf7VXdRcgPfFlOnQDa37XGaOpk?usp=sharing'  # The ID of your 'Dishes' folder
SERVICE_ACCOUNT_FILE = './service-account.json'  # Google Cloud service account credentials

# Authenticate with Google Drive
credentials = service_account.Credentials.from_service_account_file(
    SERVICE_ACCOUNT_FILE,
    scopes=['https://www.googleapis.com/auth/drive']
)
service = build('drive', 'v3', credentials=credentials)

def find_image_link(restaurant_name, dish_name):
    """Search for an image in the restaurant's folder that matches the dish name"""
    # First, find the restaurant folder
    query = f"'{GOOGLE_DRIVE_FOLDER_ID}' in parents and name = '{restaurant_name}' and mimeType = 'application/vnd.google-apps.folder'"
    restaurant_folders = service.files().list(q=query, fields='files(id)').execute().get('files', [])
    
    if not restaurant_folders:
        return None
    
    restaurant_folder_id = restaurant_folders[0]['id']
    
    # Now search for the dish image in this folder
    # Remove file extension from dish name for matching
    base_dish_name = os.path.splitext(dish_name)[0]
    
    # Search for files that contain the dish name (case insensitive)
    query = f"'{restaurant_folder_id}' in parents and (name contains '{base_dish_name}' or name contains '{base_dish_name.lower()}' or name contains '{base_dish_name.upper()}')"
    images = service.files().list(q=query, fields='files(webViewLink)').execute().get('files', [])
    
    if images:
        return images[0]['webViewLink']
    return None

def update_dish_images(restaurants):
    """Update dish images in the restaurants data"""
    for restaurant in restaurants:
        print(f"Processing restaurant: {restaurant['name']}")
        print(f"  Number of dishes: {len(restaurant.get('dishes', []))}")
        for dish in restaurant.get('dishes', []):
            print(f"  Processing dish: {dish['name']}")
            if not dish.get('image'):
                image_link = find_image_link(restaurant['name'], dish['name'])
                if image_link:
                    dish['image'] = image_link
                    print(f"  Updated image for dish: {dish['name']}")
                else:
                    print(f"  No image found for dish: {dish['name']}")
    return restaurants

def main():
    # Load the original JSON
    with open(JSON_FILE_PATH, 'r', encoding='utf-8') as f:
        restaurants = json.load(f)
    
    # Update dish images
    updated_restaurants = update_dish_images(restaurants)
    
    # Save the updated JSON
    with open(UPDATED_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(updated_restaurants, f, ensure_ascii=False, indent=2)
    
    print(f"Processing complete. Updated JSON saved to {UPDATED_JSON_PATH}")

if __name__ == '__main__':
    main()