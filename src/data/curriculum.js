export const curriculum = [
  // PHASE 1: Foundations
  {
    day: 1,
    phase: 1,
    phaseName: "Foundations",
    title: "Linux Command Line",
    description: "Master the basics of files, processes, and users.",
    learningGoals: [
      "Navigate the file system and manipulate files.",
      "Understand and manage running processes.",
      "Manage file permissions."
    ],
    concepts: [
      { title: "Navigation", description: "Use cd, ls, pwd to move around." },
      { title: "Processes", description: "Use ps, top, and kill to manage what's running." },
      { title: "Permissions", description: "Read, write, execute (rwx) logic." }
    ],
    codeSnippet: "ls -la\nps aux | grep nginx\nchmod 755 deploy.sh",
    quiz: [
      { q: "Which command shows all running processes?", options: ["ps aux", "ls -la", "top -all", "grep -p"], answer: 0 },
      { q: "What does chmod 755 do?", options: ["Owner rwx, others r-x", "Read only for all", "Delete file", "Make hidden"], answer: 0 },
      { q: "Where are system logs typically located?", options: ["/var/log", "/etc/logs", "/home/logs", "/bin/logs"], answer: 0 }
    ],
    quote: "\"Hope is not a strategy.\" — Google SRE Book"
  },
  {
    day: 2,
    phase: 1,
    phaseName: "Foundations",
    title: "Bash Scripting & Logs",
    description: "Automate tasks and read the system's diary.",
    learningGoals: [
      "Write a basic bash script.",
      "Search through logs efficiently.",
      "Use pipes and redirects."
    ],
    concepts: [
      { title: "Shebang", description: "Start scripts with #!/bin/bash." },
      { title: "Grep", description: "Search text using patterns." },
      { title: "Piping", description: "Pass output of one command to another using |." }
    ],
    codeSnippet: "#!/bin/bash\ntail -f /var/log/syslog | grep \"error\"\necho \"Done\" > output.txt",
    quiz: [
      { q: "Which symbol pipes output to another command?", options: ["|", ">", "<", "&"], answer: 0 },
      { q: "Which command reads the end of a file continuously?", options: ["tail -f", "cat -end", "read -c", "grep -tail"], answer: 0 },
      { q: "What is the standard shebang for bash?", options: ["#!/bin/bash", "#/bash", "!/bin/bash", "bash://"], answer: 0 }
    ],
    quote: "\"You build it, you run it.\" — Werner Vogels, AWS"
  },
  {
    day: 3,
    phase: 1,
    phaseName: "Foundations",
    title: "Networking Basics",
    description: "IP, Subnet, DNS, Routing, NAT.",
    learningGoals: [
      "Understand IP addresses and CIDR blocks.",
      "Explain how DNS resolves domain names.",
      "Diagnose basic network connectivity."
    ],
    concepts: [
      { title: "IP & Subnets", description: "How addresses are distributed (CIDR)." },
      { title: "DNS", description: "The phonebook of the internet." },
      { title: "Routing", description: "How packets travel across networks." }
    ],
    codeSnippet: "ip addr show\nnslookup google.com\ntraceroute 8.8.8.8",
    quiz: [
      { q: "Which command checks DNS resolution?", options: ["nslookup", "ping", "ipconfig", "netstat"], answer: 0 },
      { q: "What does DNS stand for?", options: ["Domain Name System", "Dynamic Network Service", "Digital Node Server", "Data Naming Service"], answer: 0 },
      { q: "Which port is standard for HTTPS?", options: ["443", "80", "22", "53"], answer: 0 }
    ],
    quote: "\"Automate everything that can be automated.\" — Kief Morris"
  },
  {
    day: 4,
    phase: 1,
    phaseName: "Foundations",
    title: "Systems Failure & Recovery",
    description: "How systems fail and how to recover gracefully.",
    learningGoals: [
      "Identify single points of failure.",
      "Understand redundancy.",
      "Basic backup strategies."
    ],
    concepts: [
      { title: "SPOF", description: "Single Point of Failure." },
      { title: "Redundancy", description: "Having backups of components." },
      { title: "Backups", description: "The 3-2-1 rule." }
    ],
    codeSnippet: "# Check disk space to prevent out-of-space failures\ndf -h\n# Sync backups\nrsync -av /data /backup",
    quiz: [
      { q: "What does SPOF mean?", options: ["Single Point of Failure", "System Power Off", "Server Protocol Override", "Service Point of Failure"], answer: 0 },
      { q: "What is the 3-2-1 backup rule?", options: ["3 copies, 2 formats, 1 offsite", "3 days, 2 drives, 1 server", "3 times a day", "None"], answer: 0 },
      { q: "Which command checks disk space?", options: ["df -h", "du -sh", "fdisk -l", "free -m"], answer: 0 }
    ],
    quote: "\"Reliability is a feature.\" — James Hamilton"
  },
  {
    day: 5,
    phase: 1,
    phaseName: "Foundations",
    title: "Git Properly",
    description: "Branching, rebasing, and merge conflicts.",
    learningGoals: [
      "Manage branches effectively.",
      "Resolve merge conflicts.",
      "Understand rebasing vs merging."
    ],
    concepts: [
      { title: "Branching", description: "Working in isolated environments." },
      { title: "Rebasing", description: "Rewriting history to keep it linear." },
      { title: "Conflicts", description: "Fixing overlapping changes." }
    ],
    codeSnippet: "git log --oneline --graph --all\ngit rebase -i HEAD~3\ngit merge feature-branch",
    quiz: [
      { q: "What command creates a new branch?", options: ["git checkout -b", "git branch -new", "git create", "git make-branch"], answer: 0 },
      { q: "What does rebasing do?", options: ["Rewrites commit history", "Deletes branches", "Downloads updates", "Pushes to remote"], answer: 0 },
      { q: "Which git command resolves conflicts?", options: ["You edit files manually and commit", "git resolve", "git auto-fix", "git push --force"], answer: 0 }
    ],
    quote: "\"The goal of DevOps is not speed — it's sustainability.\" — Gene Kim"
  },
  // PHASE 2: One Cloud
  {
    day: 6,
    phase: 2,
    phaseName: "One Cloud",
    title: "VPC Design",
    description: "Subnets, route tables, gateways.",
    learningGoals: [
      "Design a Virtual Private Cloud.",
      "Configure public and private subnets.",
      "Set up Internet Gateways."
    ],
    concepts: [
      { title: "VPC", description: "Your private network in the cloud." },
      { title: "Subnets", description: "Dividing the VPC into chunks." },
      { title: "Route Tables", description: "Directing traffic within/out of VPC." }
    ],
    codeSnippet: "# Example AWS CLI command to create a VPC\naws ec2 create-vpc --cidr-block 10.0.0.0/16",
    quiz: [
      { q: "What is a VPC?", options: ["Virtual Private Cloud", "Virtual Public Cloud", "Visual Private Computer", "Virtual Proxy Connection"], answer: 0 },
      { q: "What component allows a VPC to connect to the internet?", options: ["Internet Gateway", "NAT Gateway", "Route Table", "Elastic IP"], answer: 0 },
      { q: "Which IP range is private?", options: ["10.0.0.0/8", "8.8.8.8/32", "1.1.1.1/32", "192.0.2.0/24"], answer: 0 }
    ],
    quote: "\"There is no cloud, it's just someone else's computer.\" — FSFE"
  },
  {
    day: 7,
    phase: 2,
    phaseName: "One Cloud",
    title: "IAM & Least Privilege",
    description: "Roles, policies, least privilege.",
    learningGoals: [
      "Understand Users vs Roles.",
      "Write IAM JSON policies.",
      "Apply the principle of least privilege."
    ],
    concepts: [
      { title: "Roles vs Users", description: "Roles are temporary, Users are permanent." },
      { title: "Policies", description: "JSON documents defining permissions." },
      { title: "Least Privilege", description: "Giving exactly enough access, no more." }
    ],
    codeSnippet: "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": \"s3:ListBucket\",\n    \"Resource\": \"arn:aws:s3:::my-bucket\"\n  }]\n}",
    quiz: [
      { q: "What is the Principle of Least Privilege?", options: ["Give only required permissions", "Give admin to everyone", "Deny all access", "Use root account for everything"], answer: 0 },
      { q: "What format are IAM policies written in?", options: ["JSON", "YAML", "XML", "HCL"], answer: 0 },
      { q: "When should you use the root account?", options: ["Almost never", "For daily tasks", "For deploying apps", "For creating users"], answer: 0 }
    ],
    quote: "\"Identity is the new perimeter.\" — Unknown"
  },
  {
    day: 8,
    phase: 2,
    phaseName: "One Cloud",
    title: "Load Balancers & Scaling",
    description: "ALB, auto-scaling groups.",
    learningGoals: [
      "Distribute traffic with Load Balancers.",
      "Configure Health Checks.",
      "Set up Auto Scaling based on metrics."
    ],
    concepts: [
      { title: "ALB vs NLB", description: "Application (Layer 7) vs Network (Layer 4)." },
      { title: "Health Checks", description: "Ensuring traffic goes to healthy instances." },
      { title: "Auto Scaling", description: "Adding/removing servers automatically." }
    ],
    codeSnippet: "aws elbv2 create-load-balancer \\\n  --name my-load-balancer \\\n  --subnets subnet-1234 subnet-5678",
    quiz: [
      { q: "What does a Load Balancer do?", options: ["Distributes incoming traffic", "Stores files", "Runs databases", "Manages DNS"], answer: 0 },
      { q: "At what OSI layer does an Application Load Balancer operate?", options: ["Layer 7", "Layer 4", "Layer 3", "Layer 2"], answer: 0 },
      { q: "What triggers an Auto Scaling Group to scale out?", options: ["A defined metric threshold like CPU usage", "A time of day", "A manual click", "Server crash"], answer: 0 }
    ],
    quote: "\"Design for failure and nothing will fail.\" — Unknown"
  },
  {
    day: 9,
    phase: 2,
    phaseName: "One Cloud",
    title: "Public vs Private Arch",
    description: "Bastion hosts, NAT Gateways.",
    learningGoals: [
      "Understand when to use private subnets.",
      "Configure NAT gateways for outbound traffic.",
      "Use Bastion hosts for secure access."
    ],
    concepts: [
      { title: "Private Subnet", description: "No direct internet access." },
      { title: "NAT Gateway", description: "Allows private instances to access the internet." },
      { title: "Bastion Host", description: "Jump server to securely access private instances." }
    ],
    codeSnippet: "# SSH through a bastion host\nssh -J user@bastion.domain.com user@10.0.1.5",
    quiz: [
      { q: "Where should databases be placed?", options: ["Private subnet", "Public subnet", "DMZ", "Internet gateway"], answer: 0 },
      { q: "What allows private instances to download updates from the internet?", options: ["NAT Gateway", "Internet Gateway", "Bastion Host", "Load Balancer"], answer: 0 },
      { q: "What is a Bastion Host?", options: ["A secure jump server", "A database server", "A load balancer", "A web server"], answer: 0 }
    ],
    quote: "\"Security is a process, not a product.\" — Bruce Schneier"
  },
  {
    day: 10,
    phase: 2,
    phaseName: "One Cloud",
    title: "Cloud Cost Basics",
    description: "Billing, rightsizing, Reserved vs Spot.",
    learningGoals: [
      "Understand cloud pricing models.",
      "Identify wasted resources.",
      "Use spot instances effectively."
    ],
    concepts: [
      { title: "On-Demand", description: "Pay by the second." },
      { title: "Reserved", description: "Commit to 1-3 years for a discount." },
      { title: "Spot Instances", description: "Spare capacity at huge discounts, can be terminated." }
    ],
    codeSnippet: "# Check AWS costs using Cost Explorer CLI\naws ce get-cost-and-usage --time-period Start=2023-01-01,End=2023-01-31 --granularity MONTHLY --metrics \"BlendedCost\"",
    quiz: [
      { q: "Which pricing model is best for a predictable, steady workload?", options: ["Reserved Instances", "Spot Instances", "On-Demand", "Serverless"], answer: 0 },
      { q: "What is the main risk of using Spot Instances?", options: ["They can be terminated with little notice", "They are more expensive", "They are slower", "They don't support Linux"], answer: 0 },
      { q: "What does 'rightsizing' mean?", options: ["Matching instance types and sizes to workload performance and capacity requirements", "Making all servers the same size", "Using only large instances", "Moving everything to containers"], answer: 0 }
    ],
    quote: "\"The cheapest server is the one you don't run.\" — Unknown"
  },
  // PHASE 3: Automation Mindset
  {
    day: 11,
    phase: 3,
    phaseName: "Automation",
    title: "Web Servers & Reverse Proxies",
    description: "Nginx, virtual hosts, proxying.",
    learningGoals: [
      "Configure Nginx.",
      "Understand Reverse Proxies.",
      "Serve static files and proxy to app servers."
    ],
    concepts: [
      { title: "Nginx", description: "High performance web server." },
      { title: "Reverse Proxy", description: "Sits in front of backend servers." },
      { title: "Virtual Hosts", description: "Multiple domains on one server." }
    ],
    codeSnippet: "server {\n  listen 80;\n  server_name myapp.com;\n  location / {\n    proxy_pass http://localhost:3000;\n  }\n}",
    quiz: [
      { q: "What does a reverse proxy do?", options: ["Forwards client requests to backend servers", "Hides the client's IP from the server", "Encrypts traffic", "Stores databases"], answer: 0 },
      { q: "Which block in Nginx configures a specific route?", options: ["location", "server", "http", "upstream"], answer: 0 },
      { q: "What port does HTTP use by default?", options: ["80", "443", "22", "8080"], answer: 0 }
    ],
    quote: "\"Infrastructure as Code changes everything.\" — Unknown"
  },
  {
    day: 12,
    phase: 3,
    phaseName: "Automation",
    title: "SSL/TLS & Let's Encrypt",
    description: "Certificates, HTTPS, encryption.",
    learningGoals: [
      "Understand symmetric vs asymmetric encryption.",
      "Configure HTTPS.",
      "Automate cert renewal with Certbot."
    ],
    concepts: [
      { title: "TLS", description: "Transport Layer Security (modern SSL)." },
      { title: "Let's Encrypt", description: "Free, automated, open CA." },
      { title: "Certbot", description: "Tool to fetch/renew certificates." }
    ],
    codeSnippet: "sudo certbot --nginx -d mydomain.com\n# Test renewal\nsudo certbot renew --dry-run",
    quiz: [
      { q: "What is Let's Encrypt?", options: ["A free Certificate Authority", "A web server", "A Linux distribution", "A cloud provider"], answer: 0 },
      { q: "What port does HTTPS use?", options: ["443", "80", "22", "4433"], answer: 0 },
      { q: "What does TLS stand for?", options: ["Transport Layer Security", "Transmission Layer Security", "Transfer Local Security", "Total Locked Security"], answer: 0 }
    ],
    quote: "\"Dance like nobody is watching. Encrypt like everyone is.\" — Werner Vogels"
  },
  {
    day: 13,
    phase: 3,
    phaseName: "Automation",
    title: "Infrastructure as Code",
    description: "Terraform basics.",
    learningGoals: [
      "Understand declarative vs imperative.",
      "Write Terraform configuration.",
      "Plan and apply infrastructure changes."
    ],
    concepts: [
      { title: "Providers", description: "Plugins for cloud APIs (e.g., AWS, GCP)." },
      { title: "Resources", description: "Infrastructure objects (e.g., EC2, VPC)." },
      { title: "State", description: "How Terraform tracks reality vs config." }
    ],
    codeSnippet: "provider \"aws\" {\n  region = \"us-east-1\"\n}\n\nresource \"aws_instance\" \"web\" {\n  ami           = \"ami-123456\"\n  instance_type = \"t2.micro\"\n}",
    quiz: [
      { q: "What language does Terraform primarily use?", options: ["HCL (HashiCorp Configuration Language)", "YAML", "JSON", "Python"], answer: 0 },
      { q: "Which command shows what Terraform *will* do before doing it?", options: ["terraform plan", "terraform apply", "terraform show", "terraform check"], answer: 0 },
      { q: "What tracks the current state of infrastructure in Terraform?", options: ["terraform.tfstate file", "The cloud provider's console", "The main.tf file", "Git history"], answer: 0 }
    ],
    quote: "\"Treat your servers like cattle, not pets.\" — Randy Bias"
  },
  {
    day: 14,
    phase: 3,
    phaseName: "Automation",
    title: "CI/CD Concepts",
    description: "Continuous Integration & Deployment.",
    learningGoals: [
      "Differentiate CI vs CD vs Continuous Delivery.",
      "Understand pipeline stages.",
      "Why pipelines fail."
    ],
    concepts: [
      { title: "Continuous Integration", description: "Merging code often and testing automatically." },
      { title: "Continuous Delivery", description: "Code is always ready to deploy." },
      { title: "Continuous Deployment", description: "Code deploys automatically to production." }
    ],
    codeSnippet: "# Example pipeline stages\nstages:\n  - build\n  - test\n  - deploy",
    quiz: [
      { q: "What does CI stand for?", options: ["Continuous Integration", "Code Integration", "Continuous Iteration", "Cloud Infrastructure"], answer: 0 },
      { q: "Which of these is typically NOT a pipeline stage?", options: ["Brainstorm", "Build", "Test", "Deploy"], answer: 0 },
      { q: "What happens if a test fails in a CI pipeline?", options: ["The pipeline stops and fails", "The code is deployed anyway", "The test is skipped", "The developer is fired"], answer: 0 }
    ],
    quote: "\"If it hurts, do it more often.\" — Martin Fowler"
  },
  {
    day: 15,
    phase: 3,
    phaseName: "Automation",
    title: "GitHub Actions",
    description: "Writing your first pipeline.",
    learningGoals: [
      "Create a GitHub Actions workflow.",
      "Define jobs and steps.",
      "Use actions from the marketplace."
    ],
    concepts: [
      { title: "Workflows", description: "YAML files defining the automation process." },
      { title: "Events", description: "Triggers like 'push' or 'pull_request'." },
      { title: "Runners", description: "The servers that execute the workflow." }
    ],
    codeSnippet: "name: CI\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n    - uses: actions/checkout@v3\n    - run: make build",
    quiz: [
      { q: "What directory must GitHub Actions workflows be stored in?", options: [".github/workflows/", ".actions/", "ci/", "workflows/"], answer: 0 },
      { q: "What keyword defines what triggers a GitHub Action?", options: ["on", "trigger", "start", "when"], answer: 0 },
      { q: "What executes a GitHub Action job?", options: ["A runner", "A container", "A compiler", "A router"], answer: 0 }
    ],
    quote: "\"Automation is good, so long as you know exactly where to put the machine.\" — Eliyahu Goldratt"
  },
  {
    day: 16,
    phase: 3,
    phaseName: "Automation",
    title: "Secrets Management",
    description: "Env vars and secure storage.",
    learningGoals: [
      "Never commit secrets to git.",
      "Use Environment Variables.",
      "Understand tools like HashiCorp Vault or AWS Secrets Manager."
    ],
    concepts: [
      { title: "Environment Variables", description: "Values passed to processes dynamically." },
      { title: ".gitignore", description: "Ignoring .env files from version control." },
      { title: "Secret Managers", description: "Centralized, encrypted secret storage." }
    ],
    codeSnippet: "# .env file (NEVER COMMIT THIS)\nDB_PASSWORD=supersecret123\n\n# Using it in bash\nexport $(cat .env | xargs)",
    quiz: [
      { q: "Where is the worst place to store a database password?", options: ["In the source code", "In an environment variable", "In AWS Secrets Manager", "In HashiCorp Vault"], answer: 0 },
      { q: "How do you prevent a file from being committed to Git?", options: ["Add it to .gitignore", "Delete it before committing", "Encrypt it", "Zip it"], answer: 0 },
      { q: "What is a common format for storing local environment variables?", options: [".env file", ".txt file", ".json file", ".yaml file"], answer: 0 }
    ],
    quote: "\"There are no secrets on the internet.\" — Paul F. Tompkins"
  },
  // PHASE 4: Containers
  {
    day: 17,
    phase: 4,
    phaseName: "Containers",
    title: "Docker Fundamentals",
    description: "Images, containers, Dockerfile.",
    learningGoals: [
      "Understand containers vs VMs.",
      "Write a Dockerfile.",
      "Build and run images."
    ],
    concepts: [
      { title: "Images", description: "Read-only templates." },
      { title: "Containers", description: "Running instances of images." },
      { title: "Dockerfile", description: "Instructions to build an image." }
    ],
    codeSnippet: "FROM node:18-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\nEXPOSE 3000\nCMD [\"npm\", \"start\"]",
    quiz: [
      { q: "What does EXPOSE in a Dockerfile do?", options: ["Documents which ports the container listens on", "Opens a firewall port automatically", "Publishes the port to the host", "Maps a volume"], answer: 0 },
      { q: "What command builds a Docker image?", options: ["docker build", "docker create", "docker make", "docker compile"], answer: 0 },
      { q: "What is the difference between an Image and a Container?", options: ["Image is a template, Container is running", "They are the same", "Container is the code, Image is the OS", "Image is for Linux, Container for Windows"], answer: 0 }
    ],
    quote: "\"Containers are a packaging mechanism, not a virtualization mechanism.\" — Unknown"
  },
  {
    day: 18,
    phase: 4,
    phaseName: "Containers",
    title: "Docker Compose",
    description: "Multi-container setups.",
    learningGoals: [
      "Define services in docker-compose.yml.",
      "Manage networks between containers.",
      "Start up entire environments with one command."
    ],
    concepts: [
      { title: "Services", description: "Individual containers forming an app." },
      { title: "Networks", description: "Compose creates an isolated network by default." },
      { title: "docker-compose up", description: "The magic command to start everything." }
    ],
    codeSnippet: "version: '3'\nservices:\n  web:\n    build: .\n    ports: [\"5000:5000\"]\n  redis:\n    image: \"redis:alpine\"",
    quiz: [
      { q: "What command starts a Docker Compose environment?", options: ["docker-compose up", "docker start all", "docker-compose run", "docker-compose build"], answer: 0 },
      { q: "Can containers in a default docker-compose network talk to each other by service name?", options: ["Yes", "No", "Only if explicitly linked", "Only on the host machine"], answer: 0 },
      { q: "What format is the docker-compose file written in?", options: ["YAML", "JSON", "XML", "Dockerfile syntax"], answer: 0 }
    ],
    quote: "\"Works on my machine.\" — Every Developer Ever"
  },
  {
    day: 19,
    phase: 4,
    phaseName: "Containers",
    title: "Container Volumes",
    description: "Persistent data in a transient world.",
    learningGoals: [
      "Understand container ephemerality.",
      "Use bind mounts.",
      "Use named volumes."
    ],
    concepts: [
      { title: "Ephemerality", description: "Containers are meant to be disposable." },
      { title: "Bind Mounts", description: "Mounting a specific host path to the container." },
      { title: "Named Volumes", description: "Docker-managed storage independent of host path." }
    ],
    codeSnippet: "# Run postgres with a named volume\ndocker run -d -v pgdata:/var/lib/postgresql/data postgres",
    quiz: [
      { q: "What happens to data inside a container when it's deleted (without volumes)?", options: ["It is lost forever", "It is saved to the host automatically", "It goes to the recycle bin", "It is uploaded to Docker Hub"], answer: 0 },
      { q: "What is a bind mount?", options: ["Mounting a specific path on the host into the container", "A named volume managed by Docker", "A network connection", "Binding two containers together"], answer: 0 },
      { q: "Which flag is used to specify a volume in `docker run`?", options: ["-v", "-m", "-d", "-p"], answer: 0 }
    ],
    quote: "\"State is the enemy.\" — DevOps proverb"
  },
  {
    day: 20,
    phase: 4,
    phaseName: "Containers",
    title: "Deploy a Full Stack",
    description: "Bringing it all together.",
    learningGoals: [
      "Combine app, db, and proxy in containers.",
      "Manage environment variables in Compose.",
      "Troubleshoot multi-container apps."
    ],
    concepts: [
      { title: "Environment Files", description: "Passing .env files to compose." },
      { title: "Depends_on", description: "Controlling startup order." },
      { title: "Logs", description: "Viewing aggregated logs from multiple services." }
    ],
    codeSnippet: "services:\n  api:\n    depends_on: [\"db\"]\n    env_file: [.env]\n  db:\n    image: postgres",
    quiz: [
      { q: "What does `depends_on` do in docker-compose?", options: ["Controls startup order of services", "Waits for the database to be fully ready", "Installs dependencies", "Links volumes"], answer: 0 },
      { q: "How do you view logs for all services in Compose?", options: ["docker-compose logs", "docker show logs", "tail -f docker.log", "docker-compose print"], answer: 0 },
      { q: "Can you pass an entire file of environment variables to a service in Compose?", options: ["Yes, using `env_file`", "No, must do them one by one", "Only in Docker Swarm", "Only via the command line"], answer: 0 }
    ],
    quote: "\"Shipping is a feature.\" — Lincoln Murphy"
  },
  {
    day: 21,
    phase: 4,
    phaseName: "Containers",
    title: "Kubernetes Basics",
    description: "Pods, Deployments, Services.",
    learningGoals: [
      "Understand the K8s architecture.",
      "Write basic YAML manifests.",
      "Deploy a Pod and expose it via a Service."
    ],
    concepts: [
      { title: "Pods", description: "Smallest deployable unit (usually one container)." },
      { title: "Deployments", description: "Manages replicas and rolling updates." },
      { title: "Services", description: "Stable networking for ephemeral Pods." }
    ],
    codeSnippet: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: nginx-deploy\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: nginx",
    quiz: [
      { q: "What is the smallest deployable unit in Kubernetes?", options: ["Pod", "Container", "Node", "Service"], answer: 0 },
      { q: "What component ensures a specific number of Pods are running?", options: ["Deployment", "Service", "Ingress", "ConfigMap"], answer: 0 },
      { q: "What command applies a Kubernetes YAML file?", options: ["kubectl apply -f file.yaml", "kubectl run file.yaml", "docker-compose apply", "kubectl build"], answer: 0 }
    ],
    quote: "\"Kubernetes is the new Linux kernel.\" — Kelsey Hightower"
  },
  // PHASE 5: Observability
  {
    day: 22,
    phase: 5,
    phaseName: "Observability",
    title: "Three Pillars",
    description: "Logs, metrics, tracing.",
    learningGoals: [
      "Differentiate between logs, metrics, and traces.",
      "Understand when to use each.",
      "Structured vs unstructured logging."
    ],
    concepts: [
      { title: "Logs", description: "Records of events (discrete)." },
      { title: "Metrics", description: "Aggregated numeric data over time (e.g., CPU %)." },
      { title: "Traces", description: "Path of a request across microservices." }
    ],
    codeSnippet: "# Example of structured logging (JSON)\n{\"timestamp\": \"2023-10-01T12:00:00Z\", \"level\": \"error\", \"message\": \"DB connection failed\", \"trace_id\": \"xyz123\"}",
    quiz: [
      { q: "What is a Metric?", options: ["Aggregated numeric data", "A text record of an event", "The path of a request", "A backup file"], answer: 0 },
      { q: "Why is structured logging (like JSON) preferred?", options: ["It's easier for machines to parse and query", "It looks prettier", "It takes up less space", "It encrypts the log"], answer: 0 },
      { q: "Which pillar shows you exactly where a request slowed down across 5 microservices?", options: ["Distributed Tracing", "Logging", "Metrics", "Dashboards"], answer: 0 }
    ],
    quote: "\"You can't manage what you can't measure.\" — Peter Drucker"
  },
  {
    day: 23,
    phase: 5,
    phaseName: "Observability",
    title: "Prometheus & Grafana",
    description: "Collecting and visualizing data.",
    learningGoals: [
      "Understand pull vs push metrics.",
      "Write a PromQL query.",
      "Create a Grafana dashboard."
    ],
    concepts: [
      { title: "Prometheus", description: "Time-series database that pulls metrics." },
      { title: "Grafana", description: "Visualization tool for dashboards." },
      { title: "Exporters", description: "Agents that expose metrics to Prometheus." }
    ],
    codeSnippet: "# PromQL Example: CPU usage over 5m\nrate(node_cpu_seconds_total{mode=\"system\"}[5m])",
    quiz: [
      { q: "How does Prometheus typically gather metrics?", options: ["It pulls them from HTTP endpoints", "Applications push metrics to it", "It reads log files", "It queries the database directly"], answer: 0 },
      { q: "What is PromQL?", options: ["The query language for Prometheus", "A database system", "A programming language", "A visualization tool"], answer: 0 },
      { q: "What tool is most commonly paired with Prometheus for visualization?", options: ["Grafana", "Kibana", "Datadog", "Splunk"], answer: 0 }
    ],
    quote: "\"Dashboards are for answering questions you already know you have.\" — Unknown"
  },
  {
    day: 24,
    phase: 5,
    phaseName: "Observability",
    title: "Alerts That Matter",
    description: "Avoiding alert fatigue.",
    learningGoals: [
      "Define actionable alerts.",
      "Understand Alert Fatigue.",
      "Alert on symptoms, not causes."
    ],
    concepts: [
      { title: "Actionable", description: "An alert should require human intervention." },
      { title: "Symptoms", description: "Alert on 'High Error Rate', not 'CPU is at 80%'." },
      { title: "Alert Fatigue", description: "When humans ignore alerts because there are too many." }
    ],
    codeSnippet: "# Bad alert: CPU > 80%\n# Good alert: Error Rate > 5% for 5m",
    quiz: [
      { q: "What is Alert Fatigue?", options: ["Ignoring alerts because there are too many useless ones", "Being tired from waking up to alerts", "A bug in the alerting system", "Alerts arriving too late"], answer: 0 },
      { q: "What is the best thing to alert on?", options: ["Symptoms (User experiencing errors)", "Causes (CPU is high)", "Information (A deployment started)", "Disk space at 50%"], answer: 0 },
      { q: "An alert should ideally be...", options: ["Actionable", "Informational only", "Sent to everyone", "Triggered instantly on any spike"], answer: 0 }
    ],
    quote: "\"If an alert doesn't require action, it shouldn't be an alert.\" — Google SRE"
  },
  {
    day: 25,
    phase: 5,
    phaseName: "Observability",
    title: "Incident Handling",
    description: "Runbooks and Post-mortems.",
    learningGoals: [
      "Write a basic Runbook.",
      "Understand the Incident Command System.",
      "Write a Blameless Post-mortem."
    ],
    concepts: [
      { title: "Runbooks", description: "Step-by-step guides to fix known issues." },
      { title: "Incident Commander", description: "The person leading the response." },
      { title: "Blameless", description: "Focus on the system, not the person who broke it." }
    ],
    codeSnippet: "# Incident State: P1\nCommander: Alice\nComms: Bob\nOps: Charlie",
    quiz: [
      { q: "What is the purpose of a blameless post-mortem?", options: ["To find systemic flaws, not blame individuals", "To fire the person responsible", "To satisfy management", "To assign financial penalty"], answer: 0 },
      { q: "What is a Runbook?", options: ["A guide containing procedures for handling an incident", "A log of all incidents", "A book of passwords", "A script that runs automatically"], answer: 0 },
      { q: "Who is in charge during a major incident?", options: ["The Incident Commander", "The CEO", "The person who broke it", "The most senior engineer"], answer: 0 }
    ],
    quote: "\"Blame is not a strategy.\" — Unknown"
  },
  {
    day: 26,
    phase: 5,
    phaseName: "Observability",
    title: "SLIs, SLOs, SLAs",
    description: "Measuring reliability.",
    learningGoals: [
      "Define SLI, SLO, SLA.",
      "Understand Error Budgets.",
      "Calculate uptime nines."
    ],
    concepts: [
      { title: "SLI (Indicator)", description: "What you measure (e.g., Error Rate)." },
      { title: "SLO (Objective)", description: "Your goal (e.g., 99.9% success rate)." },
      { title: "SLA (Agreement)", description: "The contract (What happens if you miss the SLO)." }
    ],
    codeSnippet: "# 99.9% uptime = ~43 minutes of allowed downtime per month (Error Budget)",
    quiz: [
      { q: "Which of these involves financial penalties if breached?", options: ["SLA", "SLO", "SLI", "SRE"], answer: 0 },
      { q: "What is an Error Budget?", options: ["The acceptable amount of unreliability allowed by the SLO", "Money set aside to fix bugs", "The cost of monitoring tools", "Time spent on alerts"], answer: 0 },
      { q: "If your SLI is 'HTTP 200 responses / Total requests', what might your SLO be?", options: ["99.9% of requests in 30 days must be HTTP 200", "Use AWS for hosting", "Fix all bugs immediately", "Alert if CPU > 90%"], answer: 0 }
    ],
    quote: "\"100% is the wrong reliability target for basically everything.\" — Google SRE"
  },
  // PHASE 6: Real Projects
  {
    day: 27,
    phase: 6,
    phaseName: "Projects",
    title: "End-to-End CI/CD",
    description: "Deploy a real app.",
    learningGoals: [
      "Combine Git, CI/CD, Docker, and Infrastructure.",
      "Implement a fully automated pipeline.",
      "Verify the deployment."
    ],
    concepts: [
      { title: "Integration", description: "Tying the tools together." },
      { title: "Staging vs Prod", description: "Deploying to a test environment first." },
      { title: "Rollbacks", description: "How to revert if things break." }
    ],
    codeSnippet: "# Deploy command in pipeline\nkubectl set image deployment/api api=registry/api:${GITHUB_SHA}",
    quiz: [
      { q: "Why is a staging environment important?", options: ["To test changes in a production-like environment before real users see them", "To store backups", "To host documentation", "It is not important"], answer: 0 },
      { q: "What should an automated pipeline do if the tests fail?", options: ["Halt the deployment", "Deploy to production anyway", "Email the CEO", "Delete the code"], answer: 0 },
      { q: "What is a rollback?", options: ["Reverting a deployment to a previously known good state", "Pushing new code", "Scaling up servers", "Paying cloud bills"], answer: 0 }
    ],
    quote: "\"It’s not fully shipped until it’s fast and reliable.\" — Unknown"
  },
  {
    day: 28,
    phase: 6,
    phaseName: "Projects",
    title: "Chaos Engineering",
    description: "Break it on purpose.",
    learningGoals: [
      "Understand the principles of Chaos Engineering.",
      "Run a Game Day.",
      "Identify hidden weaknesses."
    ],
    concepts: [
      { title: "Chaos Monkey", description: "Tool that randomly kills servers." },
      { title: "Game Day", description: "Planned exercise to simulate a disaster." },
      { title: "Blast Radius", description: "Limiting the impact of chaos experiments." }
    ],
    codeSnippet: "# Simulating a network failure\ntc qdisc add dev eth0 root netem loss 50%",
    quiz: [
      { q: "What is Chaos Engineering?", options: ["Experimenting on a system to build confidence in its capability to withstand turbulent conditions", "Hacking your own system", "Writing messy code", "Deploying on Fridays"], answer: 0 },
      { q: "What is the 'blast radius' in chaos engineering?", options: ["The scope of impact an experiment is allowed to have", "The size of an explosion in a data center", "The number of servers deleted", "The time an incident takes to fix"], answer: 0 },
      { q: "Who created Chaos Monkey?", options: ["Netflix", "Google", "Amazon", "Microsoft"], answer: 0 }
    ],
    quote: "\"By breaking things on purpose, we find weaknesses before they cause real pain.\" — Netflix"
  },
  {
    day: 29,
    phase: 6,
    phaseName: "Projects",
    title: "Incident Practice",
    description: "Fix it calmly.",
    learningGoals: [
      "Simulate responding to a P1 incident.",
      "Measure MTTR.",
      "Practice communication."
    ],
    concepts: [
      { title: "MTTR", description: "Mean Time To Recovery." },
      { title: "MTTD", description: "Mean Time To Detect." },
      { title: "Status Page", description: "Communicating externally with customers." }
    ],
    codeSnippet: "# Common debug steps\nkubectl get pods\nkubectl describe pod api-123\nkubectl logs api-123",
    quiz: [
      { q: "What does MTTR stand for?", options: ["Mean Time To Recovery", "Mean Time To Read", "Maximum Time To Repair", "Mean Time To Respond"], answer: 0 },
      { q: "What is the first goal during an outage?", options: ["Restore service (mitigate)", "Find the root cause", "Fire the developer", "Write the post-mortem"], answer: 0 },
      { q: "Why use a Status Page?", options: ["To communicate transparently with users during an incident", "To post memes", "To track employee hours", "To show CPU metrics to the public"], answer: 0 }
    ],
    quote: "\"Amateurs practice until they get it right. Professionals practice until they can't get it wrong.\" — Unknown"
  },
  {
    day: 30,
    phase: 6,
    phaseName: "Projects",
    title: "Document & Portfolio",
    description: "Show your work.",
    learningGoals: [
      "Write excellent documentation.",
      "Build a portfolio architecture diagram.",
      "Reflect on the journey."
    ],
    concepts: [
      { title: "README.md", description: "The front door to your project." },
      { title: "Architecture Diagrams", description: "Visualizing the system." },
      { title: "Continuous Learning", description: "DevOps never stops evolving." }
    ],
    codeSnippet: "# My DevOps Portfolio\n- Automations: GitHub Actions\n- Infrastructure: Terraform\n- Containers: Docker & K8s\n- Observability: Prometheus",
    quiz: [
      { q: "What file is typically the entry point for project documentation?", options: ["README.md", "index.html", "main.py", "docs.txt"], answer: 0 },
      { q: "Why are architecture diagrams useful?", options: ["They provide a visual understanding of how system components interact", "They make code run faster", "They replace source code", "They are required by law"], answer: 0 },
      { q: "Is a DevOps journey ever truly finished?", options: ["No, technology and practices continually evolve", "Yes, after 30 days", "Yes, once you get certified", "Yes, when you deploy to Kubernetes"], answer: 0 }
    ],
    quote: "\"Documentation is a love letter that you write to your future self.\" — Damian Conway"
  }
];
