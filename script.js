document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('output');
    const input = document.getElementById('command-input');
    let commandHistory = [];
    let historyIndex = -1;

    // --- No changes in this section ---
    const commands = {
        'help': [
            'Available commands:',
            '  help          - Shows this list of commands',
            '  about         - Displays a message for the recipient',
            '  scan          - Scans for encrypted assets',
            '  run gift.exe  - Accesses the primary asset',
            '  license       - Displays the ownership protocol',
            '  clear         - Clears the terminal screen'
        ],
        'about': [
            'SYSTEM MESSAGE:',
            'Happy 30th Birthday, Davide!',
            'This terminal contains a gift built to enhance your vibe coding sessions.',
            'Enjoy the next level.'
        ],
        'scan': [
            'Scanning local network...',
            'Found 1 encrypted asset: [gift.exe]',
            'To access, use the \'run\' command.'
        ],
        'run gift.exe': [
            'Initializing gift protocol...',
            'Decompressing assets...',
            'ACCESS GRANTED.',
            // This line with the <a> tag will now be handled correctly
            'Download link generated: <a class="download-button" href="Agents.md" target="_blank">DOWNLOAD GIFT</a>'
        ],
        'license': [
            'Accessing ownership protocol...',
            'This asset is a gift. All rights, permissions, and ownership are irrevocably transferred to Davide.',
            'For full details, view the license file: <a href="./LICENSE" target="_blank">LICENSE</a>'
        ],
        'clear': ''
    };

    // --- The main fix is in this function ---
    function typeOutput(lines, callback) {
        let i = 0;
        const htmlRegex = /<[a-z][\s\S]*>/i; // Simple regex to detect HTML tags

        function nextLine() {
            if (i < lines.length) {
                const line = lines[i];
                i++;
                // If the line contains HTML, render it instantly without typing effect
                if (htmlRegex.test(line)) {
                    const p = document.createElement('p');
                    p.innerHTML = line;
                    output.appendChild(p);
                    nextLine(); // Immediately move to the next line
                } else {
                    // Otherwise, use the typing effect
                    typeLine(line, nextLine);
                }
            } else {
                if (callback) callback();
                output.scrollTop = output.scrollHeight; // Scroll to bottom after all lines are done
            }
        }
        nextLine();
    }

    // This function remains the same
    function typeLine(line, callback) {
        const p = document.createElement('p');
        output.appendChild(p);
        let i = 0;
        const interval = setInterval(() => {
            p.innerHTML += line[i];
            i++;
            if (i >= line.length) {
                clearInterval(interval);
                if (callback) callback();
            }
        }, 30); // Typing speed
    }

    // --- The rest of the file remains the same ---
    function handleCommand() {
        const command = input.value.trim().toLowerCase();
        if (command) {
            const p = document.createElement('p');
            p.innerHTML = `<span class="prompt">></span> ${command}`;
            output.appendChild(p);
            commandHistory.unshift(command);
            historyIndex = -1;

            if (command === 'clear') {
                output.innerHTML = '';
            } else if (commands[command]) {
                typeOutput(commands[command]);
            } else {
                typeOutput([`Error: Command not found: ${command}`]);
            }
        }
        input.value = '';
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleCommand();
        } else if (e.key === 'ArrowUp') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                input.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            if (historyIndex > 0) {
                historyIndex--;
                input.value = commandHistory[historyIndex];
            } else {
                historyIndex = -1;
                input.value = '';
            }
        }
    });

    const bootSequence = [
        'INITIALIZING D-TERMINAL v3.0...',
        'BIOS check... OK',
        'Memory check... OK',
        'Loading system kernel...',
        'Mounting file systems...',
        'Boot sequence complete.',
        ' ',
        'Welcome, Operator. Type \'help\' to see a list of commands.'
    ];

    typeOutput(bootSequence, () => {
        input.focus();
    });
});