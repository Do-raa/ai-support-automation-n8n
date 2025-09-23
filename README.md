# AI-Powered University Support System 🎓🤖

A sophisticated n8n workflow that automatically classifies and routes university support emails using OpenAI GPT. It intelligently categorizes inquiries and directs technical issues to the appropriate Slack channels.

## 🚀 Features

- **AI-Powered Classification:** Uses OpenAI GPT to analyze email content and intent.
- **Multi-Level Routing:** Primary categorization (Finance, Admissions, Careers, Tech, etc.) with secondary technical subcategorization.
- **Smart Slack Integration:** Automatically routes tickets to specific channels (#backend-team, #security-team, etc.).

## 🛠️ Tech Stack

- **n8n** - Workflow automation platform
- **OpenAI API** - GPT-4/GPT-3.5 for email analysis
- **Slack API** - Team notifications
- **IMAP or Mailhog** - Email integration

## 📋 Prerequisites

- n8n instance (local or cloud)
- OpenAI API key
- Slack workspace with appropriate channels
- University email account (Gmail/Outlook or Mailhog for testing)

## ⚡ Quick Start

1. Import the `workflow.json` file into your n8n instance
2. Configure your credentials:
   - OpenAI API key
   - Slack app credentials
   - IMAP email settings
3. Deploy and test with sample emails


## 🎯 Use Cases

- University IT departments
- Customer support teams
- Any organization needing intelligent email routing

## 🤝 Contributing

Feel free to fork this project and submit PRs for improvements!

## 📄 License

MIT License - feel free to use this for personal or commercial projects.
