const WebSocket = require('ws');

// Render provides the PORT environment variable dynamically
const port = process.env.PORT || 8443; 
const wss = new WebSocket.Server({ port: port });

wss.on('connection', function connection(ws) {
  console.log("A client connected.");
  
  ws.on('message', function incoming(data) {
    console.log("Received message, broadcasting...");
    
    // Broadcast the message to all OTHER connected clients (Python -> Unity, Unity -> Python)
    wss.clients.forEach(function each(client) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(data.toString());
      }
    });
  });

  ws.on('close', () => console.log("A client disconnected."));
});

console.log(`Simple Broadcast Signaling Server running on port ${port}...`);