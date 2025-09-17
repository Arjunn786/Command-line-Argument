# Command-line Argument Project

This Node.js project demonstrates two main functionalities:

1. **NPM Module Exploration**: Using the `boxen` package to display messages in different box styles
2. **CRUD Operations**: File-based CRUD operations with user authentication via command-line arguments

## Setup Instructions

### 1. Initialize the Project
```bash
npm init -y
```

### 2. Install Dependencies
```bash
npm i boxen@5.1.2
```

### 3. Run the Project
```bash
node index.js
```

## Features

### Boxen Demonstration
Run the boxen demo to see different box styles:
```bash
node index.js demo
# or simply
node index.js
```

This will display the message "I am using my first external module!" with the title "Hurray!!!" in different box styles:
- Classic (default style)
- SingleDouble (mixed single and double borders)
- Round (rounded corners)
- Bonus: With background and border colors

### CRUD Operations

#### File Operations (data.txt)

**Read file contents:**
```bash
node index.js read data.txt
```

**List all records with line numbers:**
```bash
node index.js list data.txt
```

**Create a new record:**
```bash
node index.js create data.txt "Buy milk"
```

**Update an existing record:**
```bash
node index.js update data.txt 3 "New text for line 3"
```

**Delete a record:**
```bash
node index.js delete data.txt 2
```

#### User Authentication (users.txt)

**Register a new user:**
```bash
node index.js register alice@gmail.com alice123
```

**Login with credentials:**
```bash
node index.js login alice@gmail.com alice123
```

## File Structure

```
cli-crud-auth/
├─ index.js          # main entry point
├─ data.txt          # sample data records
├─ users.txt         # user credentials (JSON-lines format)
├─ package.json      # project configuration
└─ README.md         # this file
```

## Sample Files

### data.txt
```
Visit Mumbai
Book hotel
Take train
```

### users.txt
```
{"email":"alice@gmail.com","password":"alice123"}
{"email":"bob@gmail.com","password":"bobpwd"}
```

## Technical Details

- Uses only Node.js built-in modules (fs, path) for CRUD operations
- External dependency: `boxen@5.1.2` for box styling
- Plain text files for data storage
- JSON-lines format for user credentials
- Command-line argument parsing
- Error handling and validation
- Exit codes for authentication (0 for success, 1 for failure)

## Examples

### Boxen Output
```
┌─── Hurray!!! ────┐
│I am using my first external module!│
└──────────────────┘

╓──────────── Hurray!!! ─────────────╖
║I am using my first external module!║
╙────────────────────────────────────╜

╭──────────── Hurray!!! ─────────────╮
│I am using my first external module!│
╰────────────────────────────────────╯
```

### CRUD Examples
```bash
# Read existing data
$ node index.js read data.txt
1. Visit Mumbai
2. Book hotel
3. Take train

# Create new record
$ node index.js create data.txt "Buy groceries"
Created record #4

# Update existing record
$ node index.js update data.txt 2 "Book flight"
Updated record #2

# Delete record
$ node index.js delete data.txt 3
Deleted record #3

# Register new user
$ node index.js register john@email.com john123
Registered john@email.com

# Login
$ node index.js login alice@gmail.com alice123
Login successful
```

## Dependencies

- **boxen@5.1.2**: For creating styled terminal boxes
- **Node.js built-in modules**: fs, path for file operations

## Notes

- All data files are created in the project root directory
- User passwords are stored in plain text (for demo purposes only)
- Each line in data.txt represents one record
- users.txt uses JSON-lines format for structured data
- Error handling includes file existence checks and validation