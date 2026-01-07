# Database Setup

1. Make sure you have MySQL or MariaDB installed and running.
2. Create the database and tables by importing the `schema.sql` file.

## Using Command Line
```bash
mysql -u root -p < database/schema.sql
```

## Using GUI (phpMyAdmin, DBeaver, etc.)
1. Open your SQL client.
2. Connect to your database server.
3. Open `database/schema.sql`.
4. Run the script.

## Tables
- `users`: Stores user credentials.
- `vehicles`: Stores user's vehicles (One-to-Many with users).
- `maintenances`: Stores maintenance logs (One-to-Many with vehicles).
