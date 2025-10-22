# Flatacuties - Vote for the Cutest Animal!

A fun and interactive web application where users can vote for their favorite cute animals. Built with vanilla JavaScript, HTML, and CSS, this app demonstrates modern frontend development practices including DOM manipulation, event handling, and API communication with a local JSON server.

## Features

- 🐾 View a list of adorable animals
- 🖱️ Click on any animal to see its details and image
- 👍 Vote for your favorite animals
- 🔄 Reset vote counts
- ➕ Add new animals to the list
- 📱 Fully responsive design that works on all devices

## Prerequisites

- Node.js and npm (for running the JSON server)
- A modern web browser

## Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/muriithi001-wise/week-2-code-challenge.git
   cd week-2-code-challenge
   ```

2. Install the JSON server (if not already installed):
   ```bash
   npm install -g json-server
   ```

### Running the Application

1. Start the JSON server (from the project root directory):
   ```bash
   json-server --watch db.json
   ```

2. Open `index.html` in your preferred web browser.

## Project Structure

```
flatacuties/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── db.json             # Database file for JSON server
└── README.md           # This file
```

## How It Works

- The application fetches character data from a local JSON server
- Users can view all available animals in a sidebar
- Clicking on an animal displays its details including an image and vote count
- The vote button increments the vote count for the selected animal
- The reset button sets the vote count back to zero
- New animals can be added through the form at the bottom of the page

## Technologies Used

- HTML5
- CSS
- JavaScript 
- [JSON Server](https://github.com/typicode/json-server) - For mock REST API

## API Endpoints

The application uses the following endpoints from the JSON server:

- `GET /characters` - Get all characters
- `GET /characters/:id` - Get a specific character
- `PATCH /characters/:id` - Update a character's vote count
- `POST /characters` - Add a new character

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- All animal images are from public sources
- Built as a learning project for DOM manipulation and API communication
