const fs = require('fs');
const path = require('path');

// Check if we should run the boxen demo
if (process.argv.length === 2 || process.argv[2] === 'demo') {
    runBoxenDemo();
} else {
    runCRUDApp();
}

function runBoxenDemo() {
    try {
        const boxen = require('boxen');
        
        const message = "I am using my first external module!";
        const title = "Hurray!!!";
        
        // Classic (default style)
        console.log(boxen(message, { title: title }));
        console.log();
        
        // SingleDouble style
        console.log(boxen(message, { 
            title: title,
            borderStyle: 'singleDouble'
        }));
        console.log();
        
        // Round style
        console.log(boxen(message, { 
            title: title,
            borderStyle: 'round'
        }));
        console.log();
        
        // Bonus: With background color
        console.log(boxen(message, { 
            title: title,
            borderStyle: 'double',
            backgroundColor: 'blue',
            borderColor: 'yellow'
        }));
        
    } catch (error) {
        console.log('Boxen module not found. Please install it using: npm i boxen@5.1.2');
        console.log('Error:', error.message);
    }
}

function runCRUDApp() {
    const [,, command, ...args] = process.argv;
    
    switch (command) {
        case 'read':
            readFile(args[0]);
            break;
        case 'list':
            listFile(args[0]);
            break;
        case 'create':
            createRecord(args[0], args[1]);
            break;
        case 'update':
            updateRecord(args[0], parseInt(args[1]), args[2]);
            break;
        case 'delete':
            deleteRecord(args[0], parseInt(args[1]));
            break;
        case 'register':
            registerUser(args[0], args[1]);
            break;
        case 'login':
            loginUser(args[0], args[1]);
            break;
        default:
            console.log('Available commands:');
            console.log('  demo                                    - Run boxen demonstration');
            console.log('  read <file>                            - Read and print file contents');
            console.log('  list <file>                            - List all records with line numbers');
            console.log('  create <file> "<text>"                 - Create a new record');
            console.log('  update <file> <line> "<text>"          - Update a specific line');
            console.log('  delete <file> <line>                   - Delete a specific line');
            console.log('  register <email> <password>            - Register a new user');
            console.log('  login <email> <password>               - Login with credentials');
    }
}

function readFile(filename) {
    if (!filename) {
        console.log('Please provide a filename');
        return;
    }
    
    try {
        if (!fs.existsSync(filename)) {
            console.log(`No file found: ${filename}`);
            return;
        }
        
        const content = fs.readFileSync(filename, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length === 0) {
            console.log('File is empty');
            return;
        }
        
        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
    } catch (error) {
        console.log(`Error reading file: ${error.message}`);
    }
}

function listFile(filename) {
    if (!filename) {
        console.log('Please provide a filename');
        return;
    }
    
    try {
        if (!fs.existsSync(filename)) {
            console.log(`No file found: ${filename}`);
            return;
        }
        
        const content = fs.readFileSync(filename, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length === 0) {
            console.log('File is empty');
            return;
        }
        
        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
        
        console.log(`\nTotal records: ${lines.length}`);
    } catch (error) {
        console.log(`Error reading file: ${error.message}`);
    }
}

function createRecord(filename, text) {
    if (!filename || !text) {
        console.log('Please provide filename and text');
        return;
    }
    
    try {
        let lineNumber = 1;
        
        if (fs.existsSync(filename)) {
            const content = fs.readFileSync(filename, 'utf8');
            const lines = content.split('\n').filter(line => line.trim() !== '');
            lineNumber = lines.length + 1;
            fs.appendFileSync(filename, `\n${text}`);
        } else {
            fs.writeFileSync(filename, text);
        }
        
        console.log(`Created record #${lineNumber}`);
    } catch (error) {
        console.log(`Error creating record: ${error.message}`);
    }
}

function updateRecord(filename, lineNumber, newText) {
    if (!filename || !lineNumber || !newText) {
        console.log('Please provide filename, line number, and new text');
        return;
    }
    
    try {
        if (!fs.existsSync(filename)) {
            console.log(`No file found: ${filename}`);
            return;
        }
        
        const content = fs.readFileSync(filename, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        if (lineNumber < 1 || lineNumber > lines.length) {
            console.log(`Line ${lineNumber} does not exist`);
            return;
        }
        
        lines[lineNumber - 1] = newText;
        fs.writeFileSync(filename, lines.join('\n'));
        
        console.log(`Updated record #${lineNumber}`);
    } catch (error) {
        console.log(`Error updating record: ${error.message}`);
    }
}

function deleteRecord(filename, lineNumber) {
    if (!filename || !lineNumber) {
        console.log('Please provide filename and line number');
        return;
    }
    
    try {
        if (!fs.existsSync(filename)) {
            console.log(`No file found: ${filename}`);
            return;
        }
        
        const content = fs.readFileSync(filename, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        if (lineNumber < 1 || lineNumber > lines.length) {
            console.log(`Line ${lineNumber} does not exist`);
            return;
        }
        
        lines.splice(lineNumber - 1, 1);
        fs.writeFileSync(filename, lines.join('\n'));
        
        console.log(`Deleted record #${lineNumber}`);
    } catch (error) {
        console.log(`Error deleting record: ${error.message}`);
    }
}

function registerUser(email, password) {
    if (!email || !password) {
        console.log('Please provide email and password');
        return;
    }
    
    const usersFile = 'users.txt';
    
    try {
        // Check if user already exists
        if (fs.existsSync(usersFile)) {
            const content = fs.readFileSync(usersFile, 'utf8');
            const lines = content.split('\n').filter(line => line.trim() !== '');
            
            for (const line of lines) {
                try {
                    const user = JSON.parse(line);
                    if (user.email === email) {
                        console.log('User already exists');
                        process.exit(1);
                    }
                } catch (parseError) {
                    // Skip invalid JSON lines
                }
            }
        }
        
        // Add new user
        const newUser = JSON.stringify({ email, password });
        
        if (fs.existsSync(usersFile)) {
            fs.appendFileSync(usersFile, `\n${newUser}`);
        } else {
            fs.writeFileSync(usersFile, newUser);
        }
        
        console.log(`Registered ${email}`);
    } catch (error) {
        console.log(`Error registering user: ${error.message}`);
        process.exit(1);
    }
}

function loginUser(email, password) {
    if (!email || !password) {
        console.log('Please provide email and password');
        process.exit(1);
    }
    
    const usersFile = 'users.txt';
    
    try {
        if (!fs.existsSync(usersFile)) {
            console.log('Invalid credentials');
            process.exit(1);
        }
        
        const content = fs.readFileSync(usersFile, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        for (const line of lines) {
            try {
                const user = JSON.parse(line);
                if (user.email === email && user.password === password) {
                    console.log('Login successful');
                    process.exit(0);
                }
            } catch (parseError) {
                // Skip invalid JSON lines
            }
        }
        
        console.log('Invalid credentials');
        process.exit(1);
    } catch (error) {
        console.log(`Error during login: ${error.message}`);
        process.exit(1);
    }
}