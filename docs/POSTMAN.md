# Postman Collection for Restaurant Finder API

```json
{
  "info": {
    "name": "Restaurant Finder API",
    "description": "Complete API collection for testing",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "http://localhost:4000/auth/register",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["auth", "register"]
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "http://localhost:4000/auth/login",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["auth", "login"]
            }
          }
        },
        {
          "name": "Forgot Password",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\"\n}"
            },
            "url": {
              "raw": "http://localhost:4000/auth/forgot-password",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["auth", "forgot-password"]
            }
          }
        },
        {
          "name": "Reset Password",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"token\": \"reset_token_here\",\n  \"email\": \"user@example.com\",\n  \"newPassword\": \"newpassword123\"\n}"
            },
            "url": {
              "raw": "http://localhost:4000/auth/reset-password",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["auth", "reset-password"]
            }
          }
        }
      ]
    },
    {
      "name": "Search",
      "item": [
        {
          "name": "Get Suggestions",
          "request": {
            "method": "GET",
            "url": {
              "raw": "http://localhost:4000/search/suggest?q=pizza",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["search", "suggest"],
              "query": [
                {
                  "key": "q",
                  "value": "pizza"
                }
              ]
            }
          }
        },
        {
          "name": "Search Restaurants",
          "request": {
            "method": "GET",
            "url": {
              "raw": "http://localhost:4000/search/list?q=pizza",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["search", "list"],
              "query": [
                {
                  "key": "q",
                  "value": "pizza"
                }
              ]
            }
          }
        },
        {
          "name": "Search by City",
          "request": {
            "method": "GET",
            "url": {
              "raw": "http://localhost:4000/search/list?q=Delhi",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["search", "list"],
              "query": [
                {
                  "key": "q",
                  "value": "Delhi"
                }
              ]
            }
          }
        },
        {
          "name": "Search by Cuisine",
          "request": {
            "method": "GET",
            "url": {
              "raw": "http://localhost:4000/search/list?q=North%20Indian",
              "protocol": "http",
              "host": ["localhost"],
              "port": "4000",
              "path": ["search", "list"],
              "query": [
                {
                  "key": "q",
                  "value": "North Indian"
                }
              ]
            }
          }
        }
      ]
    }
  ]
}
```

## How to Use

1. **Import into Postman:**
   - Open Postman
   - Click "Import" button
   - Paste the JSON above
   - Click "Import"

2. **Set Variables (Optional):**
   - Go to "Variables" tab
   - Add `base_url = http://localhost:4000`
   - Add `token = ` (set after login)

3. **Run Requests:**
   - Register first
   - Login to get token
   - Use token for authenticated requests
   - Test search endpoints

## Test Sequence

1. **Register**: Create new user
2. **Login**: Get JWT token
3. **Search**: Try search/suggest and search/list
4. **Forgot Password**: Test email reset (if SMTP configured)
