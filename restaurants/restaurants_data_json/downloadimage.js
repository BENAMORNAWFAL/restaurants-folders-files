const fs = require('fs');
const axios = require('axios');
const path = require('path');
const https = require('https');

const agent = new https.Agent({ rejectUnauthorized: false });

const GOOGLE_API_KEY = 'AIzaSyC_xpF48l13bWtRcmcoQnCNSS9L8R9wKSA';
const CX = 'f15a73e595c59464d';

// Helper function to sanitize dish name
function sanitizeDishName(dishName) {
  return dishName.replace(/[\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim();
}

async function downloadImage(url, filepath) {
  const response = await axios({
    url,
    method: 'GET',
    responseType: 'stream',
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    httpsAgent: agent,
  });

  return new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(filepath);
    response.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

function isValidImageLink(link) {
    return /\.(jpg|jpeg|png|gif|webp|svg|bmp)(\?.*)?$/i.test(link);
}

async function searchFallbackImage(dishName) {
  try {
    const searchUrl = `https://www.googleapis.com/customsearch/v1`;
    const response = await axios.get(searchUrl, {
      params: {
        key: GOOGLE_API_KEY,
        cx: CX,
        q: `${dishName} Tunisian cuisine`,
        searchType: 'image',
        num: 10, // Check up to 10 images
      },
    });

    if (response.data.items && response.data.items.length > 0) {

        const firstValidLink = response.data.items.find(item => 
            isValidImageLink(item.link)
        )?.link; 

        if (firstValidLink) {
            return firstValidLink;
        }
    }
    return null;
  } catch (error) {
    if (error.response?.status === 403) {
        console.error(`API quota exceeded for ${dishName}.`);
    } else {
        console.error('Google Search API failed:', error.message);
    }
    return null;
  }
}

async function saveDishImages(restaurant) {
  const folderName = sanitizeDishName(restaurant.name);
  const folderPath = path.join(__dirname, folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }

  for (const dish of restaurant.dishes) {
    const dishName = sanitizeDishName(dish.name);
    let imageUrl = dish.image;
    const filePath = path.join(folderPath, `${dishName}.jpg`);

    try {
      console.log(`Downloading ${dish.name}...`);
      await downloadImage(imageUrl, filePath);
      console.log(`Saved to ${filePath}`);
    } catch (err) {
      console.warn(`Failed: ${err.message}. Trying fallback for ${dish.name}...`);
      const fallbackUrl = await searchFallbackImage(dish.name);
      if (fallbackUrl) {
        try {
          await downloadImage(fallbackUrl, filePath);
          console.log(`Fallback image saved for ${dish.name}`);
        } catch (fallbackErr) {
          console.error(`Failed to download fallback image: ${fallbackErr.message}`);
        }
      } else {
        console.error(`No fallback image found for ${dish.name}`);
      }
    }
  }
}


const restaurant = 


{
    "id": "R0006",
    "description": "Un restaurant de fast food à Douz City",
    "categoryId": "01",
    "image": "https://scontent.ftun10-1.fna.fbcdn.net/v/t1.6435-9/107710875_104219984702621_2293778645724603627_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=Wtx6F7U5rYYQ7kNvgFfCZen&_nc_oc=AdiADEQdP2ohWQ_K64AB7pYAS2EIhVfzW1MojqYBo_sWS5XR8uEtM5pFhiRl4LZDTiE&_nc_zt=23&_nc_ht=scontent.ftun10-1.fna&_nc_gid=AkVFl-p2OOz0hv4q_eShdlw&oh=00_AYB5b-YH3MnL-EXqXgNLzsSwAzrujvh9vE7iE7rH6GhbcQ&oe=67D31C67",
    "location": "Douz, Kebili Governorate, Tunisia",
    "workHours": {
        "timeClose": "00 PM",
        "dayStart": "Tuesday",
        "timeOpen": "10 AM",
        "dayEnd": "Saturday "
    },
    "dishes": [
        {
            "id": 0,
            "name": "Mlawi Omlette + Frite",
            "price": 2.5,
            "description": "Mlawi Omlette + Frite",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 1,
            "name": "Mlawi Omlette + Frite + Salami",
            "price": 3,
            "description": "Mlawi Omlette + Frite + Salami",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 2,
            "name": " Mlawi Omlette + Frite + Salami + Fromage",
            "price": 3.5,
            "description": "Mlawi Omlette + Frite + Salami + Fromage",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 3,
            "name": "Mlawi Omlette + Frite + Salami + Fromage + Kwika",
            "price": 4.3,
            "description": "Mlawi Omlette + Frite + Salami + Fromage + Kwika",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 4,
            "name": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon",
            "price": 5,
            "description": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 5,
            "name": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon + Oeuf",
            "price": 5.5,
            "description": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon + Oeuf",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 6,
            "name": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon + Oeuf +Jombon",
            "price": 6,
            "description": "Mlawi Omlette + Frite + Salami + Fromage + Kwika + Thon + Oeuf +Jombon",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 7,
            "name": "Mlawi Escalope + Omlette + Frite + Mozzarella + Fromage",
            "price": 6,
            "description": "Mlawi Escalope + Omlette + Frite + Mozzarella + Fromage",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 8,
            "name": "Mlawi Chawerma + Omlette + Frite + Mozzarella + Fromage",
            "price": 6,
            "description": "Mlawi Chawerma + Omlette + Frite + Mozzarella + Fromage",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 9,
            "name": "Mlawi Kebda + Omlette + Frite + Mozzarella + Fromage",
            "price": 6,
            "description": "Mlawi Kebda + Omlette + Frite + Mozzarella + Fromage",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 10,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami",
            "price": 3,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 11,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage",
            "price": 3.5,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 12,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika",
            "price": 4.3,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 13,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon",
            "price": 5,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 14,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon + Omlette",
            "price": 5.5,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon + Omlette",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 15,
            "name": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon + Omlette + Jombon",
            "price": 6,
            "description": "Chappati Mahdia Mozzarella + Oeuf + Salami + Fromage + Kwika + Thon + Omlette + Jombon",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 16,
            "name": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Escalope",
            "price": 6,
            "description": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Escalope",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 17,
            "name": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Chawerma",
            "price": 6,
            "description": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Chawerma",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 18,
            "name": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Kebda",
            "price": 6,
            "description": "Chappati Mahdia Mozzarella + Fromage + Omlette + Frite + Kebda",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Mayonnaise",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "oignon",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Oeuf",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Kwika",
                    "additionalPrice": 0.7,
                    "status": false
                },
                {
                    "name": "Fromage",
                    "additionalPrice": 0.5,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 19,
            "name": "Fricassée",
            "price": 1,
            "description": "Fricassée",
            "options": [
                {
                    "name": "- 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "+ 7ar",
                    "additionalPrice": 0,
                    "status": false
                },
                {
                    "name": "Sans 7ar",
                    "additionalPrice": 0,
                    "status": false
                }
            ],
            "image": ""
        },
        {
            "id": 20,
            "name": "Brik Normale",
            "price": 1.5,
            "description": "Brik Normale",
            "options": [],
            "image": ""
        },
        {
            "id": 21,
            "name": "Brik Thon",
            "price": 2,
            "description": "Brik Thon",
            "options": [],
            "image": ""
        },
        {
            "id": 22,
            "name": "Gazouze",
            "price": 2,
            "description": "Boite Gazeuse",
            "options": [],
            "image": ""
        },
        {
            "id": 23,
            "name": "Eau minérale 1.5L",
            "price": 1.5,
            "description": "Eau minérale 1.5 Litre",
            "options": [],
            "image": ""
        },
        {
            "id": 24,
            "name": "Eau minérale 0.5L",
            "price": 1,
            "description": "Eau minérale 0.5 Litre",
            "options": [],
            "image": ""
        }
    ],
    "averageRating": 0,
    "name": "Chappati V8",
    "latitude": 33.454814,
    "longitude": 9.022907,
    "totalReviews": 0,
    "reviews": [],
    "totalRatings": 0,
    "rating": 0
}




  

// Call the function
saveDishImages(restaurant);