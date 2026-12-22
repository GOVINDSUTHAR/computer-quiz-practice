// Add your own questions here. t = topic, q = question, o = options, a = index of the right option, e = explanation
const QUESTIONS = [
{t:"Computer Fundamentals",q:"Which part is called the brain of the computer?",o:["RAM","CPU","Hard disk","Monitor"],a:1,e:"The CPU runs instructions and controls the other parts."},
{t:"Computer Fundamentals",q:"1 KB is equal to how many bytes?",o:["1000","1024","512","2048"],a:1,e:"In computing, 1 KB = 2^10 = 1024 bytes."},
{t:"Computer Fundamentals",q:"Which of these memories is volatile?",o:["ROM","SSD","RAM","Hard disk"],a:2,e:"RAM loses its data when the power is switched off."},
{t:"Computer Fundamentals",q:"What is the binary form of decimal 10?",o:["1001","1010","1100","1110"],a:1,e:"10 = 8 + 2, so the bits are 1010."},
{t:"Computer Fundamentals",q:"Which of these is an input device?",o:["Printer","Speaker","Scanner","Monitor"],a:2,e:"A scanner sends data into the computer. The others give output."},
{t:"Data Structures",q:"Which data structure works on the LIFO principle?",o:["Queue","Stack","Array","Linked list"],a:1,e:"A stack removes the last item added first (Last In, First Out)."},
{t:"Data Structures",q:"What is the time complexity of binary search?",o:["O(n)","O(n log n)","O(log n)","O(1)"],a:2,e:"Each step halves the search space, so it takes O(log n). The list must be sorted."},
{t:"Networking",q:"What is the full form of HTTP?",o:["HyperText Transfer Protocol","High Transfer Text Protocol","HyperText Transmission Process","Host Transfer Text Protocol"],a:0,e:"HTTP is the protocol web browsers use to talk to web servers."},
{t:"Networking",q:"Which device forwards data between different networks?",o:["Hub","Repeater","Router","Switch"],a:2,e:"A router uses IP addresses to send packets from one network to another."},
{t:"Networking",q:"Which OSI layer is responsible for routing?",o:["Data link layer","Network layer","Transport layer","Session layer"],a:1,e:"The network layer (IP) handles logical addressing and routing."},
{t:"Networking",q:"What is the default port number of HTTPS?",o:["21","25","80","443"],a:3,e:"HTTP uses port 80 and HTTPS uses port 443."},
{t:"DBMS",q:"Which SQL command removes all rows from a table but keeps the table structure?",o:["DROP","TRUNCATE","ALTER","SELECT"],a:1,e:"TRUNCATE empties the table. DROP deletes the whole table."},
{t:"DBMS",q:"Which statement about a primary key is correct?",o:["It can have duplicate values","It can contain NULL","It uniquely identifies each row and cannot be NULL","A table can have many primary keys"],a:2,e:"A table has only one primary key, and its values must be unique and not NULL."},
{t:"DBMS",q:"Which normal form removes partial dependency?",o:["1NF","2NF","3NF","BCNF"],a:1,e:"2NF removes partial dependency on part of a composite key. 3NF removes transitive dependency."},
{t:"Operating System",q:"Which CPU scheduling algorithm picks the process with the smallest burst time next?",o:["FCFS","Round Robin","SJF","Priority"],a:2,e:"SJF is Shortest Job First."},
{t:"Operating System",q:"Which of these is NOT a necessary condition for deadlock?",o:["Mutual exclusion","Hold and wait","Circular wait","Time slicing"],a:3,e:"The four conditions are mutual exclusion, hold and wait, no pre-emption and circular wait."},
{t:"Operating System",q:"Which of these is NOT an operating system?",o:["Linux","Windows","MySQL","Android"],a:2,e:"MySQL is a database management system."},
{t:"Programming",q:"What does print(type([])) show in Python?",o:["<class 'tuple'>","<class 'list'>","<class 'dict'>","<class 'set'>"],a:1,e:"Square brackets create a list."},
{t:"Programming",q:"Which keyword defines a function in Python?",o:["func","function","def","define"],a:2,e:"Python uses def, for example: def add(a, b):"},
{t:"Programming",q:"Which operator gives the address of a variable in C?",o:["*","&","#","@"],a:1,e:"&x gives the address of x. * is used to read the value at an address."},
{t:"Security",q:"Which malware locks your files and demands money to unlock them?",o:["Spyware","Adware","Ransomware","Worm"],a:2,e:"Ransomware encrypts files and asks for a ransom."}
];
