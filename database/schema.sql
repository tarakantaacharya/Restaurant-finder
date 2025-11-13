CREATE DATABASE restaurantdb;
USE restaurantdb;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  reset_token VARCHAR(255),
  reset_expires DATETIME
);

CREATE TABLE restaurants (
  Restaurant_ID BIGINT PRIMARY KEY,
  Restaurant_Name VARCHAR(255) NOT NULL,
  Country_Code INT,
  City VARCHAR(255),
  Address VARCHAR(500),
  Locality VARCHAR(255),
  Longitude DOUBLE,
  Latitude DOUBLE,
  Cuisine VARCHAR(500),
  Avg_Cost_for_Two INT,
  Currency VARCHAR(100),
  Has_Table_booking VARCHAR(10),
  Has_Online_delivery VARCHAR(10),
  Is_delivering_now VARCHAR(10),
  Switch_to_order_menu VARCHAR(10),
  Price_Range INT,
  Rating DECIMAL(3,1),
  Rating_Color VARCHAR(50),
  Rating_Text VARCHAR(100),
  Total_Votes INT,
  City_ID INT,
  featured_image TEXT,
  photos_url TEXT,
  menu_url TEXT,
  events_url TEXT,
  Restaurant_URL TEXT,
  Location_Zipcode VARCHAR(20),
  Country VARCHAR(100)
);

-- Sample data
INSERT INTO restaurants VALUES (
53,'Amber',1,'New Delhi','N-19, Connaught Place','Connaught Place',
77.2208907,28.6301966,'North Indian, Chinese, Mughlai',1800,
'Indian Rupees(Rs.)','Yes','Yes','No','No',3,2.6,'Orange',
'Average',152,1,
'https://b.zmtcdn.com/data/pictures/3/53/7eead1a3140e771957784fc9af0c26db_featured_v2.jpg',
'https://www.zomato.com/ncr/amber-...',
'https://www.zomato.com/ncr/amber-...',
'https://www.zomato.com/ncr/amber-...',
'https://www.zomato.com/ncr/amber-...',
'0','India'
);
